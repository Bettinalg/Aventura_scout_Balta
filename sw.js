/* Sin conexión: la app queda guardada y las fotos se guardan a medida que se ven. */
const CACHE='fogon-v1';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const guardar=r=>{if(r.ok||r.type==='opaque'){const copia=r.clone();caches.open(CACHE).then(c=>c.put(req,copia))}return r};
  // La página: primero internet (para recibir cambios). El resto: primero lo guardado.
  e.respondWith(req.mode==='navigate'
    ? fetch(req).then(guardar).catch(()=>caches.match(req).then(r=>r||caches.match('index.html')))
    : caches.match(req).then(r=>r||fetch(req).then(guardar)));
});
