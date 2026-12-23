/* Zuerst Internet, ohne Internet die letzte gespeicherte Fassung – Modell und Rundgang werden beim ersten Besuch mitgespeichert */
const CACHE="haus-v2", ALLES=["./","rundgang.html","three.min.js","OrbitControls.js","kompass-start.js","manifest.webmanifest","icons/haus.svg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ALLES.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("haus-v")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.headers.has("range"))return;
  e.respondWith(fetch(r).then(a=>{if(a.ok&&a.status===200){const c=a.clone();caches.open(CACHE).then(x=>x.put(r,c)).catch(()=>{})}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==="navigate"?caches.match("./"):undefined)).then(a=>a||Response.error())))});
