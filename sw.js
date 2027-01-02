/* © 2027 O titular deste repositório. Todos os direitos reservados. Obra protegida pelas Leis 9.609/1998 e 9.610/1998. É proibido copiar, distribuir, descompilar, criar obra derivada ou usar este código, estes textos e estas telas em sistemas de inteligência artificial, inclusive para treino, sem autorização escrita do autor. */
const V = 'guia-3f97b0fc96', BASE = ['./', 'icone.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('guia-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* a agenda da viagem é montada no próprio celular e sai daqui com o tipo certo, para o sistema oferecer guardar */
  if (/\.ics$/.test(u.pathname)) return e.respondWith(caches.open('grupo-agenda').then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || Response.error()));
  if (/\/(visao|voz)\//.test(u.pathname)) return e.respondWith(caches.open('olhos-1').then(async c => { const g = await c.match(e.request); if (g) return g; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }));
  if (e.request.mode === 'navigate') return e.respondWith((async () => { const g = await caches.match('./'); try { const r = await Promise.race([fetch(e.request, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 4000))]); return r.ok ? r : g || r; } catch { return g || Response.error(); } })());
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

const deB64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
self.addEventListener('push', e => e.waitUntil((async () => {
  let m = { t: 'Grupo da viagem', b: 'Há novidade no grupo.' };
  try { const k = await (await (await caches.open('grupo-chave')).match('chave')).text(), b = deB64(e.data.json().c), c = await crypto.subtle.importKey('raw', deB64(k), 'AES-GCM', false, ['decrypt']); m = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, c, b.slice(12)))); } catch {}
  await self.registration.showNotification(String(m.t).slice(0, 120), { body: String(m.b || '').slice(0, 300), tag: m.tag || 'guia', renotify: true, icon: 'icone.png', badge: 'icone.png' });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => { const L = await self.clients.matchAll({ type: 'window' }), c = L.find(x => !/\/c\//.test(x.url)); if (c) { await c.focus().catch(() => {}); c.postMessage({ abre: 'grupo' }); } else await self.clients.openWindow('./'); })()); });
