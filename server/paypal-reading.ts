import type { Express, Request, Response } from "express";
import { randomUUID } from "node:crypto";
import {
  getEnabledProduct, resolveProductCode, type ProductCode, type ProductDefinition,
} from "@shared/products";

const MID = "ipunit6rik";
const CURRENCY = "USD";
const usdDescription = (product: ProductDefinition, orderId: string) =>
  product.code === "DEEP_1"
    ? `PayPal USD ${product.priceUsd.toFixed(2)} deep reading:${orderId}`
    : `PayPal USD ${product.priceUsd.toFixed(2)} reading:${orderId}`;
const scope = (user: string, product: ProductDefinition) =>
  `${user}:paypal:${MID}:${CURRENCY}:${product.usdCents}:${product.code}`;
type Dependencies = {
  buyer: (req: Request, res: Response) => string;
  sign: (value: string) => string;
  orderValid: (order: string, user: string, productCode?: ProductCode) => boolean;
  wrapped: (fn: (req: Request, res: Response) => Promise<any>) => any;
  ensureUser: (user: string) => Promise<void>;
  balance: (client: any, user: string, code: ProductCode) => Promise<number>;
  pool: any;
};

export function registerPaypalReading(app: Express, d: Dependencies) {
  app.post("/api/paypal/order", d.wrapped(async (req, res) => {
    const clientKey = process.env.TOSS_PAYPAL_CLIENT_KEY;
    const secret = process.env.TOSS_PAYPAL_SECRET_KEY;
    if (!clientKey || !secret || !/^(test|live)_gck_/.test(clientKey) ||
        !/^(test|live)_gsk_/.test(secret) || clientKey.split("_")[0] !== secret.split("_")[0]) {
      return res.status(503).json({ message: "PayPal configuration is unavailable. Please try again later." });
    }
    if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
      return res.status(503).json({ message: "Readings are temporarily unavailable. No payment was started." });
    }
    const code = resolveProductCode(req.body?.productCode);
    const product = code ? getEnabledProduct(code) : undefined;
    if (!product) return res.status(400).json({ message: "This product is not available for purchase." });
    const user = d.buyer(req, res);
    await d.ensureUser(user);
    const id = randomUUID().replaceAll("-", "");
    res.json({
      orderId: `${id}_${d.sign(`${scope(user, product)}:${id}`).slice(0, 22)}`,
      productCode: product.code,
      amount: product.priceUsd, currency: CURRENCY,
      orderName: product.code === "DEEP_1" ? "Ipuni Tarot - Deep Reading" : "Ipuni Tarot - One Reading",
      clientKey, variantKey: "ipuni-paypal", customerKey: user,
    });
  }));

  app.post("/api/paypal/confirm", d.wrapped(async (req, res) => {
    const user = d.buyer(req, res);
    const { paymentKey, orderId } = req.body;
    const amount = req.body?.amount;
    const code = resolveProductCode(req.body?.productCode);
    const product = code ? getEnabledProduct(code) : undefined;
    if (!product || typeof paymentKey !== "string" || !paymentKey.length || paymentKey.length > 200 ||
        typeof orderId !== "string" || !d.orderValid(orderId, scope(user, product), product.code) || amount !== product.priceUsd) {
      return res.status(400).json({ message: "Order, amount or purchase browser mismatch. Do not pay again; contact support." });
    }
    const secret = process.env.TOSS_PAYPAL_SECRET_KEY;
    if (!secret) return res.status(503).json({ message: "PayPal configuration is unavailable." });
    const client = await d.pool.connect();
    const description = usdDescription(product, orderId);
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [`toss:${paymentKey}`]);
      await client.query("SELECT id FROM users WHERE id=$1 FOR UPDATE", [user]);
      const old = await client.query("SELECT user_id,payment_amount,payment_currency,description,package_code FROM credit_transactions WHERE payment_id=$1", [paymentKey]);
      if (old.rowCount) {
        const saved = old.rows[0];
        if (saved.user_id !== user || saved.payment_amount !== product.usdCents ||
            saved.payment_currency !== CURRENCY || saved.description !== description ||
            (saved.package_code && saved.package_code !== product.code)) throw new Error("Payment mismatch");
      } else {
        const headers = {
          Authorization: `Basic ${Buffer.from(`${secret}:`).toString("base64")}`,
          "Content-Type": "application/json", "Idempotency-Key": orderId,
        };
        let reply = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
          method: "POST", headers,
          body: JSON.stringify({ paymentKey, orderId, amount }),
          signal: AbortSignal.timeout(20000),
        });
        let payment = await reply.json();
        // Recover approval that succeeded upstream before a prior response/commit failed.
        if (!reply.ok) {
          reply = await fetch(`https://api.tosspayments.com/v1/payments/${encodeURIComponent(paymentKey)}`, {
            headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(15000),
          });
          payment = await reply.json();
        }
        const provider = typeof payment.easyPay === "string" ? payment.easyPay : payment.easyPay?.provider;
        if (!reply.ok || payment.status !== "DONE" || payment.paymentKey !== paymentKey ||
            payment.orderId !== orderId || payment.totalAmount !== product.priceUsd ||
            payment.currency !== CURRENCY || payment.mId !== MID ||
            !["PAYPAL", "페이팔"].includes(provider)) throw new Error("PayPal approval mismatch");
        const before = await d.balance(client, user, product.code);
        // Existing integer column stores minor units: USD 1.99 = 199 cents, USD 9.99 = 999 cents.
        await client.query(`INSERT INTO credit_transactions
          (user_id,type,amount,balance_after,description,package_code,payment_id,payment_amount,payment_currency)
          VALUES ($1,'charge',1,$2,$3,$4,$5,$6,'USD')`,
          [user, before + 1, description, product.code, paymentKey, product.usdCents]);
      }
      const remaining = await d.balance(client, user, product.code);
      const standard = await d.balance(client, user, "SINGLE_1");
      const deep = await d.balance(client, user, "DEEP_1");
      await client.query("UPDATE users SET credits=$2,updated_at=now() WHERE id=$1", [user, standard + deep]);
      await client.query("COMMIT");
      res.json({
        success: true, productCode: product.code, creditsAdded: 1, balance: remaining,
        standardCredits: standard, deepCredits: deep, idempotent: !!old.rowCount,
      });
    } catch {
      await client.query("ROLLBACK");
      res.status(503).json({ success: false, message: "Approval could not be verified. Do not pay again. Retry verification on this page or contact support." });
    } finally { client.release(); }
  }));
}
