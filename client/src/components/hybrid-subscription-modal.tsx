import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { trackAnalyticsAction } from "@/lib/analytics";
import {
  FOUR_CARD_READING, DEEP_READING, formatKrw, type ProductCode, type ProductLanguage,
} from "@shared/products";

interface HybridSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PricingOption {
  id: string;
  code: ProductCode;
  productCode: ProductCode;
  type: 'credit';
  name: string;
  price: number;
  priceUsd: number;
  value: string;
  features: string[];
  color: string;
  popular?: boolean;
}

const COPY: Record<ProductLanguage, {
  heading: string;
  subheading: string;
  four: { name: string; value: string; features: string[] };
  deep: { name: string; value: string; features: string[] };
  deepBadge: string;
  ctaFour: string;
  ctaDeep: string;
  cardNote: string;
  footnote: string;
}> = {
  ko: {
    heading: "원하는 리딩을 선택하세요",
    subheading: "필요할 때마다 1회씩 결제 · 정기결제 없음",
    four: {
      name: FOUR_CARD_READING.name.ko,
      value: "리딩 1회 이용",
      features: ["4장 스프레드 (과거·현재·미래·결론)", "질문·상황에 맞춘 해석과 전체 요약", "카드 갤러리 접근"],
    },
    deep: {
      name: DEEP_READING.name.ko,
      value: "7장 심층 스프레드 · 리딩 1회",
      features: [
        "7장 심층 스프레드 (현재 핵심부터 종합 전망까지)",
        "핵심 답변(Executive Verdict)과 조건부 결론",
        "카드 흐름·충돌 분석 + 실전 행동 가이드",
        "전체 내용 복사·텍스트 저장·공유",
      ],
    },
    deepBadge: "프리미엄 심층",
    ctaFour: "4장 리딩 결제하기",
    ctaDeep: "심층 리딩 결제하기",
    cardNote: "",
    footnote: "1회 결제 = 리딩 1회 이용. 이용권은 구매한 상품의 리딩에만 사용됩니다.",
  },
  en: {
    heading: "Choose your reading",
    subheading: "Pay once when you need one · No subscription",
    four: {
      name: FOUR_CARD_READING.name.en,
      value: "One reading",
      features: ["4-card spread (past, present, future, conclusion)", "Question-specific interpretation and overall summary", "Gallery access"],
    },
    deep: {
      name: DEEP_READING.name.en,
      value: "7-card deep spread · one reading",
      features: [
        "7-card deep spread (Core Situation through Overall Outcome)",
        "Executive Verdict with a conditional conclusion",
        "Card flow and conflict analysis + practical action guide",
        "Copy, save as text, or share the full reading",
      ],
    },
    deepBadge: "Premium deep",
    ctaFour: "Continue with PayPal",
    ctaDeep: "Continue with PayPal",
    cardNote: "Pay with card or PayPal — no PayPal account needed",
    footnote: "One payment = one reading. Each ticket works only for the product you bought.",
  },
  ja: {
    heading: "リーディングをお選びください",
    subheading: "必要なときだけ1回ずつ決済 · 定期購読なし",
    four: {
      name: FOUR_CARD_READING.name.ja,
      value: "リーディング1回分",
      features: ["4枚スプレッド（過去・現在・未来・結論）", "質問・状況に合わせた解釈と全体のまとめ", "カードギャラリー閲覧"],
    },
    deep: {
      name: DEEP_READING.name.ja,
      value: "7枚深層スプレッド · 1回分",
      features: [
        "7枚の深層スプレッド（現在の核心から総合的な見通しまで）",
        "核心の答え（Executive Verdict）と条件付きの結論",
        "カードの流れ・葛藤の分析＋実践アクションガイド",
        "全文のコピー・テキスト保存・共有",
      ],
    },
    deepBadge: "プレミアム深掘り",
    ctaFour: "PayPalで支払う",
    ctaDeep: "PayPalで支払う",
    cardNote: "クレジットカードまたはPayPalで支払い可能 — PayPalアカウント不要",
    footnote: "1回の決済で1回のリーディング。チケットは購入した商品のリーディングにのみ使用できます。",
  },
  zh: {
    heading: "选择你想要的解读",
    subheading: "需要时单次付费 · 无自动续费",
    four: {
      name: FOUR_CARD_READING.name.zh,
      value: "解读1次",
      features: ["4张牌阵（过去·现在·未来·结论）", "针对问题与情境的解读及整体总结", "可访问牌面图库"],
    },
    deep: {
      name: DEEP_READING.name.zh,
      value: "7张深度牌阵 · 1次",
      features: [
        "7张深度牌阵（从当前核心到综合展望）",
        "核心答案（Executive Verdict）与条件性结论",
        "牌面流向与冲突分析 + 实战行动指南",
        "复制全部内容·保存为文本·分享",
      ],
    },
    deepBadge: "高级深度",
    ctaFour: "使用 PayPal 付款",
    ctaDeep: "使用 PayPal 付款",
    cardNote: "可使用银行卡或 PayPal 付款 — 无需 PayPal 账户",
    footnote: "一次付费一次解读，次数券仅适用于所购买商品的解读。",
  },
};

// 단건 결제 전용 구매 모달 (구독 상품 없음) — 4장 리딩과 7장 심층 리딩을 비교 선택
const HybridSubscriptionModal: React.FC<HybridSubscriptionModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const lang = (["ko", "en", "ja", "zh"] as const).includes(language as ProductLanguage)
    ? language as ProductLanguage : "ko";
  const copy = COPY[lang];

  const handlePurchase = (option: PricingOption) => {
    // 결제 금액/상품은 서버가 shared/products.ts 기준으로 다시 검증합니다.
    // Store the choice before analytics reads it for the actual GA4 value.
    localStorage.setItem('checkout_package', JSON.stringify(option));
    trackAnalyticsAction("purchase_click", language);

    if (language === 'ko') {
      window.location.href = `/kakaopay-checkout`;
    } else {
      window.location.href = `/global-checkout`;
    }
  };

  const formatPrice = (krw: number, usd: number): string => {
    if (lang !== 'ko') return `USD $${usd.toFixed(2)}`;
    return formatKrw(krw);
  };

  const options: PricingOption[] = [
    {
      id: 'credit-1',
      code: FOUR_CARD_READING.code,
      productCode: FOUR_CARD_READING.code,
      type: 'credit',
      name: copy.four.name,
      price: FOUR_CARD_READING.priceKrw,
      priceUsd: FOUR_CARD_READING.priceUsd,
      value: copy.four.value,
      features: copy.four.features,
      color: 'from-green-100 to-emerald-100',
    },
    {
      id: 'deep-1',
      code: DEEP_READING.code,
      productCode: DEEP_READING.code,
      type: 'credit',
      name: copy.deep.name,
      price: DEEP_READING.priceKrw,
      priceUsd: DEEP_READING.priceUsd,
      value: copy.deep.value,
      features: copy.deep.features,
      color: 'from-purple-100 to-indigo-100',
      popular: true,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            data-testid="purchase-modal"
          >
            {/* Header */}
            <div className="p-6 text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl border-b">
              <div className="flex justify-between items-start mb-2">
                <div></div>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  data-testid="button-close-purchase-modal"
                >
                  ×
                </button>
              </div>

              <div className="text-4xl mb-3">✨</div>
              <h2 className="ghibli-title text-2xl font-bold text-blue-800 mb-2">
                {copy.heading}
              </h2>
              <p className="ghibli-text text-gray-600">{copy.subheading}</p>
            </div>

            {/* Product comparison */}
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-4 mb-5">
                {options.map(option => (
                  <motion.div
                    key={option.code}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`relative bg-gradient-to-br ${option.color} border-2 ${
                      option.code === 'DEEP_1' ? 'border-purple-300' : 'border-gray-200'
                    } rounded-xl p-5 hover:shadow-lg transition-all flex flex-col`}
                    data-testid={`product-card-${option.code}`}
                  >
                    {option.code === 'DEEP_1' && (
                      <span className="absolute -top-3 right-3 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                        {copy.deepBadge}
                      </span>
                    )}
                    <div className="text-center flex-1">
                      <h3 className="ghibli-text text-lg font-bold text-gray-800 mb-1">
                        {option.name}
                      </h3>
                      <div className="text-3xl font-bold text-blue-700 mb-1" data-testid="text-price">
                        {formatPrice(option.price, option.priceUsd)}
                      </div>
                      <div className="text-sm text-purple-700 font-medium mb-3">
                        {option.value}
                      </div>
                      <ul className="text-xs text-gray-700 space-y-1 text-left mb-4">
                        {option.features.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={() => handlePurchase(option)}
                      className={`w-full text-white font-bold py-3 px-4 rounded-lg ${
                        option.code === 'DEEP_1'
                          ? 'bg-purple-600 hover:bg-purple-700'
                          : 'bg-blue-500 hover:bg-blue-600'
                      }`}
                      data-testid={option.code === 'DEEP_1' ? 'button-purchase-deep' : 'button-purchase'}
                    >
                      {option.code === 'DEEP_1' ? copy.ctaDeep : copy.ctaFour}
                    </Button>
                  </motion.div>
                ))}
              </div>

              <div className="text-center text-sm text-gray-600">
                {copy.footnote}
              </div>
              {copy.cardNote && (
                <p className="mt-2 text-center text-xs font-medium text-blue-700" data-testid="text-card-payment-note">
                  {copy.cardNote}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HybridSubscriptionModal;
