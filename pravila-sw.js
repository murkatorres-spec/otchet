// Сначала сеть (новые правила приходят сразу), без интернета берём сохранённую копию.
const C='pravila-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['pravila.html'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate')return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put('pravila.html',k))}return x}).catch(()=>caches.match('pravila.html')))});
