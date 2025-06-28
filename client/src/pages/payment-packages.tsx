import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLocation } from 'wouter';

const packages = [
  {
    id: '1회',
    name: '1회 질문',
    price: 900,
    description: '타로 질문 1회',
    badge: null,
    popular: false
  },
  {
    id: '3회',
    name: '3회 패키지',
    price: 2500,
    description: '타로 질문 3회 (회당 ₩833)',
    badge: null,
    popular: false
  },
  {
    id: '5회',
    name: '5회 패키지',
    price: 3900,
    description: '타로 질문 5회 (회당 ₩780)',
    badge: null,
    popular: false
  },
  {
    id: '7회',
    name: '7회 패키지',
    price: 5000,
    description: '타로 질문 7회 (회당 ₩714)',
    badge: '인기',
    popular: true
  },
  {
    id: '10회',
    name: '10회 패키지',
    price: 7000,
    description: '타로 질문 10회 (회당 ₩700)',
    badge: null,
    popular: false
  },
  {
    id: '15회',
    name: '15회 패키지',
    price: 9900,
    description: '타로 질문 15회 (회당 ₩660)',
    badge: '최고가치',
    popular: false
  }
];

const handleCheckout = (packageName: string, amount: number) => {
  const params = new URLSearchParams({
    plan: packageName,
    amount: amount.toString()
  });
  window.location.href = `/checkout?${params.toString()}`;
};

export default function PaymentPackages() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-4">
            타로 질문 패키지 선택
          </h1>
          <p className="ghibli-text text-amber-600 text-lg">
            마음이 끌리는 패키지를 선택해주세요
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={pkg.popular ? 'transform scale-105' : ''}
            >
              <Card className={`ghibli-card bg-white/95 backdrop-blur-sm border-2 transition-all duration-300 hover:shadow-xl relative ${
                pkg.popular ? 'border-amber-400 shadow-lg' : 'border-amber-200 hover:border-amber-300'
              }`}>
                {pkg.badge && (
                  <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white ${
                    pkg.badge === '인기' ? 'bg-purple-600' : 'bg-gradient-to-r from-yellow-500 to-orange-500'
                  }`}>
                    {pkg.badge}
                  </div>
                )}
                <CardHeader className="text-center pb-4 pt-6">
                  <CardTitle className="ghibli-title text-xl text-amber-700 mb-2">
                    {pkg.name}
                  </CardTitle>
                  <div className="text-3xl font-bold text-amber-800">
                    ₩{pkg.price.toLocaleString()}
                  </div>
                  <p className="ghibli-text text-amber-600 text-sm mt-2">
                    {pkg.description}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    onClick={() => handleCheckout(pkg.name, pkg.price)}
                    className={`w-full ghibli-button font-bold py-3 rounded-full transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
                    }`}
                  >
                    선택하기
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="ghibli-button bg-white/90 text-amber-700 border-amber-300 hover:bg-amber-50"
          >
            돌아가기
          </Button>
        </motion.div>
      </div>
    </div>
  );
}