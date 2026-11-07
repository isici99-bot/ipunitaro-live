import * as React from 'react';
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { TermsAndRefund } from "@/components/TermsAndRefund";

const SUBSCRIPTION_PLANS = [
  {
    code: 'MONTHLY',
    name: '월간 구독',
    price: 9900,
    credits: 30,
    description: '구독 기간 동안 무제한 리딩 이용',
    features: [
      '구독 기간 중 무제한 리딩',
      '4카드 리딩 자유 이용',
      '언제든 해지 가능',
      '다음 결제일에 자동 갱신',
    ],
    popular: false,
    color: 'from-blue-100 to-indigo-100',
    borderColor: 'border-blue-300',
    buttonColor: 'from-blue-500 to-indigo-500',
  },
  {
    code: 'YEARLY',
    name: '연간 구독',
    price: 99000,
    credits: 400,
    originalPrice: 118800,
    description: '연간 무제한 리딩 (33% 할인)',
    features: [
      '구독 기간 중 무제한 리딩',
      '4카드 리딩 자유 이용',
      '33% 할인 혜택',
      '언제든 해지 가능',
    ],
    popular: true,
    color: 'from-amber-100 to-orange-100',
    borderColor: 'border-amber-400',
    buttonColor: 'from-amber-500 to-orange-500',
  },
];

export default function SubscriptionPage() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedPlan, setSelectedPlan] = React.useState<string | null>(null);
  const { toast } = useToast();

  const handleSubscribe = async (planCode: string) => {
    setIsLoading(true);
    setSelectedPlan(planCode);

    try {
      // apiRequest 대신 직접 fetch 사용 (response body 중복 읽기 문제 해결)
      const response = await fetch('/api/subscription/ready', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planCode,
          userId: 'mock-user-id',
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error(`구독 준비 실패: ${response.status}`);
      }

      const data = await response.json();

      if (!data.tid) {
        throw new Error('정기결제 준비 실패');
      }

      localStorage.setItem('subscription_tid', data.tid);
      localStorage.setItem('subscription_plan_code', planCode);

      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const redirectUrl = isMobile ? data.next_redirect_mobile_url : data.next_redirect_pc_url;

      if (redirectUrl.startsWith('/')) {
        toast({
          title: "테스트 모드",
          description: "정기결제가 테스트 모드로 처리됩니다.",
        });
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 1000);
        return;
      }

      window.location.href = redirectUrl;
    } catch (error: any) {
      console.error('정기결제 오류:', error);
      toast({
        title: "오류",
        description: "정기결제 준비 중 문제가 발생했습니다.",
        variant: "destructive",
      });
      setIsLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="p-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="ghibli-title text-4xl md:text-5xl text-amber-800 mb-4"
        >
          🌙 구독 플랜 🌙
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="ghibli-text text-xl text-amber-700"
        >
          매월 자동으로 구독이 갱신됩니다
        </motion.p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {SUBSCRIPTION_PLANS.map((plan, index) => (
            <motion.div
              key={plan.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-gradient-to-br ${plan.color} rounded-3xl p-6 border-2 ${plan.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    🔥 인기
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="ghibli-title text-2xl text-amber-800 mb-2">
                  {plan.name}
                </h3>
                <p className="ghibli-text text-amber-700">
                  {plan.description}
                </p>
              </div>

              <div className="text-center mb-6">
                {plan.originalPrice && (
                  <p className="text-gray-400 line-through text-lg">
                    ₩{plan.originalPrice.toLocaleString()}
                  </p>
                )}
                <p className="ghibli-title text-4xl text-amber-900">
                  ₩{plan.price.toLocaleString()}
                </p>
                <p className="ghibli-text text-amber-700">
                  {plan.code === 'MONTHLY' ? '/ 월' : '/ 년'}
                </p>
              </div>

              <div className="bg-white/50 rounded-2xl p-4 mb-6">
                <div className="text-center mb-4">
                  <span className="ghibli-title text-3xl text-amber-800">
                    무제한
                  </span>
                  <span className="ghibli-text text-amber-700 ml-2">
                    리딩
                  </span>
                </div>
                
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-amber-800">
                      <span className="text-green-500">✓</span>
                      <span className="ghibli-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => handleSubscribe(plan.code)}
                disabled={isLoading}
                className={`w-full py-4 bg-gradient-to-r ${plan.buttonColor} hover:opacity-90 text-white font-bold rounded-2xl shadow-lg transition-all duration-300`}
                data-testid={`button-subscribe-${plan.code.toLowerCase()}`}
              >
                {isLoading && selectedPlan === plan.code ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    처리 중...
                  </div>
                ) : (
                  `${plan.name} 시작하기`
                )}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6"
        >
          <h3 className="ghibli-title text-xl text-amber-800 mb-4 text-center">
            💳 결제 안내
          </h3>
          <div className="space-y-2 text-amber-700 ghibli-text">
            <p>• 카카오페이를 통해 안전하게 결제됩니다.</p>
            <p>• 정기결제는 매월/매년 자동으로 갱신됩니다.</p>
            <p>• 언제든지 구독을 해지할 수 있습니다.</p>
            <p>• 해지 시 남은 기간에 따라 부분 환불이 가능합니다.</p>
          </div>
        </motion.div>

        <div className="mt-6">
          <TermsAndRefund />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8 space-x-4"
        >
          <Button
            onClick={() => setLocation('/')}
            variant="outline"
            className="px-8 py-4 rounded-full"
            data-testid="button-back-home"
          >
            🏠 홈으로 돌아가기
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
