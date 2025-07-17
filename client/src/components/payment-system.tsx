import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface PaymentSystemProps {
  tier: string;
  price: number;
  onPaymentComplete: () => void;
}

export const PaymentSystem: React.FC<PaymentSystemProps> = ({ tier, price, onPaymentComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleKakaoPayment = async () => {
    setIsProcessing(true);
    
    // 실제 카카오페이 연동 시뮬레이션
    setTimeout(() => {
      alert(`${tier} 구독이 성공적으로 완료되었습니다! 이제 프리미엄 기능을 이용하실 수 있습니다.`);
      setIsProcessing(false);
      onPaymentComplete();
    }, 2000);
  };

  const handleTossPayment = async () => {
    setIsProcessing(true);
    
    // 실제 토스페이 연동 시뮬레이션
    setTimeout(() => {
      alert(`${tier} 구독이 성공적으로 완료되었습니다! 이제 프리미엄 기능을 이용하실 수 있습니다.`);
      setIsProcessing(false);
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="p-6">
      <h3 className="ghibli-title text-xl font-bold text-center mb-4 text-amber-700">
        {tier} 구독 결제
      </h3>
      
      <div className="text-center mb-6">
        <span className="text-2xl font-bold text-amber-800">
          ₩{price.toLocaleString()}
        </span>
        <span className="text-amber-600 text-sm ml-1">/월</span>
      </div>

      <div className="space-y-4">
        <motion.button
          onClick={handleKakaoPayment}
          disabled={isProcessing}
          className="w-full bg-yellow-400 text-black font-bold py-4 rounded-xl hover:bg-yellow-500 transition-colors disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isProcessing ? '결제 처리 중...' : '💳 카카오페이로 결제하기'}
        </motion.button>

        <motion.button
          onClick={handleTossPayment}
          disabled={isProcessing}
          className="w-full bg-blue-500 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isProcessing ? '결제 처리 중...' : '💳 토스페이로 결제하기'}
        </motion.button>
      </div>

      <div className="mt-6 text-xs text-gray-500 text-center">
        <p>• 언제든 해지 가능 (위약금 없음)</p>
        <p>• 첫 달 무료 체험 후 자동 결제</p>
        <p>• 안전한 PG사 결제 시스템</p>
      </div>
    </div>
  );
};