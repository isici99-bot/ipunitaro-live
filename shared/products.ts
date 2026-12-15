/*
 * One source of truth for what the site sells.
 *
 * Prices appear in the client (checkout screens, purchase modal, copy) and in
 * the server (order creation, payment approval, the credit row that is
 * written). They must never disagree: the server rejects a payment whose
 * amount does not match its own definition, so a mismatch would break the
 * checkout instead of silently undercharging.
 *
 * Currency note
 * - KRW is the primary price and is validated byte-for-byte on approval.
 * - USD is charged through PayPal and is deliberately kept as a separate
 *   price point. PayPal takes a large fixed share of small amounts, so the
 *   overseas price is not a conversion of the KRW price.
 *
 * Adding a product means: set it here, expose it in the purchase modal, and
 * make sure the reading endpoint can tell which entitlement was bought (see
 * README notes in the handoff report).
 */

export type ProductCode = "SINGLE_1" | "DEEP_1";

export interface ProductDefinition {
  code: ProductCode;
  /** Credits granted by one purchase. */
  credits: number;
  priceKrw: number;
  priceUsd: number;
  /** False while a product is defined but not yet purchasable. */
  enabled: boolean;
  name: Record<"ko" | "en" | "ja" | "zh", string>;
}

export const FOUR_CARD_READING: ProductDefinition = {
  code: "SINGLE_1",
  credits: 1,
  priceKrw: 2900,
  priceUsd: 1.99,
  enabled: true,
  name: {
    ko: "4장 타로 리딩 1회",
    en: "Four-card tarot reading (one reading)",
    ja: "4枚タロットリーディング1回",
    zh: "四张塔罗解读一次",
  },
};

/**
 * 9,900원 deep reading. Defined so pricing and copy can be prepared, but not
 * purchasable yet: a purchase currently grants a generic reading credit, and
 * the reading endpoint cannot tell a deep entitlement from a standard one.
 * Enabling it needs (1) an entitlement lookup by package code, (2) a longer
 * spread or a deep prompt variant. Do not set enabled: true before both exist.
 */
export const DEEP_READING: ProductDefinition = {
  code: "DEEP_1",
  credits: 1,
  priceKrw: 9900,
  priceUsd: 9.99,
  enabled: false,
  name: {
    ko: "심층 타로 리딩 1회",
    en: "Deep tarot reading (one reading)",
    ja: "深掘りタロットリーディング1回",
    zh: "深度塔罗解读一次",
  },
};

export const DEFAULT_PRODUCT = FOUR_CARD_READING;

export const formatKrw = (amount: number) => `₩${amount.toLocaleString("ko-KR")}`;

export const formatUsd = (amount: number) => `USD $${amount.toFixed(2)}`;
