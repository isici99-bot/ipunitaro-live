import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PricingTier {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
  color: string;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<string>('');

  const pricingTiers: PricingTier[] = [
    {
      id: 'basic',
      name: '기본형',
      price: 9900,
      color: 'from-amber-100 to-orange-100',
      features: [
        '3장 카드 스프레드 해석',
        '메이저 아르카나 갤러리만',
        '일일 50회 리딩',
        '기본 해석 제공',
        '광고 제거'
      ]
    },
    {
      id: 'premium',
      name: '프리미엄',
      price: 19900,
      popular: true,
      color: 'from-purple-100 to-pink-100',
      features: [
        '5장 카드 전문 해석',
        '메이저 + 마이너 1개 슈트 갤러리',
        '✨ AI 심화 분석',
        '무제한 리딩',
        '상세한 심리 해석'
      ]
    },
    {
      id: 'vip',
      name: 'VIP',
      price: 39900,
      color: 'from-emerald-100 to-teal-100',
      features: [
        '🌟 7-9장 마스터 리딩',
        '전체 79장 카드 갤러리',
        '실시간 전문가 상담',
        '맞춤형 운세 분석',
        '월 2회 1:1 상담'
      ]
    }
  ];

  const handleSubscribe = (tierId: string) => {
    const tier = pricingTiers.find(t => t.id === tierId);
    if (tier) {
      // 실제 결제 완료 시뮬레이션
      const confirmPayment = confirm(`${tier.name} (월 ₩${tier.price.toLocaleString()})를 구독하시겠습니까?`);
      if (confirmPayment) {
        // localStorage에 구독 정보 저장
        const subscription = {
          isSubscribed: true,
          tier: tierId,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30일 후
          dailyReadingsUsed: 0,
          maxDailyReadings: tierId === 'basic' ? 50 : tierId === 'premium' ? 100 : 999
        };
        localStorage.setItem('subscription', JSON.stringify(subscription));
        alert(`${tier.name} 구독이 완료되었습니다! 이제 프리미엄 기능을 이용하실 수 있습니다.`);
        window.location.reload(); // 페이지 새로고침으로 구독 상태 반영
      }
    }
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
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="flex justify-between items-center">
                <h2 className="ghibli-title text-2xl font-bold text-amber-700">
                  ✨ 프리미엄 타로 서비스 ✨
                </h2>
                <button
                  onClick={onClose}
                  className="text-amber-600 hover:text-amber-800 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="ghibli-text text-amber-600 mt-2">
                더 깊고 정확한 타로 해석으로 인생의 답을 찾아보세요
              </p>
            </div>

            {/* Pricing Tiers */}
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                {pricingTiers.map((tier) => (
                  <motion.div
                    key={tier.id}
                    className={`relative ghibli-card bg-gradient-to-br ${tier.color} border-2 ${
                      tier.popular ? 'border-purple-300 scale-105' : 'border-amber-200'
                    } rounded-xl p-6 text-center`}
                    whileHover={{ scale: tier.popular ? 1.08 : 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          인기 1위 🔥
                        </span>
                      </div>
                    )}

                    <h3 className="ghibli-title text-xl font-bold text-amber-700 mb-2">
                      {tier.name}
                    </h3>
                    
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-amber-800">
                        ₩{tier.price.toLocaleString()}
                      </span>
                      <span className="text-amber-600 text-sm">/월</span>
                    </div>

                    <ul className="space-y-2 mb-6 text-sm">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="ghibli-text text-amber-700 flex items-center">
                          <span className="mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleSubscribe(tier.id)}
                      className={`w-full ghibli-button py-3 rounded-full font-bold text-white transition-all duration-300 ${
                        tier.popular
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg'
                          : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
                      }`}
                    >
                      {tier.name} 구독하기
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Benefits Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                <h3 className="ghibli-title text-lg font-bold text-purple-700 mb-4 text-center">
                  🌟 프리미엄 구독 혜택 🌟
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="ghibli-text text-purple-600">
                    ✨ 10년 경력 타로 마스터의 전문 해석
                  </div>
                  <div className="ghibli-text text-purple-600">
                    🎯 개인 맞춤형 상세 분석
                  </div>
                  <div className="ghibli-text text-purple-600">
                    💫 AI 기반 심층 심리 분석
                  </div>
                  <div className="ghibli-text text-purple-600">
                    🔮 언제든 해지 가능 (위약금 없음)
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubscriptionModal;