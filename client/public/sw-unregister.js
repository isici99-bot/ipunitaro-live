// Service Worker 완전 제거 스크립트
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
      console.log('Service Worker 해제됨');
    }
  });
}

// 모든 캐시 삭제
if ('caches' in window) {
  caches.keys().then(function(cacheNames) {
    return Promise.all(
      cacheNames.map(function(cacheName) {
        console.log('캐시 삭제:', cacheName);
        return caches.delete(cacheName);
      })
    );
  });
}