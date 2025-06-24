import { useState, useEffect } from 'react';

interface DailyTarotStatus {
  hasReadToday: boolean;
  firstVisitDate: string;
  lastReadingDate: string | null;
  canReadToday: boolean;
}

const DAILY_TAROT_KEY = 'daily_tarot_status';

// Get today's date string in YYYY-MM-DD format
function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

// Initialize default daily tarot status
function getDefaultDailyStatus(): DailyTarotStatus {
  const today = getTodayString();
  return {
    hasReadToday: false,
    firstVisitDate: today,
    lastReadingDate: null,
    canReadToday: true
  };
}

export function useDailyTarot() {
  const [dailyStatus, setDailyStatus] = useState<DailyTarotStatus>(getDefaultDailyStatus());
  const [isLoading, setIsLoading] = useState(true);

  // Load daily status from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(DAILY_TAROT_KEY);
      const today = getTodayString();
      
      if (stored) {
        const status = JSON.parse(stored);
        
        // Check if it's a new day since last reading
        const hasReadToday = status.lastReadingDate === today;
        
        setDailyStatus({
          ...status,
          hasReadToday,
          canReadToday: !hasReadToday
        });
      } else {
        // First time visitor
        const newStatus = getDefaultDailyStatus();
        setDailyStatus(newStatus);
        localStorage.setItem(DAILY_TAROT_KEY, JSON.stringify(newStatus));
      }
    } catch (error) {
      console.error('Failed to load daily tarot status:', error);
      const defaultStatus = getDefaultDailyStatus();
      setDailyStatus(defaultStatus);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save to localStorage whenever status changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(DAILY_TAROT_KEY, JSON.stringify(dailyStatus));
      } catch (error) {
        console.error('Failed to save daily tarot status:', error);
      }
    }
  }, [dailyStatus, isLoading]);

  // Record today's reading
  const recordDailyReading = (): void => {
    const today = getTodayString();
    
    setDailyStatus(prev => ({
      ...prev,
      hasReadToday: true,
      lastReadingDate: today,
      canReadToday: false
    }));
  };

  // Get time until next reading is available
  const getTimeUntilNextReading = (): { hours: number; minutes: number } => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const diffMs = tomorrow.getTime() - now.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  // Get days since first visit
  const getDaysSinceFirstVisit = (): number => {
    const today = new Date();
    const firstVisit = new Date(dailyStatus.firstVisitDate);
    const diffTime = today.getTime() - firstVisit.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  // Check if user is a returning visitor
  const isReturningUser = (): boolean => {
    return getDaysSinceFirstVisit() > 0;
  };

  // Reset for new day (called automatically)
  const resetForNewDay = (): void => {
    const today = getTodayString();
    
    if (dailyStatus.lastReadingDate !== today) {
      setDailyStatus(prev => ({
        ...prev,
        hasReadToday: false,
        canReadToday: true
      }));
    }
  };

  return {
    dailyStatus,
    isLoading,
    recordDailyReading,
    getTimeUntilNextReading,
    getDaysSinceFirstVisit,
    isReturningUser,
    resetForNewDay
  };
}