import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Check } from 'lucide-react';
import { useLocation } from 'wouter';
import { usePayment } from '@/hooks/use-payment';
import { useToast } from '@/hooks/use-toast';

interface PaymentPackage {
  id: string;
  readings: number;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  bestValue?: boolean;
}

const packages: PaymentPackage[] = [
  { id: 'single', readings: 1, price: 900 },
  { id: 'basic', readings: 3, price: 2500, originalPrice: 2700 },
  { id: 'standard', readings: 5, price: 3900, originalPrice: 4500 },
  { id: 'premium', readings: 7, price: 5000, originalPrice: 6300, popular: true },
  { id: 'deluxe', readings: 10, price: 7000, originalPrice: 9000 },
  { id: 'ultimate', readings: 15, price: 9900, originalPrice: 13500 },
  { id: 'mega', readings: 20, price: 12000, originalPrice: 18000, bestValue: true },
  { id: 'super', readings: 30, price: 15000, originalPrice: 27000 },
];

const paymentMethods = [
  { id: 'kakaopay', name: '카카오페이', icon: '💛', color: 'bg-yellow-500' },
  { id: 'naverpay', name: '네이버페이', icon: '💚', color: 'bg-green-500' },
  { id: 'toss', name: '토스페이', icon: '💙', color: 'bg-blue-500' },
  { id: 'card', name: '신용카드', icon: '💳', color: 'bg-purple-500' },
];

export default function KoreanPayment() {
  const [, setLocation] = useLocation();
  const [selectedPackage, setSelectedPackage] = useState<string>('premium');
  const [selectedPayment, setSelectedPayment] = useState<string>('kakaopay');
  const [isProcessing, setIsProcessing] = useState(false);
  const { addCredits } = usePayment();
  const { toast } = useToast();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      const pkg = packages.find(p => p.id === selectedPackage);
      if (!pkg) return;

      // 실제 결제 처리 로직 (카카오페이, 네이버페이 등)
      // 현재는 시뮬레이션으로 처리
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 결제 성공 시 크레딧 추가
      addCredits(pkg.readings);
      
      toast({
        title: "결제 완료!",
        description: `${pkg.readings}회 타로 리딩 크레딧이 추가되었습니다.`,
      });
      
      // 홈으로 이동
      setLocation('/');
    } catch (error) {
      console.error('결제 오류:', error);
      toast({
        title: "결제 실패",
        description: "결제 처리 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPkg = packages.find(p => p.id === selectedPackage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="max-w-md mx-auto">
        {/* 헤더 */}
        <div className="flex items-center mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/')}
            className="mr-2"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="ghibli-title text-xl text-amber-700">타로 리딩 결제</h1>
        </div>

        {/* 패키지 선택 */}
        <Card className="ghibli-card mb-6">
          <CardHeader>
            <CardTitle className="ghibli-text text-amber-700">리딩 횟수 선택</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
              {packages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-200 relative ${
                      selectedPackage === pkg.id
                        ? 'ring-2 ring-amber-500 bg-amber-50'
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <CardContent className="p-4 text-center">
                      {pkg.popular && (
                        <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-500">
                          인기
                        </Badge>
                      )}
                      {pkg.bestValue && (
                        <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-500">
                          최고가성비
                        </Badge>
                      )}
                      <div className="text-lg font-bold text-amber-700">
                        {pkg.readings}회
                      </div>
                      <div className="text-sm text-amber-600">
                        ₩{pkg.price.toLocaleString()}
                      </div>
                      {pkg.originalPrice && (
                        <div className="text-xs text-gray-400 line-through">
                          ₩{pkg.originalPrice.toLocaleString()}
                        </div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">
                        회당 ₩{Math.round(pkg.price / pkg.readings).toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 결제 방법 선택 */}
        <Card className="ghibli-card mb-6">
          <CardHeader>
            <CardTitle className="ghibli-text text-amber-700">결제 방법</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <motion.div
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPayment === method.id
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}
                    onClick={() => setSelectedPayment(method.id)}
                  >
                    <div className={`w-10 h-10 rounded-full ${method.color} flex items-center justify-center mr-3`}>
                      <span className="text-white">{method.icon}</span>
                    </div>
                    <span className="ghibli-text text-amber-700 flex-1">{method.name}</span>
                    {selectedPayment === method.id && (
                      <Check className="w-5 h-5 text-amber-500" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 결제 요약 */}
        {selectedPkg && (
          <Card className="ghibli-card mb-6">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="ghibli-text text-amber-700">선택한 패키지</span>
                <span className="font-bold text-amber-700">{selectedPkg.readings}회</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="ghibli-text text-amber-700">총 결제금액</span>
                <span className="text-orange-600">₩{selectedPkg.price.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 결제 버튼 */}
        <Button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full ghibli-button bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-full text-lg"
        >
          {isProcessing ? (
            <div className="flex items-center">
              <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
              결제 처리 중...
            </div>
          ) : (
            `₩${selectedPkg?.price.toLocaleString()} 결제하기`
          )}
        </Button>

        <p className="text-center text-xs text-amber-500 mt-4 ghibli-text">
          안전한 결제를 위해 암호화된 연결을 사용합니다
        </p>
      </div>
    </div>
  );
}