---
name: One-time payment model
description: Why the app sells one-time readings instead of rechargeable credits, and the server-side price rules
---
The domestic product is only a single one-time reading (타로 리딩 1회, ₩1,900, four cards). No subscriptions, automatic renewal, rechargeable points, or multi-use bundles.
**Why:** The user chose this scope for Toss review; rechargeable credit/point products risk 충전업종 classification.
**How to apply:** Never reintroduce credit-pack products or "충전" wording in user-facing UI. Server must force one-time amount/name (whitelist in kakaopay ready + TOSS_PACKAGES) — never trust client-sent prices. Internal credit mechanics (1 purchase = 1 credit) remain as implementation detail only.

**Approval evidence:** On 2026-10-15 the user reported that Toss review had finished. Treat this as user-reported approval, not independent verification of every payment method or settlement.
**Why:** Live-key availability, review approval, deployed configuration, and successful payment/fulfillment are separate checks.
**How to apply:** Use the existing domestic Toss integration; do not claim sales readiness solely from the key dashboard or a successful build.

**Four-card promotion policy:** A single site-wide 15-day campaign, using Korean calendar days, allows one free four-card AI reading per anonymous buyer per day. Use that free opportunity before purchased tickets. Outside the campaign, new four-card readings require a purchased ticket. Free one-card readings stay unlimited, static and AI-free.
**Why:** The user approved a limited advertising promotion rather than permanent daily free AI usage. They confirmed November 4, 2026 as the start date, with the period ending November 19, 2026 at 00:00 KST.
**How to apply:** The intended READING_PROMOTION_START_DATE is 2026-11-04, but applying it to production and republishing require separate final approval. Preserve existing anonymous cookies, purchase history and ticket balances. New analytics, admin screens and cookie-loss recovery are excluded unless separately approved.

**Subscriptions fully removed (2026-08-11):** Toss review rejected due to visible subscription plans. All subscription UI/routes redirect home, server blocks `/api/subscription*` and `type:'subscription'` with 410, global-payment endpoint now forces the server-defined ₩1,900 product (never trust client amount), legacy localStorage `subscribed` state is invalidated on load. Do not reintroduce subscription exposure while under card review.

**Overseas PayPal scope:** The user finalized USD $1.99 for the same single tarot reading, through Toss Payments with PayPal MID `ipunit6rik` and UI variantKey `ipuni-paypal`. Preserve domestic ₩1,900 payments. No separate premium product or subscription.
**Why:** The user's explicit current decision supersedes the previous deferred overseas premium-product direction.
**How to apply:** Use Toss's official SDK and server approval/amount verification, keep credentials in Secrets, and do not deploy until the user confirms.

**Toss SDK coexistence:** Domestic checkout uses v1 and overseas PayPal uses v2. When both scripts are loaded, Toss's unversioned global factory deliberately throws; use the versioned factories. V2 agreements expose events, not the v1 agreement-status getter.
**Why:** Both differences caused real browser checkout failures despite successful builds and mocked backend tests.
**How to apply:** Consult the exact v2 SDK reference and verify real widget initialization and terms changes, not just TypeScript declarations or test doubles.

V2's agreement change subscription did not deliver the initially pre-checked status in the live widget. Keep unknown distinct from explicitly unchecked and let the SDK enforce its required terms on submission; otherwise a checked checkbox traps the buyer behind a disabled button.
**Why:** Confirmed in browser testing against the configured PayPal widget.
