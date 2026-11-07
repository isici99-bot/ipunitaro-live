import * as React from 'react';
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { useSubscription } from '@/hooks/useSubscription';
import { useToast } from "@/hooks/use-toast";

const KakaoPaySuccess: React.FC = () => {
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = React.useState(true);
  const [paymentResult, setPaymentResult] = React.useState<any>(null);
  const { addCredits } = useSubscription();
  const { toast } = useToast();

  const getPaymentMethodName = (method: string) => {
    const names: Record<string, string> = {
      kakaopay: '카카오페이',
      naverpay: '네이버페이',
      tosspay: '토스페이',
      card: '신용카드'
    };
    return names[method] || '카카오페이';
  };

  const handleSuccess = (result: any) => {
    // 결제 성공 시 크레딧 추가
    if (result && result.amount && result.amount.total) {
      // 상품명에서 크레딧 수량 추출 (간단한 방법)
      const itemName = result.item_name || '';
      let creditAmount = 1; // 기본값
      
      if (itemName.includes('3회')) creditAmount = 3;
      else if (itemName.includes('9회')) creditAmount = 9;
      
      addCredits(creditAmount, {
        type: 'credit',
        name: itemName,
        price: result.amount.total,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
      });

      toast({
        title: "결제 완료!",
        description: `${itemName}이 성공적으로 구매되었습니다.`,
      });
    }

    // 모든 저장소 정리
    const removeStorageItem = (key: string) => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    };

    removeStorageItem('kakaopay_tid');
    removeStorageItem('kakaopay_partner_order_id');
    removeStorageItem('kakaopay_partner_user_id');
    removeStorageItem('kakaopay_in_progress');
    removeStorageItem('payment_item_name');
    removeStorageItem('payment_amount');
  };

  React.useEffect(() => {
    const processPayment = async () => {
      try {
        // URL에서 결제 정보 추출
        const urlParams = new URLSearchParams(window.location.search);
        const pgToken = urlParams.get('pg_token');
        const paymentMethod = urlParams.get('method') || 'kakaopay';
        
        console.log('🔍 Success page - URL params:', {
          pg_token: pgToken,
          method: paymentMethod,
          fullUrl: window.location.href
        });
        
        // URL에서 tid 직접 추출 (우선순위 1)
        const tidFromUrl = urlParams.get('tid');
        const orderIdFromUrl = urlParams.get('order_id');
        
        const getStorageItem = (key: string) => localStorage.getItem(key) || sessionStorage.getItem(key);
        
        const tid = tidFromUrl || getStorageItem('kakaopay_tid');
        const partnerOrderId = orderIdFromUrl || getStorageItem('kakaopay_partner_order_id');

        console.log('📋 결제 정보 상태:', { tid, partnerOrderId, pgToken, orderIdFromUrl });

        const storedError = localStorage.getItem('kakaopay_error') || sessionStorage.getItem('kakaopay_error');

        if (!pgToken && !tid) {
          if (storedError) {
            throw new Error(storedError);
          }
          console.warn('⚠️ 결제 정보가 완전히 유실되었습니다. 3초 후 메인으로 이동합니다.');
          toast({
            title: "결제 정보 유실",
            description: "결제 정보를 찾을 수 없습니다. 메인 페이지로 이동합니다.",
            variant: "destructive",
          });
          setTimeout(() => setLocation('/'), 3000);
          return;
        }

        if (!pgToken) {
          console.warn('⚠️ pg_token이 없습니다. 저장소 정보로 계속 진행...');
          // tid가 있으면 결제 완료로 간주 (모바일 환경 대응)
          if (tid) {
            console.log('✅ TID 발견, 승인 처리 시도...');
            const result = {
              tid: tid,
              item_name: getStorageItem('payment_item_name') || '타로 리딩',
              amount: { total: parseInt(getStorageItem('payment_amount') || '900') },
              payment_method: paymentMethod
            };
            setPaymentResult(result);
            handleSuccess(result);
            return;
          }
        }

        if (!tid) {
          throw new Error('결제 정보(TID)가 없습니다.');
        }

        // 결제 방법별 승인 처리
        let result;
        if (paymentMethod === 'kakaopay') {
          // 카카오페이 결제 승인 요청
          const response = await fetch('/api/kakaopay/approve', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              pg_token: pgToken,
              tid: tid,
              order_id: partnerOrderId
            }),
          });

          if (!response.ok) {
            throw new Error('결제 승인 실패');
          }

          result = await response.json();
        } else {
          // 기타 결제 수단 (테스트 모드)
          result = {
            item_name: localStorage.getItem('payment_item_name') || '1회 리딩',
            amount: {
              total: parseInt(localStorage.getItem('payment_amount') || '900')
            },
            payment_method: paymentMethod
          };
        }
        setPaymentResult(result);
        handleSuccess(result);
      } catch (error: any) {
        console.error('결제 처리 오류:', error);
        toast({
          title: "결제 오류",
          description: error.message || "결제 처리 중 문제가 발생했습니다.",
          variant: "destructive",
        });
        localStorage.removeItem('kakaopay_error');
        sessionStorage.removeItem('kakaopay_error');
      } finally {
        setIsProcessing(false);
      }
    };

    processPayment();
  }, [addCredits, toast]);

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="animate-spin w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h2 className="ghibli-title text-xl font-bold text-amber-800 mb-4">결제 처리 중</h2>
            <p className="ghibli-text text-amber-600">결제를 확인하고 있습니다...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="ghibli-title text-2xl font-bold text-amber-800 mb-4">결제 완료!</h2>
          
          {paymentResult && (
            <div className="text-left mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="ghibli-text text-gray-600">상품명</span>
                <span className="ghibli-text font-bold text-amber-800">{paymentResult.item_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="ghibli-text text-gray-600">결제 금액</span>
                <span className="ghibli-text font-bold text-amber-800">₩{paymentResult.amount?.total?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="ghibli-text text-gray-600">결제 방법</span>
                <span className="ghibli-text text-amber-700">{getPaymentMethodName(paymentResult.payment_method)}</span>
              </div>
            </div>
          )}
          
          <p className="ghibli-text text-amber-600 mb-6">
            구매해주셔서 감사합니다! 이제 타로 리딩을 즐겨보세요.
          </p>
          
          <motion.button
            onClick={() => setLocation('/')}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            타로 리딩 시작하기
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default KakaoPaySuccess;