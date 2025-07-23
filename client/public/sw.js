// 간단한 서비스 워커
const CACHE_NAME = 'ipuni-tarot-pricing-update-2025';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (event) => {
  // 캐시 없이 항상 네트워크에서 가져오기
  event.respondWith(fetch(event.request));
});