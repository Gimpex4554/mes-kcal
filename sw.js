const F=['./','index.html','base_ciqual.js','manifest.json','icon-192.png','icon-512.png'];
const CACHE='kcal-v16';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>e.request.url.startsWith(self.location.origin)&&e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kcal-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
