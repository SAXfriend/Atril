/* Atril: deja la app disponible sin conexión. Sirve de la caché y la renueva en segundo plano. */
const CACHE = 'atril-v11';
const FILES = ['./', 'index.html', 'i18n.js', 'engine.js', 'manifest.webmanifest', 'lib/osmd.min.js', 'lib/pdf.min.js', 'lib/pdf.worker.min.js',
  'demo/veneno.xml', 'demo/veneno.pdf', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('atril-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
