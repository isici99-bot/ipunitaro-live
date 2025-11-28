import * as React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";

export default function SubscriptionFail() {
  const [, setLocation] = useLocation();

  React.useEffect(() => {
    localStorage.removeItem('subscription_tid');
    localStorage.removeItem('subscription_partner_order_id');
    localStorage.removeItem('subscription_partner_user_id');
    localStorage.removeItem('subscription_plan_code');
  }, []);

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
          ❌
        </motion.div>

        <h1 className="ghibli-title text-3xl text-amber-800 mb-4">
          결제 실패
        </h1>

        <p className="ghibli-text text-amber-700 mb-6">
          결제 처리 중 문제가 발생했습니다. 결제 정보를 확인하시고 다시 시도해주세요.
        </p>

        <div className="bg-red-50 rounded-2xl p-4 mb-6">
          <p className="ghibli-text text-red-700 text-sm">
            문제가 지속되면 고객센터로 연락해주세요.
          </p>
          <p className="ghibli-text text-red-600 text-sm mt-2">
            📞 02-2612-2062
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => setLocation('/subscription')}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-2xl shadow-lg"
            data-testid="button-retry-subscription"
          >
            🔄 다시 시도하기
          </Button>

          <Button
            onClick={() => setLocation('/')}
            variant="outline"
            className="w-full py-3 rounded-2xl"
            data-testid="button-back-home"
          >
            🏠 홈으로 돌아가기
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
