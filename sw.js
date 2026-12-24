// iPad 本机缓存优先 Service Worker（0.1 秒秒开 + 后台静默下载新版 + 用户一键刷新切换）
const CACHE_NAME = 'math-tutor-36-v5';
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css?v=medi-v5',
  './app.js?v=medi-v5',
  './visuals.js?v=medi-v5',
  './manifest.json?v=medi-v5',
  './icon.svg?v=medi-v5',
  './data/grade3.js?v=medi-v5',
  './data/grade4.js?v=medi-v5',
  './data/grade5.js?v=medi-v5',
  './data/grade6.js?v=medi-v5'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => {})
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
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

  // 跳过 sw.js 本身，确保浏览器始终联网检查是否有新版本
  if (url.pathname.endsWith('/sw.js') || url.pathname === '/sw.js') return;

  // Cache-First：优先直接从 iPad 本机缓存瞬间返回，不等网络
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;

      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') {
            return caches.match('./index.html') || caches.match('./');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
    })
  );
});
