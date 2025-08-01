import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { useAndroidFeatures } from '@/hooks/useAndroidFeatures';
import { GooglePlayBilling } from '@/components/google-play-billing';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Star, Zap } from 'lucide-react';

export default function AndroidCheckout() {
  const { t } = useLanguage();
  const { vibrate, shareContent } = useAndroidFeatures();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePurchaseSuccess = async (productId: string) => {
    await vibrate('medium');
    
    // 구매 성공 처리
    console.log('Purchase successful:', productId);
    
    // 성공 메시지와 함께 공유 기능 제공
    const shareText = `이푸니타로에서 ${productId} 구매를 완료했습니다! 🌟`;
    await shareContent('구매 완료', shareText, 'https://ipunitaro.com');
  };

  const handlePurchaseError = async (error: string) => {
    await vibrate('heavy');
    console.error('Purchase failed:', error);
    alert(`구매 실패: ${error}`);
  };

  const features = [
    {
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      title: '프리미엄 타로 리딩',
      description: 'AI 기반 정확한 해석과 상세한 가이드'
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      title: '즉시 이용 가능',
      description: '구매 즉시 모든 기능을 바로 사용 가능'
    },
    {
      icon: <Shield className="w-6 h-6 text-green-500" />,
      title: '안전한 결제',
      description: 'Google Play Store 보안 결제 시스템'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-6"
        >
          <Button
            variant="ghost"
            onClick={() => history.back()}
            className="mr-4 p-2 hover:bg-amber-100 rounded-full"
          >
            <ArrowLeft className="w-6 h-6 text-amber-700" />
          </Button>
          <h1 className="ghibli-title text-2xl font-bold text-amber-800">
            Android 앱 내 구매
          </h1>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 mb-6 shadow-lg border border-amber-100"
        >
          <h2 className="text-xl font-bold text-amber-800 mb-4 text-center">
            프리미엄 기능으로 더욱 정확한 타로 리딩을 경험해보세요
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="text-center p-4 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50"
              >
                <div className="flex justify-center mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Billing Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100"
        >
          <GooglePlayBilling
            onPurchaseSuccess={handlePurchaseSuccess}
            onPurchaseError={handlePurchaseError}
          />
        </motion.div>

        {/* Terms and Conditions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-xs text-gray-500 space-y-2"
        >
          <p>
            구매하기 버튼을 클릭하면{' '}
            <a href="#" className="text-amber-600 underline">이용약관</a> 및{' '}
            <a href="#" className="text-amber-600 underline">개인정보처리방침</a>에 동의하는 것으로 간주됩니다.
          </p>
          <p>
            구독은 현재 기간이 끝나기 최소 24시간 전에 자동 갱신을 취소하지 않는 한 자동으로 갱신됩니다.
          </p>
          <p>
            Google Play Store에서 언제든지 구독을 관리하고 취소할 수 있습니다.
          </p>
        </motion.div>
      </div>
    </div>
  );
}