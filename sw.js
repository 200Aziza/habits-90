// يعرض النسخة المحفوظة فورًا، ويحدّثها في الخلفية للفتح التالي
const C='habits90-v1',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('habits90-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok)return c.put(key,r.clone()).then(()=>r);return r}));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||net));
});
