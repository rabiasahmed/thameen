/* Thameen service worker: always tries the network first so updates show
   straight away, and falls back to the last saved copy when offline. */
const CACHE = 'thameen-v1';
const FILES = ['./', 'index.html', 'nuggets.html', 'games.html', 'al-wakeel-card.html', 'al-fattah-card.html', 'al-jabbar-card.html', 'al-shakur-card.html',
  'theme.css', 'theme.js', 'card.css', 'nuggets-data.js', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); return r; })
    .catch(() => caches.match(e.request)));
});
