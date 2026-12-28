// Сначала сеть (чтобы новые правила приходили сразу), без интернета берём сохранённую копию.
const C='pravila-opg-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png',...['unbounded','golos-text'].flatMap(f=>['cyrillic','latin'].map(k=>`fonts/${f}-${k}.woff2`))])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(!r.url.startsWith(self.registration.scope))return;const font=/\.woff2$/.test(r.url);
  const net=()=>fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x});
  e.respondWith(font?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));});
