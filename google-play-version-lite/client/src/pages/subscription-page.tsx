import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import SubscriptionManagement from '@/components/subscription-management';

export default function SubscriptionPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* 헤더 */}
      <header className="p-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="ghibli-title text-4xl md:text-5xl text-amber-800 mb-4"
        >
          구독 관리
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="ghibli-text text-xl text-amber-700"
        >
          구독 정보 확인 및 취소
        </motion.p>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-2xl mx-auto px-4 pb-20">
        <SubscriptionManagement />
        
        {/* 홈으로 돌아가기 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <Button
            onClick={() => setLocation('/')}
            className="ghibli-button px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            🏠 홈으로 돌아가기
          </Button>
        </motion.div>
      </main>
    </div>
  );
}