import type { RequestHandler } from "express";

const sourceHosts = new Set(["ipunitarot.com", "www.ipunitarot.com", "www.ipunitaro.com"]);
const excludedPath = /^\/(?:api|webhooks?|auth|oauth|login|logout|signin|signout|sign-in|sign-out|callback|callbacks|toss|kakaopay|paypal|stripe|payment|payments|checkout|global-checkout|subscription|\.well-known|verify|verification|domain-verification|acme-challenge|assets)(?:[\/_.-]|$)/i;
const verificationFile = /^\/(?:google|naver|bing|BingSiteAuth|yandex|facebook)[^/]*\.(?:html|xml|txt)$/i;
const callbackParameters = /^(?:paymentKey|orderId|pg_token|PayerID|token|code|state|authResultCode|authResultMsg)$/i;

/** Only browser page navigation changes origin. Never trust X-Forwarded-Host. */
export const canonicalDomainRedirect: RequestHandler = (req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const host = (req.headers.host || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (!sourceHosts.has(host)) return next();
  const original = req.originalUrl;
  if (!original.startsWith("/") || /[\r\n]/.test(original)) return next();
  let path: string;
  try {
    path = decodeURIComponent(original.split("?")[0]).replace(/\/+/g, "/");
  } catch { return next(); }
  if (excludedPath.test(path) || verificationFile.test(path)) return next();
  const query = new URLSearchParams(original.split("?").slice(1).join("?"));
  if (Array.from(query.keys()).some(key => callbackParameters.test(key))) return next();
  // Concatenation deliberately preserves the original path/query bytes and fixes the origin.
  res.status(301).setHeader("Location", `https://ipunitaro.com${original}`);
  res.end();
};
