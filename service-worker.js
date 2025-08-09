
const CACHE = 'site-cache-v1';
const OFFLINE_URL = '/index.html';

self.addEventListener('install', function(event) {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([OFFLINE_URL]);
  })());
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil((async () => {
    // cleanup old caches if any
    const keys = await caches.keys();
    await Promise.all(keys.map(k => { if (k !== CACHE) return caches.delete(k); }));
  })());
  self.clients.claim();
});

// Network-first: try network, fallback to cache
self.addEventListener('fetch', function(event) {
  const url = new URL(event.request.url);

  // For API or data requests, prefer network
  if (url.pathname.startsWith('/api') || event.request.method !== 'GET') {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
    return;
  }

  event.respondWith((async function() {
    try {
      const response = await fetch(event.request);
      const cache = await caches.open(CACHE);
      cache.put(event.request, response.clone());
      return response;
    } catch (err) {
      const cached = await caches.match(event.request);
      return cached || caches.match(OFFLINE_URL);
    }
  })());
});
