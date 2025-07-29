import { useState, useEffect } from 'react';

export type PlatformType = 'web' | 'app';

export function usePlatformDetection(): PlatformType {
  const [platform, setPlatform] = useState<PlatformType>('web');

  useEffect(() => {
    const detectPlatform = () => {
      // App Store / Google Play 앱인지 확인
      const userAgent = navigator.userAgent.toLowerCase();
      const isApp = /android|iphone|ipad|ipod/i.test(userAgent) && 
                   (window.location.href.includes('app://') || 
                    (window as any).ReactNativeWebView !== undefined ||
                    (window as any).webkit?.messageHandlers !== undefined);
      
      return isApp ? 'app' : 'web';
    };

    setPlatform(detectPlatform());
  }, []);

  return platform;
}