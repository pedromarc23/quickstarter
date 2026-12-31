/* guarda o guia no celular para abrir sem internet */
const V = 'guia-66fc8d04bc', BASE = ['./', 'app-66fc8d04bc.bin', 'icone.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('guia-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(visao|voz)\//.test(u.pathname)) return e.respondWith(caches.open('olhos-1').then(async c => { const g = await c.match(e.request); if (g) return g; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }));
  if (e.request.mode === 'navigate') return e.respondWith((async () => { const g = await caches.match('./'); try { const r = await Promise.race([fetch(e.request, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 4000))]); return r.ok ? r : g || r; } catch { return g || Response.error(); } })());
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
