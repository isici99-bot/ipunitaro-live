import * as React from 'react';
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function SubscriptionSuccess() {
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = React.useState(true);
  const [isComplete, setIsComplete] = React.useState(false);
  const [subscriptionInfo, setSubscriptionInfo] = React.useState<any>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    const processSubscription = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const pgToken = urlParams.get('pg_token');
        
        const tid = localStorage.getItem('subscription_tid');
        const partnerOrderId = localStorage.getItem('subscription_partner_order_id');
        const partnerUserId = localStorage.getItem('subscription_partner_user_id');
        const planCode = localStorage.getItem('subscription_plan_code');

        if (!tid || !partnerOrderId || !partnerUserId) {
          if (urlParams.get('test') === 'true') {
            setSubscriptionInfo({
              planCode: 'MONTHLY',
              planName: '월간 구독',
              credits: 30,
              nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('ko-KR'),
            });
            setIsProcessing(false);
            setIsComplete(true);
            return;
          }
          throw new Error('정기결제 정보가 없습니다.');
        }

        const response = await apiRequest('POST', '/api/subscription/approve', {
          pg_token: pgToken || 'test_token',
          tid,
          partner_order_id: partnerOrderId,
          partner_user_id: partnerUserId,
          plan_code: planCode,
        });

        const data = await response.json();

        const plans: Record<string, { name: string; credits: number }> = {
          MONTHLY: { name: '월간 구독', credits: 30 },
          YEARLY: { name: '연간 구독', credits: 400 },
        };

        const plan = plans[planCode || 'MONTHLY'];

        setSubscriptionInfo({
          sid: data.sid,
          planCode: planCode,
          planName: plan.name,
          credits: plan.credits,
          nextBillingDate: new Date(data.next_billing_date || Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('ko-KR'),
        });

        localStorage.removeItem('subscription_tid');
        localStorage.removeItem('subscription_partner_order_id');
        localStorage.removeItem('subscription_partner_user_id');
        localStorage.removeItem('subscription_plan_code');

        if (data.sid) {
          localStorage.setItem('subscription_sid', data.sid);
        }

        setIsComplete(true);
        
        toast({
          title: "구독 완료! 🎉",
          description: `${plan.name}이 활성화되었습니다.`,
        });
      } catch (error: any) {
        console.error('정기결제 승인 오류:', error);
        toast({
          title: "오류",
          description: error.message || "정기결제 처리 중 문제가 발생했습니다.",
          variant: "destructive",
        });
        setTimeout(() => setLocation('/subscription'), 2000);
      } finally {
        setIsProcessing(false);
      }
    };

    processSubscription();
  }, [toast, setLocation]);

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center max-w-md w-full shadow-xl"
        >
          <div className="animate-spin w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-6"></div>
          <h2 className="ghibli-title text-2xl text-amber-800 mb-4">
            구독 처리 중...
          </h2>
          <p className="ghibli-text text-amber-700">
            잠시만 기다려주세요
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center max-w-md w-full shadow-xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="text-6xl mb-6"
        >
          🎉
        </motion.div>

        <h1 className="ghibli-title text-3xl text-amber-800 mb-4">
          구독 완료!
        </h1>

        <p className="ghibli-text text-amber-700 mb-6">
          {subscriptionInfo?.planName}이 성공적으로 활성화되었습니다.
        </p>

        {subscriptionInfo && (
          <div className="bg-amber-50 rounded-2xl p-6 mb-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="ghibli-text text-amber-700">구독 플랜</span>
              <span className="ghibli-title text-amber-800">{subscriptionInfo.planName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="ghibli-text text-amber-700">이용 가능 혜택</span>
              <span className="ghibli-title text-amber-800">구독 기간 중 무제한 리딩</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="ghibli-text text-amber-700">다음 결제일</span>
              <span className="ghibli-title text-amber-800">{subscriptionInfo.nextBillingDate}</span>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <Button
            onClick={() => setLocation('/')}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-2xl shadow-lg"
            data-testid="button-start-reading"
          >
            🔮 타로 리딩 시작하기
          </Button>

          <Button
            onClick={() => setLocation('/credit-history')}
            variant="outline"
            className="w-full py-3 rounded-2xl"
            data-testid="button-view-credits"
          >
            💰 구매 내역 확인하기
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
