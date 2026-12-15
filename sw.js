// Mis marcadores: guarda la app para abrirla sin conexión. Siempre intenta la red primero
// para recibir las versiones nuevas; los datos van a GitHub y nunca se guardan aquí.
const CACHE = 'marcadores-app-v1';
const APP = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // la API de GitHub va siempre por la red
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && !u.pathname.includes('/publico/')) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(u.pathname.endsWith('/') ? './' : e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});
