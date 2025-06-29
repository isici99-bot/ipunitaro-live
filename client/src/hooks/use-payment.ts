import { useState, useEffect } from 'react';

interface PaymentStatus {
  hasCredits: boolean;
  remainingCredits: number;
  lastPurchase: string | null;
}

export function usePayment() {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>({
    hasCredits: false,
    remainingCredits: 0,
    lastPurchase: null
  });

  useEffect(() => {
    // localStorage에서 결제 상태 로드
    const saved = localStorage.getItem('tarot_payment_status');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPaymentStatus(parsed);
      } catch (error) {
        console.error('결제 상태 로드 실패:', error);
      }
    }
  }, []);

  const savePaymentStatus = (status: PaymentStatus) => {
    setPaymentStatus(status);
    localStorage.setItem('tarot_payment_status', JSON.stringify(status));
  };

  const addCredits = (amount: number) => {
    const newStatus = {
      ...paymentStatus,
      hasCredits: true,
      remainingCredits: paymentStatus.remainingCredits + amount,
      lastPurchase: new Date().toISOString()
    };
    savePaymentStatus(newStatus);
  };

  const useCredit = () => {
    if (paymentStatus.remainingCredits > 0) {
      const newStatus = {
        ...paymentStatus,
        remainingCredits: paymentStatus.remainingCredits - 1,
        hasCredits: paymentStatus.remainingCredits - 1 > 0
      };
      savePaymentStatus(newStatus);
      return true;
    }
    return false;
  };

  const canViewResults = () => {
    return paymentStatus.hasCredits && paymentStatus.remainingCredits > 0;
  };

  return {
    paymentStatus,
    addCredits,
    useCredit,
    canViewResults,
    remainingCredits: paymentStatus.remainingCredits
  };
}