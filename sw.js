const CACHE='hido-v1.3-20261219';
const ASSETS=['./','./index.html','./style.css?v=13','./game.js?v=13','./hide-intro.js?v=13','./app.js?v=13','./sound.js?v=13','./manifest.webmanifest','./assets/hido-hide-v13.webp?v=13','./assets/hido-head.webp','./assets/hido.webp','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('hido-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok&&r.type==='basic')await cache.put(e.request,r.clone());return r;}
    catch{const hit=await cache.match(e.request);return hit||(e.request.mode==='navigate'?await cache.match('./'):null)||Response.error();}
  })());
});
