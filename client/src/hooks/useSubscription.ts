import { useState, useEffect } from 'react';

interface SubscriptionStatus {
  isSubscribed: boolean;
  tier: 'free' | 'basic' | 'premium' | 'vip';
  expiresAt: Date | null;
  dailyReadingsUsed: number;
  maxDailyReadings: number;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    isSubscribed: false,
    tier: 'free',
    expiresAt: null,
    dailyReadingsUsed: 0,
    maxDailyReadings: 3 // 무료 사용자는 하루 3회
  });

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    // localStorage에서 구독 정보 로드
    const savedSubscription = localStorage.getItem('subscription');
    if (savedSubscription) {
      const parsed = JSON.parse(savedSubscription);
      setSubscription({
        ...parsed,
        expiresAt: parsed.expiresAt ? new Date(parsed.expiresAt) : null
      });
    }

    // 일일 사용량 초기화 (매일 자정)
    const lastReset = localStorage.getItem('lastReadingReset');
    const today = new Date().toDateString();
    if (lastReset !== today) {
      setSubscription(prev => ({ ...prev, dailyReadingsUsed: 0 }));
      localStorage.setItem('lastReadingReset', today);
    }
  }, []);

  const canUseService = () => {
    if (subscription.isSubscribed) return true;
    
    // 1회성 결제 사용권 확인
    const oneTimeUsage = parseInt(localStorage.getItem('oneTimeUsage') || '0');
    if (oneTimeUsage > 0) return true;
    
    return subscription.dailyReadingsUsed < subscription.maxDailyReadings;
  };

  const useReading = () => {
    if (!canUseService()) {
      setShowUpgradeModal(true);
      return false;
    }

    if (subscription.isSubscribed) {
      // 구독 사용자는 별도 처리 없음
      return true;
    }

    // 1회성 결제 사용권 확인 및 차감
    const oneTimeUsage = parseInt(localStorage.getItem('oneTimeUsage') || '0');
    if (oneTimeUsage > 0) {
      localStorage.setItem('oneTimeUsage', (oneTimeUsage - 1).toString());
      return true;
    }

    // 무료 일일 사용량 차감
    const newUsed = subscription.dailyReadingsUsed + 1;
    const updated = { ...subscription, dailyReadingsUsed: newUsed };
    setSubscription(updated);
    localStorage.setItem('subscription', JSON.stringify(updated));

    return true;
  };

  const subscribe = (tier: 'basic' | 'premium' | 'vip') => {
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1); // 1개월 후

    const maxReadings = tier === 'basic' ? 50 : tier === 'premium' ? 100 : 999;

    const updated = {
      isSubscribed: true,
      tier,
      expiresAt,
      dailyReadingsUsed: 0,
      maxDailyReadings: maxReadings
    };

    setSubscription(updated);
    localStorage.setItem('subscription', JSON.stringify(updated));
  };

  const remainingReadings = subscription.maxDailyReadings - subscription.dailyReadingsUsed;

  return {
    subscription,
    canUseService,
    useReading,
    subscribe,
    remainingReadings,
    showUpgradeModal,
    setShowUpgradeModal
  };
};