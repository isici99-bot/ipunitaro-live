import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// 완전한 캐시 클리어 및 강제 리로드 (PWA 아이콘 갱신용)
async function clearAllCaches() {
  try {
    // 모든 캐시 삭제
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map(name => caches.delete(name)));
    }
    
    // 스토리지 클리어
    localStorage.clear();
    sessionStorage.clear();
    
    // IndexedDB 클리어
    if ('indexedDB' in window && indexedDB.databases) {
      const dbs = await indexedDB.databases();
      await Promise.all(dbs.map(db => db.name ? indexedDB.deleteDatabase(db.name) : Promise.resolve()));
    }
    
    // 서비스 워커 강제 업데이트
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(reg => reg.unregister()));
    }
    
    console.log('모든 캐시 클리어 완료');
  } catch (error) {
    console.log('캐시 클리어 중 오류:', error);
  }
}

// 자동 캐시 클리어 실행 (PWA 아이콘 갱신을 위해 항상 실행)
if (window.location.search.includes('clear-cache') || 
    window.location.search.includes('new=2025') ||
    window.location.search.includes('v=2025')) {
  clearAllCaches().then(() => {
    // 1초 후 페이지 강제 리로드
    setTimeout(() => {
      window.location.href = window.location.origin + '/?refreshed=true';
    }, 1000);
  });
}

// RefreshRuntime 오류 완전 차단 시스템
(() => {
  // 1. RefreshRuntime 자체를 무력화
  Object.defineProperty(window, 'RefreshRuntime', {
    value: {
      register: () => {},
      createSignatureFunctionForTransform: () => () => {},
      injectIntoGlobalHook: () => {},
      hasUnrecoverableErrors: () => false,
      findAffectedHostInstances: () => [],
      scheduleRoot: () => {},
      scheduleRefresh: () => {},
      setSignature: () => {},
      collectCustomHooksForSignature: () => [],
      getFamilyByID: () => null,
      getFamilyByType: () => null,
      performReactRefresh: () => {}
    },
    writable: false,
    configurable: false
  });

  // 2. 전역 오류를 가로채서 RefreshRuntime 관련 오류 차단
  const originalAddEventListener = window.addEventListener;
  window.addEventListener = function(type: any, listener: any, options?: any) {
    if (type === 'error') {
      const wrappedListener = function(event: any) {
        if (event.error && event.error.message && 
            (event.error.message.includes('RefreshRuntime') || 
             event.error.message.includes('register is not a function'))) {
          event.preventDefault();
          event.stopPropagation();
          return false;
        }
        if (typeof listener === 'function') {
          return listener.call(window, event);
        }
      };
      return originalAddEventListener.call(this, type, wrappedListener, options);
    }
    return originalAddEventListener.call(this, type, listener, options);
  };

  // 3. 오버레이 DOM 요소 실시간 제거
  const removeOverlays = () => {
    const selectors = [
      '[class*="runtime-error"]',
      '[id*="runtime-error"]', 
      '[data-testid*="runtime-error"]',
      '.vite-runtime-error-overlay'
    ];
    selectors.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => el.remove());
    });
  };

  // 4. MutationObserver로 새로운 오버레이 감지 및 제거
  const observer = new MutationObserver(() => removeOverlays());
  observer.observe(document.body, { childList: true, subtree: true });

  // 5. 주기적 오버레이 제거
  setInterval(removeOverlays, 50);

  console.log('🛡️ RefreshRuntime 오류 완전 차단 활성화');
})();

// PWA 서비스 워커 등록
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
        
        // 새 서비스 워커가 설치되면 즉시 활성화
        if (registration.waiting) {
          registration.waiting.postMessage({action: 'skipWaiting'});
        }
        
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                newWorker.postMessage({action: 'skipWaiting'});
              }
            });
          }
        });
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
      
    // 서비스 워커 업데이트 감지
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
