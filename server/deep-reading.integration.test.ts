// Run: npx tsx server/deep-reading.integration.test.ts
// Full HTTP integration test for the paid reading API with an in-memory
// Postgres stand-in (no database or external network required). External
// TossPayments/PayPal confirmation calls and AI generation are mocked.
import express from "express";
import assert from "node:assert/strict";

const kstDay = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });
process.env.SESSION_SECRET = "integration-test-secret";
process.env.TOSS_SECRET_KEY = "test_sk_integration";
process.env.VITE_TOSS_CLIENT_KEY = "test_ck_integration";
process.env.TOSS_PAYPAL_CLIENT_KEY = "test_gck_integration";
process.env.TOSS_PAYPAL_SECRET_KEY = "test_gsk_integration";
process.env.OPENAI_API_KEY = "test-openai-key";
process.env.DATABASE_URL = "postgres://unused:unused@127.0.0.1:5432/unused";
delete process.env.READING_PROMOTION_START_DATE;

type Txn = {
  id: number; user_id: string; type: string; amount: number; balance_after: number;
  description?: string; package_code?: string | null; reading_id?: number | null;
  payment_id?: string | null; payment_amount?: number | null; payment_currency?: string | null;
  created_at: Date;
};

class FakePool {
  users = new Map<string, { id: string; credits: number }>();
  txns: Txn[] = [];
  readings: { id: number; user_id: string; cards: string; interpretation: string; situation: string; created_at: string }[] = [];
  seq = 1;

  snapshot() {
    return {
      users: JSON.parse(JSON.stringify([...this.users.entries()])),
      txns: JSON.parse(JSON.stringify(this.txns)),
      readings: JSON.parse(JSON.stringify(this.readings)),
      seq: this.seq,
    };
  }
  restore(s: any) {
    this.users = new Map(s.users);
    this.txns = s.txns.map((t: any) => ({ ...t, created_at: new Date(t.created_at) }));
    this.readings = s.readings;
    this.seq = s.seq;
  }
  async query(sql: string, params: any[] = []) { return this.exec(sql, params); }
  async connect() {
    let snap: any = null;
    const self = this;
    return {
      async query(sql: string, params: any[] = []) {
        const s = sql.replace(/\s+/g, " ").trim();
        if (s === "BEGIN") { snap = self.snapshot(); return { rows: [], rowCount: 0 }; }
        if (s === "COMMIT") { snap = null; return { rows: [], rowCount: 0 }; }
        if (s === "ROLLBACK") { if (snap) self.restore(snap); snap = null; return { rows: [], rowCount: 0 }; }
        return self.exec(sql, params);
      },
      release() {},
    };
  }
  entitlement(user: string, code: string) {
    const legacyStandard = (pkg?: string | null) => pkg === "SINGLE_1" || pkg == null || !["SINGLE_1", "DEEP_1"].includes(pkg);
    const matchesCharge = (t: Txn) => t.user_id === user && t.type === "charge" &&
      (t.package_code === code || (code === "SINGLE_1" && legacyStandard(t.package_code)));
    const purchased = this.txns.filter(matchesCharge).length;
    const expired = this.txns.filter(t => matchesCharge(t) && t.created_at.getTime() < Date.now() - 365 * 86400000).length;
    const used = this.txns.filter(t => t.user_id === user && t.type === "usage" &&
      (t.package_code === code || (code === "SINGLE_1" && t.package_code == null))).length;
    return Math.max(0, purchased - Math.max(expired, used));
  }
  async exec(sql: string, params: any[]) {
    const s = sql.replace(/\s+/g, " ").trim();
    if (s.startsWith("INSERT INTO users")) {
      const id = params[0];
      if (!this.users.has(id)) this.users.set(id, { id, credits: 0 });
      return { rows: [], rowCount: 0 };
    }
    if (s.startsWith("SELECT 1 FROM credit_transactions WHERE user_id=$1 AND type='free'")) {
      const row = this.txns.find(t => t.user_id === params[0] && t.type === "free" && t.description === params[1]);
      return { rows: row ? [{ "?column?": 1 }] : [], rowCount: row ? 1 : 0 };
    }
    if (s.startsWith("SELECT type, amount, package_code")) {
      const rows = this.txns.filter(t => t.user_id === params[0])
        .sort((a, b) => b.created_at.getTime() - a.created_at.getTime())
        .map(t => ({ type: t.type, amount: t.amount, package_code: t.package_code, payment_amount: t.payment_amount, payment_currency: t.payment_currency, created_at: t.created_at }));
      return { rows, rowCount: rows.length };
    }
    if (s.startsWith("SELECT count(*) FILTER")) {
      return { rows: [{ purchased: 0, expired: 0, used: 0 }], rowCount: 1, __entitlement: { user: params[0], code: params[1] } };
    }
    if (s.startsWith("SELECT pg_advisory_xact_lock")) return { rows: [], rowCount: 0 };
    if (s.startsWith("SELECT id FROM users WHERE id=$1 FOR UPDATE")) {
      const u = this.users.get(params[0]);
      return { rows: u ? [{ id: u.id }] : [], rowCount: u ? 1 : 0 };
    }
    if (s.startsWith("SELECT user_id, package_code FROM credit_transactions WHERE payment_id=$1")) {
      const t = this.txns.find(t => t.payment_id === params[0]);
      return { rows: t ? [{ user_id: t.user_id, package_code: t.package_code }] : [], rowCount: t ? 1 : 0 };
    }
    if (s.startsWith("SELECT user_id,payment_amount,payment_currency,description,package_code FROM credit_transactions WHERE payment_id=$1")) {
      const t = this.txns.find(t => t.payment_id === params[0]);
      return { rows: t ? [{ user_id: t.user_id, payment_amount: t.payment_amount, payment_currency: t.payment_currency, description: t.description, package_code: t.package_code }] : [], rowCount: t ? 1 : 0 };
    }
    if (s.startsWith("SELECT r.id,r.interpretation,t.package_code FROM tarot_readings r")) {
      const t = this.txns.find(t => t.user_id === params[0] && t.type === "usage" && t.payment_id === params[1]);
      const r = t && t.reading_id ? this.readings.find(r => r.id === t.reading_id) : undefined;
      return { rows: r ? [{ id: r.id, interpretation: r.interpretation, package_code: t!.package_code }] : [], rowCount: r ? 1 : 0 };
    }
    if (s.startsWith("INSERT INTO credit_transactions")) {
      const id = this.seq++;
      const created_at = new Date();
      if (s.includes("'charge'")) {
        const currency = s.includes("'USD'") ? "USD" : "KRW";
        this.txns.push({
          id, user_id: params[0], type: "charge", amount: 1, balance_after: params[1],
          description: params[2], package_code: params[3], payment_id: params[4],
          payment_amount: params[5], payment_currency: currency, created_at,
        });
      } else if (s.includes("'usage'")) {
        this.txns.push({
          id, user_id: params[0], type: "usage", amount: 1, balance_after: params[1],
          description: params[2], package_code: params[3], reading_id: params[4],
          payment_id: params[5], created_at,
        });
      } else if (s.includes("'free'")) {
        this.txns.push({
          id, user_id: params[0], type: "free", amount: 0, balance_after: params[1],
          description: params[2], package_code: params[3], reading_id: params[4],
          payment_id: params[5], created_at,
        });
      } else throw new Error("Unknown credit transaction insert: " + s.slice(0, 120));
      return { rows: [], rowCount: 1 };
    }
    if (s.startsWith("INSERT INTO tarot_readings")) {
      const id = this.seq++;
      this.readings.push({ id, user_id: params[0], cards: params[1], interpretation: params[2], situation: params[3], created_at: params[4] });
      return { rows: [{ id }], rowCount: 1 };
    }
    if (s.startsWith("UPDATE users SET credits=$2")) {
      const u = this.users.get(params[0]);
      if (u) u.credits = params[1];
      return { rows: [], rowCount: u ? 1 : 0 };
    }
    throw new Error("Unhandled fake SQL: " + s.slice(0, 160));
  }
}

// The entitlement query returns special rows in real Postgres; make FakePool
// resolve it by intercepting the pool.query result before use.
class EntitlementPool extends FakePool {
  async query(sql: string, params: any[] = []) {
    const s = sql.replace(/\s+/g, " ").trim();
    if (s.startsWith("SELECT count(*) FILTER")) {
      const legacyStandard = (pkg?: string | null) => pkg === "SINGLE_1" || pkg == null || !["SINGLE_1", "DEEP_1"].includes(pkg);
      const user = params[0], code = params[1];
      const matchesCharge = (t: Txn) => t.user_id === user && t.type === "charge" &&
        (t.package_code === code || (code === "SINGLE_1" && legacyStandard(t.package_code)));
      const purchased = this.txns.filter(matchesCharge).length;
      const expired = this.txns.filter(t => matchesCharge(t) && t.created_at.getTime() < Date.now() - 365 * 86400000).length;
      const used = this.txns.filter(t => t.user_id === user && t.type === "usage" &&
        (t.package_code === code || (code === "SINGLE_1" && t.package_code == null))).length;
      return { rows: [{ purchased, expired, used }], rowCount: 1 };
    }
    return super.query(sql, params);
  }
  async connect() {
    let snap: any = null;
    const self = this;
    return {
      async query(sql: string, params: any[] = []) {
        const s = sql.replace(/\s+/g, " ").trim();
        if (s === "BEGIN") { snap = self.snapshot(); return { rows: [], rowCount: 0 }; }
        if (s === "COMMIT") { snap = null; return { rows: [], rowCount: 0 }; }
        if (s === "ROLLBACK") { if (snap) self.restore(snap); snap = null; return { rows: [], rowCount: 0 }; }
        return self.query(sql, params);
      },
      release() {},
    };
  }
}

const fakePool = new EntitlementPool();
const generateCalls: any[] = [];
let tossOverrideTotalAmount: number | null = null;
let paypalProvider = false;
let tossCalls = 0;

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (input: any, init?: any) => {
  const url = String(input);
  if (url.startsWith("http://127.0.0.1:")) return originalFetch(input, init);
  if (!url.startsWith("https://api.tosspayments.com/v1/payments/confirm")) {
    throw new Error("Unexpected external call: " + url);
  }
  tossCalls++;
  const body = JSON.parse(init.body);
  const payment: any = {
    paymentKey: body.paymentKey, orderId: body.orderId,
    totalAmount: tossOverrideTotalAmount ?? body.amount, status: "DONE",
  };
  if (paypalProvider) payment.easyPay = { provider: "PAYPAL" };
  payment.currency = paypalProvider ? "USD" : "KRW";
  payment.mId = "ipunit6rik";
  return new Response(JSON.stringify(payment), { status: 200 });
}) as any;

const expressApp = express();
expressApp.use(express.json());
const { registerPaidReading } = await import("./paid-reading");
registerPaidReading(expressApp, async (input: any) => {
  generateCalls.push(input);
  return input.productCode === "DEEP_1" ? "DEEP_응답" : "SINGLE_응답";
}, fakePool as any);
const server = expressApp.listen(0, "127.0.0.1");
await new Promise<void>(resolve => server.once("listening", resolve));
const port = (server.address() as any).port;
const base = `http://127.0.0.1:${port}`;

async function newSession() {
  const r = await fetch(`${base}/api/reading/account`);
  assert.equal(r.status, 200);
  const cookie = r.headers.get("set-cookie")!.split(";")[0];
  const body = await r.json();
  return { cookie, body };
}
async function post(cookie: string, path: string, body: any = {}) {
  return fetch(`${base}${path}`, {
    method: "POST", headers: { Cookie: cookie, "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}
async function account(cookie: string) {
  return (await fetch(`${base}/api/reading/account`, { headers: { Cookie: cookie } })).json();
}
const cards = (n: number) => Array.from({ length: n }, (_, i) => ({ name: `Card ${i}`, nameKo: `카드${i}`, uprightMeaning: "의미", keywords: ["키워드"] }));
const four = cards(4);
const seven = cards(7);

try {
  const a = (await newSession());
  const b = (await newSession());
  assert.equal(a.body.credits, 0);
  assert.equal(a.body.deepCredits, 0);
  assert.equal(a.body.freeReadingAvailable, false);

  // --- Invalid product ---
  assert.equal((await post(a.cookie, "/api/toss/order", { productCode: "EPIC_1" })).status, 400);
  assert.equal((await post(a.cookie, "/api/paypal/order", { productCode: "EPIC_1" })).status, 400);

  // --- Toss deep order & validation ---
  const deepOrder = await (await post(a.cookie, "/api/toss/order", { productCode: "DEEP_1" })).json();
  assert.equal(deepOrder.productCode, "DEEP_1");
  assert.equal(deepOrder.amount, 9900);
  assert.match(deepOrder.orderName, /심층/);
  const deepPay = { paymentKey: "toss_deep_1", orderId: deepOrder.orderId, amount: 9900, productCode: "DEEP_1" };
  assert.equal((await post(a.cookie, "/api/toss/confirm", { ...deepPay, amount: 2900 })).status, 400);
  assert.equal((await post(a.cookie, "/api/toss/confirm", { ...deepPay, productCode: "SINGLE_1", amount: 2900 })).status, 400);
  assert.equal((await post(b.cookie, "/api/toss/confirm", deepPay)).status, 400); // someone else's browser
  const singleOrder = await (await post(a.cookie, "/api/toss/order", {})).json();
  assert.equal(singleOrder.productCode, "SINGLE_1");
  assert.equal(singleOrder.amount, 2900);
  assert.equal((await post(a.cookie, "/api/toss/confirm", { paymentKey: "toss_swap", orderId: singleOrder.orderId, amount: 9900, productCode: "DEEP_1" })).status, 400);
  tossOverrideTotalAmount = 5000; // upstream reports wrong amount
  assert.equal((await post(a.cookie, "/api/toss/confirm", deepPay)).status, 503);
  assert.equal((await account(a.cookie)).deepCredits, 0);
  tossOverrideTotalAmount = null;
  const deepConfirm = await post(a.cookie, "/api/toss/confirm", deepPay);
  assert.equal(deepConfirm.status, 200);
  const deepConfirmBody = await deepConfirm.json();
  assert.equal(deepConfirmBody.productCode, "DEEP_1");
  assert.equal(deepConfirmBody.creditsAdded, 1);
  assert.equal(deepConfirmBody.deepCredits, 1);
  assert.equal(deepConfirmBody.standardCredits, 0);
  const tossCallsAfter = tossCalls;
  const dup = await (await post(a.cookie, "/api/toss/confirm", deepPay)).json();
  assert.equal(dup.idempotent, true);
  assert.equal(tossCalls, tossCallsAfter); // no second PG call
  assert.equal((await account(a.cookie)).credits, 0);
  assert.equal((await account(a.cookie)).deepCredits, 1);
  console.log("PASS: Toss DEEP_1 9,900원 order, price/product/owner validation, upstream amount check, idempotent approval");

  // --- Deep reading endpoint & entitlement separation ---
  const deepReq = { requestId: crypto.randomUUID(), userQuestion: "심층 질문", cards: seven, productCode: "DEEP_1" };
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", { ...deepReq, cards: four })).status, 400); // needs 7 cards
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "4장 질문", cards: four, productCode: "SINGLE_1",
  })).status, 402); // DEEP_1 ticket cannot pay for a 4-card reading
  const before = generateCalls.length;
  const deepRead = await post(a.cookie, "/api/tarot/ai-interpretation", deepReq);
  assert.equal(deepRead.status, 200);
  const deepReadBody = await deepRead.json();
  assert.equal(deepReadBody.interpretation, "DEEP_응답");
  assert.equal(deepReadBody.productCode, "DEEP_1");
  assert.equal(generateCalls.length, before + 1);
  assert.equal(generateCalls[generateCalls.length - 1].productCode, "DEEP_1");
  assert.equal(generateCalls[generateCalls.length - 1].cards.length, 7);
  assert.equal((await account(a.cookie)).deepCredits, 0);
  // Duplicate requestId replays without a second AI call or debit.
  const replay = await post(a.cookie, "/api/tarot/ai-interpretation", deepReq);
  assert.equal(replay.status, 200);
  assert.equal(generateCalls.length, before + 1);
  // Same requestId cannot be replayed as a different product.
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", { ...deepReq, productCode: "SINGLE_1", cards: four })).status, 409);
  // No ticket left.
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", { ...deepReq, requestId: crypto.randomUUID() })).status, 402);
  console.log("PASS: 7-card deep reading consumes DEEP_1 only; 4-card and deep entitlements do not mix; duplicate replay; AI rollback");

  // --- SINGLE_1 via Toss keeps working and cannot buy deep reading ---
  const singleConfirm = await post(a.cookie, "/api/toss/confirm", { paymentKey: "toss_single_1", orderId: singleOrder.orderId, amount: 2900 });
  assert.equal(singleConfirm.status, 200);
  assert.equal((await singleConfirm.json()).productCode, "SINGLE_1");
  assert.equal((await account(a.cookie)).credits, 1);
  assert.equal((await account(a.cookie)).deepCredits, 0);
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "심층 시도", cards: seven, productCode: "DEEP_1",
  })).status, 402); // SINGLE_1 ticket cannot pay for deep reading
  const singleRead = await post(a.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "4장 질문", cards: four, productCode: "SINGLE_1",
  });
  assert.equal(singleRead.status, 200);
  assert.equal((await singleRead.json()).interpretation, "SINGLE_응답");
  assert.equal(generateCalls[generateCalls.length - 1].productCode, "SINGLE_1");
  assert.equal((await account(a.cookie)).credits, 0);
  console.log("PASS: SINGLE_1 2,900원 flow unchanged; SINGLE_1 ticket cannot pay for DEEP_1");

  // --- PayPal deep USD 9.99 ---
  paypalProvider = true;
  const ppDeepOrder = await (await post(a.cookie, "/api/paypal/order", { productCode: "DEEP_1" })).json();
  assert.equal(ppDeepOrder.productCode, "DEEP_1");
  assert.equal(ppDeepOrder.amount, 9.99);
  assert.equal(ppDeepOrder.currency, "USD");
  assert.match(ppDeepOrder.orderName, /Deep/);
  const ppDeepPay = { paymentKey: "paypal_deep_1", orderId: ppDeepOrder.orderId, amount: 9.99, productCode: "DEEP_1" };
  assert.equal((await post(a.cookie, "/api/paypal/confirm", { ...ppDeepPay, productCode: "SINGLE_1", amount: 1.99 })).status, 400);
  assert.equal((await post(a.cookie, "/api/paypal/confirm", { ...ppDeepPay, amount: 1.99 })).status, 400);
  const ppDeepConfirm = await post(a.cookie, "/api/paypal/confirm", ppDeepPay);
  assert.equal(ppDeepConfirm.status, 200);
  assert.equal((await ppDeepConfirm.json()).deepCredits, 1);
  assert.equal((await account(a.cookie)).credits, 0);
  assert.equal((await account(a.cookie)).deepCredits, 1);
  const history = await (await fetch(`${base}/api/credits/history`, { headers: { Cookie: a.cookie } })).json();
  const ledger = history.find((row: any) => row.package_code === "DEEP_1" && row.payment_currency === "USD");
  assert.equal(ledger.payment_amount, 999);
  assert.equal(ledger.package_code, "DEEP_1");
  assert.equal((await post(a.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "심층 질문", cards: seven, productCode: "DEEP_1",
  })).status, 200);
  assert.equal((await account(a.cookie)).deepCredits, 0);

  // PayPal single USD 1.99 unchanged
  const ppOrder = await (await post(a.cookie, "/api/paypal/order", {})).json();
  assert.equal(ppOrder.productCode, "SINGLE_1");
  assert.equal(ppOrder.amount, 1.99);
  assert.equal((await post(a.cookie, "/api/paypal/confirm", { paymentKey: "paypal_single_1", orderId: ppOrder.orderId, amount: 1.99 })).status, 200);
  assert.equal((await account(a.cookie)).credits, 1);
  assert.equal(generateCalls[generateCalls.length - 1].productCode, "DEEP_1");
  console.log("PASS: PayPal DEEP_1 USD 9.99 / 999 cents, SINGLE_1 USD 1.99 unchanged, deep fulfillment");

  // --- Free daily four-card promo applies only to SINGLE_1 ---
  process.env.READING_PROMOTION_START_DATE = kstDay();
  const c = await newSession();
  assert.equal(c.body.freeReadingAvailable, true);
  assert.equal((await post(c.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "무료 심층?", cards: seven, productCode: "DEEP_1",
  })).status, 402); // no free deep reading
  const freeRead = await post(c.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "무료 4장", cards: four, productCode: "SINGLE_1",
  });
  assert.equal(freeRead.status, 200);
  assert.equal(fakePool.txns.filter(t => t.user_id.startsWith("guest_") && t.type === "free").length, 1);
  assert.equal((await post(c.cookie, "/api/tarot/ai-interpretation", {
    requestId: crypto.randomUUID(), userQuestion: "무료 4장 다시", cards: four, productCode: "SINGLE_1",
  })).status, 402);
  assert.equal((await account(c.cookie)).credits, 0);
  console.log("PASS: free daily promo is 4-card only and never unlocks deep reading");

  console.log("ALL DEEP READING INTEGRATION TESTS PASSED");
} finally {
  server.close();
}
