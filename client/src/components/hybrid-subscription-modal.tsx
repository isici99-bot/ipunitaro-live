import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { trackAnalyticsAction } from "@/lib/analytics";
import {
  FOUR_CARD_READING, DEEP_READING, formatKrw, type ProductLanguage,
} from "@shared/products";
import { buildCheckoutPackage, productLanguage, type CheckoutPackage } from "@/lib/checkout-package";

interface HybridSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PricingOption = CheckoutPackage;

const COPY: Record<ProductLanguage, {
  heading: string;
  subheading: string;
  deepBadge: string;
  ctaFour: string;
  ctaDeep: string;
  cardNote: string;
  footnote: string;
}> = {
  ko: {
    heading: "원하는 리딩을 선택하세요",
    subheading: "필요할 때마다 1회씩 결제 · 정기결제 없음",
    deepBadge: "프리미엄 심층",
    ctaFour: "4장 리딩 결제하기",
    ctaDeep: "심층 리딩 결제하기",
    cardNote: "",
    footnote: "1회 결제 = 리딩 1회 이용. 이용권은 구매한 상품의 리딩에만 사용됩니다.",
  },
  en: {
    heading: "Choose your reading",
    subheading: "Pay once when you need one · No subscription",
    deepBadge: "Premium deep",
    ctaFour: "Continue with PayPal",
    ctaDeep: "Continue with PayPal",
    cardNote: "Pay with card or PayPal — no PayPal account needed",
    footnote: "One payment = one reading. Each ticket works only for the product you bought.",
  },
  ja: {
    heading: "リーディングをお選びください",
    subheading: "必要なときだけ1回ずつ決済 · 定期購読なし",
    deepBadge: "プレミアム深掘り",
    ctaFour: "PayPalで支払う",
    ctaDeep: "PayPalで支払う",
    cardNote: "クレジットカードまたはPayPalで支払い可能 — PayPalアカウント不要",
    footnote: "1回の決済で1回のリーディング。チケットは購入した商品のリーディングにのみ使用できます。",
  },
  zh: {
    heading: "选择你想要的解读",
    subheading: "需要时单次付费 · 无自动续费",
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
  const lang = productLanguage(language);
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
    buildCheckoutPackage(FOUR_CARD_READING.code, lang),
    buildCheckoutPackage(DEEP_READING.code, lang),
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
              <p className="ghibli-text text-gray-600 text-balance">{copy.subheading}</p>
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
