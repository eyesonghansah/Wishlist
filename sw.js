// Network first, cached copy when offline
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{
    const copy=r.clone();caches.open("tobuy").then(c=>c.put(e.request,copy));return r;
  }).catch(()=>caches.match(e.request)));
});
self.addEventListener("install",e=>e.waitUntil(caches.open("tobuy").then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png"]))));
