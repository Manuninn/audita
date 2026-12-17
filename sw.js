const C="audita-v38";const SHELL=["./","index.html","js/01-textos.js","js/02-estado.js","js/03-hoy.js","js/04-vistas.js","js/05-artistas.js","js/06-acciones.js","js/07-cuentas.js","js/08-comunidad.js","js/09-p0.js","js/10-p1.js","js/11-p2.js","js/12-calidad.js","js/13-paravos.js","js/14-inicio.js","fonts/fonts.css","fonts/Inter-latin-85f3b6.woff2","fonts/InstrumentSerif-latin-99cc6e.woff2","fonts/InstrumentSerif-latin-a20ac7.woff2","recos.js","venues.js","vendor/supabase.js","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Audita",body:e.data?.text()||""}}
 e.waitUntil(self.registration.showNotification(d.title||"Audita",{body:d.body||"",icon:"icons/icon-192.png",badge:"icons/icon-192.png",data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=e.notification.data?.url||"./";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w){w.navigate?.(url);return w.focus()}}return clients.openWindow(url)}))});
