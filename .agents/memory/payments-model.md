---
name: One-time payment model
description: Why the app sells one-time readings instead of rechargeable credits, and the server-side price rules
---
The app sells only a single one-time product (타로 리딩 1회, ₩1,900) plus time-based unlimited subscriptions (₩3,300/7d, ₩9,900/30d, ₩19,900/90d, ₩99,000/yr).
**Why:** Toss Payments classifies rechargeable credit/point sales as 충전업종 (requires 보증보험, 10만원 limit). Converting to one-time purchases avoids this. Time-based subscriptions are not 환금성 so they are fine.
**How to apply:** Never reintroduce credit-pack products or "충전" wording in user-facing UI. Server must force one-time amount/name (whitelist in kakaopay ready + TOSS_PACKAGES) — never trust client-sent prices. Internal credit mechanics (1 purchase = 1 credit) remain as implementation detail only.

**Toss status (2026-08):** No TOSS_SECRET_KEY / VITE_TOSS_CLIENT_KEY secrets — /toss-checkout runs on the Toss docs test client key; server /api/toss/confirm returns 503 in production until real keys arrive (post card-company review). Kakao Pay is the only fully live payment method. Subscription packages have no `code`, so toss-checkout normalizes them to SINGLE_1 — subscriptions must go through Kakao Pay.

**Subscriptions fully removed (2026-08-11):** Toss review rejected due to visible subscription plans. All subscription UI/routes redirect home, server blocks `/api/subscription*` and `type:'subscription'` with 410, global-payment endpoint now forces the server-defined ₩1,900 product (never trust client amount), legacy localStorage `subscribed` state is invalidated on load. Do not reintroduce subscription exposure while under card review.

**Overseas direction (decided 2026-08-11, not yet built):** Toss requires ≥₩10,000/transaction for overseas cards. User chose a premium single reading (~₩12,900–14,900) over bundles — multi-use bundles risk 충전업종 reclassification. Launch deferred until domestic review passes.
