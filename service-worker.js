// Primero intenta descargar la versión más nueva; si no hay internet, usa la guardada.
const CACHE_NAME = 'manos-de-luz-ia-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(['./', './index.html']))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request)));
});
