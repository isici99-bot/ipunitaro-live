import * as React from "react";
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { TermsAndRefund } from "@/components/TermsAndRefund";
import { FOUR_CARD_READING, getEnabledProduct, isProductCode, type ProductCode } from "@shared/products";
import { CHECKOUT_PACKAGE_COPY, productLanguage } from "@/lib/checkout-package";

interface KakaoPayCheckoutProps {}

const PAGE_COPY = {
  ko: {
    loading: "결제 페이지를 불러오는 중입니다...",
    cardButton: "신용카드로 결제하기",
    cancel: "취소",
    secureNote: "선택한 결제 수단을 통해 안전하게 결제해주세요",
    flowHint: "결제 → 질문 작성 → 카드 선택 → 해석 바로 확인",
    deviceNote: "결제한 기기·브라우저에서만 이용 가능",
  },
  en: {
    loading: "Loading checkout…",
    cardButton: "Pay with credit card",
    cancel: "Cancel",
    secureNote: "Pay securely with the method you choose",
    flowHint: "Pay → Write your question → Pick cards → See your reading",
    deviceNote: "Use your reading in the same device and browser you paid with",
  },
  ja: {
    loading: "決済ページを読み込んでいます…",
    cardButton: "クレジットカードで支払う",
    cancel: "キャンセル",
    secureNote: "選択した支払い方法で安全にお支払いください",
    flowHint: "支払い → 質問を書く → カードを選ぶ → すぐに結果を見る",
    deviceNote: "決済した端末とブラウザでのみご利用いただけます",
  },
  zh: {
    loading: "正在加载结账页面…",
    cardButton: "使用信用卡付款",
    cancel: "取消",
    secureNote: "请通过所选支付方式安全付款",
    flowHint: "付款 → 填写问题 → 选择卡牌 → 立即查看解读",
    deviceNote: "仅可在付款时使用的设备和浏览器上查看解读",
  },
} as const;

const KakaoPayCheckout: React.FC<KakaoPayCheckoutProps> = () => {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = React.useState(false);
  const [processingStep, setProcessingStep] = React.useState<string>('');
  const { toast } = useToast();
  const [packageInfo, setPackageInfo] = React.useState<any>(null);
  const { t, language } = useLanguage();
  const page = PAGE_COPY[productLanguage(language)];

  React.useEffect(() => {
    // 이미 결제 진행 중인지 확인 (모바일 리다이렉트 대응)
    const isInProgress = localStorage.getItem('kakaopay_in_progress');
    const tid = localStorage.getItem('kakaopay_tid');
    
    if (isInProgress === 'true' && tid) {
      console.log('🔄 결제 진행 중 감지, 성공 페이지로 이동...');
      setLocation('/kakaopay/success');
      return;
    }

    // localStorage에서 패키지 정보 가져오기 (1차 시도)
    const localPackageData = localStorage.getItem('checkout_package');
    
    const normalize = (parsed: any) => {
      const rawCode = parsed?.productCode ?? parsed?.code;
      const product = rawCode && isProductCode(rawCode) ? getEnabledProduct(rawCode) : FOUR_CARD_READING;
      const chosen = product ?? FOUR_CARD_READING;
      const copy = CHECKOUT_PACKAGE_COPY[productLanguage(language)];
      return {
        ...parsed,
        code: chosen.code,
        productCode: chosen.code,
        name: chosen.name.ko,
        price: chosen.priceKrw,
        priceUsd: chosen.priceUsd,
        // 상품 내용은 저장된 문구 대신 상품 기준으로 구체적으로 표시합니다.
        value: chosen.code === 'DEEP_1' ? copy.deepValue : copy.fourValue,
      };
    };

    if (localPackageData) {
      try {
        const parsed = JSON.parse(localPackageData);
        console.log('Package from localStorage:', parsed);
        setPackageInfo(normalize(parsed));
        // 사용 후 삭제 (다음 단계로 넘어갈 때 packageInfo를 다시 저장합니다)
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
        setPackageInfo(normalize(parsed));
      } catch (error) {
        console.error('URL 패키지 정보 파싱 오류:', error);
        
        // 파싱 실패 시 기본값 설정
        const fallbackPackage = {
          id: 'credit-1',
          code: FOUR_CARD_READING.code,
          productCode: FOUR_CARD_READING.code,
          type: 'credit',
          name: FOUR_CARD_READING.name.ko,
          price: FOUR_CARD_READING.priceKrw,
          priceUsd: FOUR_CARD_READING.priceUsd,
          value: CHECKOUT_PACKAGE_COPY[productLanguage(language)].fourValue,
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
        id: 'credit-1',
        code: FOUR_CARD_READING.code,
        productCode: FOUR_CARD_READING.code,
        type: 'credit',
        name: FOUR_CARD_READING.name.ko,
        price: FOUR_CARD_READING.priceKrw,
        priceUsd: FOUR_CARD_READING.priceUsd,
        value: CHECKOUT_PACKAGE_COPY[productLanguage(language)].fourValue,
        features: ['타로 리딩 1회'],
        color: 'from-green-100 to-emerald-100'
      };
      setPackageInfo(fallbackPackage);
    }
  }, [toast, language]);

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
    setProcessingStep('결제 준비 중...');
    
    try {
      // 결제 방법별 처리: 선택한 상품(4장/심층)을 토스 결제 페이지로 그대로 전달
      localStorage.setItem("checkout_package", JSON.stringify(packageInfo));
      localStorage.setItem("toss_preferred_method", { kakaopay: "카카오페이", naverpay: "네이버페이", tosspay: "토스페이", card: "카드" }[method]);
      setLocation("/toss-checkout");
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
        body: JSON.stringify({ ...packageInfo, productCode: packageInfo.productCode ?? packageInfo.code ?? 'SINGLE_1' }),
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
      
      // 중요한 정보를 localStorage와 sessionStorage 모두에 저장
      // 반드시 서버가 발급한 order_id를 사용해야 승인 시 세션 조회가 가능함
      const tid = data.tid;
      const partnerOrderId = data.order_id;
      
      const storageItems = {
        'kakaopay_tid': tid,
        'kakaopay_partner_order_id': partnerOrderId,
        'payment_item_name': packageInfo.name,
        'payment_amount': packageInfo.price.toString(),
        'kakaopay_in_progress': 'true'
      };

      Object.entries(storageItems).forEach(([key, value]) => {
        localStorage.setItem(key, value);
        sessionStorage.setItem(key, value);
      });
      localStorage.removeItem('kakaopay_error');
      sessionStorage.removeItem('kakaopay_error');
      
      console.log('✅ 6. 모든 저장소에 결제 정보 저장 완료');
      
      // 모바일인지 확인하여 적절한 URL로 리다이렉트
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const redirectUrl = isMobile ? data.next_redirect_mobile_url : data.next_redirect_pc_url;
      console.log('✅ 7. 리다이렉트 URL:', redirectUrl, '(모바일:', isMobile, ')');
      
      console.log('✅ 8. 실제 카카오페이로 리다이렉트:', redirectUrl);
      
      // 카카오페이 결제 페이지로 리다이렉트
      window.location.href = redirectUrl;
    } catch (error: any) {
      console.error('❌ 카카오페이 결제 실패:', error);
      const message = error?.message || '결제 준비 중 문제가 발생했습니다.';
      localStorage.setItem('kakaopay_error', message);
      sessionStorage.setItem('kakaopay_error', message);
      throw error;
    }
  };

  // 기타 결제 수단: 토스페이먼츠 결제 페이지로 연결
  const processOtherPayment = async (method: 'naverpay' | 'tosspay' | 'card') => {
    // 토스 결제 페이지에서 읽을 수 있도록 패키지 정보 복원
    localStorage.setItem('checkout_package', JSON.stringify(packageInfo));
    // 선택한 결제수단을 토스 결제 페이지에 전달
    const methodMap: Record<string, string> = {
      naverpay: '네이버페이',
      tosspay: '토스페이',
      card: '카드',
    };
    localStorage.setItem('toss_preferred_method', methodMap[method]);
    setIsLoading(false);
    setLocation('/toss-checkout');
  };

  // 카카오페이 호환성을 위한 래퍼 함수
  const handleKakaoPayment = () => handlePaymentMethod('kakaopay');

  if (!packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-amber-700">{page.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-8 w-full max-w-md mx-auto my-3 sm:my-8">
        {/* 헤더 */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="ghibli-title text-2xl sm:text-3xl font-bold text-amber-800 mb-1 sm:mb-2">
            💰 {t('paymentTitle')}
          </h1>
          <p className="ghibli-text text-sm sm:text-base text-gray-600">
            {t('paymentSubtitle')}
          </p>
        </div>

        {/* 주문 정보 */}
        <div className="bg-amber-50 rounded-2xl p-4 sm:p-5 mb-4 sm:mb-5">
          <h2 className="ghibli-serif font-bold text-base sm:text-lg text-amber-800 mb-2 sm:mb-3">{t('orderInfo')}</h2>
          
          <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
            <div className="flex justify-between items-start gap-3">
              <span className="ghibli-text shrink-0 text-gray-600">{t('productName')}</span>
              <span className="ghibli-serif min-w-0 text-right font-semibold text-amber-800">{packageInfo.name}</span>
            </div>
            
            <div className="flex justify-between items-start gap-3">
              <span className="ghibli-text shrink-0 text-gray-600">{t('productContent')}</span>
              <span className="ghibli-text min-w-0 text-right text-amber-700" data-testid="text-order-product-content">{packageInfo.value || packageInfo.description || '타로 리딩'}</span>
            </div>
            
            <div className="border-t border-amber-200 pt-2 sm:pt-3">
              <div className="flex justify-between items-center">
                <span className="ghibli-serif font-bold text-base sm:text-lg text-amber-800">{t('paymentAmount')}</span>
                <span className="ghibli-serif font-bold text-xl text-amber-900">₩{packageInfo.price.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 결제 방법 선택 — 주문 요약 바로 아래, 첫 화면 안에 배치 */}
        <div className="space-y-2.5 sm:space-y-3" data-testid="payment-methods">
          {/* 카카오페이 */}
          <button
            onClick={handleKakaoPayment}
            disabled={isLoading}
            className="w-full py-3.5 sm:py-4 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-transform hover:scale-102 active:scale-98"
            data-testid="button-pay-kakaopay"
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
            className="w-full py-3.5 sm:py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
            data-testid="button-pay-naverpay"
          >
            <div className="text-2xl">📱</div>
            {t('naverPayButton')}
          </button>

          {/* 토스페이 */}
          <button
            onClick={() => handlePaymentMethod('tosspay')}
            disabled={isLoading}
            className="w-full py-3.5 sm:py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
            data-testid="button-pay-tosspay"
          >
            <div className="text-2xl">💎</div>
            {t('tossPayButton')}
          </button>

          {/* 신용카드 */}
          <button
            onClick={() => handlePaymentMethod('card')}
            disabled={isLoading}
            className="w-full py-3.5 sm:py-4 bg-gray-700 hover:bg-gray-800 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-102 active:scale-98"
            data-testid="button-pay-card"
          >
            <div className="text-2xl">💳</div>
            {page.cardButton}
          </button>
        </div>

        {/* 결제 흐름 · 기기 안내 */}
        <div className="mt-3 sm:mt-4 space-y-1 text-center">
          <p className="ghibli-text text-xs sm:text-sm font-medium text-amber-800" data-testid="text-checkout-flow">{page.flowHint}</p>
          <p className="text-xs text-gray-500" data-testid="text-device-note">🔒 {page.deviceNote}</p>
        </div>

        {/* 3줄 핵심 요약 + 환불 규정 전문 접기 */}
        <div className="mt-4 sm:mt-5">
          <TermsAndRefund collapsible />
        </div>

        {/* 취소 버튼 */}
        <button
          onClick={() => setLocation('/')}
          className="w-full mt-3 sm:mt-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-2xl transition-transform hover:scale-102 active:scale-98"
        >
          {page.cancel}
        </button>

        {/* 안내 문구 */}
        <div className="mt-4 text-center">
          <p className="ghibli-text text-xs sm:text-sm text-gray-500">
            {page.secureNote}
          </p>
        </div>
      </div>
    </div>
  );
};

export default KakaoPayCheckout;