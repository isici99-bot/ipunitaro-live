import React, { useEffect, useState } from 'react';

interface PerformanceMetrics {
  memoryUsage?: {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
  loadTime?: number;
  renderCount: number;
}

export const PerformanceMonitor: React.FC = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({ renderCount: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 개발 모드에서만 활성화
    if (process.env.NODE_ENV !== 'development') return;

    let renderCount = 0;
    const updateMetrics = () => {
      renderCount++;
      const newMetrics: PerformanceMetrics = { renderCount };

      // 메모리 사용량 (Chrome에서만 지원)
      if ('memory' in performance) {
        newMetrics.memoryUsage = {
          usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
          totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
          jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit,
        };
      }

      // 페이지 로드 시간
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        newMetrics.loadTime = navigation.loadEventEnd - navigation.fetchStart;
      }

      setMetrics(newMetrics);
    };

    // 1초마다 업데이트
    const interval = setInterval(updateMetrics, 1000);
    updateMetrics(); // 초기 실행

    // 키보드 단축키로 토글 (Ctrl+Shift+P)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setIsVisible(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (process.env.NODE_ENV !== 'development' || !isVisible) {
    return null;
  }

  const formatBytes = (bytes: number) => {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  return (
    <div className="fixed top-4 right-4 bg-black/80 text-white p-3 rounded-lg text-xs font-mono z-50 backdrop-blur-sm">
      <div className="text-green-400 font-bold mb-2">Performance Monitor</div>
      <div>Renders: {metrics.renderCount}</div>
      {metrics.loadTime && (
        <div>Load Time: {metrics.loadTime.toFixed(0)}ms</div>
      )}
      {metrics.memoryUsage && (
        <div className="mt-2 border-t border-gray-600 pt-2">
          <div>Used: {formatBytes(metrics.memoryUsage.usedJSHeapSize)}</div>
          <div>Total: {formatBytes(metrics.memoryUsage.totalJSHeapSize)}</div>
          <div>Limit: {formatBytes(metrics.memoryUsage.jsHeapSizeLimit)}</div>
        </div>
      )}
      <div className="text-gray-400 mt-2 text-xs">
        Press Ctrl+Shift+P to toggle
      </div>
    </div>
  );
};