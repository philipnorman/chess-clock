// Keeps a copy of the page so the clock opens without the internet; uses
// the newest version whenever it can be fetched.
const FILES=['./','manifest.json','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open('clock').then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();e.waitUntil(caches.open('clock').then(c=>c.put(e.request,copy)))}
  return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
