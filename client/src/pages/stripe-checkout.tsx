import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ packageInfo, clientSecret, onSuccess }: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const { language } = useLanguage();
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
        redirect: 'if_required',
      });

      if (error) {
        toast({
          title: language === 'en' ? "Payment Failed" :
                 language === 'ja' ? "決済失敗" :
                 language === 'zh' ? "支付失败" : "결제 실패",
          description: error.message,
          variant: "destructive",
        });
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // 결제 성공 - 실제 PaymentIntent ID 전달
        onSuccess(paymentIntent.id, paymentIntent.client_secret);
      }
    } catch (err: any) {
      toast({
        title: language === 'en' ? "Error" :
               language === 'ja' ? "エラー" :
               language === 'zh' ? "错误" : "오류",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full text-lg py-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
        data-testid="button-submit-payment"
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
            {language === 'en' ? "Processing..." :
             language === 'ja' ? "処理中..." :
             language === 'zh' ? "处理中..." : "처리 중..."}
          </div>
        ) : (
          language === 'en' ? "Pay Now" :
          language === 'ja' ? "今すぐ支払う" :
          language === 'zh' ? "立即支付" : "지금 결제"
        )}
      </Button>
    </form>
  );
};

export default function StripeCheckout() {
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = React.useState("");
  const [packageInfo, setPackageInfo] = React.useState<any>(null);
  const { toast } = useToast();
  const { language } = useLanguage();

  React.useEffect(() => {
    // localStorage에서 패키지 정보 가져오기
    const localPackageData = localStorage.getItem('checkout_package');
    
    if (!localPackageData) {
      toast({
        title: language === 'en' ? "Error" :
               language === 'ja' ? "エラー" :
               language === 'zh' ? "错误" : "오류",
        description: language === 'en' ? "Package information not found" :
                     language === 'ja' ? "パッケージ情報が見つかりません" :
                     language === 'zh' ? "未找到套餐信息" : "패키지 정보를 찾을 수 없습니다",
        variant: "destructive",
      });
      setLocation("/");
      return;
    }

    try {
      const parsed = JSON.parse(localPackageData);
      setPackageInfo(parsed);

      // PaymentIntent 생성
      const currency = language === 'en' ? 'usd' :
                      language === 'ja' ? 'jpy' :
                      language === 'zh' ? 'cny' : 'krw';

      // 통화별 금액 변환 (소수점 유지 - 서버에서 Stripe 변환 처리)
      const convertAmount = (krwAmount: number, targetCurrency: string) => {
        const rates: any = {
          'usd': 1300,
          'jpy': 10,
          'cny': 200,
          'krw': 1
        };
        // 소수점 유지 - 백엔드 convertToStripeAmount에서 cents 변환
        return krwAmount / (rates[targetCurrency] || 1);
      };

      const amount = convertAmount(parsed.price, currency);

      apiRequest("POST", "/api/create-payment-intent", {
        amount,
        currency,
        packageInfo: parsed,
        language
      })
        .then((res) => res.json())
        .then((data) => {
          setClientSecret(data.clientSecret);
        })
        .catch((error) => {
          console.error('PaymentIntent 생성 오류:', error);
          toast({
            title: language === 'en' ? "Error" :
                   language === 'ja' ? "エラー" :
                   language === 'zh' ? "错误" : "오류",
            description: language === 'en' ? "Failed to initialize payment" :
                         language === 'ja' ? "決済の初期化に失敗しました" :
                         language === 'zh' ? "初始化支付失败" : "결제 초기화에 실패했습니다",
            variant: "destructive",
          });
        });
    } catch (error) {
      console.error('패키지 파싱 오류:', error);
      setLocation("/");
    }
  }, [setLocation, toast, language]);

  const handlePaymentSuccess = (paymentIntentId: string, clientSecret: string) => {
    // 결제 정보를 localStorage에 저장 (실제 PaymentIntent ID 포함)
    const creditAmount = packageInfo.id === 'credit-1' ? 1 :
                        packageInfo.id === 'credit-3' ? 3 :
                        packageInfo.id === 'credit-9' ? 9 : 1;

    const currency = language === 'en' ? 'USD' :
                    language === 'ja' ? 'JPY' :
                    language === 'zh' ? 'CNY' : 'KRW';

    const paymentInfo = {
      method: 'stripe',
      amount: packageInfo.price,
      currency,
      credits: creditAmount,
      transactionId: paymentIntentId, // 실제 Stripe PaymentIntent ID
      clientSecret: clientSecret // Stripe client_secret
    };
    localStorage.setItem('completed_payment', JSON.stringify(paymentInfo));
    localStorage.removeItem('checkout_package');

    toast({
      title: language === 'en' ? "Payment Successful!" :
             language === 'ja' ? "決済完了！" :
             language === 'zh' ? "支付成功！" : "결제 완료!",
      description: language === 'en' ? "Your purchase has been processed successfully." :
                   language === 'ja' ? "ご購入が正常に処理されました。" :
                   language === 'zh' ? "您的购买已成功处理。" : "구매가 성공적으로 처리되었습니다.",
    });

    setLocation("/payment-success");
  };

  if (!clientSecret || !packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">
            {language === 'en' ? "Initializing payment..." :
             language === 'ja' ? "決済を初期化しています..." :
             language === 'zh' ? "正在初始化支付..." : "결제를 준비하고 있습니다..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2 ghibli-title">
            {language === 'en' ? 'Complete Your Payment' :
             language === 'ja' ? 'お支払いの完了' :
             language === 'zh' ? '完成支付' : '결제 완료하기'}
          </h1>
          <p className="text-gray-600 ghibli-text">
            {language === 'en' ? 'Secure payment with Stripe' :
             language === 'ja' ? 'Stripeによる安全な決済' :
             language === 'zh' ? '使用Stripe安全支付' : 'Stripe을 통한 안전한 결제'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* 주문 정보 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 ghibli-title">
              {language === 'en' ? 'Order Summary' :
               language === 'ja' ? 'ご注文内容' :
               language === 'zh' ? '订单摘要' : '주문 정보'}
            </h2>
            
            <div className={`p-4 rounded-xl bg-gradient-to-r ${packageInfo.color} mb-4`}>
              <h3 className="font-semibold text-gray-800 ghibli-text">{packageInfo.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{packageInfo.value}</p>
              <div className="text-2xl font-bold text-gray-800 mt-2">
                {language === 'en' ? `$${(packageInfo.price / 1300).toFixed(2)}` :
                 language === 'ja' ? `¥${Math.round(packageInfo.price * 0.1)}` :
                 language === 'zh' ? `¥${(packageInfo.price / 200).toFixed(0)}` :
                 `₩${packageInfo.price.toLocaleString()}`}
              </div>
            </div>

            <div className="space-y-2">
              {packageInfo.features?.map((feature: string, index: number) => (
                <div key={index} className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stripe 결제 양식 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-6 ghibli-title">
              {language === 'en' ? 'Payment Details' :
               language === 'ja' ? 'お支払い情報' :
               language === 'zh' ? '支付信息' : '결제 정보'}
            </h2>

            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm packageInfo={packageInfo} clientSecret={clientSecret} onSuccess={handlePaymentSuccess} />
            </Elements>
          </motion.div>
        </div>

        {/* 취소 버튼 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8"
        >
          <button
            onClick={() => setLocation("/")}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            {language === 'en' ? 'Cancel and return to home' :
             language === 'ja' ? 'キャンセルしてホームに戻る' :
             language === 'zh' ? '取消并返回首页' : '취소하고 홈으로 돌아가기'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
