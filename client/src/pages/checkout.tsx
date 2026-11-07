import * as React from 'react';
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

// Stripe 공개 키 확인
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckoutFormProps {
  packageInfo: any;
  onSuccess: () => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ packageInfo, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [clientSecret, setClientSecret] = React.useState<string>('');

  React.useEffect(() => {
    // 결제 인텐트 생성
    const createPaymentIntent = async () => {
      try {
        const response = await apiRequest('POST', '/api/create-payment-intent', {
          amount: packageInfo.price,
          tier: packageInfo.id,
          type: packageInfo.type || 'subscription'
        });
        const data = await response.json();
        setClientSecret(data.clientSecret);
      } catch (error) {
        toast({
          title: "결제 준비 실패",
          description: "결제 시스템을 준비하는 중 오류가 발생했습니다.",
          variant: "destructive",
        });
      }
    };

    createPaymentIntent();
  }, [packageInfo, toast]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    setIsProcessing(true);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setIsProcessing(false);
      return;
    }

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: '이푸니타로 사용자',
          },
        }
      });

      if (error) {
        toast({
          title: "결제 실패",
          description: error.message || "결제 처리 중 오류가 발생했습니다.",
          variant: "destructive",
        });
      } else if (paymentIntent.status === 'succeeded') {
        // 결제 성공 - 패키지 타입에 따라 다르게 처리
        if (packageInfo.type === 'credit') {
          // 크레딧 패키지 처리
          const existingData = JSON.parse(localStorage.getItem('subscription') || '{}');
          const currentCredits = existingData.credits || 0;
          
          // 패키지별 크레딧 추가
          let creditsToAdd = 0;
          switch (packageInfo.id) {
            case 'credit-1': creditsToAdd = 1; break;
            case 'credit-3': creditsToAdd = 3; break;
            case 'credit-9': creditsToAdd = 9; break;
            default: creditsToAdd = 1;
          }
          
          const subscriptionData = {
            ...existingData,
            credits: currentCredits + creditsToAdd,
            hasGalleryAccess: true,
            lastPurchaseDate: new Date().toISOString()
          };
          
          localStorage.setItem('subscription', JSON.stringify(subscriptionData));
        } else {
          // 구독 패키지 처리
          const expiryDate = new Date();
          
          switch (packageInfo.id) {
            case 'weekly': expiryDate.setDate(expiryDate.getDate() + 7); break;
            case 'monthly': expiryDate.setMonth(expiryDate.getMonth() + 1); break;
            case 'quarterly': expiryDate.setMonth(expiryDate.getMonth() + 3); break;
            case 'biannual': expiryDate.setMonth(expiryDate.getMonth() + 6); break;
            case 'yearly': expiryDate.setFullYear(expiryDate.getFullYear() + 1); break;
          }
          
          const subscriptionData = {
            dailyReadingsUsed: 0,
            maxDailyReadings: 999,
            isSubscribed: true,
            subscriptionType: 'subscribed',
            subscriptionExpiryDate: expiryDate.toISOString(),
            hasGalleryAccess: true
          };
          
          localStorage.setItem('subscription', JSON.stringify(subscriptionData));
        }

        toast({
          title: "결제 완료!",
          description: `${packageInfo.name} 구매가 완료되었습니다.`,
        });

        onSuccess();
      }
    } catch (error) {
      toast({
        title: "결제 오류",
        description: "결제 처리 중 예기치 못한 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full"></div>
        <span className="ml-3 ghibli-text">결제 준비 중...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border rounded-lg bg-gradient-to-r from-amber-50 to-orange-50">
        <h3 className="ghibli-title font-bold text-amber-800">{packageInfo.name}</h3>
        <p className="ghibli-text text-amber-700">₩{packageInfo.price.toLocaleString()}</p>
        {packageInfo.features && (
          <ul className="mt-2 text-sm text-amber-600">
            {packageInfo.features.map((feature: string, index: number) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-amber-400 rounded-full mr-2"></span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Payment Method Selection */}
      <div className="p-4 border rounded-lg">
        <label className="block ghibli-text font-semibold mb-4 text-gray-700">
          결제 방법 선택
        </label>
        
        {/* Korean Payment Methods */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 border-2 border-yellow-300 rounded-lg bg-yellow-50 cursor-pointer hover:bg-yellow-100 transition-colors">
            <div className="text-center">
              <div className="text-lg mb-1">💳</div>
              <div className="ghibli-text text-sm font-medium text-yellow-800">카카오페이</div>
            </div>
          </div>
          
          <div className="p-3 border-2 border-green-300 rounded-lg bg-green-50 cursor-pointer hover:bg-green-100 transition-colors">
            <div className="text-center">
              <div className="text-lg mb-1">💰</div>
              <div className="ghibli-text text-sm font-medium text-green-800">네이버페이</div>
            </div>
          </div>
          
          <div className="p-3 border-2 border-blue-300 rounded-lg bg-blue-50 cursor-pointer hover:bg-blue-100 transition-colors">
            <div className="text-center">
              <div className="text-lg mb-1">🏦</div>
              <div className="ghibli-text text-sm font-medium text-blue-800">토스페이</div>
            </div>
          </div>
          
          <div className="p-3 border-2 border-purple-300 rounded-lg bg-purple-50 cursor-pointer hover:bg-purple-100 transition-colors">
            <div className="text-center">
              <div className="text-lg mb-1">📱</div>
              <div className="ghibli-text text-sm font-medium text-purple-800">삼성페이</div>
            </div>
          </div>
        </div>
        
        <div className="text-center text-sm text-gray-500 mb-4">또는</div>
        
        <label className="block ghibli-text font-semibold mb-2 text-gray-700">
          신용/체크카드
        </label>
        <CardElement
          options={{
            hidePostalCode: true,
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
            },
          }}
        />
      </div>

      <motion.button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isProcessing ? '결제 진행 중...' : `₩${packageInfo.price.toLocaleString()} 결제하기`}
      </motion.button>
    </form>
  );
};

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [packageInfo, setPackageInfo] = React.useState<any>(null);
  const [error, setError] = React.useState<string>('');

  React.useEffect(() => {
    // URL에서 패키지 정보 파싱
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    
    if (packageParam) {
      try {
        // URL 파라미터가 이미 디코딩된 상태일 수 있으므로 직접 파싱 시도
        let parsed;
        try {
          parsed = JSON.parse(packageParam);
        } catch (firstError) {
          // 디코딩이 필요한 경우
          const decoded = decodeURIComponent(packageParam);
          parsed = JSON.parse(decoded);
        }
        setPackageInfo(parsed);
      } catch (error) {
        console.error('패키지 정보 파싱 오류:', error);
        setError('패키지 정보를 불러올 수 없습니다. 잠시 후 다시 시도해주세요.');
        setTimeout(() => setLocation('/'), 3000);
      }
    } else {
 
      setError('패키지 정보가 없습니다. 메인 화면에서 다시 선택해주세요.');
      setTimeout(() => setLocation('/'), 3000);
    }
  }, [setLocation]);

  const handleSuccess = () => {
    setTimeout(() => {
      setLocation('/');
    }, 2000);
  };

  // 오류 상태 표시
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-6xl mb-4">😿</div>
            <h2 className="ghibli-title text-xl font-bold text-amber-800 mb-4">결제 준비 중 문제가 발생했습니다</h2>
            <p className="ghibli-text text-amber-600 mb-6">{error}</p>
            <div className="animate-spin w-6 h-6 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="ghibli-text text-sm text-amber-500">곧 메인 화면으로 돌아갑니다...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="ghibli-text text-amber-600">결제 정보를 불러오고 있습니다...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <div className="text-center mb-6">
            <h1 className="ghibli-title text-2xl font-bold text-amber-800 mb-2">
              ✨ 결제하기 ✨
            </h1>
            <p className="ghibli-text text-amber-600">
              안전한 결제 시스템으로 보호됩니다
            </p>
          </div>

          <Elements stripe={stripePromise}>
            <CheckoutForm packageInfo={packageInfo} onSuccess={handleSuccess} />
          </Elements>

          <div className="mt-6 text-center">
            <button
              onClick={() => setLocation('/')}
              className="ghibli-text text-amber-600 hover:text-amber-800 underline"
            >
              돌아가기
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}