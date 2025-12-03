import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { TermsAndRefund } from "@/components/TermsAndRefund";

interface KakaoPayCheckoutProps {}

const KakaoPayCheckout: React.FC<KakaoPayCheckoutProps> = () => {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = React.useState(false);
  const [processingStep, setProcessingStep] = React.useState<string>('');
  const { toast } = useToast();
  const [packageInfo, setPackageInfo] = React.useState<any>(null);
  const { t } = useLanguage();

  React.useEffect(() => {
    // localStorage에서 패키지 정보 가져오기 (1차 시도)
    const localPackageData = localStorage.getItem('checkout_package');
    
    if (localPackageData) {
      try {
        const parsed = JSON.parse(localPackageData);
        console.log('Package from localStorage:', parsed);
        setPackageInfo(parsed);
        // 사용 후 삭제
        localStorage.removeItem('checkout_package');
        return;
      } catch (error) {
        console.error('localStorage 패키지 파싱 오류:', error);
      }
    }

    // URL에서 패키지 정보 파싱 (2차 시도 - 백업)
    const urlParams = new URLSearchParams(window.location.search);
    const packageData = urlParams.get('package');
    
    if (packageData) {
      try {
        const decoded = decodeURIComponent(packageData);
        const parsed = JSON.parse(decoded);
        console.log('Package from URL:', parsed);
        setPackageInfo(parsed);
      } catch (error) {
        console.error('URL 패키지 정보 파싱 오류:', error);
        
        // 파싱 실패 시 기본값 설정
        const fallbackPackage = {
          id: 'fallback',
          type: 'credit',
          name: '1회 리딩',
          price: 900,
          value: '1크레딧',
          features: ['타로 리딩 1회'],
          color: 'from-green-100 to-emerald-100'
        };
        setPackageInfo(fallbackPackage);
        
        toast({
          title: "알림",
          description: "기본 패키지로 설정되었습니다.",
        });
      }
    } else {
      // 패키지 정보가 없으면 기본 패키지 설정
      const fallbackPackage = {
        id: 'fallback',
        type: 'credit',
        name: '1회 리딩',
        price: 900,
        value: '1크레딧',
        features: ['타로 리딩 1회'],
        color: 'from-green-100 to-emerald-100'
      };
      setPackageInfo(fallbackPackage);
    }
  }, [toast]);

  // 통합 결제 처리 함수
  const handlePaymentMethod = async (method: 'kakaopay' | 'naverpay' | 'tosspay' | 'card') => {
    if (!packageInfo) {
      toast({
        title: "오류",
        description: "패키지 정보가 없습니다.",
        variant: "destructive",
      });
      setLocation("/");
      return;
    }

    setIsLoading(true);
    
    try {
      // 결제 방법별 처리
      if (method === 'kakaopay') {
        await processKakaoPayment();
      } else {
        await processOtherPayment(method);
      }
    } catch (error: any) {
      console.error(`${method} 결제 오류:`, error);
      toast({
        title: "결제 오류",
        description: "결제 준비 중 문제가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  // 카카오페이 전용 처리
  const processKakaoPayment = async () => {
    try {
      console.log('✅ 1. 카카오페이 준비 시작, packageInfo:', packageInfo);
      
      // apiRequest 대신 직접 fetch 사용 (response body 중복 읽기 문제 해결)
      console.log('✅ 2. API 요청 시작...');
      const response = await fetch('/api/kakaopay/ready', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(packageInfo),
        credentials: 'include'
      });
      console.log('✅ 3. API 응답 받음, response.ok:', response.ok);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API 오류:', response.status, errorText);
        throw new Error(`API 오류: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ 4. JSON 파싱 완료, data:', data);
      
      if (!data.tid) {
        console.error('❌ 5. tid가 없습니다:', data);
        throw new Error('카카오페이 응답에 tid가 없습니다');
      }
      
      console.log('✅ 5. tid 확인됨:', data.tid);
      
      // 중요한 정보를 localStorage에 저장
      localStorage.setItem('kakaopay_tid', data.tid);
      localStorage.setItem('kakaopay_partner_order_id', `ORDER_${Date.now()}`);
      localStorage.setItem('kakaopay_partner_user_id', `USER_${Date.now()}`);
      console.log('✅ 6. localStorage에 tid 저장');
      
      // 모바일인지 확인하여 적절한 URL로 리다이렉트
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const redirectUrl = isMobile ? data.next_redirect_mobile_url : data.next_redirect_pc_url;
      console.log('✅ 7. 리다이렉트 URL:', redirectUrl, '(모바일:', isMobile, ')');
      
      // 테스트 모드인지 확인 (URL이 상대경로로 시작하면 테스트 모드)
      if (redirectUrl.startsWith('/')) {
        console.log('✅ 8. 테스트 모드 감지, 단계별 진행');
        // 테스트 모드: 단계별 진행 시뮬레이션
        setProcessingStep('카카오페이 연결 중...');
        setTimeout(() => {
          setProcessingStep('결제 정보 확인 중...');
          setTimeout(() => {
            setProcessingStep('결제 승인 처리 중...');
            setTimeout(() => {
              console.log('✅ 9. 리다이렉트 실행:', redirectUrl);
              window.location.href = redirectUrl;
            }, 800);
          }, 800);
        }, 800);
        return;
      }
      
      console.log('✅ 8. 실제 카카오페이로 리다이렉트:', redirectUrl);
      // 실제 카카오페이 결제 페이지로 리다이렉트
      window.location.href = redirectUrl;
    } catch (error: any) {
      console.error('❌ 카카오페이 결제 실패:', error);
      throw error;
    }
  };

  // 기타 결제 수단 처리
  const processOtherPayment = async (method: 'naverpay' | 'tosspay' | 'card') => {
    const methodNames: Record<string, string> = {
      naverpay: '네이버페이',
      tosspay: '토스페이', 
      card: '신용카드'
    };

    // 결제 정보를 localStorage에 저장
    localStorage.setItem('payment_item_name', packageInfo.name);
    localStorage.setItem('payment_amount', packageInfo.price.toString());

    // 단계별 진행 시뮬레이션
    setProcessingStep(`${methodNames[method]} 연결 중...`);
    setTimeout(() => {
      setProcessingStep('결제 정보 확인 중...');
      setTimeout(() => {
        setProcessingStep('결제 승인 처리 중...');
        setTimeout(() => {
          // 성공 페이지로 이동 (테스트 모드)
          window.location.href = `/kakaopay/success?pg_token=test_token&method=${method}`;
        }, 800);
      }, 800);
    }, 800);
  };

  // 카카오페이 호환성을 위한 래퍼 함수
  const handleKakaoPayment = () => handlePaymentMethod('kakaopay');

  if (!packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
        <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="ghibli-title text-3xl font-bold text-amber-800 mb-2">
            💰 {t('paymentTitle')}
          </h1>
          <p className="ghibli-text text-gray-600">
            {t('paymentSubtitle')}
          </p>
        </div>

        {/* 주문 정보 */}
        <div className="bg-amber-50 rounded-2xl p-6 mb-6">
          <h2 className="ghibli-serif font-bold text-lg text-amber-800 mb-4">{t('orderInfo')}</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="ghibli-text text-gray-600">{t('productName')}</span>
              <span className="ghibli-serif font-semibold text-amber-800">{packageInfo.name}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="ghibli-text text-gray-600">{t('productContent')}</span>
              <span className="ghibli-text text-amber-700">{packageInfo.value || packageInfo.description || '타로 리딩'}</span>
            </div>
            
            <div className="border-t border-amber-200 pt-3">
              <div className="flex justify-between items-center">
                <span className="ghibli-serif font-bold text-lg text-amber-800">{t('paymentAmount')}</span>
                <span className="ghibli-serif font-bold text-xl text-amber-900">₩{packageInfo.price.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 이용약관 및 환불규정 */}
        <div className="mb-6">
          <TermsAndRefund />
        </div>

        {/* 결제 방법 선택 */}
        <div className="space-y-3">
          {/* 카카오페이 */}
          <button
            onClick={handleKakaoPayment}
            disabled={isLoading}
            className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-transform hover:scale-102 active:scale-98"
          >
            {isLoading ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full"></div>
                {processingStep || '결제 준비 중...'}
              </>
            ) : (
              <>
                <div className="text-2xl">💳</div>
                {t('kakaoPayButton')}
              </>
            )}
          </button>

          {/* 네이버페이 */}
          <button
            onClick={() => handlePaymentMethod('naverpay')}
            disabled={isLoading}
            className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
          >
            <div className="text-2xl">📱</div>
            {t('naverPayButton')}
          </button>

          {/* 토스페이 */}
          <button
            onClick={() => handlePaymentMethod('tosspay')}
            disabled={isLoading}
            className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
          >
            <div className="text-2xl">💎</div>
            {t('tossPayButton')}
          </button>

          {/* 신용카드 */}
          <button
            onClick={() => handlePaymentMethod('card')}
            disabled={isLoading}
            className="w-full py-4 bg-gray-700 hover:bg-gray-800 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
          >
            <div className="text-2xl">💳</div>
            신용카드로 결제하기
          </button>
        </div>

        {/* 취소 버튼 */}
        <button
          onClick={() => setLocation('/')}
          className="w-full mt-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-2xl transition-transform hover:scale-102 active:scale-98"
        >
          취소
        </button>

        {/* 안내 문구 */}
        <div className="mt-6 text-center">
          <p className="ghibli-text text-sm text-gray-500">
            선택한 결제 수단을 통해 안전하게 결제해주세요
          </p>
        </div>
      </div>
    </div>
  );
};

export default KakaoPayCheckout;