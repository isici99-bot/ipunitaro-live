// 클라이언트 사이드 캐싱 관리

interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

class CacheManager {
  private cache = new Map<string, CacheItem<any>>();
  private maxSize = 100; // 최대 캐시 항목 수

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000): void {
    // 캐시 크기 제한
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) return null;

    // TTL 체크
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    if (!item) return false;

    // TTL 체크
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  // 만료된 항목들 정리
  cleanup(): void {
    const now = Date.now();
    const expiredKeys: string[] = [];
    
    this.cache.forEach((item, key) => {
      if (now - item.timestamp > item.ttl) {
        expiredKeys.push(key);
      }
    });
    
    expiredKeys.forEach(key => this.cache.delete(key));
  }

  // 캐시 통계
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      keys: Array.from(this.cache.keys())
    };
  }
}

// 전역 캐시 매니저 인스턴스
export const cacheManager = new CacheManager();

// 주기적으로 만료된 항목들 정리 (5분마다)
if (typeof window !== 'undefined') {
  setInterval(() => {
    cacheManager.cleanup();
  }, 5 * 60 * 1000);
}

// 타로 카드 관련 캐시 키 생성
export const getCacheKey = {
  tarotReading: (cards: string[]) => `tarot-reading-${cards.join('-')}`,
  dailyFortune: (date: string) => `daily-fortune-${date}`,
  cardImage: (cardId: string) => `card-image-${cardId}`,
  userSubscription: (userId: string) => `user-subscription-${userId}`,
};

// React Query와 연동하기 위한 헬퍼
export const createCachedQueryFn = <T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttl?: number
) => {
  return async (): Promise<T> => {
    // 캐시에서 먼저 확인
    const cached = cacheManager.get<T>(key);
    if (cached) {
      return cached;
    }

    // 캐시에 없으면 fetch하고 캐시에 저장
    const data = await fetchFn();
    cacheManager.set(key, data, ttl);
    return data;
  };
};