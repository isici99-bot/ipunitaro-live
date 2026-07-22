---
name: One-time payment model
description: Why the app sells one-time readings instead of rechargeable credits, and the server-side price rules
---
The app sells only a single one-time product (타로 리딩 1회, ₩1,900) plus time-based unlimited subscriptions (₩3,300/7d, ₩9,900/30d, ₩19,900/90d, ₩99,000/yr).
**Why:** Toss Payments classifies rechargeable credit/point sales as 충전업종 (requires 보증보험, 10만원 limit). Converting to one-time purchases avoids this. Time-based subscriptions are not 환금성 so they are fine.
**How to apply:** Never reintroduce credit-pack products or "충전" wording in user-facing UI. Server must force one-time amount/name (whitelist in kakaopay ready + TOSS_PACKAGES) — never trust client-sent prices. Internal credit mechanics (1 purchase = 1 credit) remain as implementation detail only.
