/* Service worker da demonstração: cache somente da interface pública (sem dados pessoais). */
const CACHE='intermed-demo-v5-1';
const SHELL=['./','./index.html','./manifest.webmanifest','./demo/demo.css','./demo/demo.js','./assets/icon-192.png','./assets/icon-512.png','./assets/brand.webp','./assets/pjc.webp','./assets/cde.webp','./assets/asu.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('intermed-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
