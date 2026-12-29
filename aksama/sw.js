// Sayfa: önce internet, yoksa kayıtlı hali. Fotoğraf: bir kez iner, sonra telefondan açılır.
const AD='aksama-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(['./','manifest.json','simge-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const sakla=(q,r)=>{if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(q.url.includes('/img/')?caches.match(q).then(r=>r||fetch(q).then(r=>sakla(q,r))):fetch(q).then(r=>sakla(q,r)).catch(()=>caches.match(q,{ignoreSearch:true})))});
