import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Star, ArrowRight } from 'lucide-react';
import { useLocation } from 'wouter';

interface PaymentRequiredProps {
  selectedCardsCount: number;
}

export default function PaymentRequired({ selectedCardsCount }: PaymentRequiredProps) {
  const [, setLocation] = useLocation();

  const handlePayment = () => {
    setLocation('/korean-payment');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <Card className="ghibli-card bg-white/95 backdrop-blur-sm border-2 border-amber-200 shadow-2xl">
          <CardHeader className="text-center pb-6">
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <div className="relative">
                <div className="text-6xl mb-4">🔮</div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles className="w-6 h-6 text-amber-500" />
                </motion.div>
              </div>
            </motion.div>
            <CardTitle className="ghibli-title text-2xl text-amber-700 mb-2">
              카드가 선택되었습니다!
            </CardTitle>
            <p className="ghibli-text text-amber-600">
              선택한 {selectedCardsCount}장의 카드로 당신만의 운명을 확인해보세요
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-4 rounded-lg border border-amber-200">
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center mb-3">
                  <Star className="w-5 h-5 text-amber-500 mr-2" />
                  <span className="ghibli-text text-amber-700 font-medium">프리미엄 타로 해석</span>
                </div>
                <div className="space-y-2 text-sm ghibli-text text-amber-600">
                  <p>✨ AI 기반 전문 타로 마스터 해석</p>
                  <p>🎨 고양이 테마 카드 디자인</p>
                  <p>📱 개인화된 상세 리딩</p>
                  <p>💫 영혼을 위한 메시지</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white mb-3">
                특별 할인 진행 중!
              </Badge>
              <div className="text-2xl font-bold text-amber-700 mb-1">
                단 1회 ₩900
              </div>
              <div className="text-sm text-gray-500 line-through">
                정가 ₩1,500
              </div>
              <div className="text-xs text-green-600 font-medium mt-1">
                40% 할인 적용
              </div>
            </div>
            
            <div className="space-y-3">
              <Button
                onClick={handlePayment}
                className="w-full ghibli-button bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-full transition-all duration-300 text-lg"
              >
                <span className="flex items-center justify-center">
                  💰 ₩900로 결과 보기
                  <ArrowRight className="w-5 h-5 ml-2" />
                </span>
              </Button>
              
              <p className="text-center text-xs text-amber-500 ghibli-text">
                카카오페이, 네이버페이, 토스페이 지원
              </p>
            </div>

            <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
              <p className="text-xs text-amber-600 ghibli-text text-center">
                🔒 안전한 결제 시스템으로 보호됩니다<br/>
                📞 결제 문의: 고객센터 1588-0000
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}