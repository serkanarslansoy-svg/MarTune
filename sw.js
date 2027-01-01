/* Yeni sürüm yayınlarken V değerini değiştir. */
const V='martune-2.6.1',F=['./','index.html','css/app.css','js/tarz.js','js/music.js','js/catalog.js','js/store.js','js/app.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('martune-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='gec')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?await c.match('index.html'):null)||fetch(e.request)))});
