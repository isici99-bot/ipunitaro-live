// Run: npx tsx server/paid-reading.test.ts
// Isolated HTTP server; all payment/AI upstream calls mocked. Real dev DB transactions.
import express from "express";
import assert from "node:assert/strict";
import { registerPaidReading } from "./paid-reading";
import { pool } from "./db";

const app = express();
app.use(express.json());
registerPaidReading(app, async () => {
  aiCalls++;
  if (aiFail) throw new Error("AI failure");
  return "검증용 해석";
});
const server = app.listen(0, "127.0.0.1");
await new Promise<void>(resolve => server.once("listening", resolve));
const port = (server.address() as any).port;
const local = `http://127.0.0.1:${port}`;
const originalFetch = globalThis.fetch;
let confirms = 0, aiCalls = 0, aiFail = false, paymentFail = false;
let paypal = false, override: Record<string, unknown> = {}, recover = false;
// Isolated process only: never use real PayPal credentials for mocked approvals.
process.env.TOSS_PAYPAL_CLIENT_KEY = "test_gck_mock";
process.env.TOSS_PAYPAL_SECRET_KEY = "test_gsk_mock";
let lastPayment: any;
const users: string[] = [];
globalThis.fetch = async (input: any, init?: any) => {
  const url = String(input);
  if (url.startsWith("https://api.tosspayments.com/")) {
    if (recover && init?.method !== "POST") {
      return new Response(JSON.stringify(lastPayment), { status: 200 });
    }
    assert.equal(url, "https://api.tosspayments.com/v1/payments/confirm");
    confirms++;
    if (paymentFail) throw new Error("network failure");
    const body = JSON.parse(init.body);
    lastPayment = { ...body, totalAmount: body.amount, status: "DONE",
      ...(paypal ? { currency: "USD", mId: "ipunit6rik", easyPay: { provider: "PAYPAL" } } : {}), ...override };
    if (recover) return new Response("{}", { status: 409 });
    return new Response(JSON.stringify(lastPayment), { status: 200 });
  }
  if (url.startsWith("https://generativelanguage.googleapis.com/")) {
    aiCalls++;
    if (aiFail) return new Response("{}", { status: 503 });
    return new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: "검증용 해석" }] } }] }));
  }
  assert.ok(url.startsWith(local), "Unexpected external call blocked");
  return originalFetch(input, init);
};
async function session() {
  const r = await fetch(`${local}/api/reading/account`);
  assert.equal(r.status, 200);
  const cookie = r.headers.get("set-cookie")!.split(";")[0];
  users.push(`guest_${cookie.split("=")[1].split(".")[0]}`);
  return cookie;
}
async function post(cookie: string, path: string, body: any = {}) {
  return fetch(`${local}${path}`, { method: "POST", headers: { Cookie: cookie, "Content-Type": "application/json" }, body: JSON.stringify(body) });
}
try {
  const a = await session(), b = await session();
  const order = await (await post(a, "/api/toss/order")).json();
  assert.ok(order.orderId);
  const payment = { paymentKey: `test_internal_${Date.now()}`, orderId: order.orderId, amount: 2900 };
  assert.equal((await post(b, "/api/toss/confirm", payment)).status, 400);
  assert.equal((await post(a, "/api/toss/confirm", { ...payment, amount: 1 })).status, 400);
  assert.equal(confirms, 0);
  paymentFail = true;
  assert.equal((await post(a, "/api/toss/confirm", payment)).status, 503);
  paymentFail = false;
  const replies = await Promise.all([post(a, "/api/toss/confirm", payment), post(a, "/api/toss/confirm", payment)]);
  assert.deepEqual(replies.map(r => r.status), [200, 200]);
  assert.equal(confirms, 2); // one failed attempt, one approved attempt
  const getAccount = async (cookie: string) => (await fetch(`${local}/api/reading/account`, { headers: { Cookie: cookie } })).json();
  assert.equal((await getAccount(a)).credits, 1);
  assert.equal((await getAccount(b)).credits, 0);
  assert.equal((await post(a, "/api/credits/charge", { amount: 999 })).status, 410);
  const reading = { requestId: crypto.randomUUID(), userQuestion: "검증 질문",
    cards: Array.from({ length: 4 }, () => ({ name: "The Fool", nameKo: "바보", uprightMeaning: "시작", keywords: ["시작"] })) };
  aiFail = true;
  assert.equal((await post(a, "/api/tarot/ai-interpretation", reading)).status, 503);
  assert.equal((await getAccount(a)).credits, 1);
  aiFail = false;
  const readings = await Promise.all([post(a, "/api/tarot/ai-interpretation", reading), post(a, "/api/tarot/ai-interpretation", reading)]);
  assert.deepEqual(readings.map(r => r.status), [200, 200]);
  assert.equal(aiCalls, 2);
  assert.equal((await getAccount(a)).credits, 0);
  assert.equal((await post(b, "/api/tarot/ai-interpretation", { ...reading, requestId: crypto.randomUUID() })).status, 200);
  assert.equal((await post(b, "/api/tarot/ai-interpretation", { ...reading, requestId: crypto.randomUUID() })).status, 402);
  console.log("PASS: buyer isolation, tampering rejection, duplicate approval, payment retry, AI rollback, duplicate reading, free daily limit");
  paypal = true;
  const foreignOrder = await (await post(a, "/api/paypal/order", { amount: 0.01, currency: "KRW" })).json();
  assert.equal(foreignOrder.amount, 1.99);
  assert.equal(foreignOrder.currency, "USD");
  assert.equal(foreignOrder.variantKey, "ipuni-paypal");
  assert.equal(foreignOrder.secretKey, undefined);
  const foreignPayment = { paymentKey: `test_paypal_${Date.now()}`, orderId: foreignOrder.orderId, amount: 1.99 };
  for (const bad of [0, 1, 199, 1900, "1.99"]) {
    assert.equal((await post(a, "/api/paypal/confirm", { ...foreignPayment, amount: bad })).status, 400);
  }
  assert.equal((await post(b, "/api/paypal/confirm", foreignPayment)).status, 400);
  assert.equal((await post(a, "/api/toss/confirm", { ...foreignPayment, amount: 2900 })).status, 400);
  assert.equal((await post(a, "/api/paypal/confirm", { ...payment, amount: 1.99 })).status, 400);
  for (const invalid of [
    { totalAmount: 1 }, { currency: "KRW" }, { mId: "wrong" },
    { status: "IN_PROGRESS" }, { easyPay: { provider: "ALIPAY" } },
    { paymentKey: "wrong" }, { orderId: "wrong" },
  ]) {
    override = invalid;
    assert.equal((await post(a, "/api/paypal/confirm", foreignPayment)).status, 503);
    assert.equal((await getAccount(a)).credits, 0);
  }
  override = {};
  paymentFail = true;
  assert.equal((await post(a, "/api/paypal/confirm", foreignPayment)).status, 503);
  paymentFail = false;
  recover = true;
  const foreignReplies = await Promise.all([
    post(a, "/api/paypal/confirm", foreignPayment), post(a, "/api/paypal/confirm", foreignPayment),
  ]);
  assert.deepEqual(foreignReplies.map(r => r.status), [200, 200]);
  assert.equal((await getAccount(a)).credits, 1);
  const ledger = await pool.query("SELECT payment_amount,payment_currency FROM credit_transactions WHERE payment_id=$1", [foreignPayment.paymentKey]);
  assert.equal(ledger.rowCount, 1);
  assert.deepEqual(ledger.rows[0], { payment_amount: 199, payment_currency: "USD" });
  const another = await (await post(a, "/api/paypal/order")).json();
  assert.equal((await post(a, "/api/paypal/confirm", { ...foreignPayment, orderId: another.orderId })).status, 503);
  aiFail = true;
  const foreignReading = { ...reading, requestId: crypto.randomUUID() };
  assert.equal((await post(a, "/api/tarot/ai-interpretation", foreignReading)).status, 503);
  assert.equal((await getAccount(a)).credits, 1);
  aiFail = false;
  assert.equal((await post(a, "/api/tarot/ai-interpretation", foreignReading)).status, 200);
  assert.equal((await post(a, "/api/tarot/ai-interpretation", foreignReading)).status, 200);
  assert.equal((await getAccount(a)).credits, 0);
  console.log("PASS: PayPal fixed USD price, domestic separation, ownership, amount/currency/MID/provider/status validation, recovery, concurrent idempotency, USD cents storage, same reading fulfillment and AI rollback");

  // ---- DEEP_1 (9,900원 / USD 9.99, 7-card deep reading) ----
  const deepOrder = await (await post(a, "/api/toss/order", { productCode: "DEEP_1" })).json();
  assert.equal(deepOrder.productCode, "DEEP_1");
  assert.equal(deepOrder.amount, 9900);
  assert.match(deepOrder.orderName, /심층/);
  const deepPayment = { paymentKey: `test_deep_${Date.now()}`, orderId: deepOrder.orderId, amount: 9900, productCode: "DEEP_1" };
  // A deep order cannot be confirmed as the 2,900원 product, and a 4-card order cannot be confirmed as DEEP_1.
  assert.equal((await post(a, "/api/toss/confirm", { ...deepPayment, productCode: "SINGLE_1", amount: 2900 })).status, 400);
  assert.equal((await post(a, "/api/toss/confirm", { ...deepPayment, amount: 2900 })).status, 400);
  const singleOrder2 = await (await post(a, "/api/toss/order", {})).json();
  assert.equal((await post(a, "/api/toss/confirm", { paymentKey: `test_deep_swap_${Date.now()}`, orderId: singleOrder2.orderId, amount: 9900, productCode: "DEEP_1" })).status, 400);
  assert.equal((await post(a, "/api/toss/confirm", deepPayment)).status, 200);
  const deepAccount = await getAccount(a);
  assert.equal(deepAccount.credits, 0);
  assert.equal(deepAccount.deepCredits, 1);
  const deepCards = Array.from({ length: 7 }, (_, i) => ({ name: `Card ${i}`, nameKo: `카드${i}`, uprightMeaning: "의미", keywords: ["키워드"] }));
  const fourCards = deepCards.slice(0, 4);
  const deepReading = { requestId: crypto.randomUUID(), userQuestion: "심층 질문", cards: deepCards, productCode: "DEEP_1" };
  // Card count must match the product, and a DEEP_1 ticket cannot pay for a 4-card reading.
  assert.equal((await post(a, "/api/tarot/ai-interpretation", { ...deepReading, cards: fourCards })).status, 400);
  assert.equal((await post(a, "/api/tarot/ai-interpretation", { ...reading, requestId: crypto.randomUUID() })).status, 402);
  aiFail = true;
  assert.equal((await post(a, "/api/tarot/ai-interpretation", deepReading)).status, 503);
  assert.equal((await getAccount(a)).deepCredits, 1);
  aiFail = false;
  const deepReplies = await Promise.all([
    post(a, "/api/tarot/ai-interpretation", deepReading), post(a, "/api/tarot/ai-interpretation", deepReading),
  ]);
  assert.deepEqual(deepReplies.map(r => r.status), [200, 200]);
  assert.equal((await deepReplies[0].json()).productCode, "DEEP_1");
  assert.equal((await getAccount(a)).deepCredits, 0);
  assert.equal((await post(a, "/api/tarot/ai-interpretation", { ...deepReading, requestId: crypto.randomUUID() })).status, 402);
  // The same requestId cannot be replayed as a different product.
  assert.equal((await post(a, "/api/tarot/ai-interpretation", { ...deepReading, productCode: "SINGLE_1", cards: fourCards })).status, 409);
  console.log("PASS: DEEP_1 Toss price/product binding, entitlement separation, 7-card validation, duplicate replay, AI rollback");

  const deepPaypalOrder = await (await post(a, "/api/paypal/order", { productCode: "DEEP_1" })).json();
  assert.equal(deepPaypalOrder.productCode, "DEEP_1");
  assert.equal(deepPaypalOrder.amount, 9.99);
  assert.equal(deepPaypalOrder.currency, "USD");
  const deepPaypalPayment = { paymentKey: `test_paypal_deep_${Date.now()}`, orderId: deepPaypalOrder.orderId, amount: 9.99, productCode: "DEEP_1" };
  assert.equal((await post(a, "/api/paypal/confirm", { ...deepPaypalPayment, productCode: "SINGLE_1", amount: 1.99 })).status, 400);
  assert.equal((await post(a, "/api/paypal/confirm", { ...deepPaypalPayment, amount: 1.99 })).status, 400);
  assert.equal((await post(a, "/api/paypal/confirm", deepPaypalPayment)).status, 200);
  const deepLedger = await pool.query("SELECT payment_amount,payment_currency,package_code FROM credit_transactions WHERE payment_id=$1", [deepPaypalPayment.paymentKey]);
  assert.equal(deepLedger.rowCount, 1);
  assert.deepEqual(deepLedger.rows[0], { payment_amount: 999, payment_currency: "USD", package_code: "DEEP_1" });
  assert.equal((await getAccount(a)).deepCredits, 1);
  assert.equal((await post(a, "/api/tarot/ai-interpretation", { ...deepReading, requestId: crypto.randomUUID() })).status, 200);
  assert.equal((await getAccount(a)).deepCredits, 0);
  console.log("PASS: DEEP_1 PayPal USD 9.99 price binding, USD 999 cents ledger, deep entitlement and 7-card fulfillment");
} finally {
  globalThis.fetch = originalFetch;
  for (const user of users) {
    await pool.query("DELETE FROM credit_transactions WHERE user_id=$1", [user]);
    await pool.query("DELETE FROM tarot_readings WHERE user_id=$1", [user]);
    await pool.query("DELETE FROM users WHERE id=$1", [user]);
  }
  server.close();
  await pool.end();
}
