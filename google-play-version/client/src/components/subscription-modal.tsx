import React, { useState } from 'react';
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
  bestValue?: boolean;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  
  // 6개 구독 티어 모델 (원래 시스템)
  const subscriptionTiers: SubscriptionTier[] = [
    {
      id: 'daily',
      name: '하루구독',
      price: 990,
      period: '1일',
      color: 'from-green-100 to-emerald-100',
      features: [
        '무제한 타로 리딩',
        '갤러리 이용가능',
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
        '갤러리 이용가능',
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
        '갤러리 이용가능',
        '30일간 이용 가능'
      ]
    },
    {
      id: 'quarterly',
      name: '3개월구독',
      price: 39900,
      period: '90일',
      color: 'from-indigo-100 to-purple-100',
      features: [
        '무제한 타로 리딩',
        '갤러리 이용가능',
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
        '갤러리 이용가능',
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
        '갤러리 이용가능',
        '365일간 이용 가능'
      ],
      bestValue: true
    }
  ];

  const handlePayment = (tier: SubscriptionTier) => {
    setSelectedTier(tier.id);
    const subscriptionInfo = {
      id: tier.id,
      name: tier.name,
      price: tier.price,
      period: tier.period,
      type: 'subscription',
      features: tier.features
    };
    onClose();
    window.location.href = `/checkout?package=${encodeURIComponent(JSON.stringify(subscriptionInfo))}`;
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
              
              <div className="text-4xl mb-4">⭐</div>
              <h2 className="ghibli-title text-2xl font-bold text-blue-800 mb-2">
                구독 시 전체 갤러리 무제한 이용 가능
              </h2>
            </div>

            {/* Subscription Cards - 6개 티어 그리드 */}
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {subscriptionTiers.map((tier) => (
                  <motion.div
                    key={tier.id}
                    className={`relative bg-gradient-to-br ${tier.color} border-2 border-gray-200 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handlePayment(tier)}
                  >
                    {tier.bestValue && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
                          Best Value
                        </div>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <h3 className="ghibli-text text-lg font-bold text-gray-800 mb-2">
                        {tier.name}
                      </h3>
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        ₩{tier.price.toLocaleString()}
                      </div>
                      <p className="ghibli-text text-sm text-gray-600 mb-4">
                        {tier.period} 무제한 갤러리
                      </p>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {tier.features.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Payment Button */}
              <div className="text-center">
                <motion.button
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    // 기본적으로 월간 구독으로 안내
                    const monthlyTier = subscriptionTiers.find(t => t.id === 'monthly');
                    if (monthlyTier) handlePayment(monthlyTier);
                  }}
                >
                  ✨ 구독하고 갤러리 보기 ✨
                </motion.button>
                
                <div className="text-sm text-gray-600 mt-4">
                  ₩990부터 시작 • 무제한 갤러리 이용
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