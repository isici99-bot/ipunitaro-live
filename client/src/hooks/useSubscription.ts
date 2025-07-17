import { useState, useEffect } from 'react';

interface SubscriptionStatus {
  dailyReadingsUsed: number;
  maxDailyReadings: number;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    dailyReadingsUsed: 0,
    maxDailyReadings: 1 // 무료 사용자는 하루 1회
  });

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    // 일일 사용량 초기화 (매일 자정)
    const lastReset = localStorage.getItem('lastReadingReset');
    const today = new Date().toDateString();
    if (lastReset !== today) {
      // 새로운 날이므로 무료 사용자 초기화
      const defaultSubscription = {
        dailyReadingsUsed: 0,
        maxDailyReadings: 1
      };
      setSubscription(defaultSubscription);
      localStorage.setItem('subscription', JSON.stringify(defaultSubscription));
      localStorage.setItem('lastReadingReset', today);
    } else {
      // 저장된 구독 정보 로드
      const savedSubscription = localStorage.getItem('subscription');
      if (savedSubscription) {
        const parsed = JSON.parse(savedSubscription);
        // 최대 읽기 횟수가 1이 아닌 경우 수정
        if (parsed.maxDailyReadings !== 1) {
          parsed.maxDailyReadings = 1;
          localStorage.setItem('subscription', JSON.stringify(parsed));
        }
        setSubscription(parsed);
      }
    }
  }, []);

  const canUseService = () => {
    // 패키지 사용권 확인
    const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    if (packageUsage > 0) return true;
    
    return subscription.dailyReadingsUsed < subscription.maxDailyReadings;
  };

  const useReading = () => {
    if (!canUseService()) {
      setShowUpgradeModal(true);
      return false;
    }

    // 패키지 사용권 확인 및 차감
    const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    if (packageUsage > 0) {
      localStorage.setItem('packageUsage', (packageUsage - 1).toString());
      return true;
    }

    // 무료 일일 사용량 차감
    const newUsed = subscription.dailyReadingsUsed + 1;
    const updated = { ...subscription, dailyReadingsUsed: newUsed };
    setSubscription(updated);
    localStorage.setItem('subscription', JSON.stringify(updated));

    return true;
  };

  const addPackageUsage = (count: number) => {
    const currentUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    localStorage.setItem('packageUsage', (currentUsage + count).toString());
  };

  const hasPackageAccess = () => {
    const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    return packageUsage > 0;
  };

  const remainingReadings = subscription.maxDailyReadings - subscription.dailyReadingsUsed;
  const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');

  return {
    subscription,
    canUseService,
    useReading,
    addPackageUsage,
    hasPackageAccess,
    remainingReadings,
    packageUsage,
    showUpgradeModal,
    setShowUpgradeModal
  };
};