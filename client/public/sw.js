const CACHE_NAME = 'tarot-world-fresh-v2';
const urlsToCache = [
  '/',
  '/?pwa=ipuni',
  '/manifest.json?v=2',
  '/tarot-world-192.png?v=2',
  '/tarot-world-512.png?v=2',
  '/tarot-world-touch.png?v=2'
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        // 즉시 활성화
        return self.skipWaiting();
      })
  );
});

// Fetch event
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    // 모든 이전 캐시 삭제
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      );
    }).then(() => {
      // 즉시 새 서비스 워커 활성화
      return self.clients.claim();
    }).then(() => {
      // 모든 클라이언트에게 새로고침 신호
      return self.clients.matchAll().then(clients => {
        clients.forEach(client => {
          client.postMessage({action: 'refresh'});
        });
      });
    })
  );
});

// 강제 캐시 업데이트
self.addEventListener('message', (event) => {
  if (event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});