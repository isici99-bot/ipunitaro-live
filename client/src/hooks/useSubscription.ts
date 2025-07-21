import { useState, useEffect } from 'react';

interface SubscriptionStatus {
  dailyReadingsUsed: number;
  maxDailyReadings: number;
  isSubscribed: boolean;
  subscriptionType: 'free' | 'basic' | 'premium' | 'vip';
  subscriptionExpiryDate?: string;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    dailyReadingsUsed: 0,
    maxDailyReadings: 3, // 무료 사용자 하루 3회
    isSubscribed: false,
    subscriptionType: 'free'
  });

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    // 일일 사용량 초기화 (매일 자정)
    const lastReset = localStorage.getItem('lastReadingReset');
    const today = new Date().toDateString();
    if (lastReset !== today) {
      // 새로운 날이므로 구독 상태 확인 후 초기화
      const savedSubscription = localStorage.getItem('subscription');
      let parsedSubscription = savedSubscription ? JSON.parse(savedSubscription) : null;
      
      // 구독 만료 확인
      if (parsedSubscription?.subscriptionExpiryDate) {
        const expiryDate = new Date(parsedSubscription.subscriptionExpiryDate);
        const today = new Date();
        if (today > expiryDate) {
          // 구독 만료 - 무료 사용자로 되돌림
          parsedSubscription = {
            dailyReadingsUsed: 0,
            maxDailyReadings: 3,
            isSubscribed: false,
            subscriptionType: 'free'
          };
        }
      }
      
      const defaultSubscription = parsedSubscription || {
        dailyReadingsUsed: 0,
        maxDailyReadings: 3,
        isSubscribed: false,
        subscriptionType: 'free'
      };
      setSubscription(defaultSubscription);
      localStorage.setItem('subscription', JSON.stringify(defaultSubscription));
      localStorage.setItem('lastReadingReset', today);
    } else {
      // 저장된 구독 정보 로드
      const savedSubscription = localStorage.getItem('subscription');
      if (savedSubscription) {
        const parsed = JSON.parse(savedSubscription);
        // 최대 읽기 횟수가 3이 아닌 경우 수정
        if (parsed.maxDailyReadings !== 3) {
          parsed.maxDailyReadings = 3;
          localStorage.setItem('subscription', JSON.stringify(parsed));
        }
        setSubscription(parsed);
      }
    }
  }, []);

  const canUseService = () => {
    // 구독 사용자 확인
    if (subscription.isSubscribed && subscription.subscriptionType !== 'free') {
      // 구독별 일일 한도 확인
      const dailyLimits = {
        basic: 5,
        premium: 15,
        vip: 999 // 무제한
      };
      const dailyLimit = dailyLimits[subscription.subscriptionType] || 5;
      
      if (subscription.subscriptionType === 'vip' || subscription.dailyReadingsUsed < dailyLimit) {
        return true;
      }
    }
    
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

  const addPackageUsage = (count: number, packageType: string) => {
    const currentUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    localStorage.setItem('packageUsage', (currentUsage + count).toString());
    // 패키지 타입 저장 (갤러리 접근 권한 확인용)
    localStorage.setItem('packageType', packageType);
  };

  const activateSubscription = (subscriptionType: 'basic' | 'premium' | 'vip', months: number = 1) => {
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + months);
    
    const dailyLimits = {
      basic: 5,
      premium: 15,
      vip: 999
    };
    
    const newSubscription = {
      dailyReadingsUsed: 0,
      maxDailyReadings: dailyLimits[subscriptionType],
      isSubscribed: true,
      subscriptionType,
      subscriptionExpiryDate: expiryDate.toISOString()
    };
    
    setSubscription(newSubscription);
    localStorage.setItem('subscription', JSON.stringify(newSubscription));
  };

  const updateSubscription = (packageType: string, count: number) => {
    addPackageUsage(count, packageType);
  };

  const hasPackageAccess = () => {
    const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    const packageType = localStorage.getItem('packageType') || '';
    // 패키지 사용권이 있거나 패키지 타입이 설정되어 있으면 접근 가능
    return packageUsage > 0 || packageType !== '';
  };

  const getGalleryAccess = () => {
    const packageType = localStorage.getItem('packageType') || '';
    const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
    
    // 패키지 사용권이 없고 패키지 타입도 없으면 접근 불가
    if (packageUsage === 0 && packageType === '') return { hasAccess: false, sections: [] };
    
    // packageType에서 숫자 추출 (package3 -> 3)
    const packageNumber = packageType.replace('package', '');
    
    // 패키지별 갤러리 접근 권한
    switch (packageNumber) {
      case '1': // 1회 - 마이너 카드 중 1개 슈트
        return { hasAccess: true, sections: ['cups'] };
      case '3': // 3회 - 마이너 카드 중 2개 슈트
        return { hasAccess: true, sections: ['cups', 'pentacles'] };
      case '5': // 5회 - 마이너 카드 중 3개 슈트
        return { hasAccess: true, sections: ['cups', 'pentacles', 'swords'] };
      case '7': // 7회 - 마이너 카드 모두
        return { hasAccess: true, sections: ['cups', 'pentacles', 'swords', 'wands'] };
      case '10': // 10회 - 메이저 + 마이너 모두 (1회 제한)
        return { hasAccess: true, sections: ['major', 'cups', 'pentacles', 'swords', 'wands'], viewLimit: 1 };
      case '15': // 15회 - 메이저 + 마이너 무제한
        return { hasAccess: true, sections: ['major', 'cups', 'pentacles', 'swords', 'wands'], viewLimit: 'unlimited' };
      case '30': // 30회 - 메이저 + 마이너 무제한
        return { hasAccess: true, sections: ['major', 'cups', 'pentacles', 'swords', 'wands'], viewLimit: 'unlimited' };
      case '100': // 100회 - 메이저 + 마이너 무제한
        return { hasAccess: true, sections: ['major', 'cups', 'pentacles', 'swords', 'wands'], viewLimit: 'unlimited' };
      case '500': // 500회 - 메이저 + 마이너 무제한
        return { hasAccess: true, sections: ['major', 'cups', 'pentacles', 'swords', 'wands'], viewLimit: 'unlimited' };
      default:
        return { hasAccess: false, sections: [] };
    }
  };

  const getCurrentTier = (): 'free' | 'basic' | 'premium' | 'vip' => {
    // 구독 사용자인 경우
    if (subscription.isSubscribed && subscription.subscriptionType !== 'free') {
      return subscription.subscriptionType;
    }
    
    // 패키지 사용자인 경우 패키지별 티어 분류
    const packageType = localStorage.getItem('packageType') || '';
    const packageNumber = packageType.replace('package', '');
    
    switch (packageNumber) {
      case '1':
      case '3':
      case '5':
        return 'basic';  // 1-5회 패키지: 베이직 해석
      case '7':
      case '10':
      case '15':
        return 'premium';  // 7-15회 패키지: 프리미엄 해석
      case '30':
      case '100':
      case '500':
        return 'vip';  // 30-500회 패키지: VIP 해석
      default:
        return 'free';  // 무료 사용자
    }
  };

  const remainingReadings = subscription.maxDailyReadings - subscription.dailyReadingsUsed;
  const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');

  return {
    subscription,
    canUseService,
    useReading,
    addPackageUsage,
    updateSubscription,
    hasPackageAccess,
    getGalleryAccess,
    getCurrentTier,
    remainingReadings,
    packageUsage,
    showUpgradeModal,
    setShowUpgradeModal,
    activateSubscription
  };
};

// 독립적인 구독 업데이트 함수
export const updateSubscription = (packageType: string, count: number) => {
  const currentUsage = parseInt(localStorage.getItem('packageUsage') || '0');
  localStorage.setItem('packageUsage', (currentUsage + count).toString());
  localStorage.setItem('packageType', packageType);
};