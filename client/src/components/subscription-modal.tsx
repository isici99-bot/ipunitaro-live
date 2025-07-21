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
  bestValue?: boolean;
  color: string;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<string>('');

  // 구독 모델 추가
  const subscriptionTiers = [
    {
      id: 'subscription-basic',
      name: '베이직 구독',
      price: 19900,
      type: 'monthly',
      color: 'from-blue-100 to-cyan-100',
      features: [
        '일 5회 타로 리딩',
        '월 150회 제공',
        '베이직 해석 (기본형)',
        '메이저+마이너 무제한',
        '첫 7일 무료'
      ],
      popular: false
    },
    {
      id: 'subscription-premium',
      name: '프리미엄 구독',
      price: 39900,
      type: 'monthly',
      color: 'from-purple-100 to-pink-100',
      features: [
        '일 15회 타로 리딩',
        '월 450회 제공',
        '프리미엄 해석 (감성형)',
        '상세한 카드 분석',
        '첫 7일 무료'
      ],
      popular: true
    },
    {
      id: 'subscription-vip',
      name: 'VIP 구독',
      price: 79900,
      type: 'monthly',
      color: 'from-amber-100 to-orange-100',
      features: [
        '무제한 타로 리딩',
        'VIP 마스터 해석 (전문가급)',
        '에너지 분석 + 구체적 지침',
        '심리학적 통찰 포함',
        '첫 14일 무료'
      ],
      popular: false
    }
  ];

  const pricingTiers: PricingTier[] = [
    {
      id: 'package1',
      name: '1회 체험',
      price: 900,
      color: 'from-green-100 to-emerald-100',
      features: [
        '타로 리딩 1회',
        '베이직 해석 (기본형)',
        '컵갤러리 1회열람',
        '즉시 이용 가능'
      ]
    },
    {
      id: 'package3',
      name: '3회 패키지',
      price: 2500,
      color: 'from-blue-100 to-cyan-100',
      features: [
        '타로 리딩 3회',
        '베이직 해석 (기본형)',
        '컵+펜타클 갤러리 1회열람',
        '7일 이용 가능'
      ]
    },
    {
      id: 'package5',
      name: '5회 패키지',
      price: 3900,
      color: 'from-indigo-100 to-blue-100',
      features: [
        '타로 리딩 5회',
        '베이직 해석 (기본형)',
        '컵+펜타클+소드 1회열람',
        '14일 이용 가능'
      ]
    },
    {
      id: 'package7',
      name: '7회 패키지',
      price: 5000,
      popular: true,
      color: 'from-purple-100 to-pink-100',
      features: [
        '타로 리딩 7회',
        '프리미엄 해석 (감성형)',
        '마이너 갤러리 1회열람',
        '21일 이용 가능'
      ]
    },
    {
      id: 'package10',
      name: '10회 패키지',
      price: 7000,
      color: 'from-pink-100 to-rose-100',
      features: [
        '타로 리딩 10회',
        '프리미엄 해석 (감성형)',
        '메이저+마이너 갤러리 1회',
        '30일 이용 가능'
      ]
    },
    {
      id: 'package15',
      name: '15회 패키지',
      price: 9900,
      color: 'from-amber-100 to-orange-100',
      features: [
        '타로 리딩 15회',
        '프리미엄 해석 (감성형)',
        '메이저+마이너 무제한',
        '45일 이용 가능'
      ]
    },
    {
      id: 'package30',
      name: '30회 패키지',
      price: 15000,
      color: 'from-emerald-100 to-teal-100',
      features: [
        '타로 리딩 30회',
        'VIP 마스터 해석 (전문가급)',
        '메이저+마이너 무제한',
        '60일 이용 가능'
      ]
    },
    {
      id: 'package100',
      name: '100회 패키지',
      price: 30000,
      color: 'from-purple-200 to-pink-200',
      features: [
        '타로 리딩 100회',
        'VIP 마스터 해석 (전문가급)',
        '메이저+마이너 무제한',
        '120일 이용 가능'
      ]
    },
    {
      id: 'package500',
      name: '500회 패키지',
      price: 50000,
      color: 'from-yellow-200 to-amber-200',
      bestValue: true,
      features: [
        '타로 리딩 500회',
        'VIP 마스터 해석 (전문가급)',
        '메이저+마이너 무제한',
        '365일 이용 가능'
      ]
    }
  ];

  const handleSubscribe = (tierId: string) => {
    const tier = pricingTiers.find(t => t.id === tierId);
    if (tier) {
      // 패키지 결제 정보 전달
      const packageInfo = {
        id: tierId,
        name: tier.name,
        price: tier.price,
        count: parseInt(tierId.replace('package', '')) || 1
      };
      onClose();
      setTimeout(() => {
        window.location.href = `/checkout?package=${encodeURIComponent(JSON.stringify(packageInfo))}`;
      }, 100);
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
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="flex justify-between items-center">
                <h2 className="ghibli-title text-2xl font-bold text-amber-700">
                  ✨ 프리미엄 타로 서비스 ✨
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      // 개발/테스트용: localStorage 초기화
                      localStorage.removeItem('subscription');
                      localStorage.removeItem('packageUsage');
                      localStorage.removeItem('packageType');
                      localStorage.removeItem('lastReadingReset');
                      window.location.reload();
                    }}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded text-gray-600"
                    title="테스트용 초기화"
                  >
                    🔄 초기화
                  </button>
                  <button
                    onClick={onClose}
                    className="text-amber-600 hover:text-amber-800 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              <p className="ghibli-text text-amber-600 mt-2">
                더 깊고 정확한 타로 해석으로 인생의 답을 찾아보세요
              </p>
            </div>

            {/* 구독 모델 섹션 */}
            <div className="p-6 border-b border-amber-200">
              <h3 className="ghibli-title text-2xl text-center text-amber-800 mb-6">
                🌟 월정액 구독 🌟
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                {subscriptionTiers.map((tier, index) => (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative ghibli-card bg-gradient-to-br ${tier.color} border-2 ${
                      tier.popular ? 'border-purple-300 scale-105' : 'border-amber-200'
                    } rounded-xl p-4 text-center cursor-pointer`}
                    whileHover={{ scale: tier.popular ? 1.08 : 1.05, y: -5 }}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          인기 1위 🔥
                        </span>
                      </div>
                    )}
                    
                    <h4 className="ghibli-title text-lg font-bold text-amber-700 mb-2">
                      {tier.name}
                    </h4>
                    <div className="mb-3">
                      <span className="text-2xl font-bold text-amber-800">₩{tier.price.toLocaleString()}</span>
                      <span className="text-amber-600 text-sm">/월</span>
                    </div>
                    
                    <ul className="space-y-1 mb-4 text-sm">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="ghibli-text text-amber-700 flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <button
                      onClick={() => {
                        const subscriptionInfo = {
                          id: tier.id,
                          name: tier.name,
                          price: tier.price,
                          type: 'subscription',
                          features: tier.features
                        };
                        onClose();
                        setTimeout(() => {
                          window.location.href = `/checkout?package=${encodeURIComponent(JSON.stringify(subscriptionInfo))}`;
                        }, 100);
                      }}
                      className={`w-full ghibli-button py-2 rounded-full font-bold text-white transition-all duration-300 text-sm ${
                        tier.popular
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg'
                          : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'
                      }`}
                    >
                      구독하기
                    </button>
                    

                  </motion.div>
                ))}
              </div>
            </div>

            {/* 기존 일회성 패키지 */}
            <div className="p-6">
              <h3 className="ghibli-title text-xl text-center text-amber-700 mb-4">
                💰 일회성 패키지 💰
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {pricingTiers.map((tier) => (
                  <motion.div
                    key={tier.id}
                    className={`relative ghibli-card bg-gradient-to-br ${tier.color} border-2 ${
                      tier.popular ? 'border-purple-300 scale-105' : tier.bestValue ? 'border-pink-300 scale-105' : 'border-amber-200'
                    } rounded-xl p-4 text-center`}
                    whileHover={{ scale: tier.popular || tier.bestValue ? 1.08 : 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          인기 1위 🔥
                        </span>
                      </div>
                    )}
                    {tier.bestValue && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="ghibli-text bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          최고가성비 💎
                        </span>
                      </div>
                    )}

                    <h3 className="ghibli-title text-lg font-bold text-amber-700 mb-2">
                      {tier.name}
                    </h3>
                    
                    <div className="mb-3">
                      <span className="ghibli-title text-2xl font-bold text-amber-800">
                        ₩{tier.price.toLocaleString()}
                      </span>
                    </div>

                    <ul className="space-y-1 mb-4 text-sm">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="ghibli-text text-amber-700 flex items-center">
                          <span className="mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleSubscribe(tier.id)}
                      className={`w-full ghibli-button py-2 rounded-full font-bold text-white transition-all duration-300 text-sm ${
                        tier.popular
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg'
                          : tier.bestValue
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg'
                          : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
                      }`}
                    >
                      {tier.name} 구매하기
                    </button>
                  </motion.div>
                ))}
              </div>


            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubscriptionModal;