import React from 'react';

interface AndroidOptimizationsProps {
  children: React.ReactNode;
}

// 웹 환경에서 안전하게 작동하는 간단한 Android 최적화 컴포넌트
export const AndroidOptimizations: React.FC<AndroidOptimizationsProps> = ({ children }) => {
  return <>{children}</>;

  // 햅틱 피드백 컨텍스트 제공
  useEffect(() => {
    // 전역 햅틱 함수 등록
    (window as any).triggerHaptic = triggerHaptic;
  }, [isAndroid]);

  return (
    <>
      {children}
      
      {/* 네트워크 상태 표시 */}
      {networkStatus === 'offline' && (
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
          
          /* 터치 영역 최적화 */
          .touch-optimized {
            min-height: 44px;
            min-width: 44px;
          }
          
          /* 네이티브 느낌의 그림자 */
          .android-elevation {
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          }
          
          /* Material Design 리플 효과 */
          .ripple-effect {
            position: relative;
            overflow: hidden;
          }
          
          .ripple-effect::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.3s, height 0.3s;
          }
          
          .ripple-effect:active::after {
            width: 100px;
            height: 100px;
          }
        `}</style>
      )}
    </>
  );
};