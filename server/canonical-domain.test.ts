import assert from "node:assert/strict";
import { request } from "node:http";
import express from "express";
import { canonicalDomainRedirect } from "./canonical-domain";

const app = express();
app.use(canonicalDomainRedirect);
app.use((_req, res) => res.status(204).end());
const server = app.listen(0, "127.0.0.1");
await new Promise<void>(resolve => server.once("listening", resolve));
const port = (server.address() as any).port;
let checked = 0;
function call(host: string, path = "/", method = "GET", forwarded?: string) {
  return new Promise<{ status: number; location?: string }>((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port, path, method,
      headers: { Host: host, ...(forwarded ? { "X-Forwarded-Host": forwarded } : {}) } },
    res => { res.resume(); res.on("end", () => resolve({ status: res.statusCode!, location: res.headers.location })); });
    req.on("error", reject);
    req.end();
  });
}
try {
  for (const host of ["ipunitarot.com", "www.ipunitarot.com", "IPUNITAROT.COM:443", "www.ipunitaro.com", "WWW.IPUNITARO.COM:443"]) {
    for (const method of ["GET", "HEAD"]) {
      for (const path of ["/", "/refund-policy?utm_source=test&a=1&a=2", "/cards/%ED%83%80%EB%A1%9C?q=a%2Bb&empty="]) {
        const r = await call(host, path, method);
        assert.equal(r.status, 301);
        assert.equal(r.location, `https://ipunitaro.com${path}`);
        assert.equal((await call("ipunitaro.com", path, method)).status, 204, "no redirect loop");
        checked++;
      }
    }
  }
  for (const path of ["/api/toss/confirm", "/api", "/webhooks/toss", "/.well-known/acme-challenge/a",
    "/.well-known/pki-validation/a", "/google123abc.html", "/naver123.html", "/BingSiteAuth.xml",
    "/toss-checkout", "/toss/success?paymentKey=x", "/kakaopay/success", "/paypal/callback",
    "/payment-success", "/global-checkout", "/auth/callback", "/login", "/callback", "/subscription-success",
    "/?code=x&state=y", "/?paymentKey=x&orderId=y", "/%61pi/toss/confirm", "/assets/main.js"]) {
    const r = await call("ipunitarot.com", path);
    assert.equal(r.status, 204, path);
    assert.equal(r.location, undefined);
    checked++;
  }
  for (const method of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS"]) {
    assert.equal((await call("ipunitarot.com", "/?x=1", method)).status, 204); checked++;
  }
  for (const host of ["ipunitaro.com", "localhost:5000", "ipunitarot.com.evil.example", "www.ipunitaro.com.evil.example"]) {
    assert.equal((await call(host, "/", "GET", "ipunitarot.com")).status, 204); checked++;
  }
  console.log(`PASS: ${checked} cases; exact path/query, 301 GET/HEAD, no loop, method/endpoint exclusions, host isolation.`);
} finally { server.close(); }
