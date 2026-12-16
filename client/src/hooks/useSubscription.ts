import * as React from 'react';

export interface ReadingAccount {
  credits: number;
  deepCredits?: number;
  totalCredits?: number;
  dailyReadingsUsed: number;
  freeReadingAvailable: boolean;
  promotion: { active: boolean; startAt: string | null; endAt: string | null };
}
// Standard 4-card availability: a SINGLE_1 ticket, or the daily free 4-card promo.
export const accountCanRead = (account: ReadingAccount | null) =>
  !!account && (account.credits > 0 || (account.freeReadingAvailable &&
    account.promotion.active && !!account.promotion.startAt && !!account.promotion.endAt &&
    Date.now() >= Date.parse(account.promotion.startAt) && Date.now() < Date.parse(account.promotion.endAt)));
// Deep 7-card reading is paid-only and consumes a DEEP_1 ticket; it never uses
// the free daily four-card reading or a SINGLE_1 ticket.
export const accountCanReadDeep = (account: ReadingAccount | null) =>
  !!account && (account.deepCredits ?? 0) > 0;

interface SubscriptionStatus {
  dailyReadingsUsed: number;
  maxDailyReadings: number;
  isSubscribed: boolean;
  subscriptionType: 'free' | 'subscribed';
  subscriptionExpiryDate?: string;
  credits: number;
  deepCredits?: number;
  purchaseHistory: PurchaseRecord[];
}

interface PurchaseRecord {
  id: string;
  type: 'credit' | 'subscription' | 'premium' | 'refund';
  name: string;
  price: number;
  purchaseDate: string;
  expiryDate?: string;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = React.useState<SubscriptionStatus>({
    dailyReadingsUsed: 0,
    maxDailyReadings: 1, // 무료 사용자 하루 1회
    isSubscribed: false,
    subscriptionType: 'free',
    credits: 0,
    purchaseHistory: []
  });

  const [showUpgradeModal, setShowUpgradeModal] = React.useState(false);
  const [accountReady, setAccountReady] = React.useState(false);
  const [verifiedAccount, setVerifiedAccount] = React.useState<ReadingAccount | null>(null);
  const refreshAccount = React.useCallback(async () => {
    try {
      const r = await fetch("/api/reading/account");
      if (!r.ok) throw new Error("account unavailable");
      const data = await r.json();
      if (!Number.isInteger(data.credits) || data.credits < 0 ||
          (data.deepCredits !== undefined && (!Number.isInteger(data.deepCredits) || data.deepCredits < 0)) ||
          typeof data.freeReadingAvailable !== "boolean" || !data.promotion ||
          typeof data.promotion.active !== "boolean") throw new Error("invalid account");
      setVerifiedAccount(data);
      setSubscription(prev => ({ ...prev, credits: data.credits, deepCredits: data.deepCredits ?? 0,
        dailyReadingsUsed: data.dailyReadingsUsed,
        isSubscribed: false, subscriptionType: "free", maxDailyReadings: data.promotion.active ? 1 : 0 }));
      setAccountReady(true);
      return data as ReadingAccount;
    } catch { setAccountReady(false); setVerifiedAccount(null); return null; }
  }, []);
  React.useEffect(() => {
    void refreshAccount();
    const refresh = () => { void refreshAccount(); };
    window.addEventListener("reading-account-updated", refresh);
    window.addEventListener("focus", refresh);
    const interval = window.setInterval(refresh, 60000);
    return () => {
      window.removeEventListener("reading-account-updated", refresh);
      window.removeEventListener("focus", refresh);
      window.clearInterval(interval);
    };
  }, [refreshAccount]);

  React.useEffect(() => {
    // 일일 사용량 초기화 (매일 자정)
    const lastReset = localStorage.getItem('lastReadingReset');
    const today = new Date().toDateString();
    if (lastReset !== today) {
      // 새로운 날이므로 구독 상태 확인 후 초기화
      const savedSubscription = localStorage.getItem('subscription_status');
      let parsedSubscription = null;
      try {
        parsedSubscription = savedSubscription ? JSON.parse(savedSubscription) : null;
      } catch (e) {
        console.warn('subscription_status 데이터 손상 감지, 초기화합니다.');
        localStorage.removeItem('subscription_status');
      }

      // 구독 서비스 종료: 남아있는 구독 상태는 무효화 (크레딧/구매내역은 유지)
      if (parsedSubscription?.isSubscribed || parsedSubscription?.subscriptionType === 'subscribed') {
        parsedSubscription = {
          ...parsedSubscription,
          isSubscribed: false,
          subscriptionType: 'free',
          subscriptionExpiryDate: undefined,
          maxDailyReadings: 1,
        };
      }
      
      // 구독 만료 확인
      if (parsedSubscription?.subscriptionExpiryDate) {
        const expiryDate = new Date(parsedSubscription.subscriptionExpiryDate);
        const today = new Date();
        if (today > expiryDate) {
          // 구독 만료 - 무료 사용자로 되돌림
          parsedSubscription = {
            dailyReadingsUsed: 0,
            maxDailyReadings: 1,
            isSubscribed: false,
            subscriptionType: 'free',
            credits: parsedSubscription?.credits || 0,
            purchaseHistory: parsedSubscription?.purchaseHistory || []
          };
        }
      }
      
      const defaultSubscription = parsedSubscription || {
        dailyReadingsUsed: 0,
        maxDailyReadings: 1,
        isSubscribed: false,
        subscriptionType: 'free',
        credits: 0,
        purchaseHistory: []
      };
      setSubscription(defaultSubscription);
      localStorage.setItem('subscription_status', JSON.stringify(defaultSubscription));
      localStorage.setItem('lastReadingReset', today);
    } else {
      // 저장된 구독 정보 로드
      const savedSubscription = localStorage.getItem('subscription_status');
      if (savedSubscription) {
        try {
          const parsed = JSON.parse(savedSubscription);
          // 구독 서비스 종료: 남아있는 구독 상태는 무효화 (크레딧/구매내역은 유지)
          if (parsed.isSubscribed || parsed.subscriptionType === 'subscribed') {
            parsed.isSubscribed = false;
            parsed.subscriptionType = 'free';
            parsed.subscriptionExpiryDate = undefined;
            parsed.maxDailyReadings = 1;
            localStorage.setItem('subscription_status', JSON.stringify(parsed));
          }
          // 최대 읽기 횟수가 1이 아닌 경우 수정
          if (parsed.maxDailyReadings !== 1) {
            parsed.maxDailyReadings = 1;
            localStorage.setItem('subscription_status', JSON.stringify(parsed));
          }
          setSubscription(parsed);
        } catch (e) {
          console.warn('subscription_status 데이터 손상 감지, 초기화합니다.');
          localStorage.removeItem('subscription_status');
        }
      }
    }
  }, []);

  const canUseService = () => {
    return accountReady && accountCanRead(verifiedAccount);
  };

  const useReading = () => {
    if (!canUseService()) {
      setShowUpgradeModal(true);
      return false;
    }

    // 구독 사용자는 사용량 추적하지 않음
    if (subscription.isSubscribed && subscription.subscriptionType === 'subscribed') {
      return true;
    }

    // 크레딧이 있는 경우 크레딧 차감
    if (subscription.credits > 0) {
      const updated = { ...subscription, credits: subscription.credits - 1 };
      setSubscription(updated);
      localStorage.setItem('subscription_status', JSON.stringify(updated));
      return true;
    }

    // 무료 사용자 일일 사용량 차감
    const newUsed = subscription.dailyReadingsUsed + 1;
    const updated = { ...subscription, dailyReadingsUsed: newUsed };
    setSubscription(updated);
    localStorage.setItem('subscription_status', JSON.stringify(updated));

    return true;
  };



  const activateSubscription = (days: number = 30) => {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + days);
    
    const newSubscription = {
      dailyReadingsUsed: 0,
      maxDailyReadings: 999, // 구독자는 무제한
      isSubscribed: true,
      subscriptionType: 'subscribed' as const,
      subscriptionExpiryDate: expiryDate.toISOString(),
      credits: subscription.credits || 0, // 기존 크레딧 유지
      purchaseHistory: subscription.purchaseHistory || [] // 기존 구매 기록 유지
    };
    
    setSubscription(newSubscription);
    localStorage.setItem('subscription_status', JSON.stringify(newSubscription));
  };

  // 갤러리 접근 권한 (구독자는 무제한, 무료사용자는 제한)
  const hasGalleryAccess = () => {
    return subscription.isSubscribed && subscription.subscriptionType === 'subscribed';
  };

  const addCredits = (amount: number, purchaseInfo: any) => {
    const purchase: PurchaseRecord = {
      id: Date.now().toString(),
      type: purchaseInfo.type || 'credit',
      name: purchaseInfo.name,
      price: purchaseInfo.price,
      purchaseDate: new Date().toISOString(),
      expiryDate: purchaseInfo.expiryDate
    };
    
    const updated = {
      ...subscription,
      credits: subscription.credits + amount,
      purchaseHistory: [...(subscription.purchaseHistory || []), purchase]
    };
    
    setSubscription(updated);
    localStorage.setItem('subscription_status', JSON.stringify(updated));
  };

  const getCurrentTier = (): 'free' | 'subscribed' | 'credit' => {
    if (subscription.isSubscribed && subscription.subscriptionType === 'subscribed') return 'subscribed';
    if (subscription.credits > 0) return 'credit';
    return 'free';
  };

  // 부분환불 계산 함수
  const calculatePartialRefund = (): { refundAmount: number; remainingDays: number; originalPrice: number } => {
    if (!subscription.subscriptionExpiryDate || !subscription.isSubscribed) {
      return { refundAmount: 0, remainingDays: 0, originalPrice: 0 };
    }

    const today = new Date();
    const expiryDate = new Date(subscription.subscriptionExpiryDate);
    const remainingDays = Math.max(0, Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
    
    // 구독 타입별 원래 가격 (구매 기록에서 찾기)
    const subscriptionPurchase = (subscription.purchaseHistory || [])
      .filter(purchase => purchase.type === 'subscription')
      .sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime())[0];
    
    const originalPrice = subscriptionPurchase?.price || 0;
    
    // 구독 기간별 총 일수 계산
    let totalDays = 30; // 기본 월간
    if (originalPrice <= 4900) totalDays = 7; // 주간
    else if (originalPrice >= 99000) totalDays = 365; // 연간
    else if (originalPrice >= 49000) totalDays = 180; // 6개월
    else if (originalPrice >= 39900) totalDays = 90; // 3개월
    
    // 비례 환불 계산 (70% 환불 정책)
    const refundRate = 0.7;
    const refundAmount = Math.floor((originalPrice * remainingDays / totalDays) * refundRate);
    
    return { refundAmount, remainingDays, originalPrice };
  };

  // 구독 취소 및 환불 요청
  const cancelSubscriptionWithRefund = () => {
    const refundInfo = calculatePartialRefund();
    
    const updatedSubscription = {
      ...subscription,
      isSubscribed: false,
      subscriptionType: 'free' as const,
      subscriptionExpiryDate: undefined,
      maxDailyReadings: 1,
      credits: subscription.credits,
      purchaseHistory: [...(subscription.purchaseHistory || []), {
        id: Date.now().toString(),
        type: 'refund' as const,
        name: '구독 취소 환불',
        price: -refundInfo.refundAmount,
        purchaseDate: new Date().toISOString()
      }]
    };
    
    setSubscription(updatedSubscription);
    localStorage.setItem('subscription', JSON.stringify(updatedSubscription));
    
    return refundInfo;
  };

  const remainingReadings = verifiedAccount?.freeReadingAvailable &&
    verifiedAccount.promotion.active && Date.now() < Date.parse(verifiedAccount.promotion.endAt || "") ? 1 : 0;

  return {
    verifiedAccount,
    accountReady,
    subscription,
    refreshAccount,
    canUseService,
    useReading,
    activateSubscription,
    addCredits,
    hasGalleryAccess,
    showUpgradeModal,
    setShowUpgradeModal,
    remainingReadings,
    getCurrentTier,
    calculatePartialRefund,
    cancelSubscriptionWithRefund
  };
};

