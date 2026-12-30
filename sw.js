/* Stores the whole app on the device. A new version replaces it the next time the app is opened online. */
const V='rq-eee004dafd',FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "barlow-400.woff2", "barlow-600.woff2", "barlow-700.woff2", "barlow-condensed-600.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rq-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
