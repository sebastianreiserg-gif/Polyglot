// The newest version when online, the saved copy when offline.
const CACHE = 'polyglot-379d22bca4';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('polyglot-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  const keep = r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; };
  e.respondWith(font ? caches.match(e.request).then(h => h || fetch(e.request).then(keep)) : fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
