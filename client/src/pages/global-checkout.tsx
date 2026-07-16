import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { CreditCard, Smartphone, Building2, Globe } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";

interface GlobalCheckoutProps {}

const GlobalCheckout: React.FC<GlobalCheckoutProps> = () => {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = React.useState(false);
  const [processingStep, setProcessingStep] = React.useState<string>('');
  const { toast } = useToast();
  const [packageInfo, setPackageInfo] = React.useState<any>(null);
  const { t, language } = useLanguage();

  // 국가별 결제 방법 정의
  const getPaymentMethods = () => {
    switch (language) {
      case 'en': // 미국/영어권
        return [
          {
            id: 'paypal',
            name: 'PayPal',
            icon: Globe,
            description: 'Secure payments worldwide',
            color: 'from-blue-600 to-indigo-700',
            supportedCountries: ['Global']
          }
        ];
      case 'ja': // 일본
        return [
          {
            id: 'jcb',
            name: 'JCB Card',
            icon: CreditCard,
            description: 'JCB クレジットカード',
            color: 'from-green-500 to-teal-600',
            supportedCountries: ['JP']
          },
          {
            id: 'konbini',
            name: 'Convenience Store',
            icon: Building2,
            description: 'セブン-イレブン、ローソン、ファミマ',
            color: 'from-orange-500 to-red-600',
            supportedCountries: ['JP']
          }
        ];
      case 'zh': // 중국
        return [
          {
            id: 'wechatpay',
            name: 'WeChat Pay',
            icon: Smartphone,
            description: '微信支付',
            color: 'from-green-400 to-emerald-600',
            supportedCountries: ['CN']
          },
          {
            id: 'alipay',
            name: 'Alipay',
            icon: Smartphone,
            description: '支付宝',
            color: 'from-blue-400 to-cyan-600',
            supportedCountries: ['CN']
          },
          {
            id: 'unionpay',
            name: 'UnionPay',
            icon: CreditCard,
            description: '银联卡',
            color: 'from-red-500 to-pink-600',
            supportedCountries: ['CN']
          }
        ];
      default: // 한국 (기본값)
        return [
          {
            id: 'kakaopay',
            name: '카카오페이',
            icon: Smartphone,
            description: '간편하고 안전한 결제',
            color: 'from-yellow-400 to-orange-500',
            supportedCountries: ['KR']
          },
          {
            id: 'naverpay',
            name: '네이버페이',
            icon: Smartphone,
            description: '네이버 간편결제',
            color: 'from-green-500 to-emerald-600',
            supportedCountries: ['KR']
          },
          {
            id: 'tosspay',
            name: '토스페이',
            icon: Smartphone,
            description: '토스 간편결제',
            color: 'from-blue-500 to-indigo-600',
            supportedCountries: ['KR']
          },
          {
            id: 'card_kr',
            name: '신용/체크카드',
            icon: CreditCard,
            description: 'Visa, MasterCard, 국내카드',
            color: 'from-gray-600 to-gray-800',
            supportedCountries: ['KR']
          }
        ];
    }
  };

  const paymentMethods = getPaymentMethods();

  React.useEffect(() => {
    // localStorage에서 패키지 정보 가져오기
    const localPackageData = localStorage.getItem('checkout_package');
    
    if (localPackageData) {
      try {
        const parsed = JSON.parse(localPackageData);
        setPackageInfo(parsed);
        localStorage.removeItem('checkout_package');
        return;
      } catch (error) {
        console.error('패키지 파싱 오류:', error);
      }
    }

    // URL에서 패키지 정보 파싱
    const urlParams = new URLSearchParams(window.location.search);
    const packageData = urlParams.get('package');
    
    if (packageData) {
      try {
        const decoded = decodeURIComponent(packageData);
        const parsed = JSON.parse(decoded);
        setPackageInfo(parsed);
      } catch (error) {
        console.error('URL 패키지 정보 파싱 오류:', error);
        
        const fallbackPackage = {
          id: 'fallback',
          type: 'credit',
          name: language === 'en' ? 'Single Tarot Reading' : 
                language === 'ja' ? 'タロットリーディング1回' :
                language === 'zh' ? '塔罗占卜1次' : '타로 리딩 1회',
          price: 1900,
          value: language === 'en' ? '1 Full Reading' :
                 language === 'ja' ? 'リーディング1回分' :
                 language === 'zh' ? '完整占卜1次' : '리딩 1회 이용',
          features: [
            language === 'en' ? 'Tarot Reading x1' :
            language === 'ja' ? 'タロット占い1回' :
            language === 'zh' ? '塔罗占卜1次' : '타로 리딩 1회'
          ],
          color: 'from-green-100 to-emerald-100'
        };
        setPackageInfo(fallbackPackage);
      }
    } else {
      setLocation("/");
    }
  }, [setLocation, toast, language]);

  // 글로벌 결제 처리 함수
  const handleGlobalPayment = async (paymentMethod: string) => {
    if (!packageInfo) {
      toast({
        title: language === 'en' ? "Error" : 
               language === 'ja' ? "エラー" :
               language === 'zh' ? "错误" : "오류",
        description: language === 'en' ? "Package information not found" :
                     language === 'ja' ? "パッケージ情報が見つかりません" :
                     language === 'zh' ? "未找到套餐信息" : "패키지 정보를 찾을 수 없습니다",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    const steps = [
      language === 'en' ? "Initializing payment..." : 
      language === 'ja' ? "決済を開始しています..." :
      language === 'zh' ? "正在初始化支付..." : "결제를 시작하고 있습니다...",
      
      language === 'en' ? "Connecting to payment gateway..." :
      language === 'ja' ? "決済ゲートウェイに接続しています..." :
      language === 'zh' ? "正在连接支付网关..." : "결제 게이트웨이에 연결 중...",
      
      language === 'en' ? "Processing payment..." :
      language === 'ja' ? "決済を処理しています..." :
      language === 'zh' ? "正在处理支付..." : "결제를 처리하고 있습니다...",
      
      language === 'en' ? "Finalizing transaction..." :
      language === 'ja' ? "取引を完了しています..." :
      language === 'zh' ? "正在完成交易..." : "거래를 완료하고 있습니다..."
    ];

    try {
      for (let i = 0; i < steps.length; i++) {
        setProcessingStep(steps[i]);
        await new Promise(resolve => setTimeout(resolve, 1500));
      }

      // 글로벌 결제 API 호출 (엑심베이, 페이레터 등 통합)
      const response = await apiRequest("POST", "/api/global-payment/process", {
        paymentMethod,
        packageInfo,
        language,
        amount: packageInfo.price,
        currency: language === 'en' ? 'USD' :
                  language === 'ja' ? 'JPY' :
                  language === 'zh' ? 'CNY' : 'KRW'
      });

      if (response.ok) {
        const result = await response.json();
        
        // Adyen 결제 링크가 있으면 리디렉션 (일본/중국 결제)
        if (result.paymentLink) {
          // 결제 정보를 localStorage에 임시 저장
          const creditAmount = packageInfo.id === 'credit-1' ? 1 :
                              packageInfo.id === 'credit-3' ? 3 :
                              packageInfo.id === 'credit-9' ? 9 : 1;
          
          const pendingPayment = {
            method: paymentMethod,
            amount: packageInfo.price,
            currency: language === 'en' ? 'USD' :
                      language === 'ja' ? 'JPY' :
                      language === 'zh' ? 'CNY' : 'KRW',
            credits: creditAmount,
            reference: result.reference,
            status: 'pending'
          };
          localStorage.setItem('pending_payment', JSON.stringify(pendingPayment));
          
          // Adyen 결제 페이지로 리디렉션
          window.location.href = result.paymentLink;
          return;
        }
        
        // 일반 결제 완료 처리 (카카오페이 등)
        const creditAmount = packageInfo.id === 'credit-1' ? 1 :
                            packageInfo.id === 'credit-3' ? 3 :
                            packageInfo.id === 'credit-9' ? 9 : 1;
        
        const paymentInfo = {
          method: paymentMethod,
          amount: packageInfo.price,
          currency: language === 'en' ? 'USD' :
                    language === 'ja' ? 'JPY' :
                    language === 'zh' ? 'CNY' : 'KRW',
          credits: creditAmount,
          transactionId: result.transactionId
        };
        localStorage.setItem('completed_payment', JSON.stringify(paymentInfo));
        
        toast({
          title: language === 'en' ? "Payment Successful!" :
                 language === 'ja' ? "決済完了！" :
                 language === 'zh' ? "支付成功！" : "결제 완료!",
          description: language === 'en' ? "Your purchase has been processed successfully." :
                       language === 'ja' ? "ご購入が正常に処理されました。" :
                       language === 'zh' ? "您的购买已成功处理。" : "구매가 성공적으로 처리되었습니다.",
        });

        // 결제 완료 페이지로 이동
        setLocation("/payment-success");
      } else {
        throw new Error("Payment processing failed");
      }
    } catch (error: any) {
      console.error('글로벌 결제 오류:', error);
      
      toast({
        title: language === 'en' ? "Payment Failed" :
               language === 'ja' ? "決済失敗" :
               language === 'zh' ? "支付失败" : "결제 실패",
        description: language === 'en' ? "Please try again or choose a different payment method." :
                     language === 'ja' ? "再試行するか、別の決済方法を選択してください。" :
                     language === 'zh' ? "请重试或选择其他支付方式。" : "다시 시도하거나 다른 결제 방법을 선택해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setProcessingStep('');
    }
  };

  if (!packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-4">
      <div className="max-w-4xl mx-auto pt-8">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2 ghibli-title">
            {language === 'en' ? 'Complete Your Purchase' :
             language === 'ja' ? 'ご購入の完了' :
             language === 'zh' ? '完成购买' : '결제 완료하기'}
          </h1>
          <p className="text-gray-600 ghibli-text">
            {language === 'en' ? 'Choose your preferred payment method' :
             language === 'ja' ? 'お好みの決済方法を選択してください' :
             language === 'zh' ? '选择您偏好的支付方式' : '원하시는 결제 방법을 선택해주세요'}
          </p>
        </motion.div>

        {/* 이용약관 및 환불규정 */}
        <div className="mb-8">
          <TermsAndRefund />
        </div>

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

          {/* 결제 방법 선택 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 ghibli-title">
              {language === 'en' ? 'Payment Methods' :
               language === 'ja' ? '決済方法' :
               language === 'zh' ? '支付方式' : '결제 방법'}
            </h2>

            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <motion.button
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleGlobalPayment(method.id)}
                  disabled={isLoading}
                  className={`w-full p-4 rounded-xl bg-gradient-to-r ${method.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <method.icon className="w-6 h-6 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">{method.name}</div>
                        <div className="text-sm opacity-90">{method.description}</div>
                      </div>
                    </div>
                    <div className="text-xs opacity-75">
                      {method.supportedCountries.join(', ')}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* 처리 중 상태 */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 bg-blue-50 rounded-xl text-center"
              >
                <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-blue-700 font-medium">{processingStep}</p>
              </motion.div>
            )}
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
            disabled={isLoading}
            className="text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50"
          >
            {language === 'en' ? 'Cancel and return to home' :
             language === 'ja' ? 'キャンセルしてホームに戻る' :
             language === 'zh' ? '取消并返回首页' : '취소하고 홈으로 돌아가기'}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default GlobalCheckout;