const C="audita-28f4621087";const SHELL=["./","index.html","app.js","js/00-boot.js","fonts/fonts.css","fonts/Inter-latin-85f3b6.woff2","fonts/InstrumentSerif-latin-99cc6e.woff2","fonts/InstrumentSerif-latin-a20ac7.woff2","vendor/supabase.js","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Primero la copia guardada (la app abre al instante y sin conexión); si no está, la red.
// Cada versión nueva cambia C: el SW nuevo guarda todo de nuevo y la app ofrece "Actualizar".
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const nav=e.request.mode==="navigate";
 e.respondWith(caches.open(C).then(c=>c.match(nav?"index.html":e.request,{ignoreSearch:nav}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&!nav)c.put(e.request,r.clone());return r}).catch(()=>c.match("index.html")))))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Audita",body:e.data?.text()||""}}
 e.waitUntil(self.registration.showNotification(d.title||"Audita",{body:d.body||"",icon:"icons/icon-192.png",badge:"icons/icon-192.png",data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=e.notification.data?.url||"./";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w){w.navigate?.(url);return w.focus()}}return clients.openWindow(url)}))});
