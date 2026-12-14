const CACHE_NAME = 'voice-truth-v2';
const ASSETS = [
  '/voice-truth/',
  '/voice-truth/index.html',
  '/voice-truth/manifest.webmanifest',
  '/voice-truth/icon-192.png',
  '/voice-truth/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
