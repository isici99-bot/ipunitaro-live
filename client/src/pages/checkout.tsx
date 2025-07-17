import { useState, useEffect } from 'react';
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckoutFormProps {
  tier: string;
  amount: number;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ tier, amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || isProcessing) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
      });

      if (error) {
        toast({
          title: "결제 실패",
          description: error.message,
          variant: "destructive",
        });
      } else {
        // 결제 성공 처리
        if (paymentType === 'onetime') {
          // 1회성 결제 - 1회 사용권 추가
          const currentUsage = JSON.parse(localStorage.getItem('subscription') || '{}');
          const oneTimeUsage = parseInt(localStorage.getItem('oneTimeUsage') || '0') + 1;
          localStorage.setItem('oneTimeUsage', oneTimeUsage.toString());
          
          toast({
            title: "결제 성공",
            description: "1회 타로 리딩이 추가되었습니다!",
          });
        } else {
          // 구독 결제
          const subscription = {
            isSubscribed: true,
            tier: tier,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30일 후
            dailyReadingsUsed: 0,
            maxDailyReadings: tier === 'basic' ? 50 : tier === 'premium' ? 100 : 999
          };
          localStorage.setItem('subscription', JSON.stringify(subscription));
          
          toast({
            title: "결제 성공",
            description: "구독이 완료되었습니다!",
          });
        }
        
        setLocation('/');
      }
    } catch (error) {
      toast({
        title: "결제 처리 중 오류",
        description: "잠시 후 다시 시도해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <PaymentElement />
      <motion.button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full ghibli-button bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isProcessing ? '결제 처리 중...' : `₩${amount.toLocaleString()} 결제하기`}
      </motion.button>
    </motion.form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [tier, setTier] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);
  const [paymentType, setPaymentType] = useState<string>('subscription');
  const [, setLocation] = useLocation();

  useEffect(() => {
    // URL 파라미터에서 구독 정보 가져오기
    const params = new URLSearchParams(window.location.search);
    const tierParam = params.get('tier');
    const amountParam = params.get('amount');
    const typeParam = params.get('type') || 'subscription';
    
    if (!tierParam || !amountParam) {
      setLocation('/');
      return;
    }
    
    setTier(tierParam);
    setAmount(parseInt(amountParam));
    setPaymentType(typeParam);
    
    // 결제 인텐트 생성
    apiRequest("POST", "/api/create-payment-intent", { 
      amount: parseInt(amountParam), 
      tier: tierParam,
      type: typeParam
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error('결제 인텐트 생성 실패:', error);
        setLocation('/');
      });
  }, [setLocation]);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="ghibli-text text-amber-700 text-center">결제 준비 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-12">
      <div className="max-w-md mx-auto">
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-center mb-8">
            <h1 className="ghibli-title text-2xl font-bold text-amber-700 mb-2">
              결제하기
            </h1>
            <p className="ghibli-text text-amber-600">
              {tier === 'onetime' ? '1회 체험' : tier === 'basic' ? '기본형' : tier === 'premium' ? '프리미엄' : 'VIP'} 
              {paymentType === 'onetime' ? ' 결제' : ' 구독'}
            </p>
            <p className="text-2xl font-bold text-purple-600 mt-2">
              {paymentType === 'onetime' ? '₩' : '월 ₩'}{amount.toLocaleString()}
            </p>
            <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">💳 지원되는 결제 수단:</p>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <span className="bg-white px-2 py-1 rounded text-gray-700">신용카드</span>
                <span className="bg-yellow-100 px-2 py-1 rounded text-gray-700">카카오페이</span>
                <span className="bg-green-100 px-2 py-1 rounded text-gray-700">네이버페이</span>
                <span className="bg-blue-100 px-2 py-1 rounded text-gray-700">페이코</span>
                <span className="bg-purple-100 px-2 py-1 rounded text-gray-700">삼성페이</span>
              </div>
            </div>
          </div>

          <Elements stripe={stripePromise} options={{ 
            clientSecret,
            appearance: {
              theme: 'flat',
              variables: {
                colorPrimary: '#8B5CF6',
                colorBackground: '#ffffff',
                colorText: '#374151',
                colorDanger: '#EF4444',
                fontFamily: 'system-ui, sans-serif',
                spacingUnit: '4px',
                borderRadius: '8px',
              }
            }
          }}>
            <CheckoutForm tier={tier} amount={amount} />
          </Elements>
        </motion.div>
      </div>
    </div>
  );
}