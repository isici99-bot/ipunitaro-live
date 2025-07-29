import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import PayPalButton from '../components/PayPalButton';
import { useToast } from '../hooks/use-toast';
import { useSubscription } from '../hooks/useSubscription';

interface PayPalPackage {
  id: string;
  type: 'credit' | 'subscription';
  name: string;
  price: number;
  value: string;
  period?: string;
  usdAmount: string;
  features: string[];
}

const PayPalCheckout: React.FC = () => {
  const [, setLocation] = useLocation();
  const [packageData, setPackageData] = useState<PayPalPackage | null>(null);
  const { toast } = useToast();
  const { addCredits, activateSubscription } = useSubscription();

  useEffect(() => {
    // localStorage에서 패키지 데이터 불러오기
    const savedPackage = localStorage.getItem('paypal_package');
    if (savedPackage) {
      setPackageData(JSON.parse(savedPackage));
    } else {
      // 패키지 데이터가 없으면 홈으로 리디렉션
      setLocation('/');
    }
  }, [setLocation]);

  const handlePaymentSuccess = () => {
    if (!packageData) return;

    // PayPal 결제 성공 후 크레딧/구독 처리
    if (packageData.type === 'credit') {
      const creditAmount = parseInt(packageData.value.replace('크레딧', ''));
      addCredits(creditAmount, {
        type: 'credit',
        name: packageData.name,
        price: packageData.price,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        paymentMethod: 'PayPal'
      });
    } else if (packageData.type === 'subscription') {
      let days = 30; // 기본값
      if (packageData.period === '7일') days = 7;
      else if (packageData.period === '30일') days = 30;
      else if (packageData.period === '90일') days = 90;
      else if (packageData.period === '180일') days = 180;
      else if (packageData.period === '365일') days = 365;

      activateSubscription(days);
      addCredits(0, {
        type: 'subscription',
        name: packageData.name,
        price: packageData.price,
        expiryDate: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
        paymentMethod: 'PayPal'
      });
    }

    toast({
      title: "Payment Successful!",
      description: `${packageData.name} has been activated via PayPal.`,
    });

    // localStorage 정리
    localStorage.removeItem('paypal_package');
    
    // 홈으로 리디렉션
    setTimeout(() => setLocation('/'), 2000);
  };

  if (!packageData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Loading...</h2>
          <p className="text-gray-600">Preparing your PayPal checkout</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="ghibli-title text-3xl font-bold text-gray-800 mb-2">
            PayPal Checkout
          </h1>
          <p className="ghibli-text text-gray-600">
            Complete your purchase with PayPal
          </p>
        </div>

        {/* 주문 요약 */}
        <Card className="mb-6 p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">{packageData.name}</span>
              <span className="text-lg font-bold">${packageData.usdAmount}</span>
            </div>
            
            <div className="text-sm text-gray-600">
              <p>• {packageData.value}</p>
              {packageData.period && <p>• Duration: {packageData.period}</p>}
              <p>• All features included</p>
            </div>
            
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between items-center font-bold">
                <span>Total (USD)</span>
                <span className="text-xl text-blue-600">${packageData.usdAmount}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* PayPal 결제 버튼 */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <div className="text-center mb-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Pay with PayPal
            </h3>
            <p className="text-sm text-gray-600">
              Secure international payment processing
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <PayPalButton
              amount={packageData.usdAmount}
              currency="USD"
              intent="CAPTURE"
              onSuccess={handlePaymentSuccess}
            />
          </div>

          <div className="mt-6 text-center">
            <Button
              variant="outline"
              onClick={() => {
                localStorage.removeItem('paypal_package');
                setLocation('/');
              }}
              className="px-6"
            >
              Cancel & Return
            </Button>
          </div>
        </Card>

        {/* 보안 정보 */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🔒 Your payment is secured by PayPal's industry-leading security</p>
          <p>💳 No credit card information is stored on our servers</p>
        </div>
      </div>
    </div>
  );
};

export default PayPalCheckout;