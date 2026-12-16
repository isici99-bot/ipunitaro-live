// Offline route tests: imports of DB and AI are replaced before execution.
// No server startup, network, customer data, credentials or real payment.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { build } from "esbuild";

const env = {
  SESSION_SECRET: "offline-signing-fixture", NODE_ENV: "test",
  TOSS_SECRET_KEY: "test_sk_offline", VITE_TOSS_CLIENT_KEY: "test_ck_offline",
  GEMINI_API_KEY: "offline-unused",
};
globalThis.__promotionEnv = env;
let state = { users: [], tx: [], readings: [] };
const rows = values => ({ rows: values, rowCount: values.length });
function query(sql, p = [], target = state) {
  if (sql.startsWith("INSERT INTO users")) {
    if (!target.users.includes(p[0])) target.users.push(p[0]);
    return rows([]);
  }
  if (sql.includes("count(*) FILTER")) {
    const code = p[1] || "SINGLE_1";
    const tx = target.tx.filter(t => t.user === p[0]);
    const isCharge = t => t.type === "charge" &&
      (t.package_code === code || (code === "SINGLE_1" && (!t.package_code || !["SINGLE_1", "DEEP_1"].includes(t.package_code))));
    const isUsage = t => t.type === "usage" &&
      (t.package_code === code || (code === "SINGLE_1" && !t.package_code));
    return rows([{ purchased: tx.filter(isCharge).length,
      expired: tx.filter(t => isCharge(t) && t.expired).length,
      used: tx.filter(isUsage).length }]);
  }
  if (sql.startsWith("SELECT 1 FROM credit_transactions")) {
    return rows(target.tx.filter(t => t.user === p[0] && t.type === "free" && t.description === p[1]).slice(0, 1));
  }
  if (sql.startsWith("SELECT id FROM users") || sql.includes("pg_advisory_xact_lock")) return rows([]);
  if (sql.startsWith("SELECT r.id,r.interpretation")) {
    const tx = target.tx.find(t => t.user === p[0] && t.payment === p[1]);
    return rows(tx ? target.readings.filter(r => r.id === tx.reading)
      .map(r => ({ ...r, package_code: tx.package_code })) : []);
  }
  if (sql.startsWith("SELECT user_id")) {
    return rows(target.tx.filter(t => t.payment === p[0]).map(t => ({ user_id: t.user, package_code: t.package_code })));
  }
  if (sql.startsWith("INSERT INTO tarot_readings")) {
    const r = { id: target.readings.length + 1, user: p[0], interpretation: p[2] };
    target.readings.push(r);
    return rows([r]);
  }
  if (sql.includes("INSERT INTO credit_transactions")) {
    if (sql.includes("'usage'")) target.tx.push({ user: p[0], type: "usage", balance: p[1], description: p[2], package_code: p[3], reading: p[4], payment: p[5] });
    else if (sql.includes("'free'")) target.tx.push({ user: p[0], type: "free", balance: p[1], description: p[2], package_code: p[3], reading: p[4], payment: p[5] });
    else if (sql.includes("'charge'")) target.tx.push({ user: p[0], type: "charge", balance: p[1], description: p[2], package_code: p[3], payment: p[4], payment_amount: p[5] });
    else throw new Error("Unexpected transaction");
    return rows([]);
  }
  if (sql.startsWith("UPDATE users SET credits=")) return rows([]);
  if (sql.startsWith("SELECT type, amount,")) return rows(target.tx.filter(t => t.user === p[0]));
  throw new Error(`Unmocked SQL: ${sql}`);
}
globalThis.__promotionPool = {
  query: async (...args) => query(...args),
  connect: async () => {
    let transaction;
    return { release() {}, async query(sql, p) {
      if (sql === "BEGIN") { transaction = structuredClone(state); return rows([]); }
      if (sql === "COMMIT") { state = transaction; return rows([]); }
      if (sql === "ROLLBACK") { transaction = undefined; return rows([]); }
      return query(sql, p, transaction);
    } };
  },
};
const importBundle = async (entry, mock = false) => {
  const output = await build({
    entryPoints: [entry], bundle: true, platform: "node", format: "esm", write: false,
    define: mock ? { "process.env": "globalThis.__promotionEnv" } : {},
    plugins: mock ? [{
      name: "deny-real-dependencies",
      setup(b) {
        b.onResolve({ filter: /^\.\/(db|openai-tarot)$/ }, a => ({ path: a.path, namespace: "fixture" }));
        b.onLoad({ filter: /.*/, namespace: "fixture" }, a => ({ loader: "js", contents:
          a.path.endsWith("/db") ? "export const pool = globalThis.__promotionPool;" :
          "export async function generateTarotInterpretation(){throw new Error('Real AI forbidden')}" }));
      },
    }] : [],
  });
  return import(`data:text/javascript;base64,${Buffer.from(output.outputFiles[0].text).toString("base64")}`);
};
const originalFetch = globalThis.fetch, originalNow = Date.now;
let time = Date.parse("2030-01-01T00:00:00+09:00");
Date.now = () => time;
globalThis.fetch = async () => { throw new Error("Network forbidden"); };
try {
  const { readingPromotion } = await importBundle("server/reading-promotion.ts", true);
  const start = time, end = start + 15 * 86400000;
  for (const invalid of [undefined, "", "2030-02-30", "2030-13-01", "1/1/2030", "2030-1-1"]) {
    assert.equal(readingPromotion(start, invalid).active, false);
  }
  for (const [now, active] of [[start - 1, false], [start, true], [end - 1, true], [end, false]]) {
    assert.equal(readingPromotion(now, "2030-01-01").active, active);
  }
  const { registerPaidReading } = await importBundle("server/paid-reading.ts", true);
  const handlers = new Map();
  const app = {};
  for (const method of ["get", "post"]) app[method] = (paths, fn) => {
    for (const path of Array.isArray(paths) ? paths : [paths]) handlers.set(`${method}:${path}`, fn);
  };
  let aiCalls = 0, aiFails = false, hold;
  registerPaidReading(app, async () => {
    aiCalls++;
    if (hold) await hold;
    if (aiFails) throw new Error("Mock AI failure");
    return "Mock interpretation";
  });
  async function request(method, path, cookie = "", body = {}) {
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; },
      cookie(k, v) { this.cookieValue = `${k}=${v}`; },
      status(code) { this.statusCode = code; return this; }, json(value) { this.body = value; return this; } };
    await handlers.get(`${method}:${path}`)({ body, headers: { cookie }, method: method.toUpperCase(),
      get: () => "offline.test" }, res);
    return res;
  }
  const account = cookie => request("get", "/api/reading/account", cookie);
  const identity = cookie => `guest_${cookie.split("=")[1].split(".")[0]}`;
  const create = async () => (await account()).cookieValue;
  const reading = (cookie, id = randomUUID()) => request("post", "/api/tarot/ai-interpretation", cookie,
    { requestId: id, cards: [{}, {}, {}, {}], userQuestion: "", situation: "career", language: "ko" });
  const charge = cookie => state.tx.push({ user: identity(cookie), type: "charge", package_code: "SINGLE_1", payment: randomUUID() });
  const a = await create();
  assert.equal((await account(a)).body.freeReadingAvailable, false);
  assert.equal((await reading(a)).statusCode, 402);
  assert.equal(aiCalls, 0);
  env.READING_PROMOTION_START_DATE = "2030-01-01";
  charge(a);
  const id = randomUUID();
  assert.equal((await reading(a, id)).statusCode, 200);
  assert.equal((await account(a)).body.credits, 1, "Free must preserve purchased ticket");
  assert.equal((await account(a)).body.dailyReadingsUsed, 1);
  assert.equal(state.tx.find(t => t.type === "free").balance, 1);
  const calls = aiCalls;
  assert.equal((await reading(a, id)).statusCode, 200);
  assert.equal(aiCalls, calls, "Refresh/replay must not call AI");
  assert.equal((await reading(a)).statusCode, 200);
  assert.equal((await account(a)).body.credits, 0);
  assert.equal((await reading(a)).statusCode, 402);
  time += 86400000;
  assert.equal((await account(a)).body.freeReadingAvailable, true, "KST midnight reset");
  const b = await create();
  aiFails = true;
  assert.equal((await reading(b)).statusCode, 503);
  assert.equal((await account(b)).body.dailyReadingsUsed, 0);
  aiFails = false;
  let release;
  hold = new Promise(r => { release = r; });
  const simultaneousId = randomUUID();
  const first = reading(b, simultaneousId);
  await new Promise(r => setImmediate(r));
  assert.equal((await reading(b, simultaneousId)).statusCode, 429);
  assert.equal((await reading(b)).statusCode, 429);
  release(); await first; hold = undefined;
  const afterConcurrent = aiCalls;
  assert.equal((await reading(b, simultaneousId)).statusCode, 200);
  assert.equal(aiCalls, afterConcurrent);
  time = end;
  assert.equal((await account(a)).body.freeReadingAvailable, false);
  assert.equal((await reading(a)).statusCode, 402);
  charge(a); aiFails = true;
  assert.equal((await reading(a)).statusCode, 503);
  assert.equal((await account(a)).body.credits, 1, "AI failure preserves paid ticket");
  aiFails = false;
  assert.equal((await reading(a)).statusCode, 200);
  assert.equal((await account(a)).body.credits, 0);
  // Old results remain retrievable after the promotion without payment.
  assert.equal((await reading(a, id)).statusCode, 200);
  const c = await create(); charge(c); aiFails = true;
  for (let i = 0; i < 5; i++) assert.equal((await reading(c)).statusCode, 503);
  const callsBeforeLimit = aiCalls;
  assert.equal((await reading(c)).statusCode, 429);
  assert.equal(aiCalls, callsBeforeLimit);
  assert.equal((await account(c)).body.credits, 1);
  time += 60001; aiFails = false;
  assert.equal((await reading(c)).statusCode, 200);
  // Existing domestic approval logic, with strictly local provider replies.
  const buyer = await create();
  const order = (await request("post", "/api/toss/order", buyer)).body;
  assert.equal(order.amount, 2900);
  const payment = { paymentKey: "offline-payment", orderId: order.orderId, amount: 2900 };
  assert.equal((await request("post", "/api/toss/confirm", buyer, { ...payment, amount: 1 })).statusCode, 400);
  let paymentCalls = 0, approved = false;
  globalThis.fetch = async url => {
    assert.match(String(url), /^https:\/\/api\.tosspayments\.com\/v1\/payments\//);
    paymentCalls++;
    return { ok: approved, json: async () => approved ?
      { status: "DONE", orderId: payment.orderId, paymentKey: payment.paymentKey, totalAmount: 2900 } :
      { status: "ABORTED" } };
  };
  assert.equal((await request("post", "/api/toss/confirm", buyer, payment)).statusCode, 503);
  assert.equal((await account(buyer)).body.credits, 0);
  approved = true;
  assert.equal((await request("post", "/api/toss/confirm", buyer, payment)).statusCode, 200);
  const paidCalls = paymentCalls;
  assert.equal((await request("post", "/api/toss/confirm", buyer, payment)).body.idempotent, true);
  assert.equal(paymentCalls, paidCalls);
  assert.equal((await account(buyer)).body.credits, 1);
  assert.equal((await request("post", "/api/toss/confirm", a, payment)).statusCode, 400);
  const copy = await importBundle("client/src/lib/reading-ui-copy.ts");
  for (const lang of ["ko", "en", "ja", "zh"]) {
    const c = copy.READING_UI_COPY[lang];
    const fixture = { credits: 2, freeReadingAvailable: true, promotion: readingPromotion(start, "2030-01-01") };
    const text = copy.readingPolicyText(lang, fixture, start);
    for (const part of [c.campaign, c.available, c.daily, c.period]) assert.ok(text.includes(part));
    assert.ok(!copy.readingPolicyText(lang, fixture, end).includes(c.available));
    assert.ok(copy.readingPolicyText(lang, { ...fixture, freeReadingAvailable: false }, start).includes(c.used));
    assert.ok(!copy.readingPolicyText(lang, { ...fixture, promotion: readingPromotion(start, "") }, start).includes(c.campaign));
  }
  assert.ok(!readFileSync("server/routes.ts", "utf8").includes('app.post("/api/tarot/ai-interpretation"'));
  console.log("PASS: unset/invalid/start/end KST boundaries; 15 site-wide days; daily reset");
  console.log("PASS: anonymous newcomer denied outside campaign; free-before-paid; purchased tickets preserved");
  console.log("PASS: duplicate click/concurrent request rejection; saved replay no AI or debit; AI failure rollback");
  console.log("PASS: rate limit and cooldown; paid-after-expiry; existing result replay after expiry");
  console.log("PASS: mock Toss failure, amount/owner checks, success and idempotent confirmation");
  console.log("PASS: four-language policy dates/states; legacy unguarded route removed");
  console.log("ISOLATION: DB import replaced; AI import replaced; fetch never forwards; no real keys loaded");
} finally {
  globalThis.fetch = originalFetch; Date.now = originalNow;
  delete globalThis.__promotionPool; delete globalThis.__promotionEnv;
}
