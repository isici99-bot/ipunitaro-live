import React, { useEffect } from 'react';

interface AppPerformanceWrapperProps {
  children: React.ReactNode;
}

// 앱 전체 성능 최적화를 위한 래퍼 컴포넌트
export const AppPerformanceWrapper: React.FC<AppPerformanceWrapperProps> = ({ children }) => {
  useEffect(() => {
    // 이미지 로딩 최적화를 위한 Intersection Observer 전역 설정
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.dataset.src;
            
            if (src) {
              img.src = src;
              img.classList.remove('lazy');
              img.classList.add('loaded');
              imageObserver.unobserve(img);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    // 모든 lazy 이미지에 observer 적용
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach((img) => imageObserver.observe(img));

    // 메모리 정리
    return () => {
      imageObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    // 폰트 프리로딩
    const preloadFonts = () => {
      const fonts = [
        'Gowun Batang',
        'Noto Serif KR'
      ];

      if ('fonts' in document) {
        fonts.forEach(font => {
          // @ts-ignore
          document.fonts.load(`16px "${font}"`);
        });
      }
    };

    // 페이지 로드 후 폰트 프리로딩
    setTimeout(preloadFonts, 100);
  }, []);

  useEffect(() => {
    // 성능 모니터링 (개발 모드)
    if (process.env.NODE_ENV === 'development') {
      let paintEntries: PerformanceEntry[] = [];
      
      // Performance Observer 설정
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          paintEntries = [...paintEntries, ...list.getEntries()];
        });

        observer.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });

        // 5초 후 성능 리포트 출력
        setTimeout(() => {
          console.group('🚀 Performance Report');
          paintEntries.forEach(entry => {
            console.log(`${entry.name}: ${entry.startTime.toFixed(2)}ms`);
          });
          console.groupEnd();
          observer.disconnect();
        }, 5000);
      }
    }
  }, []);

  return <>{children}</>;
};