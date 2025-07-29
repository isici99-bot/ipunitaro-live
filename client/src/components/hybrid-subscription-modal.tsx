import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useSubscription } from "@/hooks/useSubscription";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { usePlatformDetection } from "@/hooks/usePlatformDetection";
import PayPalSubscription from "./PayPalSubscription";

interface HybridSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PricingOption {
  id: string;
  type: 'credit' | 'subscription';
  name: string;
  price: number;
  originalPrice?: number;
  period?: string;
  value: string;
  features: string[];
  color: string;
  popular?: boolean;
  bestValue?: boolean;
}

const HybridSubscriptionModal: React.FC<HybridSubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [selectedTab, setSelectedTab] = useState<'credit' | 'subscription'>('credit');
  const { addCredits, activateSubscription } = useSubscription();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { t, language } = useLanguage();
  const platform = usePlatformDetection();
  
  // 플랫폼별 결제 처리  
  const isWebPlatform = platform === 'web';
  const showPayPal = isWebPlatform;  // 웹에서는 PayPal 결제
  const showIAP = !isWebPlatform;    // 앱에서는 IAP 결제
  
  // 한국 결제 처리 함수
  const handlePurchase = (option: PricingOption) => {
    // localStorage에 패키지 정보 저장
    localStorage.setItem('checkout_package', JSON.stringify(option));
    
    // 한국 결제 시스템으로 이동 (카카오페이, 네이버페이, 토스페이 등)
    window.location.href = `/kakaopay-checkout`;
  };
  
  // 테스트용 즉시 구매 처리 (개발/테스트 환경)
  const handleTestPurchase = (option: PricingOption) => {
    if (option.type === 'credit') {
      // 크레딧 구매 처리
      const creditAmount = parseInt(option.value.replace('크레딧', ''));
      addCredits(creditAmount, {
        type: 'credit',
        name: option.name,
        price: option.price,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1년 만료
      });
      
      toast({
        title: "구매 완료!",
        description: `${option.name}이 추가되었습니다. (테스트)`,
      });
      
    } else if (option.type === 'subscription') {
      // 구독 활성화 처리
      let days = 7; // 기본값
      if (option.period === '7일') days = 7;
      else if (option.period === '30일') days = 30;
      else if (option.period === '90일') days = 90;
      else if (option.period === '180일') days = 180;
      else if (option.period === '365일') days = 365;
      
      activateSubscription(days);
      addCredits(0, {
        type: 'subscription',
        name: option.name,
        price: option.price,
        expiryDate: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString()
      });
      
      toast({
        title: "구독 활성화!",
        description: `${option.name} 구독이 시작되었습니다. (테스트)`,
      });
    }
    
    onClose();
    setTimeout(() => window.location.reload(), 1000);
  };
  
  // 하이브리드 모델 - 3가지 구매 옵션
  // 업데이트된 가격 - 2025.07.24
  const getPricingOptions = (): Record<string, PricingOption[]> => {
    const getTranslatedFeatures = (features: string[]) => {
      return features.map(feature => {
        switch (feature) {
          case '4카드 스프레드':
            return language === 'en' ? '4-Card Spread' :
                   language === 'ja' ? '4カードスプレッド' :
                   language === 'zh' ? '4张牌摊位' : '4카드 스프레드';
          case '기본 해석':
            return language === 'en' ? 'Basic Reading' :
                   language === 'ja' ? '基本解釈' :
                   language === 'zh' ? '基础解读' : '기본 해석';
          case '갤러리 접근':
            return language === 'en' ? 'Gallery Access' :
                   language === 'ja' ? 'ギャラリーアクセス' :
                   language === 'zh' ? '画廊访问' : '갤러리 접근';
          case '22% 할인':
            return language === 'en' ? '22% Discount' :
                   language === 'ja' ? '22%割引' :
                   language === 'zh' ? '22%折扣' : '22% 할인';
          case '33% 할인':
            return language === 'en' ? '33% Discount' :
                   language === 'ja' ? '33%割引' :
                   language === 'zh' ? '33%折扣' : '33% 할인';
          case '무제한 리딩':
            return language === 'en' ? 'Unlimited Readings' :
                   language === 'ja' ? '無制限リーディング' :
                   language === 'zh' ? '无限阅读' : '무제한 리딩';
          default:
            return feature;
        }
      });
    };
    
    return {
      credit: [
        {
          id: 'credit-1',
          type: 'credit',
          name: language === 'en' ? '1 Reading' :
                language === 'ja' ? '1回リーディング' :
                language === 'zh' ? '1次占卜' : '1회 리딩',
          price: 900,
          value: language === 'en' ? '1 Credit' :
                 language === 'ja' ? '1クレジット' :
                 language === 'zh' ? '1积分' : '1크레딧',
          features: getTranslatedFeatures(['4카드 스프레드', '기본 해석', '갤러리 접근']),
          color: 'from-green-100 to-emerald-100'
        },
        {
          id: 'credit-3',
          type: 'credit',
          name: language === 'en' ? '3-Reading Package' :
                language === 'ja' ? '3回パッケージ' :
                language === 'zh' ? '3次套餐' : '3회 패키지',
          price: 2100,
          originalPrice: 2700,
          value: language === 'en' ? '3 Credits' :
                 language === 'ja' ? '3クレジット' :
                 language === 'zh' ? '3积分' : '3크레딧',
          features: getTranslatedFeatures(['4카드 스프레드', '기본 해석', '갤러리 접근', '22% 할인']),
          color: 'from-blue-100 to-cyan-100',
          popular: true
        },
        {
          id: 'credit-9',
          type: 'credit',
          name: language === 'en' ? '9-Reading Package' :
                language === 'ja' ? '9回パッケージ' :
                language === 'zh' ? '9次套餐' : '9회 패키지',
          price: 5900,
          originalPrice: 8100,
          value: language === 'en' ? '9 Credits' :
                 language === 'ja' ? '9クレジット' :
                 language === 'zh' ? '9积分' : '9크레딧',
          features: getTranslatedFeatures(['4카드 스프레드', '기본 해석', '갤러리 접근', '33% 할인']),
          color: 'from-purple-100 to-pink-100',
          bestValue: true
        }
      ],
      subscription: [
        {
          id: 'weekly',
          type: 'subscription',
          name: language === 'en' ? 'Weekly Unlimited' :
                language === 'ja' ? '週間無制限' :
                language === 'zh' ? '周无限' : '주간 무제한',
          price: 3300,
          period: language === 'en' ? '7 days' :
                  language === 'ja' ? '7日' :
                  language === 'zh' ? '7天' : '7일',
          value: language === 'en' ? 'Unlimited' :
                 language === 'ja' ? '無制限' :
                 language === 'zh' ? '无限' : '무제한',
          features: getTranslatedFeatures(['무제한 리딩', '갤러리 접근', '기본 해석']),
          color: 'from-green-100 to-emerald-100'
        },
        {
          id: 'monthly',
          type: 'subscription',
          name: language === 'en' ? 'Monthly Unlimited' :
                language === 'ja' ? '月間無制限' :
                language === 'zh' ? '月无限' : '월간 무제한',
          price: 9900,
          period: language === 'en' ? '30 days' :
                  language === 'ja' ? '30日' :
                  language === 'zh' ? '30天' : '30일',
          value: language === 'en' ? 'Unlimited' :
                 language === 'ja' ? '無制限' :
                 language === 'zh' ? '无限' : '무제한',
          features: getTranslatedFeatures(['무제한 리딩', '갤러리 접근', '기본 해석']),
          color: 'from-blue-100 to-cyan-100',
          popular: true
        },
        {
          id: 'quarterly',
          type: 'subscription',
          name: language === 'en' ? '3-Month Unlimited' :
                language === 'ja' ? '3ヶ月無制限' :
                language === 'zh' ? '3个月无限' : '3개월 무제한',
          price: 19900,
          originalPrice: 29700,
          period: language === 'en' ? '90 days' :
                  language === 'ja' ? '90日' :
                  language === 'zh' ? '90天' : '90일',
          value: language === 'en' ? 'Unlimited' :
                 language === 'ja' ? '無制限' :
                 language === 'zh' ? '无限' : '무제한',
          features: getTranslatedFeatures(['무제한 리딩', '갤러리 접근', '기본 해석', '33% 할인']),
          color: 'from-purple-100 to-pink-100',
          bestValue: true
        }
      ]
    };
  };

  const pricingOptions = getPricingOptions();

  const tabNames = {
    credit: language === 'en' ? 'Credit Purchase' :
            language === 'ja' ? 'クレジット購入' :
            language === 'zh' ? '积分购买' : '개별 구매',
    subscription: language === 'en' ? 'Subscription' :
                  language === 'ja' ? 'サブスクリプション' :
                  language === 'zh' ? '订阅' : '정기 구독'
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
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl border-b">
              <div className="flex justify-between items-start mb-4">
                <div></div>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="text-4xl mb-4">✨</div>
              <h2 className="ghibli-title text-2xl font-bold text-blue-800 mb-2">
                {language === 'en' ? 'Choose Your Tarot Journey' :
                 language === 'ja' ? 'あなたのタロットの旅を選択してください' :
                 language === 'zh' ? '选择您的塔罗之旅' : '당신만의 타로 여정을 선택하세요'}
              </h2>
              <p className="ghibli-text text-gray-600">
                {language === 'en' ? 'Enjoy tarot in the way that best suits your needs' :
                 language === 'ja' ? 'あなたのニーズに最適な方法でタロットをお楽しみください' :
                 language === 'zh' ? '以最适合您需要的方式享受塔罗' : '필요에 맞는 최적의 방식으로 타로를 즐기세요'}
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center bg-gray-50 px-6 py-4">
              {Object.entries(tabNames).map(([key, name]) => (
                <button
                  key={key}
                  onClick={() => setSelectedTab(key as any)}
                  className={`px-6 py-3 mx-2 rounded-full font-medium transition-all ${
                    selectedTab === key
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            {/* Pricing Cards */}
            <div className="p-6">
              <motion.div
                key={selectedTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`grid gap-4 mb-8 ${selectedTab === 'subscription' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' : 'grid-cols-1 md:grid-cols-3'}`}
              >
                {pricingOptions[selectedTab].map((option) => (
                  <motion.div
                    key={option.id}
                    className={`relative bg-gradient-to-br ${option.color} border-2 border-gray-200 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {option.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="bg-purple-500 text-white text-xs px-3 py-1 rounded-full">
                          {language === 'en' ? 'Popular' :
                           language === 'ja' ? '人気' :
                           language === 'zh' ? '热门' : '인기'}
                        </div>
                      </div>
                    )}
                    {option.bestValue && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
                          {language === 'en' ? 'Best Value' :
                           language === 'ja' ? '最高の価値' :
                           language === 'zh' ? '超值' : 'Best Value'}
                        </div>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <h3 className="ghibli-text text-lg font-bold text-gray-800 mb-2">
                        {option.name}
                      </h3>
                      <div className="mb-2">
                        {option.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ₩{option.originalPrice.toLocaleString()}
                          </span>
                        )}
                        <div className="text-2xl font-bold text-blue-600">
                          ₩{option.price.toLocaleString()}
                        </div>
                      </div>
                      <div className="text-sm text-purple-600 font-medium mb-4">
                        {option.value} {option.period && `• ${option.period}`}
                      </div>
                      <ul className="text-xs text-gray-600 space-y-1 text-left mb-4">
                        {option.features.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                      
                      {/* 플랫폼별 결제 버튼들 */}
                      <div className="space-y-2">
                        {showPayPal && (
                          <div className="space-y-2">
                            <div className="text-xs text-gray-500 mb-2">International Payment</div>
                            <Button
                              onClick={() => {
                                // PayPal 결제 처리 - 별도 페이지로 이동
                                localStorage.setItem('paypal_package', JSON.stringify({
                                  ...option,
                                  usdAmount: (option.price / 1350).toFixed(2)
                                }));
                                window.location.href = '/paypal-checkout';
                              }}
                              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg"
                            >
                              PayPal 결제 (${(option.price / 1350).toFixed(2)})
                            </Button>
                          </div>
                        )}
                        
                        {showIAP && (
                          <div className="space-y-2">
                            <Button
                              onClick={() => handleTestPurchase(option)}
                              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg"
                            >
                              App Store 결제
                            </Button>
                            <div className="text-xs text-gray-500">
                              앱스토어 내 결제로 진행됩니다
                            </div>
                          </div>
                        )}
                        
                        {/* 개발/테스트용 버튼 (모든 플랫폼) */}
                        <div className="pt-2 border-t border-gray-200">
                          <Button
                            onClick={() => handleTestPurchase(option)}
                            variant="outline"
                            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-1 px-4 rounded-lg text-xs"
                          >
                            테스트 구매 (개발용)
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Bottom CTA */}
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-4">
                  {selectedTab === 'credit' && '필요할 때마다 개별 구매'}
                  {selectedTab === 'subscription' && '무제한으로 자유롭게 이용'}
                </div>
                
                <motion.button
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const popularOption = pricingOptions[selectedTab].find(o => o.popular) || pricingOptions[selectedTab][0];
                    handlePurchase(popularOption);
                  }}
                >
                  지금 시작하기
                </motion.button>
                
                {/* 구독 관리 링크 */}
                <div className="mt-6 pt-4 border-t border-amber-200">
                  <p className="ghibli-text text-sm text-amber-600 mb-3">
                    이미 구독 중이신가요?
                  </p>
                  <Button
                    onClick={() => window.location.href = '/subscription'}
                    variant="outline"
                    className="ghibli-button text-sm px-6 py-2 border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    구독 관리 및 환불
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HybridSubscriptionModal;