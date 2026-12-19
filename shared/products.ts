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
 * make sure the reading endpoint can tell which entitlement was bought
 * (package_code on credit_transactions is that product code).
 */

export type ProductCode = "SINGLE_1" | "DEEP_1";
export type ProductLanguage = "ko" | "en" | "ja" | "zh";

export interface ProductDefinition {
  code: ProductCode;
  /** Credits granted by one purchase. */
  credits: number;
  /** Cards drawn for one reading of this product. */
  cardCount: number;
  priceKrw: number;
  priceUsd: number;
  /** USD in cents, as stored in the integer payment_amount column. */
  usdCents: number;
  /** False while a product is defined but not yet purchasable. */
  enabled: boolean;
  name: Record<ProductLanguage, string>;
}

export const FOUR_CARD_READING: ProductDefinition = {
  code: "SINGLE_1",
  credits: 1,
  cardCount: 4,
  priceKrw: 2900,
  priceUsd: 1.99,
  usdCents: 199,
  enabled: true,
  name: {
    ko: "4장 타로 리딩 1회",
    en: "Four-card tarot reading (one reading)",
    ja: "4枚タロットリーディング1回",
    zh: "四张塔罗解读一次",
  },
};

/**
 * 9,900원 / USD 9.99 deep reading: seven-card spread with an executive
 * verdict, card-flow and conflict analysis, and a practical action guide.
 * A purchase grants a DEEP_1 entitlement that only the seven-card reading
 * endpoint can consume; it can never be spent on a four-card reading.
 */
export const DEEP_READING: ProductDefinition = {
  code: "DEEP_1",
  credits: 1,
  cardCount: 7,
  priceKrw: 9900,
  priceUsd: 9.99,
  usdCents: 999,
  enabled: true,
  name: {
    ko: "7장 심층 타로 리딩 1회",
    en: "Deep tarot reading (one reading)",
    ja: "深掘りタロットリーディング1回",
    zh: "深度塔罗解读一次",
  },
};

export const PRODUCTS: Record<ProductCode, ProductDefinition> = {
  SINGLE_1: FOUR_CARD_READING,
  DEEP_1: DEEP_READING,
};

export const DEFAULT_PRODUCT = FOUR_CARD_READING;

export const PRODUCT_CODES = Object.keys(PRODUCTS) as ProductCode[];

export function isProductCode(value: unknown): value is ProductCode {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(PRODUCTS, value);
}

/** Returns the product for a client-supplied code, or undefined if unknown/disabled. */
export function getEnabledProduct(code: unknown): ProductDefinition | undefined {
  const product = isProductCode(code) ? PRODUCTS[code] : undefined;
  return product && product.enabled ? product : undefined;
}

/** Fills in the default product when a client omits the code. */
export function resolveProductCode(code: unknown): ProductCode | undefined {
  if (code === undefined || code === null || code === "") return DEFAULT_PRODUCT.code;
  return isProductCode(code) ? code : undefined;
}

/** The enabled product whose USD price matches an approved PayPal amount. */
export function productForUsd(amount: number): ProductDefinition | undefined {
  if (!Number.isFinite(amount)) return undefined;
  return PRODUCT_CODES.map(code => PRODUCTS[code]).find(product => product.enabled && product.priceUsd === amount);
}

export const formatKrw = (amount: number) => `₩${amount.toLocaleString("ko-KR")}`;

export const formatUsd = (amount: number) => `USD $${amount.toFixed(2)}`;
