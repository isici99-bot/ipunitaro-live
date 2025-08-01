// 성능 최적화 유틸리티

// 이미지 프리로딩 함수
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

// 여러 이미지 프리로딩
export const preloadImages = async (srcs: string[]): Promise<void[]> => {
  return Promise.all(srcs.map(preloadImage));
};

// 스크롤 위치 throttling
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout | null = null;
  let lastExecTime = 0;
  
  return (...args: Parameters<T>) => {
    const currentTime = Date.now();
    
    if (currentTime - lastExecTime > delay) {
      func(...args);
      lastExecTime = currentTime;
    } else {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        func(...args);
        lastExecTime = Date.now();
      }, delay - (currentTime - lastExecTime));
    }
  };
};

// requestAnimationFrame을 사용한 스크롤 최적화
export const rafThrottle = <T extends (...args: any[]) => any>(
  callback: T
): ((...args: Parameters<T>) => void) => {
  let requestId: number | null = null;
  
  return (...args: Parameters<T>) => {
    if (requestId !== null) {
      return;
    }
    
    requestId = requestAnimationFrame(() => {
      callback(...args);
      requestId = null;
    });
  };
};

// 메모리 사용량 모니터링 (개발용)
export const getMemoryUsage = (): any => {
  if ('memory' in performance) {
    return {
      usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
      totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
      jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit,
    };
  }
  return null;
};

// 번들 크기 분석 (개발용)
export const logBundleInfo = () => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Memory Usage:', getMemoryUsage());
    console.log('Performance Entries:', performance.getEntriesByType('navigation'));
  }
};

// 이미지 최적화를 위한 lazy loading 래퍼
export const createLazyImageLoader = (threshold = 0.1, rootMargin = '50px') => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          const src = img.dataset.src;
          
          if (src) {
            img.src = src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        }
      });
    },
    { threshold, rootMargin }
  );
  
  return observer;
};

// React 컴포넌트 성능 측정
export const measureComponentRender = (componentName: string) => {
  const startTime = performance.now();
  
  return () => {
    const endTime = performance.now();
    if (process.env.NODE_ENV === 'development') {
      console.log(`${componentName} render time: ${endTime - startTime}ms`);
    }
  };
};