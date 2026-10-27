import type { Express, Request, Response } from "express";
import { randomUUID } from "node:crypto";
import { pool } from "./db";

const MID = "ipunit6rik";
const AMOUNT = 1.99;
const CURRENCY = "USD";
const scope = (user: string) => `${user}:paypal:${MID}:USD:199`;
type Dependencies = {
  buyer: (req: Request, res: Response) => string;
  sign: (value: string) => string;
  orderValid: (order: string, user: string) => boolean;
  wrapped: (fn: (req: Request, res: Response) => Promise<any>) => any;
  ensureUser: (user: string) => Promise<void>;
  balance: (client: any, user: string) => Promise<number>;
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
    const user = d.buyer(req, res);
    await d.ensureUser(user);
    const id = randomUUID().replaceAll("-", "");
    res.json({
      orderId: `${id}_${d.sign(`${scope(user)}:${id}`).slice(0, 22)}`,
      amount: AMOUNT, currency: CURRENCY, orderName: "Ipuni Tarot - One Reading",
      clientKey, variantKey: "ipuni-paypal", customerKey: user,
    });
  }));

  app.post("/api/paypal/confirm", d.wrapped(async (req, res) => {
    const user = d.buyer(req, res);
    const { paymentKey, orderId, amount } = req.body;
    if (typeof paymentKey !== "string" || !paymentKey.length || paymentKey.length > 200 ||
        typeof orderId !== "string" || !d.orderValid(orderId, scope(user)) || amount !== AMOUNT) {
      return res.status(400).json({ message: "Order, amount or purchase browser mismatch. Do not pay again; contact support." });
    }
    const secret = process.env.TOSS_PAYPAL_SECRET_KEY;
    if (!secret) return res.status(503).json({ message: "PayPal configuration is unavailable." });
    const client = await pool.connect();
    const description = `PayPal USD 1.99 reading:${orderId}`;
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [`toss:${paymentKey}`]);
      await client.query("SELECT id FROM users WHERE id=$1 FOR UPDATE", [user]);
      const old = await client.query("SELECT user_id,payment_amount,payment_currency,description FROM credit_transactions WHERE payment_id=$1", [paymentKey]);
      if (old.rowCount) {
        const saved = old.rows[0];
        if (saved.user_id !== user || saved.payment_amount !== 199 ||
            saved.payment_currency !== CURRENCY || saved.description !== description) throw new Error("Payment mismatch");
      } else {
        const headers = {
          Authorization: `Basic ${Buffer.from(`${secret}:`).toString("base64")}`,
          "Content-Type": "application/json", "Idempotency-Key": orderId,
        };
        let reply = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
          method: "POST", headers,
          body: JSON.stringify({ paymentKey, orderId, amount: AMOUNT }),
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
            payment.orderId !== orderId || payment.totalAmount !== AMOUNT ||
            payment.currency !== CURRENCY || payment.mId !== MID ||
            !["PAYPAL", "페이팔"].includes(provider)) throw new Error("PayPal approval mismatch");
        // Existing integer column stores minor units: USD 1.99 = 199 cents.
        await client.query(`INSERT INTO credit_transactions
          (user_id,type,amount,balance_after,description,package_code,payment_id,payment_amount,payment_currency)
          VALUES ($1,'charge',1,$2,$3,'SINGLE_1',$4,199,'USD')`,
          [user, (await d.balance(client, user)) + 1, description, paymentKey]);
      }
      const remaining = await d.balance(client, user);
      await client.query("UPDATE users SET credits=$2,updated_at=now() WHERE id=$1", [user, remaining]);
      await client.query("COMMIT");
      res.json({ success: true, creditsAdded: 1, balance: remaining, idempotent: !!old.rowCount });
    } catch {
      await client.query("ROLLBACK");
      res.status(503).json({ success: false, message: "Approval could not be verified. Do not pay again. Retry verification on this page or contact support." });
    } finally { client.release(); }
  }));
}
