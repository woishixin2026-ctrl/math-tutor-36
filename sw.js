// 轻量离线缓存 Service Worker（有网优先获取最新版并更新缓存，断网自动读取缓存）
const CACHE_NAME = 'math-tutor-36-v4';
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css?v=medi-v4',
  './app.js?v=medi-v4',
  './visuals.js?v=medi-v4',
  './manifest.json?v=medi-v4',
  './icon.svg?v=medi-v4',
  './data/grade3.js?v=medi-v4',
  './data/grade4.js?v=medi-v4',
  './data/grade5.js?v=medi-v4',
  './data/grade6.js?v=medi-v4'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
