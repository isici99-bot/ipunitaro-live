import { useState, useEffect } from 'react';

interface UsageStats {
  dailyReadings: number;
  maxDailyReadings: number;
  totalReadings: number;
  lastResetDate: string;
}

interface SubscriptionStatus {
  isSubscribed: boolean;
  plan: 'free' | 'monthly' | 'yearly';
  expiresAt?: string;
  usage: UsageStats;
}

const FREE_DAILY_LIMIT = 3;
const STORAGE_KEY = 'tarot_subscription_status';
const USAGE_KEY = 'tarot_usage_stats';

// Get today's date string for tracking daily resets
function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

// Initialize default subscription status
function getDefaultSubscriptionStatus(): SubscriptionStatus {
  return {
    isSubscribed: false,
    plan: 'free',
    usage: {
      dailyReadings: 0,
      maxDailyReadings: FREE_DAILY_LIMIT,
      totalReadings: 0,
      lastResetDate: getTodayString()
    }
  };
}

export function useSubscription() {
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>(
    getDefaultSubscriptionStatus()
  );
  const [isLoading, setIsLoading] = useState(true);

  // Load subscription status from localStorage
  useEffect(() => {
    try {
      const storedStatus = localStorage.getItem(STORAGE_KEY);
      const storedUsage = localStorage.getItem(USAGE_KEY);
      
      if (storedStatus) {
        const status = JSON.parse(storedStatus);
        const usage = storedUsage ? JSON.parse(storedUsage) : getDefaultSubscriptionStatus().usage;
        
        // Reset daily count if it's a new day
        const today = getTodayString();
        if (usage.lastResetDate !== today) {
          usage.dailyReadings = 0;
          usage.lastResetDate = today;
        }
        
        setSubscriptionStatus({
          ...status,
          usage
        });
      }
    } catch (error) {
      console.error('Failed to load subscription status:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save to localStorage whenever status changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          isSubscribed: subscriptionStatus.isSubscribed,
          plan: subscriptionStatus.plan,
          expiresAt: subscriptionStatus.expiresAt
        }));
        localStorage.setItem(USAGE_KEY, JSON.stringify(subscriptionStatus.usage));
      } catch (error) {
        console.error('Failed to save subscription status:', error);
      }
    }
  }, [subscriptionStatus, isLoading]);

  // Check if user can perform a reading
  const canPerformReading = (): boolean => {
    if (subscriptionStatus.isSubscribed) {
      return true; // Premium users have unlimited readings
    }
    
    return subscriptionStatus.usage.dailyReadings < subscriptionStatus.usage.maxDailyReadings;
  };

  // Record a reading usage
  const recordReading = (): void => {
    if (!subscriptionStatus.isSubscribed) {
      setSubscriptionStatus(prev => ({
        ...prev,
        usage: {
          ...prev.usage,
          dailyReadings: Math.min(prev.usage.dailyReadings + 1, prev.usage.maxDailyReadings),
          totalReadings: prev.usage.totalReadings + 1
        }
      }));
    }
  };

  // Subscribe to a plan
  const subscribe = (plan: 'monthly' | 'yearly'): void => {
    const expiresAt = new Date();
    if (plan === 'monthly') {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    } else {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    }

    setSubscriptionStatus(prev => ({
      ...prev,
      isSubscribed: true,
      plan,
      expiresAt: expiresAt.toISOString(),
      usage: {
        ...prev.usage,
        maxDailyReadings: Infinity // Unlimited for premium
      }
    }));
  };

  // Cancel subscription
  const cancelSubscription = (): void => {
    setSubscriptionStatus(prev => ({
      ...prev,
      isSubscribed: false,
      plan: 'free',
      expiresAt: undefined,
      usage: {
        ...prev.usage,
        maxDailyReadings: FREE_DAILY_LIMIT
      }
    }));
  };

  // Get remaining readings for today
  const getRemainingReadings = (): number => {
    if (subscriptionStatus.isSubscribed) {
      return Infinity;
    }
    return Math.max(0, subscriptionStatus.usage.maxDailyReadings - subscriptionStatus.usage.dailyReadings);
  };

  // Check if subscription is expired
  const isSubscriptionExpired = (): boolean => {
    if (!subscriptionStatus.isSubscribed || !subscriptionStatus.expiresAt) {
      return false;
    }
    return new Date() > new Date(subscriptionStatus.expiresAt);
  };

  // Auto-cancel if expired
  useEffect(() => {
    if (isSubscriptionExpired()) {
      cancelSubscription();
    }
  }, [subscriptionStatus.expiresAt]);

  return {
    subscriptionStatus,
    isLoading,
    canPerformReading,
    recordReading,
    subscribe,
    cancelSubscription,
    getRemainingReadings,
    isSubscriptionExpired
  };
}