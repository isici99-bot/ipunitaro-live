// Offline only: no app startup, DB imports, HTTP, AI, or environment inspection.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { EventEmitter } from "node:events";
import { build } from "esbuild";

async function load(entry) {
  const result = await build({ entryPoints: [entry], bundle: true, write: false, platform: "node", format: "esm" });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
}
const { createPrivateLogger } = await load("shared/private-logger.ts");
const { requestLogging, requestErrorLogging, diagnosticPath } = await load("server/request-logging.ts");
const secret = "PRIVATE_FIXTURE_QUESTION_RESULT_KEY_COOKIE_EMAIL";
const payload = { userQuestion: secret, situation: secret, interpretation: secret,
  paymentKey: secret, cookie: secret, apiKey: secret, email: secret };
const lines = [];
const original = globalThis.console;
try {
  globalThis.console = {
    ...original,
    log: (...args) => lines.push(args.join(" ")),
    warn: (...args) => lines.push(args.join(" ")),
    error: (...args) => lines.push(args.join(" ")),
  };
  for (const scope of ["payments", "storage", "reading", "browser"]) {
    const logger = createPrivateLogger(scope);
    const hostile = { toJSON() { throw Error("must not serialize"); },
      toString() { throw Error("must not stringify"); } };
    for (const level of ["log", "warn", "error"]) {
      logger[level](secret, payload, new Error(secret), hostile);
    }
  }
} finally { globalThis.console = original; }
assert.equal(lines.length, 12);
assert(lines.every(line => /^\[(payments|storage|reading|browser)\] (diagnostic|warning|error)$/.test(line)));

for (const path of ["/api/reading/interpret", "/api/toss/confirm", "/api/paypal/confirm", "/api/client-error"]) {
  const req = { method: "POST", path, route: { path }, body: payload,
    originalUrl: `${path}?paymentKey=${secret}`, headers: { cookie: secret, authorization: secret } };
  const res = new EventEmitter();
  res.statusCode = 200;
  res.json = value => value;
  const json = res.json;
  let next = 0;
  requestLogging(line => lines.push(line))(req, res, () => next++);
  assert.equal(next, 1);
  assert.equal(res.json, json, "must not intercept response body");
  assert.deepEqual(res.json(payload), payload);
  res.emit("finish");
  assert.match(lines.at(-1), new RegExp(`^POST ${path} 200 in \\d+ms$`));
}
assert.equal(diagnosticPath("/api/orders/:orderId"), "/api/orders/:redacted");
assert.equal(diagnosticPath(undefined), "[unmatched]");
assert.equal(diagnosticPath(`/success?paymentKey=${secret}`), "[unmatched]");
const unknown = new EventEmitter(); unknown.statusCode = 404;
requestLogging(line => lines.push(line))({ method: "GET", path: `/api/${secret}` }, unknown, () => {});
unknown.emit("finish");
assert.match(lines.at(-1), /GET \[unmatched\] 404/);

let body, status, ended = false;
const res = { headersSent: false, status(value) { status = value; return this; },
  json(value) { body = value; }, end() { ended = true; } };
const req = { method: "POST", route: { path: "/api/reading/interpret" } };
requestErrorLogging(line => lines.push(line))({ status: 502, message: secret, stack: secret }, req, res, () => assert.fail());
assert.equal(status, 502);
assert.equal(body.message, secret, "existing response contract unchanged");
res.headersSent = true;
requestErrorLogging(line => lines.push(line))(new Error(secret), req, res, () => assert.fail());
assert(ended);
assert(!lines.join("\n").includes(secret));

// Legacy browser error payload cannot be transmitted or logged.
const boundary = readFileSync("client/src/components/ErrorBoundary.tsx", "utf8");
const report = boundary.split("body: JSON.stringify(")[1].split("}),")[0];
assert.match(report, /type: "render_error"/);
assert(!/error\.|errorInfo\.|location|navigator/.test(report));
const routes = readFileSync("server/routes.ts", "utf8");
const receiver = routes.split("export function registerClientErrorRoute")[1].split("// KakaoPay 콜백")[0];
assert(!/req\.body|JSON\.stringify/.test(receiver), "discard untrusted old client reports");
for (const file of ["server/routes.ts", "server/storage.ts", "server/openai-tarot.ts",
  "client/src/main.tsx", "client/src/components/ErrorBoundary.tsx",
  ...["toss-checkout", "checkout", "kakaopay-checkout", "kakaopay-success", "payment-success",
    "subscription-success", "subscription-page"].map(f => `client/src/pages/${f}.tsx`),
  "client/src/hooks/useLanguage.ts"]) {
  assert.match(readFileSync(file, "utf8"), /const console = createPrivateLogger\(/, file);
}
console.log("PASS: 12 payload-blind log cases; response unchanged; metadata-only request logs; unknown/dynamic paths; error handling; browser reports; legacy logging guards. No external calls.");
