// ---------- Auditoría 2 (17 dic 2026): datos a salvo, estado de sincronización, accesos, próximos shows, versión nueva ----------
Object.assign(TX.es,{
 syLocal:"Guardado solo en este dispositivo",syLocalCta:"Guardalo en la nube",syOk:"Sincronizado",syAgo:s=>`Sincronizado ${s}`,syPending:n=>n==1?"1 cambio sin subir":`${n} cambios sin subir`,
 sySyncing:"Sincronizando…",syError:"No se pudo sincronizar",syRetry:"Reintentar",syOffline:"Sin conexión: se sube cuando vuelva la red",
 offlineT:"Estás sin conexión. Tu diario se sigue guardando en el teléfono.",onlineT:"Volviste a tener conexión",
 bkT:"Copia de seguridad",bkSub:"Descargá todo tu diario en un archivo: discos, puntajes, reseñas, listas, shows y ajustes. No incluye contraseñas ni sesiones.",
 bkDown:"Descargar copia",bkShare:"Guardar en Archivos",bkUp:"Restaurar desde archivo",bkSize:k=>`Tu diario ocupa ${k} en este dispositivo.`,bkPaste:"Pegar una copia como texto",
 bkUndo:"Deshacer la última restauración",bkUndone:"Volviste a como estaba antes de restaurar",bkBad:"Ese archivo no es una copia de Audita o está dañado.",
 bkFoundT:"Copia encontrada",bkFrom:d=>`Hecha el ${d}`,bkHas:(a,r,l,s)=>`${a} discos · ${r} reseñas · ${l} listas · ${s} shows`,bkNow:(a,r)=>`Ahora tenés ${a} discos y ${r} reseñas.`,
 bkMerge:"Combinar",bkMergeSub:"Suma lo de la copia y, si un disco está en los dos, queda la versión más nueva.",bkReplace:"Reemplazar todo",bkReplaceSub:"Tu diario queda igual a la copia. Lo que no esté en la copia se borra, también de la nube.",
 bkDone:(n)=>`Listo: ${n} discos restaurados`,bkReplaceQ:"¿Reemplazar todo tu diario por la copia? Podés deshacerlo desde Ajustes mientras no restaures otra.",
 hubCol:"Colección",hubLists:"Listas",hubShows:"Entradas",hubYear:"Tu año",hubArtists:"Artistas",hubNext:"próximo",hubNone:"Empezá",
 nextShow:"Tu próximo show",annShort:"Anunciado",updT:"Hay una versión nueva de Audita.",updGo:"Actualizar",addManualHint:"¿No aparece? Podés agregarlo a mano con tapa, artista y año."});
Object.assign(TX.en,{
 syLocal:"Saved on this device only",syLocalCta:"Save it in the cloud",syOk:"Synced",syAgo:s=>`Synced ${s}`,syPending:n=>n==1?"1 change not uploaded":`${n} changes not uploaded`,
 sySyncing:"Syncing…",syError:"Couldn't sync",syRetry:"Retry",syOffline:"Offline: it uploads when you're back online",
 offlineT:"You're offline. Your diary keeps saving on this device.",onlineT:"You're back online",
 bkT:"Backup",bkSub:"Download your whole diary as a file: records, ratings, reviews, lists, shows and settings. It never includes passwords or sessions.",
 bkDown:"Download backup",bkShare:"Save to Files",bkUp:"Restore from file",bkSize:k=>`Your diary uses ${k} on this device.`,bkPaste:"Paste a backup as text",
 bkUndo:"Undo the last restore",bkUndone:"Back to how it was before restoring",bkBad:"That file isn't an Audita backup or it's damaged.",
 bkFoundT:"Backup found",bkFrom:d=>`Made on ${d}`,bkHas:(a,r,l,s)=>`${a} records · ${r} reviews · ${l} lists · ${s} shows`,bkNow:(a,r)=>`You currently have ${a} records and ${r} reviews.`,
 bkMerge:"Merge",bkMergeSub:"Adds what's in the backup; when a record is in both, the newest version wins.",bkReplace:"Replace everything",bkReplaceSub:"Your diary becomes exactly the backup. Anything not in it is deleted, in the cloud too.",
 bkDone:(n)=>`Done: ${n} records restored`,bkReplaceQ:"Replace your whole diary with the backup? You can undo it from Settings until you restore another one.",
 hubCol:"Collection",hubLists:"Lists",hubShows:"Tickets",hubYear:"Your year",hubArtists:"Artists",hubNext:"next",hubNone:"Start",
 nextShow:"Your next show",annShort:"Announced",updT:"A new version of Audita is ready.",updGo:"Update",addManualHint:"Not there? Add it by hand with cover, artist and year."});

// Estado de sincronización, visible en Perfil y Ajustes
let SYNC={st:"idle",at:0,err:""};
const pendingN=()=>ME?(SY().dirty.length+SY().dels.length):0;
const setSync=(st,e)=>{SYNC.st=st;if(st=="ok")SYNC.at=Date.now();SYNC.err=e?String(e.message||e):"";paintSync()};
const syncHTML=()=>{let ic="◌",txt,cls="",btn="";const n=pendingN();
 if(!SB||!ME){ic="▣";txt=t("syLocal");btn=SB?`<a href="#amigos">${esc(t("syLocalCta"))} ›</a>`:"";cls="local"}
 else if(navigator.onLine===false){ic="⊘";txt=n?t("syPending")(n)+" · "+t("syOffline"):t("syOffline");cls="warn"}
 else if(SYNC.st=="error"&&n){ic="!";txt=t("syError")+" · "+t("syPending")(n);btn=`<button class="linkbtn" data-act="syncNow">${esc(t("syRetry"))}</button>`;cls="err"}
 else if(SYNC.st=="syncing"||n){ic="↻";txt=n?t("syPending")(n)+" · "+t("sySyncing"):t("sySyncing")}
 else{ic="✓";txt=SYNC.at?t("syAgo")(ago(new Date(SYNC.at).toISOString())):t("syOk");cls="ok"}
 return `<div class="syncpill ${cls}" data-sync role="status" aria-live="polite"><span aria-hidden="true">${ic}</span><span>${esc(txt)}</span>${btn}</div>`};
const paintSync=()=>document.querySelectorAll("[data-sync]").forEach(el=>{el.outerHTML=syncHTML()});
setInterval(()=>{if(document.querySelector("[data-sync]"))paintSync()},60000);

// Sin conexión
const netBar=()=>{let b=document.getElementById("netbar");if(navigator.onLine!==false){b?.remove();return}
 if(!b){b=document.createElement("div");b.id="netbar";b.className="netbar";b.setAttribute("role","status");document.body.appendChild(b)}b.textContent=t("offlineT")};
window.addEventListener("offline",()=>{netBar();paintSync()});
window.addEventListener("online",()=>{netBar();toast(t("onlineT"));if(ME)flush();paintSync();if(cur()=="buscar"&&searchErr)doSearch()});

// Copia de seguridad: archivo descargable, validación y restauración con opciones
const BK_SKIP=["owner","sync","ref"];
const bkData=()=>{const o={};for(const k in S)if(!BK_SKIP.includes(k))o[k]=S[k];
 o.albums=Object.fromEntries(Object.entries(S.albums||{}).map(([id,a])=>{const c={...a};["synced","srv","loading","resolving","spBusy","itBusy"].forEach(f=>delete c[f]);return [id,c]}));return o};
const bkFile=()=>JSON.stringify({audita:"backup",version:1,exported:new Date().toISOString(),data:bkData()});
const fmtKB=n=>n>1048576?(n/1048576).toFixed(1).replace(".",",")+" MB":Math.max(1,Math.round(n/1024))+" KB";
const bkCounts=d=>{const al=Object.values(d.albums||{});return {a:al.filter(x=>x.logged||x.rating||x.backlog||x.fav||ownL(x).length).length,r:al.filter(x=>(x.review||"").trim()).length,l:Object.keys(d.lists||{}).length,s:(d.shows||[]).length}};
// Acepta el formato nuevo ({audita:"backup",data}) y el viejo (el estado tal cual)
const bkParse=txt=>{let o;try{o=JSON.parse(txt)}catch(e){return null}const d=o&&o.audita=="backup"&&o.data?o.data:o;
 if(!d||typeof d!="object"||d.v!==1||!d.albums||typeof d.albums!="object"||Array.isArray(d.albums))return null;
 for(const [id,a] of Object.entries(d.albums)){if(!a||typeof a!="object"||typeof a.title!="string"||typeof a.artist!="string")return null;a.id=id}
 if(d.shows&&!Array.isArray(d.shows))return null;if(d.lists&&(typeof d.lists!="object"||Array.isArray(d.lists)))return null;
 return {data:d,exported:o.exported||""}};
let BK=null;
const bkDlg=()=>{const c=bkCounts(BK.data),me=bkCounts(S);openDlg(`<h2 style="margin-top:0">${esc(t("bkFoundT"))}</h2>
 ${BK.exported?`<p class="small">${esc(t("bkFrom")(fmtDate(BK.exported.slice(0,10))))}</p>`:""}<p><b>${esc(t("bkHas")(c.a,c.r,c.l,c.s))}</b></p><p class="small">${esc(t("bkNow")(me.a,me.r))}</p>
 <div class="choice"><button class="btn solid" data-act="bkApply" data-k="merge">${esc(t("bkMerge"))}</button><p class="small">${esc(t("bkMergeSub"))}</p></div>
 <div class="choice"><button class="btn" data-act="bkApply" data-k="replace">${esc(t("bkReplace"))}</button><p class="small">${esc(t("bkReplaceSub"))}</p></div>
 <p><button class="btn sm" data-act="closeDlg">${esc(t("cancel"))}</button></p>`)};
const bkApply=mode=>{const d=BK.data;try{localStorage.setItem("audita.prerestore",JSON.stringify(S))}catch(e){}
 const before=new Set(Object.keys(S.albums));const keep={owner:S.owner,sync:S.sync,ref:S.ref};let n=0;
 if(mode=="replace"){S=Object.assign(blank(),d,keep);n=Object.keys(S.albums).length;
  if(ME)for(const id of before)if(!S.albums[id]&&!SY().dels.includes(id))SY().dels.push(id)}
 else{for(const [id,b] of Object.entries(d.albums)){const l=S.albums[id];if(!l||(b.updated||0)>(l.updated||0)){S.albums[id]={...l,...b};delete S.albums[id].synced;n++}}
  S.lists=S.lists||{};for(const [id,L] of Object.entries(d.lists||{}))if(!S.lists[id]||(L.updated||0)>(S.lists[id].updated||0))S.lists[id]=L;
  const sid=new Set(S.shows.map(x=>x.id));(d.shows||[]).forEach(x=>{if(!sid.has(x.id))S.shows.push(x)});
  S.artists={...(d.artists||{}),...S.artists};if(!S.profile?.name&&d.profile)S.profile={...d.profile,...S.profile};
  S.venues=[...(S.venues||[]),...(d.venues||[]).filter(v=>!(S.venues||[]).some(w=>w.name==v.name))]}
 for(const id in S.albums){S.albums[id].updated=S.albums[id].updated||Date.now();if(ME){delete S.albums[id].synced;if(!SY().dirty.includes(id))SY().dirty.push(id)}}
 persist();if(ME){flush();Object.values(S.lists||{}).forEach(L=>pushList(L))}BK=null;closeDlg();toast(t("bkDone")(n));route()};
const bkHTML=()=>{let size=0;try{size=(localStorage.getItem(KEY)||"").length}catch(e){}const undo=(()=>{try{return !!localStorage.getItem("audita.prerestore")}catch(e){return false}})();
 return `<section class="panel" id="backup"><h3>${esc(t("bkT"))}</h3><p class="small">${esc(t("bkSub"))}</p>${syncHTML()}
 <div class="row" style="margin-top:10px"><button class="btn dark sm" data-act="bkDown">↓ ${esc(t("bkDown"))}</button><label class="btn sm" for="bkfile">↑ ${esc(t("bkUp"))}</label><input type="file" id="bkfile" accept=".json,application/json" hidden></div>
 <p class="small">${esc(t("bkSize")(fmtKB(size*2)))}</p>${undo?`<p><button class="linkbtn" data-act="bkUndo">↶ ${esc(t("bkUndo"))}</button></p>`:""}
 <details class="more"><summary>${esc(t("bkPaste"))}</summary><textarea id="rs" placeholder="${esc(t("restorePh"))}" style="min-height:80px"></textarea><p><button class="btn sm" data-act="restore">${esc(t("restore"))}</button></p></details></section>`};
document.addEventListener("change",async e=>{const el=e.target;if(el.id!="bkfile"||!el.files?.length)return;const f=el.files[0];el.value="";
 const p=bkParse(await f.text());if(!p){toast(t("bkBad"));return}BK=p;bkDlg()});

// Accesos del Perfil: lo que hace distinta a Audita, a la vista
const HUBI={col:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="4" height="16" rx="1"/><rect x="9" y="4" width="4" height="16" rx="1"/><path d="M15.5 5.2l3.8-1 3.2 15.3-3.8 1z"/></svg>',
 lists:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
 shows:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/></svg>',
 year:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
 artists:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'};
const nextShowOf=()=>{const td=todayStr();const mine=S.shows.filter(s=>s.date>td).sort((a,b)=>a.date.localeCompare(b.date))[0];
 const ann=(ANN||[]).filter(s=>s.date>=td&&!S.shows.some(x=>norm(x.artist)==norm(s.artist)&&x.date==s.date))[0];
 return mine&&(!ann||mine.date<=ann.date)?{...mine,mine:1}:ann?{...ann,mine:0}:null};
const hubHTML=()=>{const own=Object.values(S.albums).filter(a=>ownL(a).length).length,nl=Object.keys(S.lists||{}).length,ns=S.shows.length,na=Object.keys(S.artists).length;
 const nx=nextShowOf();const y=String(new Date().getFullYear());
 const card=(ic,label,val,attrs)=>`<${attrs.href?"a":"button"} class="hub" ${attrs.href?`href="${attrs.href}"`:`data-act="hubTab" data-k="${attrs.k}"`}>${HUBI[ic]}<b>${esc(label)}</b><span>${esc(val)}</span></${attrs.href?"a":"button"}>`;
 return `<nav class="hubs" aria-label="${esc(t("profile"))}">
 ${card("col",t("hubCol"),own?t("nItems")(own):t("hubNone"),{k:"own"})}
 ${card("lists",t("hubLists"),nl?String(nl):t("hubNone"),{k:"lists"})}
 ${card("shows",t("hubShows"),nx?`${t("hubNext")}: ${fmtDate(nx.date,{day:"numeric",month:"short"})}`:String(ns),{href:"#shows"})}
 ${card("year",t("hubYear"),y,{href:"#anio"})}
 ${card("artists",t("hubArtists"),String(na),{k:"followed"})}</nav>`};
const nextShowHTML=()=>{const s=nextShowOf();if(!s)return "";const d=parseD(s.date);const mon=new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"short"}).format(d);
 return `<a class="nextshow" href="#shows"><div class="ticket future"><small>${esc(mon)}</small><b>${d.getDate()}</b></div><div><div class="small"><b>${esc(s.mine?t("nextShow"):t("annShort"))}</b></div><h3>${esc(s.artist)}</h3><div class="small">${esc([s.venue,s.city].filter(Boolean).join(" · "))}</div></div><span aria-hidden="true">›</span></a>`};

// Versión nueva disponible (el service worker se actualiza solo; avisamos para recargar)
if("serviceWorker" in navigator&&navigator.serviceWorker.controller){let shown=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(shown)return;shown=true;
 const b=document.createElement("div");b.className="updbar";b.setAttribute("role","status");b.innerHTML=`<span>${esc(t("updT"))}</span><button class="btn sm solid" data-act="appReload">${esc(t("updGo"))}</button>`;document.body.appendChild(b)})}

Object.assign(A,{
 syncNow(){if(ME){setSync("syncing");flush()}},
 bkDown(){const txt=bkFile();const name=`audita-copia-${todayStr()}.json`;const blob=new Blob([txt],{type:"application/json"});
  const f=typeof File=="function"?new File([blob],name,{type:"application/json"}):null;
  if(f&&navigator.canShare?.({files:[f]})&&/iPhone|iPad|Android/i.test(navigator.userAgent)){navigator.share({files:[f],title:name}).catch(()=>{});return}
  const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)},
 bkApply(k){if(!BK)return;if(k=="replace"&&!BK.sure){BK.sure=1;openDlg(`<h3 style="margin-bottom:14px">${esc(t("bkReplaceQ"))}</h3><div class="row"><button class="btn solid" data-act="bkApply" data-k="replace">${esc(t("bkReplace"))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`);return}bkApply(k)},
 bkUndo(){let o;try{o=JSON.parse(localStorage.getItem("audita.prerestore")||"null")}catch(e){}if(!o)return;const keep={owner:S.owner,sync:S.sync,ref:S.ref};
  const now=new Set(Object.keys(S.albums));S=Object.assign(blank(),o,keep);
  if(ME){for(const id in S.albums){delete S.albums[id].synced;S.albums[id].updated=Date.now();if(!SY().dirty.includes(id))SY().dirty.push(id)}SY().dels=SY().dels.filter(id=>!S.albums[id]);for(const id of now)if(!S.albums[id]&&!SY().dels.includes(id))SY().dels.push(id)}
  try{localStorage.removeItem("audita.prerestore")}catch(e){}persist();if(ME)flush();toast(t("bkUndone"));route()},
 hubTab(k){towerMode=k;starF=null;route();setTimeout(()=>$("ptabs")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}),30)},
 appReload(){location.reload()}
});
// El restaurar por texto pasa por la misma validación y el mismo diálogo
A.restore=()=>{const p=bkParse($("rs")?.value||"");if(!p){toast(t("bkBad"));return}BK=p;bkDlg()};
