import type { Express, Request, Response } from "express";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { pool } from "./db";
import { generateTarotInterpretation } from "./openai-tarot";
import { registerPaypalReading } from "./paypal-reading";
import { readingPromotion } from "./reading-promotion";
import { FOUR_CARD_READING } from "@shared/products";

const sign = (value: string) => {
  if (!process.env.SESSION_SECRET) throw new Error("구매 세션 설정이 필요합니다.");
  return createHmac("sha256", process.env.SESSION_SECRET).update(value).digest("base64url");
};
const equal = (a: string, b: string) => a.length === b.length &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));
function buyer(req: Request, res: Response) {
  const raw = req.headers.cookie?.split(";").map(v => v.trim()).find(v => v.startsWith("reading_buyer="))?.slice(14) || "";
  const [id, mac] = raw.split(".");
  if (/^[a-f0-9]{32}$/.test(id || "") && equal(mac || "", sign(id))) return `guest_${id}`;
  const fresh = randomUUID().replaceAll("-", "");
  res.cookie("reading_buyer", `${fresh}.${sign(fresh)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    maxAge: 400 * 86400000, path: "/",
  });
  return `guest_${fresh}`;
}
function orderValid(order: string, user: string) {
  const id = order.slice(0, 32);
  const mac = order.slice(33);
  if (order.length !== 55 || order[32] !== "_") return false;
  return /^[a-f0-9]{32}$/.test(id || "") && equal(mac || "", sign(`${user}:${id}`).slice(0, 22));
}
const koreanDay = (now = Date.now()) => new Date(now).toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });
const wrapped = (fn: (req: Request, res: Response) => Promise<any>) =>
  async (req: Request, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      if (req.method === "POST" && req.headers.origin &&
          new URL(req.headers.origin).host !== req.get("host")) {
        return res.status(403).json({ message: "같은 사이트에서 다시 시도해 주세요." });
      }
      await fn(req, res);
    } catch {
      res.status(503).json({ success: false, message: "처리하지 못했습니다. 재결제하지 말고 같은 화면에서 다시 시도해 주세요. 이용권은 완료된 처리에만 반영됩니다." });
    }
  };

async function ensureUser(user: string) {
  await pool.query("INSERT INTO users (id, credits) VALUES ($1, 0) ON CONFLICT (id) DO NOTHING", [user]);
}
async function balance(client: any, user: string) {
  // One charge grants one reading. Count use against oldest purchases first.
  const r = await client.query(`SELECT
    count(*) FILTER (WHERE type='charge')::int AS purchased,
    count(*) FILTER (WHERE type='charge' AND created_at < now()-interval '1 year')::int AS expired,
    count(*) FILTER (WHERE type='usage')::int AS used
    FROM credit_transactions WHERE user_id=$1`, [user]);
  const { purchased, expired, used } = r.rows[0];
  return Math.max(0, purchased - Math.max(expired, used));
}
async function account(user: string) {
  await ensureUser(user);
  const credits = await balance(pool, user);
  const now = Date.now();
  const r = await pool.query("SELECT 1 FROM credit_transactions WHERE user_id=$1 AND type='free' AND description=$2 LIMIT 1", [user, `free:${koreanDay(now)}`]);
  const promotion = readingPromotion(now);
  return { credits, dailyReadingsUsed: r.rowCount ? 1 : 0, promotion,
    freeReadingAvailable: promotion.active && !r.rowCount };
}

export function registerPaidReading(app: Express, generate = generateTarotInterpretation) {
  // Best-effort per-process protection, keyed by the existing signed buyer cookie,
  // never by IP. Database row locks remain the cross-process entitlement guard.
  const activeReadings = new Set<string>();
  const attempts = new Map<string, { count: number; until: number }>();
  registerPaypalReading(app, { buyer, sign, orderValid, wrapped, ensureUser, balance });
  app.get("/api/reading/account", wrapped(async (req, res) => res.json(await account(buyer(req, res)))));
  app.get("/api/user/credits", wrapped(async (req, res) => res.json(await account(buyer(req, res)))));
  app.get("/api/credits/history", wrapped(async (req, res) => {
    const r = await pool.query("SELECT type, amount, payment_amount, payment_currency, created_at FROM credit_transactions WHERE user_id=$1 ORDER BY created_at DESC LIMIT 100", [buyer(req, res)]);
    res.json(r.rows);
  }));
  // Neither balance nor purchases can be created by a browser request.
  app.post(["/api/credits/charge", "/api/credits/use"], (_req, res) =>
    res.status(410).json({ message: "이용권은 결제 승인 및 리딩 완료 시에만 처리됩니다." }));

  app.post("/api/toss/order", wrapped(async (req, res) => {
    if (!process.env.TOSS_SECRET_KEY || !process.env.VITE_TOSS_CLIENT_KEY ||
        !/^(live|test)_ck_/.test(process.env.VITE_TOSS_CLIENT_KEY) ||
        !/^(live|test)_sk_/.test(process.env.TOSS_SECRET_KEY) ||
        process.env.VITE_TOSS_CLIENT_KEY.split("_")[0] !== process.env.TOSS_SECRET_KEY.split("_")[0]) {
      return res.status(503).json({ message: "결제 설정을 확인 중입니다. 잠시 후 이용해 주세요." });
    }
    if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
      return res.status(503).json({ message: "해석 서비스 준비 중입니다. 결제를 진행할 수 없습니다." });
    }
    const user = buyer(req, res);
    await ensureUser(user); // Never start payment if storage is unavailable.
    const id = randomUUID().replaceAll("-", "");
    res.json({ orderId: `${id}_${sign(`${user}:${id}`).slice(0, 22)}`, amount: FOUR_CARD_READING.priceKrw,
      orderName: `이푸니타로 ${FOUR_CARD_READING.name.ko}`, clientKey: process.env.VITE_TOSS_CLIENT_KEY });
  }));

  app.post("/api/toss/confirm", wrapped(async (req, res) => {
    const user = buyer(req, res);
    const { paymentKey, orderId, amount } = req.body;
    if (typeof paymentKey !== "string" || paymentKey.length > 200 ||
        typeof orderId !== "string" || !orderValid(orderId, user) || amount !== FOUR_CARD_READING.priceKrw) {
      return res.status(400).json({ message: "주문 정보 또는 구매 브라우저가 일치하지 않습니다. 재결제하지 말고 고객센터로 문의해 주세요." });
    }
    const secret = process.env.TOSS_SECRET_KEY;
    if (!secret) return res.status(503).json({ message: "결제 설정을 확인 중입니다." });
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [`toss:${paymentKey}`]);
      await client.query("SELECT id FROM users WHERE id=$1 FOR UPDATE", [user]);
      const old = await client.query("SELECT user_id FROM credit_transactions WHERE payment_id=$1", [paymentKey]);
      if (old.rowCount) {
        if (old.rows[0].user_id !== user) throw new Error("Payment owner mismatch");
      } else {
        const headers = { Authorization: `Basic ${Buffer.from(`${secret}:`).toString("base64")}`, "Content-Type": "application/json", "Idempotency-Key": orderId };
        let reply = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
          method: "POST", headers, body: JSON.stringify({ paymentKey, orderId, amount }),
          signal: AbortSignal.timeout(20000),
        });
        let payment = await reply.json();
        // A previous approval may have succeeded before our connection/DB failed.
        if (!reply.ok) {
          reply = await fetch(`https://api.tosspayments.com/v1/payments/${encodeURIComponent(paymentKey)}`, {
            headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(15000),
          });
          payment = await reply.json();
        }
        if (!reply.ok || payment.status !== "DONE" || payment.orderId !== orderId ||
            payment.paymentKey !== paymentKey || payment.totalAmount !== FOUR_CARD_READING.priceKrw) throw new Error("Payment not confirmed");
        await client.query(`INSERT INTO credit_transactions
          (user_id,type,amount,balance_after,description,package_code,payment_id,payment_amount,payment_currency)
          VALUES ($1,'charge',1,$2,$3,$4,$5,$6,'KRW')`,
          [user, (await balance(client, user)) + 1, `Toss ${FOUR_CARD_READING.name.ko}`,
            FOUR_CARD_READING.code, paymentKey, FOUR_CARD_READING.priceKrw]);
      }
      const remaining = await balance(client, user);
      await client.query("UPDATE users SET credits=$2,updated_at=now() WHERE id=$1", [user, remaining]);
      await client.query("COMMIT");
      res.json({ success: true, creditsAdded: 1, balance: remaining, idempotent: !!old.rowCount });
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally { client.release(); }
  }));

  app.post("/api/tarot/ai-interpretation", wrapped(async (req, res) => {
    const user = buyer(req, res);
    const { requestId, cards, userQuestion, situation, language = "ko" } = req.body;
    if (typeof requestId !== "string" || !/^[a-f0-9-]{36}$/.test(requestId) ||
        !Array.isArray(cards) || cards.length !== 4 || JSON.stringify(cards).length > 30000 ||
        typeof userQuestion !== "string" || userQuestion.length > 2000) {
      return res.status(400).json({ message: "질문과 카드 4장을 확인해 주세요." });
    }
    if (activeReadings.has(user)) {
      res.setHeader("Retry-After", "3");
      return res.status(429).json({ code: "READING_BUSY" });
    }
    activeReadings.add(user);
    try {
    await ensureUser(user);
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT id FROM users WHERE id=$1 FOR UPDATE", [user]);
      const marker = `reading:${user}:${requestId}`;
      const old = await client.query(`SELECT r.id,r.interpretation FROM tarot_readings r
        JOIN credit_transactions t ON t.reading_id=r.id
        WHERE r.user_id=$1 AND t.payment_id=$2`, [user, marker]);
      if (old.rowCount) {
        await client.query("COMMIT");
        return res.json({ interpretation: old.rows[0].interpretation, readingId: old.rows[0].id });
      }
      const remaining = await balance(client, user);
      const now = Date.now();
      const day = koreanDay(now);
      const promotion = readingPromotion(now);
      const free = await client.query("SELECT 1 FROM credit_transactions WHERE user_id=$1 AND type='free' AND description=$2 LIMIT 1", [user, `free:${day}`]);
      const useFree = promotion.active && !free.rowCount;
      if (!useFree && remaining < 1) {
        await client.query("ROLLBACK");
        return res.status(402).json({ code: "READING_TICKET_REQUIRED" });
      }
      for (const [key, value] of Array.from(attempts)) if (value.until <= now) attempts.delete(key);
      const window = attempts.get(user) || { count: 0, until: now + 60000 };
      if (window.count >= 5 || (!attempts.has(user) && attempts.size >= 10000)) {
        await client.query("ROLLBACK");
        res.setHeader("Retry-After", String(Math.max(1, Math.ceil((window.until - now) / 1000))));
        return res.status(429).json({ code: "READING_RATE_LIMIT" });
      }
      window.count++;
      attempts.set(user, window);
      const interpretation = await generate({
        cards, userQuestion, situation, language, isSubscribed: false, requireAI: true,
      });
      const saved = await client.query(`INSERT INTO tarot_readings (user_id,cards,interpretation,situation,created_at)
        VALUES ($1,$2,$3,$4,$5) RETURNING id`,
        [user, JSON.stringify(cards), interpretation, String(situation || "general").slice(0, 200), new Date().toISOString()]);
      if (!useFree) {
        await client.query(`INSERT INTO credit_transactions (user_id,type,amount,balance_after,description,reading_id,payment_id)
          VALUES ($1,'usage',1,$2,'타로 리딩 완료',$3,$4)`, [user, remaining - 1, saved.rows[0].id, marker]);
        await client.query("UPDATE users SET credits=$2,updated_at=now() WHERE id=$1", [user, remaining - 1]);
      } else {
        await client.query(`INSERT INTO credit_transactions (user_id,type,amount,balance_after,description,reading_id,payment_id)
          VALUES ($1,'free',0,$2,$3,$4,$5)`, [user, remaining, `free:${day}`, saved.rows[0].id, marker]);
      }
      await client.query("COMMIT");
      res.json({ interpretation, readingId: saved.rows[0].id });
    } catch (e) { await client.query("ROLLBACK"); throw e; }
    finally { client.release(); }
    } finally { activeReadings.delete(user); }
  }));
}
