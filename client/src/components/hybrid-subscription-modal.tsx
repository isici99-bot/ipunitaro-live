import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { trackAnalyticsAction } from "@/lib/analytics";
import { FOUR_CARD_READING, formatKrw } from "@shared/products";

interface HybridSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PricingOption {
  id: string;
  type: 'credit';
  name: string;
  price: number;
  value: string;
  features: string[];
  color: string;
  popular?: boolean;
}

// 단건 결제 전용 구매 모달 (구독 상품 없음)
const HybridSubscriptionModal: React.FC<HybridSubscriptionModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();

  // 글로벌 결제 처리 함수
  const handlePurchase = (option: PricingOption) => {
    trackAnalyticsAction("purchase_click", language);
    if (language !== 'ko') {
      window.location.href = "/global-checkout";
      return;
    }
    // localStorage에 패키지 정보 저장 (URL 길이 제한 방지)
    localStorage.setItem('checkout_package', JSON.stringify(option));

    // 언어별 결제 페이지 분기
    if (language === 'ko') {
      window.location.href = `/kakaopay-checkout`;
    } else {
      window.location.href = `/global-checkout`;
    }
  };

  const getTranslatedFeatures = (features: string[]) => {
    return features.map(feature => {
      switch (feature) {
        case '4카드 스프레드':
          return language === 'en' ? '4-Card Spread' :
                 language === 'ja' ? '4カードスプレッド' :
                 language === 'zh' ? '4张牌摊位' : '4카드 스프레드';
        case '기본 해석':
          return language === 'en' ? 'A special interpretation tailored to your question and situation' :
                 language === 'ja' ? '質問・状況に合わせた特別な解釈' :
                 language === 'zh' ? '针对问题与情境的专属解读' : '질문·상황에 맞춘 특별한 해석';
        case '갤러리 접근':
          return language === 'en' ? 'Gallery Access' :
                 language === 'ja' ? 'ギャラリーアクセス' :
                 language === 'zh' ? '画廊访问' : '갤러리 접근';
        default:
          return feature;
      }
    });
  };

  const creditOption: PricingOption = {
    id: 'credit-1',
    type: 'credit',
    name: language === 'en' ? 'Four-card Tarot Reading' :
          language === 'ja' ? '4枚タロットリーディング1回' :
          language === 'zh' ? '四张塔罗解读一次' : FOUR_CARD_READING.name.ko,
    price: FOUR_CARD_READING.priceKrw,
    value: language === 'en' ? '1 Full Reading' :
           language === 'ja' ? 'リーディング1回分' :
           language === 'zh' ? '完整占卜1次' : '리딩 1회 이용',
    features: getTranslatedFeatures(['4카드 스프레드', '기본 해석', '갤러리 접근']),
    color: 'from-green-100 to-emerald-100',
    popular: true,
  };

  // International single-reading price is fixed in USD, not converted.
  const formatPrice = (krw: number): string => {
    if (language !== 'ko') return `USD $${FOUR_CARD_READING.priceUsd.toFixed(2)}`;
    return formatKrw(krw);
  };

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
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl border-b">
              <div className="flex justify-between items-start mb-4">
                <div></div>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  data-testid="button-close-purchase-modal"
                >
                  ×
                </button>
              </div>

              <div className="text-4xl mb-4">✨</div>
              <h2 className="ghibli-title text-2xl font-bold text-blue-800 mb-2">
                {language === 'en' ? 'One-Time Tarot Reading' :
                 language === 'ja' ? 'タロットリーディング1回購入' :
                 language === 'zh' ? '单次塔罗占卜' : '타로 리딩 1회 구매'}
              </h2>
              <p className="ghibli-text text-gray-600">
                {language === 'en' ? 'Pay only when you need a reading' :
                 language === 'ja' ? '必要なときだけ1回ずつ決済' :
                 language === 'zh' ? '需要时单次付费' : '필요할 때마다 1회씩 결제하세요'}
              </p>
            </div>

            {/* Pricing Card */}
            <div className="p-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`relative bg-gradient-to-br ${creditOption.color} border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all mb-6`}
              >
                <div className="text-center">
                  <h3 className="ghibli-text text-lg font-bold text-gray-800 mb-2">
                    {creditOption.name}
                  </h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2" data-testid="text-price">
                    {formatPrice(creditOption.price)}
                  </div>
                  <div className="text-sm text-purple-600 font-medium mb-4">
                    {creditOption.value}
                  </div>
                  <ul className="text-xs text-gray-600 space-y-1 text-left mb-4">
                    {creditOption.features.map((feature, idx) => (
                      <li key={idx}>• {feature}</li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handlePurchase(creditOption)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg"
                    data-testid="button-purchase"
                  >
                    {language === 'en' ? 'Continue with PayPal' :
                     language === 'ja' ? 'PayPalで支払う' :
                     language === 'zh' ? '使用 PayPal 付款' : '지금 결제하기'}
                  </Button>
                </div>
              </motion.div>

              <div className="text-center text-sm text-gray-600">
                {language === 'en' ? 'One payment = one reading. No subscription, no auto-renewal.' :
                 language === 'ja' ? '1回の決済で1回のリーディング。自動更新はありません。' :
                 language === 'zh' ? '一次付费一次占卜，无自动续费。' : '1회 결제 = 리딩 1회 이용. 자동 결제(정기결제)가 없습니다.'}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HybridSubscriptionModal;
