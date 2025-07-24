import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { useToast } from "@/hooks/use-toast";

interface KakaoPayCheckoutProps {}

const KakaoPayCheckout: React.FC<KakaoPayCheckoutProps> = () => {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const { toast } = useToast();

  // URL에서 패키지 정보 파싱
  const urlParams = new URLSearchParams(window.location.search);
  const packageParam = urlParams.get('package');
  
  let packageInfo = null;
  if (packageParam) {
    try {
      packageInfo = JSON.parse(decodeURIComponent(packageParam));
    } catch (error) {
      console.error('패키지 정보 파싱 오류:', error);
    }
  }

  const handleKakaoPayment = async () => {
    if (!packageInfo) {
      toast({
        title: "오류",
        description: "패키지 정보가 없습니다.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // 카카오페이 결제 준비 요청
      const response = await fetch('/api/kakaopay/ready', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: packageInfo.price,
          tier: packageInfo.id,
          type: packageInfo.type,
          itemName: packageInfo.name
        }),
      });

      if (!response.ok) {
        throw new Error('결제 준비 실패');
      }

      const data = await response.json();
      
      // TID를 localStorage에 저장 (결제 승인시 필요)
      localStorage.setItem('kakaopay_tid', data.tid);
      localStorage.setItem('kakaopay_partner_order_id', data.partner_order_id);
      localStorage.setItem('kakaopay_partner_user_id', data.partner_user_id);
      
      // 모바일인지 확인하여 적절한 URL로 리다이렉트
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const redirectUrl = isMobile ? data.next_redirect_mobile_url : data.next_redirect_pc_url;
      
      // 테스트 모드인지 확인 (URL이 상대경로로 시작하면 테스트 모드)
      if (redirectUrl.startsWith('/')) {
        // 테스트 모드: 단계별 진행 시뮬레이션
        setProcessingStep('카카오페이 연결 중...');
        setTimeout(() => {
          setProcessingStep('결제 정보 확인 중...');
          setTimeout(() => {
            setProcessingStep('결제 승인 처리 중...');
            setTimeout(() => {
              window.location.href = redirectUrl;
            }, 800);
          }, 800);
        }, 800);
        return;
      }
      
      // 실제 카카오페이 결제 페이지로 리다이렉트
      window.location.href = redirectUrl;
      
    } catch (error: any) {
      console.error('카카오페이 결제 오류:', error);
      toast({
        title: "결제 오류",
        description: "결제 준비 중 문제가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  if (!packageInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-6xl mb-4">😿</div>
            <h2 className="ghibli-title text-xl font-bold text-amber-800 mb-4">패키지 정보 오류</h2>
            <p className="ghibli-text text-amber-600 mb-6">패키지 정보를 불러올 수 없습니다.</p>
            <motion.button
              onClick={() => setLocation('/')}
              className="px-6 py-2 bg-amber-500 text-white rounded-lg font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              메인으로 돌아가기
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="ghibli-title text-2xl font-bold text-amber-800 mb-2">
            카카오페이 결제
          </h1>
          <p className="ghibli-text text-amber-600">
            간편하고 안전한 카카오페이로 결제하세요
          </p>
        </div>

        {/* 패키지 정보 */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h3 className="ghibli-title text-lg font-bold text-amber-800 mb-4">주문 정보</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="ghibli-text text-gray-600">상품명</span>
              <span className="ghibli-text font-bold text-amber-800">{packageInfo.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="ghibli-text text-gray-600">상품 내용</span>
              <span className="ghibli-text text-amber-700">{packageInfo.value}</span>
            </div>
            {packageInfo.originalPrice && packageInfo.originalPrice > packageInfo.price && (
              <div className="flex justify-between">
                <span className="ghibli-text text-gray-600">정가</span>
                <span className="ghibli-text line-through text-gray-500">₩{packageInfo.originalPrice.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold">
              <span className="ghibli-text text-amber-800">결제 금액</span>
              <span className="ghibli-text text-amber-800">₩{packageInfo.price.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* 결제 버튼 */}
        <motion.button
          onClick={handleKakaoPayment}
          disabled={isLoading}
          className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? (
            <>
              <div className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full"></div>
              {processingStep || '결제 준비 중...'}
            </>
          ) : (
            <>
              <div className="text-2xl">💳</div>
              카카오페이로 결제하기
            </>
          )}
        </motion.button>

        {/* 취소 버튼 */}
        <motion.button
          onClick={() => setLocation('/')}
          className="w-full mt-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-2xl"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          취소
        </motion.button>

        {/* 안내 문구 */}
        <div className="mt-6 text-center">
          <p className="ghibli-text text-sm text-gray-500">
            카카오톡 알림을 통해 결제를 진행해주세요
          </p>
        </div>
      </div>
    </div>
  );
};

export default KakaoPayCheckout;