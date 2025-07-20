import { useState, useEffect } from 'react';

interface SubscriptionStatus {
  dailyReadingsUsed: number;
  maxDailyReadings: number;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    dailyReadingsUsed: 0,
    maxDailyReadings: 3 // 테스트용으로 하루 3회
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
        maxDailyReadings: 3  // 테스트용으로 3회로 증가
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
    remainingReadings,
    packageUsage,
    showUpgradeModal,
    setShowUpgradeModal
  };
};

// 독립적인 구독 업데이트 함수
export const updateSubscription = (packageType: string, count: number) => {
  const currentUsage = parseInt(localStorage.getItem('packageUsage') || '0');
  localStorage.setItem('packageUsage', (currentUsage + count).toString());
  localStorage.setItem('packageType', packageType);
};