import { buildSync } from "esbuild";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const source = readFileSync("client/src/lib/analytics.ts", "utf8");
function fixture({ prod = false, reviewed = true, host = "ipunitaro.com" } = {}) {
  const storage = () => {
    const map = new Map();
    return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };
  };
  const listeners = {};
  const scripts = [];
  const window = {
    addEventListener: (k, fn) => { listeners[k] = fn; },
    dispatchEvent: event => { listeners[event.type]?.(event); },
  };
  const context = {
    module: { exports: {} }, window, localStorage: storage(), sessionStorage: storage(),
    location: { pathname: "/", hostname: host, search: "?utm_source=naver&utm_campaign=launch_test&utm_term=private-question&paymentKey=secret&email=private@example.com" },
    document: { cookie: "", createElement: () => ({}), getElementById: () => scripts[0],
      head: { appendChild: script => scripts.push(script) } },
    URL, URLSearchParams, Event, Date, console,
  };
  const code = buildSync({
    stdin: { contents: reviewed ? source : source.replace("GA_STREAM_PRIVACY_REVIEWED = true", "GA_STREAM_PRIVACY_REVIEWED = false"), loader: "ts" },
    bundle: true, write: false, format: "cjs", define: { "import.meta.env.PROD": String(prod) },
  }).outputFiles[0].text;
  vm.runInNewContext(code, context);
  return { ...context, api: context.module.exports, scripts,
    events: () => (window.dataLayer || []).map(v => Array.from(v)).filter(v => v[0] === "event") };
}
for (const lang of ["ko", "en", "ja", "zh"]) {
  const f = fixture();
  f.api.trackAnalyticsPage("/", lang);
  f.api.trackAnalyticsAction("purchase_click", lang);
  assert.equal(f.window.dataLayer, undefined);
  f.api.setAnalyticsConsent("denied");
  f.api.trackAnalyticsPage("/", lang);
  assert.equal(f.window.dataLayer, undefined);
  f.api.setAnalyticsConsent("granted");
  f.api.trackAnalyticsPage("/", lang);
  f.api.trackAnalyticsPage("/", lang);
  assert.equal(f.events().length, 1);
  f.api.trackAnalyticsAction("purchase_click", lang);
  f.api.trackAnalyticsAction("purchase_click", lang);
  assert.equal(f.events().filter(e => e[1] === "purchase_click").length, 1);
  assert.equal(f.events()[1][2].currency, lang === "ko" ? "KRW" : "USD");
  f.location.pathname = "/daily-fortune";
  f.api.trackAnalyticsPage("/daily-fortune", lang);
  f.api.trackAnalyticsAction("free_reading_start", lang);
  f.api.trackAnalyticsAction("free_reading_complete", lang);
  f.api.trackAnalyticsAction("free_reading_complete", lang);
  assert.equal(f.events().filter(e => e[1] === "free_reading_complete").length, 1);
  f.api.trackAnalyticsPage("/kakaopay-checkout", lang);
  f.api.trackAnalyticsPage("/toss-checkout", lang);
  assert.equal(f.events().filter(e => e[1] === "begin_checkout").length, 1);
  f.api.trackAnalyticsPage("/global-checkout", lang);
  assert.equal(f.events().at(-1)[2].value, 1.99);
  const captured = JSON.stringify(f.window.dataLayer);
  for (const forbidden of ["secret", "private", "email", "paymentKey", "utm_term"]) assert(!captured.includes(forbidden));
  assert(captured.includes("utm_source=naver"));
  assert(!f.events().some(e => e[1] === "purchase"));
  assert.equal(f.scripts.length, 0);
  f.api.setAnalyticsConsent("denied");
  f.api.trackAnalyticsAction("purchase_click", lang);
  assert.equal(f.events().length, 0);
  assert.equal(f.window["ga-disable-G-QX2NFWHQY5"], true);
  f.api.setAnalyticsConsent("granted");
  f.location.pathname = "/";
  f.api.trackAnalyticsPage("/", lang);
  assert.equal(f.events().length, 1);
}
// A release build must stay silent while the review flag is still off.
const locked = fixture({ prod: true, reviewed: false });
locked.api.setAnalyticsConsent("granted");
locked.api.trackAnalyticsPage("/", "ko");
assert.equal(locked.scripts.length, 0);
// Validate the future reviewed production branch without loading any network resources.
const live = fixture({ prod: true, reviewed: true });
live.api.trackAnalyticsPage("/", "ko");
assert.equal(live.scripts.length, 0);
live.api.setAnalyticsConsent("granted");
live.api.trackAnalyticsPage("/", "ko");
live.api.trackAnalyticsPage("/", "ko");
assert.equal(live.scripts.length, 1);
const config = Array.from(live.window.dataLayer[2])[2];
assert.equal(config.send_page_view, false);
assert.equal(config.page_referrer, "");
assert.equal(config.allow_google_signals, false);
const success = fixture({ prod: true, reviewed: true });
success.api.setAnalyticsConsent("granted");
success.api.trackAnalyticsPage("/toss-success", "ko");
assert.equal(success.scripts.length, 0);
// Execute the actual purchase-button handler with an inert navigation/storage mock.
const modalSource = readFileSync("client/src/components/hybrid-subscription-modal.tsx", "utf8");
const handler = modalSource.match(/const handlePurchase = \(option: PricingOption\) => \{([\s\S]*?)\n  \};/);
assert(handler);
for (const language of ["ko", "en", "ja", "zh"]) {
  const calls = [];
  const fakeWindow = { location: { href: "" } };
  new Function("option", "language", "trackAnalyticsAction", "window", "localStorage", handler[1])(
    { id: "credit-1", price: 1900 }, language, (...args) => calls.push(args),
    fakeWindow, { setItem() {} },
  );
  assert.deepEqual(calls, [["purchase_click", language]]);
  assert.equal(fakeWindow.location.href, language === "ko" ? "/kakaopay-checkout" : "/global-checkout");
}
// The consent banner must stay mounted (GA4 loads only after a choice) and must
// ask first-time visitors on the homepage too, not only on inner pages.
const appSource = readFileSync("client/src/App.tsx", "utf8");
assert.match(appSource, /<AnalyticsConsent \/>/);
const consentSource = readFileSync("client/src/components/analytics-consent.tsx", "utf8");
for (const language of ["ko", "en", "ja", "zh"]) {
  assert.match(consentSource, new RegExp(`\\n  ${language}: \\{`));
}
assert(!consentSource.includes('pathname !== "/"'));
assert(consentSource.includes("ANALYTICS_SETTINGS_EVENT"));
assert(readFileSync("client/src/components/Footer.tsx", "utf8").includes("openAnalyticsSettings"));
console.log("PASS: consent, four languages, sanitization, deduplication, currencies, no purchase, development/production privacy gates, consent banner mounted. Zero network/DB calls.");
