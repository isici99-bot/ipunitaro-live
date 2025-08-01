import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAndroidFeatures } from '@/hooks/useAndroidFeatures';

// Google Play 빌링을 위한 인터페이스
interface GooglePlayProduct {
  productId: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  type: 'inapp' | 'subs';
}

interface GooglePlayBillingProps {
  onPurchaseSuccess?: (productId: string) => void;
  onPurchaseError?: (error: string) => void;
}

export const GooglePlayBilling: React.FC<GooglePlayBillingProps> = ({
  onPurchaseSuccess,
  onPurchaseError
}) => {
  const { isAndroid } = useAndroidFeatures();
  const [products, setProducts] = useState<GooglePlayProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 구글 플레이 빌링 제품 목록
  const productIds = [
    'tarot_reading_credits_10',
    'tarot_reading_credits_30',
    'tarot_reading_credits_100',
    'premium_monthly_subscription',
    'premium_yearly_subscription'
  ];

  useEffect(() => {
    if (isAndroid) {
      initializeGooglePlayBilling();
    } else {
      // 웹 환경에서는 기존 결제 시스템 사용
      setIsLoading(false);
    }
  }, [isAndroid]);

  const initializeGooglePlayBilling = async () => {
    try {
      // 실제 Google Play Billing 초기화
      // 현재는 목업 데이터로 대체
      const mockProducts: GooglePlayProduct[] = [
        {
          productId: 'tarot_reading_credits_10',
          title: '타로 리딩 크레딧 10개',
          description: '10번의 타로 카드 리딩을 위한 크레딧',
          price: '₩3,300',
          currency: 'KRW',
          type: 'inapp'
        },
        {
          productId: 'tarot_reading_credits_30',
          title: '타로 리딩 크레딧 30개',
          description: '30번의 타로 카드 리딩을 위한 크레딧 (10% 할인)',
          price: '₩8,900',
          currency: 'KRW',
          type: 'inapp'
        },
        {
          productId: 'tarot_reading_credits_100',
          title: '타로 리딩 크레딧 100개',
          description: '100번의 타로 카드 리딩을 위한 크레딧 (20% 할인)',
          price: '₩26,400',
          currency: 'KRW',
          type: 'inapp'
        },
        {
          productId: 'premium_monthly_subscription',
          title: '프리미엄 월간 구독',
          description: '무제한 타로 리딩 + 프리미엄 기능',
          price: '₩9,900/월',
          currency: 'KRW',
          type: 'subs'
        },
        {
          productId: 'premium_yearly_subscription',
          title: '프리미엄 연간 구독',
          description: '무제한 타로 리딩 + 프리미엄 기능 (2개월 무료)',
          price: '₩99,000/년',
          currency: 'KRW',
          type: 'subs'
        }
      ];

      setTimeout(() => {
        setProducts(mockProducts);
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Google Play Billing initialization failed:', error);
      onPurchaseError?.('결제 시스템 초기화에 실패했습니다.');
      setIsLoading(false);
    }
  };

  const handlePurchase = async (productId: string) => {
    if (!isAndroid) {
      // 웹 환경에서는 기존 결제 페이지로 리디렉트
      window.location.href = '/global-checkout';
      return;
    }

    try {
      setIsLoading(true);

      // 실제 Google Play Billing 구매 로직
      // 현재는 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 구매 성공 시뮬레이션
      const success = Math.random() > 0.2; // 80% 성공률

      if (success) {
        onPurchaseSuccess?.(productId);
      } else {
        throw new Error('구매가 취소되었습니다.');
      }

    } catch (error) {
      console.error('Purchase failed:', error);
      onPurchaseError?.(error instanceof Error ? error.message : '구매에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAndroid) {
    return (
      <div className="text-center p-4">
        <p className="text-gray-600 mb-4">
          웹 버전에서는 기존 결제 시스템을 이용해주세요.
        </p>
        <Button onClick={() => window.location.href = '/global-checkout'}>
          결제 페이지로 이동
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center p-8">
        <div className="animate-spin w-8 h-8 border-4 border-amber-300 border-t-amber-600 rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">결제 정보를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-amber-800 mb-4">Google Play 앱 내 구매</h3>
      
      {products.map((product) => (
        <div 
          key={product.productId}
          className="bg-white rounded-lg p-4 border border-amber-200 shadow-sm"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-semibold text-gray-800">{product.title}</h4>
              <p className="text-sm text-gray-600">{product.description}</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-amber-700">{product.price}</div>
              <div className="text-xs text-gray-500">
                {product.type === 'subs' ? '구독' : '일회성 구매'}
              </div>
            </div>
          </div>
          
          <Button
            onClick={() => handlePurchase(product.productId)}
            disabled={isLoading}
            className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white"
          >
            {isLoading ? '처리 중...' : '구매하기'}
          </Button>
        </div>
      ))}
      
      <div className="text-xs text-gray-500 mt-4">
        * 모든 구매는 Google Play Store 정책에 따라 처리됩니다.
        <br />
        * 구독은 언제든 Google Play Store에서 취소 가능합니다.
      </div>
    </div>
  );
};