// Önce internet (güncellemeler hemen gelsin), olmazsa kayıtlı kopya
const AD='kurek-v1',DOSYA=['kurek-takip.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kurek-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(AD);
    try{const y=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(y.ok)e.waitUntil(c.put(e.request,y.clone()));return y}
    catch(h){const k=await c.match(e.request,{ignoreSearch:true});if(k)return k;throw h}
  })());
});
