// Önce internetteki yeni hali dener; internet yoksa ya da 4 saniyede cevap gelmezse son indirilen hali açar.
const AD='mahjong-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(['./','manifest.json','simge-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const eski=()=>caches.match(e.request,{ignoreSearch:true});
  const ag=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(AD).then(c=>c.put(e.request,k))}return r});
  const bekle=new Promise(ok=>setTimeout(ok,4000)).then(eski).then(r=>r||ag);
  e.respondWith(Promise.race([ag,bekle]).catch(()=>eski().then(r=>r||Response.error())))});
