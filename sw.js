// የቀን መቀየሪያ — offline cache. ፋይሎችን ስትቀይር VERSION ን ቀይር (ለምሳሌ v2)።
const VERSION = 'qen-v1';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './fonts/noto-sans-ethiopic-ethiopic-400-normal.woff2',
  './fonts/noto-sans-ethiopic-latin-400-normal.woff2',
  './fonts/noto-sans-ethiopic-ethiopic-700-normal.woff2',
  './fonts/noto-sans-ethiopic-latin-700-normal.woff2',
  './fonts/noto-serif-ethiopic-ethiopic-800-normal.woff2',
  './fonts/noto-serif-ethiopic-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // ገጹ፡ መጀመሪያ ከኢንተርኔት (አዲሱን ለማግኘት)፣ ከሌለ ከተቀመጠው
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // ሌሎች ፋይሎች (ፊደል፣ ምስል)፡ መጀመሪያ ከተቀመጠው
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
