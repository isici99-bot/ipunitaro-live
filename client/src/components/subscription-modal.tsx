import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Check, Crown, Star, Sparkles, X } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: (plan: 'monthly' | 'yearly') => void;
}

const handleCheckout = (plan: string, amount: number) => {
  const params = new URLSearchParams({
    plan: plan,
    amount: amount.toString()
  });
  window.location.href = `/checkout?${params.toString()}`;
};

const plans = [
  {
    id: 'monthly',
    name: '월간 프리미엄',
    price: '9,900',
    period: '월',
    badge: '인기',
    badgeColor: 'bg-purple-600',
    features: [
      '무제한 타로 리딩',
      '맞춤형 질문 리딩',
      '상세한 카드 해석',
      '리딩 기록 무제한 저장',
      '프리미엄 카드 덱 액세스',
      '월간 운세 리포트',
      '우선 고객 지원'
    ]
  },
  {
    id: 'yearly',
    name: '연간 프리미엄',
    price: '99,000',
    period: '년',
    originalPrice: '118,800',
    discount: '17% 할인',
    badge: '최고가치',
    badgeColor: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    features: [
      '무제한 타로 리딩',
      '맞춤형 질문 리딩',
      '상세한 카드 해석',
      '리딩 기록 무제한 저장',
      '프리미엄 카드 덱 액세스',
      '월간 운세 리포트',
      '연간 개인 타로 분석',
      '독점 테마 카드',
      '우선 고객 지원',
      '특별 이벤트 초대'
    ]
  }
];

const freeFeatures = [
  '하루 3회 기본 리딩',
  '기본 카드 해석',
  '최근 3개 리딩 기록'
];

export default function SubscriptionModal({ isOpen, onClose, onSubscribe }: SubscriptionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-900 border-purple-500/30">
        <DialogHeader className="text-center pb-6">
          <DialogTitle className="text-3xl font-bold text-white flex items-center justify-center gap-2 mb-2">
            <Crown className="w-8 h-8 text-yellow-400" />
            프리미엄으로 업그레이드
          </DialogTitle>
          <DialogDescription className="text-purple-200 text-lg">
            더 깊이 있는 타로 해석과 무제한 리딩을 경험해보세요
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          {/* Current vs Premium Comparison */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Free Plan */}
            <Card className="bg-white/5 border-gray-600/30 relative">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-white text-lg">무료 플랜</CardTitle>
                <div className="text-2xl font-bold text-gray-300">₩0</div>
              </CardHeader>
              <CardContent className="space-y-3">
                {freeFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Monthly Plan */}
            <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-400/50 relative transform scale-105">
              <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 ${plans[0].badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                {plans[0].badge}
              </div>
              <CardHeader className="text-center pb-4 pt-6">
                <CardTitle className="text-white text-lg flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  {plans[0].name}
                </CardTitle>
                <div className="text-3xl font-bold text-white">
                  ₩{plans[0].price}
                  <span className="text-sm text-purple-200">/{plans[0].period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {plans[0].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-white">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                <Button 
                  onClick={() => handleCheckout('월간 프리미엄', 9900)}
                  className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white"
                >
                  월간 구독 시작
                </Button>
              </CardContent>
            </Card>

            {/* Yearly Plan */}
            <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/50 relative">
              <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 ${plans[1].badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                {plans[1].badge}
              </div>
              <CardHeader className="text-center pb-4 pt-6">
                <CardTitle className="text-white text-lg flex items-center justify-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-400" />
                  {plans[1].name}
                </CardTitle>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-white">
                    ₩{plans[1].price}
                    <span className="text-sm text-yellow-200">/{plans[1].period}</span>
                  </div>
                  <div className="text-sm text-gray-300 line-through">₩{plans[1].originalPrice}</div>
                  <Badge className="bg-green-600 text-white">{plans[1].discount}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {plans[1].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-white">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                <Button 
                  onClick={() => handleCheckout('연간 프리미엄', 99000)}
                  className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold"
                >
                  연간 구독 시작 (17% 할인)
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Premium Benefits Showcase */}
          <div className="bg-gradient-to-r from-purple-600/10 to-indigo-600/10 rounded-xl p-6 border border-purple-400/30">
            <h3 className="text-xl font-bold text-white text-center mb-6 flex items-center justify-center gap-2">
              <Star className="w-6 h-6 text-yellow-400" />
              프리미엄 전용 혜택
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">무제한 리딩</h4>
                    <p className="text-purple-200 text-sm">하루 제한 없이 언제든 타로 리딩을 받아보세요</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">상세한 해석</h4>
                    <p className="text-purple-200 text-sm">sw타로마스터의 전문적이고 깊이 있는 해석</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">프리미엄 카드 덱</h4>
                    <p className="text-purple-200 text-sm">독점 테마와 특별한 카드 디자인 액세스</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">개인 맞춤 분석</h4>
                    <p className="text-purple-200 text-sm">개인별 패턴 분석과 맞춤형 조언 제공</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">월간 운세 리포트</h4>
                    <p className="text-purple-200 text-sm">매월 상세한 개인 운세 분석 리포트</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold">우선 지원</h4>
                    <p className="text-purple-200 text-sm">전담 고객 지원과 빠른 문의 응답</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Guarantee */}
          <div className="text-center bg-green-600/10 border border-green-500/30 rounded-lg p-4">
            <p className="text-green-200 text-sm">
              <strong>7일 무료 체험</strong> • 언제든 취소 가능 • 100% 만족 보장
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}