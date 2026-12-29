const C='irontrack-v33',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const FONTS=['https://fonts.googleapis.com','https://fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('irontrack-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const put=(q,r)=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
if(FONTS.includes(u.origin)){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(q,r))));return}
if(u.origin!=location.origin)return;
const cached=()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode=='navigate'?caches.match('./'):undefined));
const net=fetch(q).then(r=>put(q,r));e.waitUntil(net.catch(()=>{}));
// weak gym signal: after 3 s use the saved copy
e.respondWith(Promise.race([net,new Promise((ok,no)=>setTimeout(no,3000))]).catch(()=>cached().then(h=>h||net)))});
