import {
  FOUR_CARD_READING,
  DEEP_READING,
  getEnabledProduct,
  type ProductCode,
  type ProductLanguage,
} from "@shared/products";

// One source for the payload the checkout screens read from localStorage
// ("checkout_package"). The purchase modal and the free-result upsell buttons
// both use this, so the item name, price and "상품 내용" always agree.
export interface CheckoutPackage {
  id: string;
  code: ProductCode;
  productCode: ProductCode;
  type: "credit";
  name: string;
  price: number;
  priceUsd: number;
  value: string;
  features: string[];
  color: string;
  popular?: boolean;
}

type PackageCopy = {
  fourValue: string;
  deepValue: string;
  fourFeatures: string[];
  deepFeatures: string[];
};

export const CHECKOUT_PACKAGE_COPY: Record<ProductLanguage, PackageCopy> = {
  ko: {
    fourValue: "4장 타로 리딩 1회 (과거·현재·미래·결론)",
    deepValue: "7장 심층 타로 리딩 1회",
    fourFeatures: [
      "4장 스프레드 (과거·현재·미래·결론)",
      "질문·상황에 맞춘 해석과 전체 요약",
    ],
    deepFeatures: [
      "7장 심층 스프레드 (현재 핵심부터 종합 전망까지)",
      "핵심 답변과 조건부 결론",
      "카드 흐름·충돌 분석 + 실전 행동 가이드",
      "전체 내용 복사·텍스트 저장·공유",
    ],
  },
  en: {
    fourValue: "Four-card tarot reading (past, present, future, conclusion)",
    deepValue: "Deep 7-card tarot reading",
    fourFeatures: [
      "4-card spread (past, present, future, conclusion)",
      "Question-specific interpretation and overall summary",
    ],
    deepFeatures: [
      "7-card deep spread (Core Situation through Overall Outcome)",
      "Executive Verdict with a conditional conclusion",
      "Card flow and conflict analysis + practical action guide",
      "Copy, save as text, or share the full reading",
    ],
  },
  ja: {
    fourValue: "4枚タロットリーディング1回（過去・現在・未来・結論）",
    deepValue: "7枚深掘りタロットリーディング1回",
    fourFeatures: [
      "4枚スプレッド（過去・現在・未来・結論）",
      "質問・状況に合わせた解釈と全体のまとめ",
    ],
    deepFeatures: [
      "7枚の深層スプレッド（現在の核心から総合的な見通しまで）",
      "核心の答えと条件付きの結論",
      "カードの流れ・葛藤の分析＋実践アクションガイド",
      "全文のコピー・テキスト保存・共有",
    ],
  },
  zh: {
    fourValue: "4张塔罗解读1次（过去·现在·未来·结论）",
    deepValue: "7张深度塔罗解读1次",
    fourFeatures: [
      "4张牌阵（过去·现在·未来·结论）",
      "针对问题与情境的解读及整体总结",
    ],
    deepFeatures: [
      "7张深度牌阵（从当前核心到综合展望）",
      "核心答案与条件性结论",
      "牌面流向与冲突分析 + 实战行动指南",
      "复制全部内容·保存为文本·分享",
    ],
  },
};

export function productLanguage(language: string): ProductLanguage {
  return (["ko", "en", "ja", "zh"] as const).includes(language as ProductLanguage)
    ? (language as ProductLanguage)
    : "ko";
}

export function buildCheckoutPackage(code: ProductCode, language: string): CheckoutPackage {
  const lang = productLanguage(language);
  const product = getEnabledProduct(code) ?? FOUR_CARD_READING;
  const deep = product.code === DEEP_READING.code;
  const copy = CHECKOUT_PACKAGE_COPY[lang];
  return {
    id: deep ? "deep-1" : "credit-1",
    code: product.code,
    productCode: product.code,
    type: "credit",
    name: product.name[lang],
    price: product.priceKrw,
    priceUsd: product.priceUsd,
    value: deep ? copy.deepValue : copy.fourValue,
    features: deep ? [...copy.deepFeatures] : [...copy.fourFeatures],
    color: deep ? "from-purple-100 to-indigo-100" : "from-green-100 to-emerald-100",
    ...(deep ? { popular: true } : {}),
  };
}

/** Stores the chosen product and returns the checkout path for the page language. */
export function checkoutPathFor(language: string): string {
  return productLanguage(language) === "ko" ? "/kakaopay-checkout" : "/global-checkout";
}
