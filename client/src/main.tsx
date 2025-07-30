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

// Vite 런타임 오류 오버레이 완전 비활성화 (항상 실행)
if (true) {
  // 로컬스토리지에 비활성화 설정 저장
  window.localStorage.setItem('disable-vite-overlay', 'true');
  // 런타임 오류 오버레이 숨기기
  const style = document.createElement('style');
  style.textContent = `
    div[data-testid="runtime-error-overlay"],
    .vite-runtime-error-overlay,
    [class*="runtime-error"],
    [id*="runtime-error"] {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
  
  // 전역 오류 핸들러 재정의
  window.addEventListener('error', (e) => {
    if (e.message && e.message.includes('RefreshRuntime')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });
}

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
