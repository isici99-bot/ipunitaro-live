import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';

const KakaoPayCancel: React.FC = () => {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // localStorage 정리
    localStorage.removeItem('kakaopay_tid');
    localStorage.removeItem('kakaopay_partner_order_id');
    localStorage.removeItem('kakaopay_partner_user_id');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 p-4 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-4">😕</div>
          <h2 className="ghibli-title text-2xl font-bold text-amber-800 mb-4">결제 취소</h2>
          <p className="ghibli-text text-amber-600 mb-6">
            결제가 취소되었습니다. 언제든지 다시 시도하실 수 있습니다.
          </p>
          
          <div className="space-y-3">
            <motion.button
              onClick={() => setLocation('/')}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              메인으로 돌아가기
            </motion.button>
            
            <motion.button
              onClick={() => window.history.back()}
              className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              다시 결제하기
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default KakaoPayCancel;