import { useEffect, useCallback, useRef } from 'react';
import { rafThrottle, throttle } from '@/utils/performance';

// 성능 최적화를 위한 커스텀 훅들

// Intersection Observer를 사용한 가시성 추적
export const useVisibilityTracking = (
  callback: (isVisible: boolean) => void,
  options: IntersectionObserverInit = {}
) => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => callback(entry.isIntersecting),
      { threshold: 0.1, rootMargin: '50px', ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [callback, options]);

  return elementRef;
};

// 스크롤 성능 최적화
export const useOptimizedScroll = (
  callback: (scrollY: number) => void,
  delay: number = 16
) => {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const handleScroll = rafThrottle(() => {
      callbackRef.current(window.scrollY);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [delay]);
};

// 리사이즈 이벤트 최적화
export const useOptimizedResize = (
  callback: (width: number, height: number) => void,
  delay: number = 250
) => {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const handleResize = throttle(() => {
      callbackRef.current(window.innerWidth, window.innerHeight);
    }, delay);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [delay]);
};

// 이미지 프리로딩
export const useImagePreloader = (imageSrcs: string[]) => {
  const loadedRef = useRef<Set<string>>(new Set());

  const preloadImages = useCallback(async (srcs: string[]) => {
    const newImages = srcs.filter(src => !loadedRef.current.has(src));
    
    if (newImages.length === 0) return;

    try {
      await Promise.all(
        newImages.map(src => 
          new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              loadedRef.current.add(src);
              resolve();
            };
            img.onerror = reject;
            img.src = src;
          })
        )
      );
    } catch (error) {
      console.warn('Failed to preload some images:', error);
    }
  }, []);

  useEffect(() => {
    if (imageSrcs.length > 0) {
      // 다음 틱에서 실행하여 초기 렌더링 성능에 영향 없도록
      setTimeout(() => preloadImages(imageSrcs), 0);
    }
  }, [imageSrcs, preloadImages]);

  return { preloadImages, loadedImages: loadedRef.current };
};

// 메모리 누수 방지를 위한 cleanup 훅
export const useCleanup = (cleanupFn: () => void) => {
  const cleanupRef = useRef(cleanupFn);
  cleanupRef.current = cleanupFn;

  useEffect(() => {
    return () => cleanupRef.current();
  }, []);
};

// 렌더링 성능 측정 (개발 모드 전용)
export const useRenderPerformance = (componentName: string) => {
  const renderStartTime = useRef<number>(0);

  if (process.env.NODE_ENV === 'development') {
    renderStartTime.current = performance.now();
  }

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const renderTime = performance.now() - renderStartTime.current;
      if (renderTime > 16) { // 16ms는 60fps 기준
        console.warn(`${componentName} slow render: ${renderTime.toFixed(2)}ms`);
      }
    }
  });
};