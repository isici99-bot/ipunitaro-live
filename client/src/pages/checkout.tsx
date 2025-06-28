import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ plan, amount }: { plan: string; amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}?payment=success`,
      },
    });

    if (error) {
      toast({
        title: "결제 실패",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "결제 성공",
        description: "타로 서비스를 이용해주셔서 감사합니다!",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-8 px-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="ghibli-card bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-amber-200"
        >
          <div className="text-center mb-8">
            <h1 className="ghibli-title text-2xl font-bold text-amber-700 mb-2">
              결제하기
            </h1>
            <div className="ghibli-text text-amber-600 mb-4">
              {plan} 플랜
            </div>
            <div className="ghibli-title text-3xl font-bold text-amber-800">
              ₩{amount.toLocaleString()}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <PaymentElement 
              options={{
                layout: "tabs",
              }}
            />
            <Button
              type="submit"
              disabled={!stripe || !elements || isLoading}
              className="w-full ghibli-button bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  결제 처리 중...
                </div>
              ) : (
                `₩${amount.toLocaleString()} 결제하기`
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [plan, setPlan] = useState("");
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    // Get plan and amount from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const planParam = urlParams.get('plan') || '1회 질문';
    const amountParam = parseInt(urlParams.get('amount') || '900');
    
    setPlan(planParam);
    setAmount(amountParam);

    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { 
      amount: amountParam,
      plan: planParam 
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error('Payment intent creation failed:', error);
      });
  }, []);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-amber-300 border-t-amber-600 rounded-full mx-auto mb-4"></div>
          <div className="ghibli-text text-amber-700 text-lg">결제 준비 중...</div>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm plan={plan} amount={amount} />
    </Elements>
  );
}