const assets=["/","/index.html","/planner.js","/boot.js","/manifest.webmanifest","/icon-180.png","/icon-192.png","/icon-512.png"].map(p=>new URL(p.slice(1),self.registration.scope).pathname), cacheName="bloom-buyer-41a9e1abb82162cd";
const prefix=self.registration.scope+'::'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(prefix+cacheName)
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==prefix+cacheName)await caches.delete(name)
 await clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url)
 if(request.method!=='GET'||url.origin!==location.origin||!assets.includes(url.pathname)||url.search)return
 event.respondWith(caches.open(prefix+cacheName).then(async cache=>(await cache.match(url.pathname))||fetch(request)))
})
