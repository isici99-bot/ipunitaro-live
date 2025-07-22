import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SubscriptionTier {
  id: string;
  name: string;
  price: number;
  period: string;
  color: string;
  features: string[];
  popular?: boolean;
  bestValue?: boolean;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  // 새로운 구독 요금제
  const subscriptionTiers: SubscriptionTier[] = [
    {
      id: 'daily',
      name: '하루구독',
      price: 990,
      period: '1일',
      color: 'from-green-100 to-emerald-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '24시간 이용 가능'
      ]
    },
    {
      id: 'weekly',
      name: '1주구독',
      price: 5900,
      period: '7일',
      color: 'from-blue-100 to-cyan-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '7일간 이용 가능'
      ]
    },
    {
      id: 'monthly',
      name: '한달구독',
      price: 19900,
      period: '30일',
      color: 'from-purple-100 to-pink-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '30일간 이용 가능'
      ],
      popular: true
    },
    {
      id: 'quarterly',
      name: '3개월구독',
      price: 39900,
      period: '90일',
      color: 'from-indigo-100 to-purple-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '90일간 이용 가능'
      ]
    },
    {
      id: 'biannual',
      name: '6개월구독',
      price: 59900,
      period: '180일',
      color: 'from-pink-100 to-rose-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '180일간 이용 가능'
      ]
    },
    {
      id: 'yearly',
      name: '1년구독',
      price: 99900,
      period: '365일',
      color: 'from-amber-100 to-orange-100',
      features: [
        '무제한 타로 리딩',
        '전체 카드 갤러리 접근',
        '고급 AI 해석',
        '365일간 이용 가능'
      ],
      bestValue: true
    }
  ];

  const handleSubscribe = (tierId: string) => {
    const tier = subscriptionTiers.find(t => t.id === tierId);
    if (tier) {
      const subscriptionInfo = {
        id: tierId,
        name: tier.name,
        price: tier.price,
        period: tier.period,
        type: 'subscription',
        features: tier.features
      };
      onClose();
      setTimeout(() => {
        window.location.href = `/checkout?package=${encodeURIComponent(JSON.stringify(subscriptionInfo))}`;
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
            className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="flex justify-between items-center">
                <h2 className="ghibli-title text-2xl font-bold text-amber-700">
                  ✨ 프리미엄 구독 서비스 ✨
                </h2>
                <button
                  onClick={onClose}
                  className="text-amber-600 hover:text-amber-800 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="ghibli-text text-amber-600 mt-2">
                무제한 타로 리딩으로 인생의 답을 찾아보세요
              </p>
            </div>

            {/* 구독 요금제 */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {subscriptionTiers.map((tier, index) => (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative ghibli-card bg-gradient-to-br ${tier.color} border-2 ${
                      tier.popular ? 'border-purple-300 ring-2 ring-purple-200' : 
                      tier.bestValue ? 'border-amber-300 ring-2 ring-amber-200' : 'border-amber-200'
                    } rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    onClick={() => handleSubscribe(tier.id)}
                  >
                    {/* 배지 */}
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          인기 1위 🔥
                        </span>
                      </div>
                    )}
                    {tier.bestValue && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          최고 가성비 💎
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <h4 className="ghibli-title text-lg font-bold text-amber-800 mb-2">
                        {tier.name}
                      </h4>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-amber-800">₩{tier.price.toLocaleString()}</span>
                        <p className="text-amber-600 text-sm">({tier.period})</p>
                      </div>
                      
                      <ul className="space-y-2 mb-6 text-sm">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="ghibli-text text-amber-700 flex items-center justify-start">
                            <span className="text-green-600 mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
                      >
                        구독하기
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 무료체험 안내 */}
            <div className="p-6 bg-gray-50 rounded-b-2xl">
              <div className="text-center">
                <h3 className="ghibli-title text-lg font-semibold text-gray-700 mb-2">
                  🆓 무료체험 혜택
                </h3>
                <p className="ghibli-text text-gray-600 text-sm">
                  • 하루 1회 무료 타로 리딩<br/>
                  • 갤러리 접근 제한<br/>
                  • 기본 해석 서비스
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubscriptionModal;