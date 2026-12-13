const cacheName='maogai-study-2023-v1'
const files=['./','./index.html','./style.css','./app.js','./app.webmanifest','./icon.svg','./icon.png','./scenery.js','./icons.js','./data.js']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('maogai-study-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(cacheName).then(cache=>cache.match(e.request,{ignoreSearch:true})).then(res=>res||fetch(e.request)))
})
