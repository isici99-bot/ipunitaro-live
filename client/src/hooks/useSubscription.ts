import { useState, useEffect } from 'react';

interface SubscriptionHook {
  isSubscribed: boolean;
  canRead: boolean;
  readingsLeft: number;
  useReading: () => boolean;
  resetDailyReadings: () => void;
}

export function useSubscription(): SubscriptionHook {
  // 모든 사용자가 무제한 사용 가능하도록 설정
  return {
    isSubscribed: true,
    canRead: true,
    readingsLeft: 999,
    useReading: () => true,
    resetDailyReadings: () => {}
  };
}