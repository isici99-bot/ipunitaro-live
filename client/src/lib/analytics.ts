// Basic consent mode: no Google script or request before affirmative consent.
// Development is an in-memory mock only; never loads Google.
export const GA_MEASUREMENT_ID = "G-QX2NFWHQY5";
// Live activation approved by the owner (2026-12-17). Enhanced Measurement and
// automatic user-provided-data collection must stay disabled in this stream:
// the tag is still requested only after a visitor affirmatively opts in.
export const GA_STREAM_PRIVACY_REVIEWED = true;
const consentKey = "ipuni-analytics-consent-v1";
type Consent = "granted" | "denied" | null;
type Language = "ko" | "en" | "ja" | "zh";
type Action = "free_reading_start" | "free_reading_complete" | "purchase_click" | "share_click" | "upsell_click";
const disableKey = `ga-disable-${GA_MEASUREMENT_ID}`;
let choice: Consent | undefined;
let initialized = false;
let lastScreen = "";
const actionTimes = new Map<string, number>();
let campaign: Record<string, string> = {};
const global = () => window as unknown as Record<string, any>;
function queue(..._args: unknown[]) {
  (global().dataLayer ||= []).push(arguments);
}

export function getAnalyticsConsent(): Consent {
  if (choice !== undefined) return choice;
  try {
    const saved = localStorage.getItem(consentKey);
    choice = saved === "granted" || saved === "denied" ? saved : null;
  } catch { choice = null; }
  return choice;
}

function clearAnalyticsCookies() {
  // Do not touch session, purchase or guest cookies.
  for (const item of document.cookie.split(";")) {
    const name = item.trim().split("=")[0];
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of ["", location.hostname, ".ipunitaro.com"]) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function setAnalyticsConsent(next: Exclude<Consent, null>) {
  if (next !== "granted" && next !== "denied") return;
  choice = next;
  try { localStorage.setItem(consentKey, next); } catch { /* In-memory choice still works. */ }
  global()[disableKey] = next !== "granted";
  if (next === "denied") {
    lastScreen = "";
    initialized = false;
    actionTimes.clear();
    if (global().dataLayer) global().dataLayer.length = 0;
    campaign = {};
    try { sessionStorage.removeItem("ipuni-analytics-campaign"); } catch { /* optional storage */ }
    clearAnalyticsCookies();
  }
  window.dispatchEvent(new Event("analytics-consent-changed"));
}

function attribution() {
  if (getAnalyticsConsent() !== "granted") return {};
  try {
    const params = new URLSearchParams(location.search);
    const values: Record<string, string> = {};
    // Only bounded campaign codes, never arbitrary URL/query contents.
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
      const value = params.get(key);
      if (value && /^[a-z][a-z0-9_-]{0,63}$/i.test(value) &&
          !/\d{7,}/.test(value)) values[key] = value;
    }
    if (Object.keys(values).length) {
      campaign = values;
      sessionStorage.setItem("ipuni-analytics-campaign", JSON.stringify(values));
    } else if (!Object.keys(campaign).length) {
      const saved = JSON.parse(sessionStorage.getItem("ipuni-analytics-campaign") || "{}");
      for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
        if (typeof saved[key] === "string" && /^[a-z][a-z0-9_-]{0,63}$/i.test(saved[key]) && !/\d{7,}/.test(saved[key])) campaign[key] = saved[key];
      }
    }
  } catch { /* Attribution must never block tarot. */ }
  return campaign;
}

function safePage(path: string) {
  const allowed = ["/", "/daily-fortune", "/kakaopay-checkout", "/toss-checkout", "/global-checkout"];
  const url = new URL(allowed.includes(path) ? path : "/", "https://ipunitaro.com");
  for (const [key, value] of Object.entries(attribution())) url.searchParams.set(key, value);
  return url.href;
}

function ready(path: string) {
  if (getAnalyticsConsent() !== "granted") return false;
  // No script on success/failure pages containing payment credentials.
  if (!["/", "/daily-fortune", "/kakaopay-checkout", "/toss-checkout", "/global-checkout"].includes(path)) return false;
  if (import.meta.env.PROD && (!GA_STREAM_PRIVACY_REVIEWED || location.hostname !== "ipunitaro.com")) return false;
  global()[disableKey] = false;
  if (!initialized) {
    initialized = true;
    queue("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    queue("js", new Date());
    queue("config", GA_MEASUREMENT_ID, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, ignore_referrer: true,
      page_location: safePage(path), page_referrer: "", page_title: "IPUNI TARO",
      cookie_expires: 60 * 60 * 24 * 90, cookie_update: false,
    });
    if (import.meta.env.PROD && !document.getElementById("ipuni-google-analytics")) {
      const script = document.createElement("script");
      script.id = "ipuni-google-analytics";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
  }
  return true;
}

// The purchase modal stores the selected product before navigating to checkout.
// Use its own price so the deep $9.99 reading is not reported as $1.99.
function storedCheckoutPrice(): { usd: number | null; krw: number | null } {
  try {
    const parsed = JSON.parse(localStorage.getItem("checkout_package") || "null");
    const usd = Number(parsed?.priceUsd);
    const krw = Number(parsed?.price);
    return {
      usd: Number.isFinite(usd) && usd > 0 && usd < 1000 ? usd : null,
      krw: Number.isFinite(krw) && krw > 0 && krw < 1000000 ? krw : null,
    };
  } catch {
    return { usd: null, krw: null };
  }
}

function emit(name: string, path: string, language: Language, purchase = false) {
  try {
    if (!ready(path)) return false;
    const lang = ["ko", "en", "ja", "zh"].includes(language) ? language : "ko";
    const globalPayment = path === "/global-checkout" || (name === "purchase_click" && lang !== "ko");
    const stored = purchase ? storedCheckoutPrice() : null;
    const value = globalPayment ? (stored?.usd ?? 1.99) : (stored?.krw ?? 2900);
    queue("event", name, {
      send_to: GA_MEASUREMENT_ID, page_location: safePage(path),
      page_referrer: "", page_title: "IPUNI TARO", language: lang,
      ...(purchase ? { currency: globalPayment ? "USD" : "KRW",
        value,
        payment_route: globalPayment ? "toss_paypal" : "toss_domestic" } : {}),
    });
    return true;
  } catch { return false; }
}

export function trackAnalyticsPage(path: string, language: Language) {
  const screen = ["/kakaopay-checkout", "/toss-checkout"].includes(path) ? "domestic_checkout" : path;
  if (screen === lastScreen) return;
  // No historical replay of events occurring without consent.
  if (getAnalyticsConsent() !== "granted") { lastScreen = ""; return; }
  if (path === "/") {
    if (emit("page_view", path, language)) lastScreen = screen;
  } else if (["/kakaopay-checkout", "/toss-checkout", "/global-checkout"].includes(path)) {
    // Full-page navigation between domestic steps must not count twice.
    let previous = "";
    try { previous = sessionStorage.getItem("ipuni-analytics-checkout") || ""; } catch {}
    if (previous !== screen) emit("begin_checkout", path, language, true);
    try { sessionStorage.setItem("ipuni-analytics-checkout", screen); } catch {}
    lastScreen = screen;
  } else { lastScreen = screen; }
  if (!screen.includes("checkout")) {
    try { sessionStorage.removeItem("ipuni-analytics-checkout"); } catch {}
  }
}

export function trackAnalyticsAction(action: Action, language: Language) {
  if (!["free_reading_start", "free_reading_complete", "purchase_click", "share_click", "upsell_click"].includes(action)) return;
  const now = Date.now();
  if (now - (actionTimes.get(action) ?? -Infinity) < 1000) return;
  if (emit(action, location.pathname, language, action === "purchase_click")) {
    actionTimes.set(action, now);
  }
}

// Synchronize revocation across open tabs without disturbing ongoing readings.
window.addEventListener("storage", event => {
  if (event.key !== consentKey) return;
  choice = undefined;
  global()[disableKey] = getAnalyticsConsent() !== "granted";
  if (getAnalyticsConsent() !== "granted") {
    lastScreen = "";
    initialized = false;
    campaign = {};
    actionTimes.clear();
    if (global().dataLayer) global().dataLayer.length = 0;
    try { sessionStorage.removeItem("ipuni-analytics-campaign"); } catch {}
    clearAnalyticsCookies();
  }
  window.dispatchEvent(new Event("analytics-consent-changed"));
});
