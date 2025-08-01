import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useSubscription } from "@/hooks/useSubscription";
// import { useToast } from "@/hooks/use-toast";

const SubscriptionManagement: React.FC = () => {
  const { subscription, calculatePartialRefund, cancelSubscriptionWithRefund, activateSubscription, addCredits } = useSubscription();
  // const { toast } = useToast();
  const toast = (options: any) => console.log('Toast:', options);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [isProcessingRefund, setIsProcessingRefund] = useState(false);

  const refundInfo = calculatePartialRefund();

  const handleCancelSubscription = async () => {
    setIsProcessingRefund(true);
    
    try {
      const refundDetails = cancelSubscriptionWithRefund();
      
      // 실제 환불 처리는 서버에서 해야 하지만, 여기서는 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "구독 취소 완료",
        description: `₩${refundDetails.refundAmount.toLocaleString()}이 환불 처리되었습니다. 3-5일 내 계좌로 입금됩니다.`,
      });
      
      setShowCancelDialog(false);
    } catch (error) {
      toast({
        title: "환불 처리 오류",
        description: "환불 처리 중 문제가 발생했습니다. 고객센터에 문의해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsProcessingRefund(false);
    }
  };

  if (!subscription.isSubscribed) {
    return (
      <div className="ghibli-card p-6 bg-white/90 backdrop-blur-sm text-center">
        <h3 className="ghibli-title text-xl text-amber-800 mb-4">구독 관리</h3>
        <p className="ghibli-text text-amber-700 mb-4">현재 활성화된 구독이 없습니다.</p>
        
        {/* 테스트용 구독 활성화 버튼 */}
        <Button
          onClick={() => {
            // 30일 구독 활성화 (테스트용)
            activateSubscription(30);
            addCredits(0, {
              type: 'subscription',
              name: '월간 구독 (테스트)',
              price: 14900,
              expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
            });
            toast({
              title: "테스트 구독 활성화",
              description: "30일 구독이 활성화되었습니다. (테스트용)",
            });
            window.location.reload();
          }}
          className="ghibli-button px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full"
        >
          테스트 구독 활성화 (30일)
        </Button>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* 현재 구독 정보 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="ghibli-card p-6 bg-white/90 backdrop-blur-sm"
      >
        <h3 className="ghibli-title text-2xl text-amber-800 mb-6 text-center">
          🌸 구독 정보 🌸
        </h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-amber-50 rounded-lg">
            <span className="ghibli-text font-semibold text-amber-800">구독 상태</span>
            <span className="ghibli-text text-green-600 font-bold">활성화</span>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-amber-50 rounded-lg">
            <span className="ghibli-text font-semibold text-amber-800">만료일</span>
            <span className="ghibli-text text-amber-700">
              {subscription.subscriptionExpiryDate && formatDate(subscription.subscriptionExpiryDate)}
            </span>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-amber-50 rounded-lg">
            <span className="ghibli-text font-semibold text-amber-800">남은 기간</span>
            <span className="ghibli-text text-amber-700 font-bold">
              {refundInfo.remainingDays}일
            </span>
          </div>
        </div>
      </motion.div>

      {/* 부분환불 정보 */}
      {refundInfo.remainingDays > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="ghibli-card p-6 bg-white/90 backdrop-blur-sm"
        >
          <h3 className="ghibli-title text-xl text-amber-800 mb-4 text-center">
            💰 환불 정보 💰
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="ghibli-text text-blue-800">원래 결제 금액</span>
              <span className="ghibli-text text-blue-700 font-bold">
                ₩{refundInfo.originalPrice.toLocaleString()}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="ghibli-text text-green-800">예상 환불 금액 (70%)</span>
              <span className="ghibli-text text-green-700 font-bold text-lg">
                ₩{refundInfo.refundAmount.toLocaleString()}
              </span>
            </div>
            
            <p className="ghibli-text text-sm text-amber-600 text-center mt-4">
              * 환불 정책에 따라 사용하지 않은 기간의 70%가 환불됩니다.
            </p>
          </div>
        </motion.div>
      )}

      {/* 구독 취소 버튼 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <Button
          onClick={() => setShowCancelDialog(true)}
          className="ghibli-button px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          구독 취소하기
        </Button>
      </motion.div>

      {/* 취소 확인 다이얼로그 */}
      {showCancelDialog && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowCancelDialog(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="ghibli-card p-8 bg-white max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="ghibli-title text-2xl text-amber-800 mb-6 text-center">
              구독 취소 확인
            </h3>
            
            <div className="space-y-4 mb-6">
              <p className="ghibli-text text-amber-700 text-center">
                정말로 구독을 취소하시겠습니까?
              </p>
              
              {refundInfo.refundAmount > 0 && (
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="ghibli-text text-green-800 text-center font-semibold">
                    ₩{refundInfo.refundAmount.toLocaleString()}이 환불됩니다
                  </p>
                  <p className="ghibli-text text-xs text-green-600 text-center mt-2">
                    3-5일 내 계좌로 입금
                  </p>
                </div>
              )}
            </div>
            
            <div className="flex space-x-4">
              <Button
                onClick={() => setShowCancelDialog(false)}
                className="flex-1 ghibli-button bg-gray-500 hover:bg-gray-600 text-white"
              >
                돌아가기
              </Button>
              
              <Button
                onClick={handleCancelSubscription}
                disabled={isProcessingRefund}
                className="flex-1 ghibli-button bg-red-500 hover:bg-red-600 text-white"
              >
                {isProcessingRefund ? '처리중...' : '취소하기'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default SubscriptionManagement;