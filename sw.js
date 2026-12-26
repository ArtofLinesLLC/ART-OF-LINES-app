// Keeps the app opening when the phone is offline. Always tries the network first.
const NAME = 'aol-v21';
const FILES = ['./', 'index.html', 'style.css', 'config.js', 'app.js', 'catalog.json', 'manifest.webmanifest', 'icons/aol-center-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('aol-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(NAME).then(c => c.put(e.request, copy)) } return r })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || Response.error())));
});
