import React, { useEffect, useState } from 'react';

interface AndroidOptimizationsProps {
  children: React.ReactNode;
}

// 웹 환경에서 안전하게 작동하는 AndroidOptimizations 컴포넌트
export const AndroidOptimizations: React.FC<AndroidOptimizationsProps> = ({ children }) => {
  const [isAndroid, setIsAndroid] = useState(false);
  const [networkStatus, setNetworkStatus] = useState<'online' | 'offline'>('online');
  const [isCapacitorAvailable, setIsCapacitorAvailable] = useState(false);

  useEffect(() => {
    const initializeAndroid = async () => {
      try {
        // 먼저 Capacitor가 사용 가능한지 확인
        const hasCapacitor = typeof window !== 'undefined' && 
                           (window as any).Capacitor && 
                           (window as any).Capacitor.isNativePlatform && 
                           (window as any).Capacitor.isNativePlatform();
        
        setIsCapacitorAvailable(hasCapacitor);

        if (hasCapacitor) {
          // 동적 import로 Capacitor 모듈들 로드
          const [
            { Device },
            { App },
            { StatusBar, Style },
            { SplashScreen },
            { Network }
          ] = await Promise.all([
            import('@capacitor/device'),
            import('@capacitor/app'),
            import('@capacitor/status-bar'),
            import('@capacitor/splash-screen'),
            import('@capacitor/network')
          ]);

          // 디바이스 정보 확인
          const deviceInfo = await Device.getInfo();
          setIsAndroid(deviceInfo.platform === 'android');

          if (deviceInfo.platform === 'android') {
            // 상태바 설정
            await StatusBar.setStyle({ style: Style.Light });
            await StatusBar.setBackgroundColor({ color: '#b45309' });

            // 스플래시 스크린 숨기기
            await SplashScreen.hide();

            // 네트워크 상태 모니터링
            const status = await Network.getStatus();
            setNetworkStatus(status.connected ? 'online' : 'offline');

            Network.addListener('networkStatusChange', (status) => {
              setNetworkStatus(status.connected ? 'online' : 'offline');
            });

            // 앱 상태 리스너
            App.addListener('appStateChange', ({ isActive }) => {
              console.log('App state changed. Is active?', isActive);
            });

            // 뒤로가기 버튼 처리
            App.addListener('backButton', ({ canGoBack }) => {
              if (!canGoBack) {
                App.exitApp();
              } else {
                window.history.back();
              }
            });
          }
        } else {
          console.log('Capacitor not available - running in web mode');
          // 웹 브라우저에서는 UserAgent로 간단히 확인
          const userAgent = navigator.userAgent.toLowerCase();
          setIsAndroid(userAgent.indexOf('android') > -1);
        }
      } catch (error) {
        console.log('Android initialization error:', error);
        // 에러 발생시 웹 모드로 fallback
        const userAgent = navigator.userAgent.toLowerCase();
        setIsAndroid(userAgent.indexOf('android') > -1);
      }
    };

    initializeAndroid();
  }, []);

  // 햅틱 피드백 함수 (웹 환경에서 안전)
  const triggerHaptic = async (style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (isAndroid && isCapacitorAvailable) {
      try {
        const { Haptics, ImpactStyle } = await import('@capacitor/haptics');
        const impactStyle = style === 'light' ? ImpactStyle.Light : 
                          style === 'medium' ? ImpactStyle.Medium : ImpactStyle.Heavy;
        await Haptics.impact({ style: impactStyle });
      } catch (error) {
        console.log('Haptic feedback not available');
      }
    }
  };

  // 전역 햅틱 함수 등록
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).triggerHaptic = triggerHaptic;
    }
  }, [isAndroid, isCapacitorAvailable]);

  return (
    <>
      {children}
      
      {/* 네트워크 상태 표시 (Android에서만) */}
      {isAndroid && networkStatus === 'offline' && (
        <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-2 z-50">
          인터넷 연결이 끊어졌습니다. 일부 기능이 제한될 수 있습니다.
        </div>
      )}
      
      {/* Android 전용 스타일 */}
      {isAndroid && (
        <style>{`
          /* Android 전용 최적화 */
          body {
            -webkit-tap-highlight-color: transparent;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            user-select: none;
          }
          
          /* 스크롤바 숨기기 (Android) */
          ::-webkit-scrollbar {
            display: none;
          }
          
          /* 안전 영역 패딩 */
          .safe-area-top {
            padding-top: env(safe-area-inset-top);
          }
          
          .safe-area-bottom {
            padding-bottom: env(safe-area-inset-bottom);
          }
        `}</style>
      )}
    </>
  );
};

export default AndroidOptimizations;