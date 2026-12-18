const name='wine-atlas-5deb0fd50696'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./index.html','./icon.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('wine-atlas-')&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(!url.href.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith((async()=>{
  const cache=await caches.open(name)
  const key=e.request.mode==='navigate'?'./index.html':e.request
  const item=await cache.match(key)
  if(item)return item
  const r=await fetch(e.request)
  if(r.ok&&url.pathname.includes('/maps/'))await cache.put(key,r.clone()).catch(()=>{})
  return r
 })())
})
