const F=['./','index.html','base_ciqual.js','manifest.json','icon-192.png','icon-512.png'];
const CACHE='kcal-v12';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>e.request.url.startsWith(self.location.origin)&&e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));
// Activation deliberately leaves all existing caches and application data untouched.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));