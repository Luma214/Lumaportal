/* lumaportal.sk – jednoduchý offline cache (po prvej návšteve funguje aj bez internetu) */
const V="luma-v12";
const FILES=["./","index.html","hardver.html","kalkulacka.html","ai.html","video.html","profesie.html","vzdelavanie.html","skoly.html","assets/vzdelavanie.js","assets/vzd.js","assets/vzd.css","data/vzd/zdroje.js","data/vzd/da.js","data/vzd/svp.js","data/vzd/oom.js","data/vzd/ped.js","data/vzd/ped-1.js","data/vzd/ped-2.js","data/vzd/ped-3.js","data/vzd/ped-4.js","data/vzd/oom-1.js","data/vzd/oom-2.js","data/vzd/oom-3.js","data/vzd/oom-4.js","data/vzd/da-1.js","data/vzd/da-2.js","data/vzd/da-3.js","data/vzd/da-4.js","data/ucebna.js","data/ucebna-doprava.js","data/ucebna-ekonomika.js","data/ucebna-oom.js",
"assets/style.css","assets/app.js","assets/kalkulacka.js","assets/hardver.js","assets/icon-192.png",
"data/components.js","data/games.js","data/professions.js","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
