// Service Worker for Japan Trip PWA
const CACHE_NAME = 'mankai-voyage-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/day.html',
  '/days.html',
  '/city.html',
  '/bookings.html',
  '/booking-detail.html',
  '/add-activity.html',
  '/add-booking.html',
  '/notes.html',
  '/settings.html',
  '/styles.css',
  '/weather.js',
  '/data.js',
  '/manifest.json'
];

// Install - cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch - network first, fallback to cache (better for development)
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Got network response, cache it and return
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(event.request, responseToCache));
        }
        return response;
      })
      .catch(() => {
        // Network failed, try cache
        return caches.match(event.request);
      })
  );
});

// Activate - clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
