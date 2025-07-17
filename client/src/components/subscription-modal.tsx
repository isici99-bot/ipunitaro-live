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

  const pricingTiers: PricingTier[] = [
    {
      id: 'package1',
      name: '1회 체험',
      price: 900,
      color: 'from-green-100 to-emerald-100',
      features: [
        '타로 리딩 1회',
        '기본 해석 제공',
        '컵 갤러리 접근 1회',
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
        '회당 ₩833',
        '컵·펜타클·소드·완즈',
        '갤러리 1회 열람',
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
        '회당 ₩780',
        '컵/펜타클/소드 갤러리 1회',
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
        '회당 ₩714',
        '컵/펜타클/소드/완즈 갤러리 1회',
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
        '회당 ₩700',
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
        '회당 ₩660',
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
        '회당 ₩500',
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
        '회당 ₩300',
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
        '회당 ₩100',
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {pricingTiers.map((tier) => (
                  <motion.div
                    key={tier.id}
                    className={`relative ghibli-card bg-gradient-to-br ${tier.color} border-2 ${
                      tier.popular ? 'border-purple-300 scale-105' : tier.bestValue ? 'border-pink-300 scale-105' : 'border-amber-200'
                    } rounded-xl p-6 text-center`}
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
                        <span className="bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                          최고가성비 💎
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
                    </div>

                    <ul className="space-y-2 mb-6 text-sm">
                      {tier.features.map((feature, index) => (
                        <li key={index} className={`ghibli-text text-amber-700 flex items-center ${
                          (tier.id === 'package3' && (feature.includes('컵·펜타클·소드·완즈') || feature.includes('갤러리 1회 열람'))) 
                            ? 'text-xs' 
                            : ''
                        }`}>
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

              {/* Benefits Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                <h3 className="ghibli-title text-lg font-bold text-purple-700 mb-4 text-center">
                  🌟 프리미엄 구독 혜택 🌟
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="ghibli-text text-purple-600">
                    ✨ 전문 타로 마스터 해석 방식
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