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
const users: string[] = [];
globalThis.fetch = async (input: any, init?: any) => {
  const url = String(input);
  if (url.startsWith("https://api.tosspayments.com/")) {
    assert.equal(url, "https://api.tosspayments.com/v1/payments/confirm");
    confirms++;
    if (paymentFail) throw new Error("network failure");
    const body = JSON.parse(init.body);
    return new Response(JSON.stringify({ ...body, totalAmount: body.amount, status: "DONE" }), { status: 200 });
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
  const payment = { paymentKey: `test_internal_${Date.now()}`, orderId: order.orderId, amount: 1900 };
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
