/* Wurzelwerk Service Worker – Version 1.2-77041841f4
   Hält alle App-Dateien offline bereit. Der Lernstand liegt NICHT hier, sondern im Gerätespeicher (localStorage)
   und wird bei Updates nicht verändert. */
const CACHE='wurzelwerk-1.2-77041841f4';
const FILES=["./", "index.html", "manifest.webmanifest", "atkinson-400.woff2", "atkinson-700.woff2", "notoserif-400.woff2", "notoserif-600.woff2", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wurzelwerk-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting();});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(hit=>{if(hit)return hit;
    return fetch(req).catch(()=>req.mode==='navigate'?c.match('index.html'):Response.error());})));});
