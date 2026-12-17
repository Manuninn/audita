// ---------- Hoy › Para vos: recomendaciones y disco al azar según tus gustos (17 dic 2026) ----------
// Fuentes: tus puntajes (local), ListenBrainz (artistas parecidos y discos más escuchados de cada artista),
// MusicBrainz (géneros y, si falla ListenBrainz, discografía) y la comunidad de Audita (RPC for_you).
Object.assign(TX.es,{
 hoyDay:"Del día",hoyForYou:"Para vos",
 pvSub:"Discos que todavía no escuchaste, elegidos a partir de lo que puntuaste.",
 pvNeed:n=>`Puntuá ${n==1?"1 disco más":n+" discos más"} con 3,5 estrellas o más y armamos tus recomendaciones.`,
 pvNeedBtn:"Buscar discos para puntuar",pvEar:"Tu oído",
 pvDiceH:"Al azar para vos",pvDice:"Otro disco",pvDiceL:"Elegir otro disco al azar",
 pvNo:"No me interesa",pvNoT:"Listo, no te lo volvemos a mostrar.",pvMore:"Más para vos",
 pvF:{all:"Todo",sim:"Parecidos",art:"De tus artistas",gen:"Tus géneros",com:"Comunidad",bk:"Tus pendientes"},
 pvWhy:{sim:w=>`Parecido a ${w.a}: es de ${w.b}`,art:w=>w.r?`Más de ${w.a}, que puntuaste ★ ${fmtNum(w.r)} de promedio`:`Más de ${w.a}`,
  gen:w=>`Porque escuchás ${w.g}`,com:w=>w.n==1?"A una persona con tu gusto le encantó":`A ${w.n} personas con tu gusto les encantó`,bk:()=>"Lo guardaste para escuchar"},
 pvLoading:"Buscando discos para vos…",pvEmpty:"Esta vez no encontramos discos nuevos. Probá de nuevo más tarde.",pvNone:"Nada en esta categoría todavía.",
 pvUpd:s=>`Actualizado ${s}`,pvRefresh:"Buscar de nuevo",pvSrc:"Con datos de ListenBrainz, MusicBrainz y la comunidad de Audita."
});
Object.assign(TX.en,{
 hoyDay:"Today",hoyForYou:"For you",
 pvSub:"Records you haven't heard yet, picked from what you've rated.",
 pvNeed:n=>`Rate ${n==1?"1 more record":n+" more records"} 3.5 stars or higher and we'll build your picks.`,
 pvNeedBtn:"Find records to rate",pvEar:"Your ear",
 pvDiceH:"A random pick for you",pvDice:"Another one",pvDiceL:"Pick another random record",
 pvNo:"Not for me",pvNoT:"Got it, we won't show it again.",pvMore:"More for you",
 pvF:{all:"All",sim:"Similar",art:"Your artists",gen:"Your genres",com:"Community",bk:"Your saved"},
 pvWhy:{sim:w=>`Similar to ${w.a}: by ${w.b}`,art:w=>w.r?`More from ${w.a}, rated ★ ${fmtNum(w.r)} on average`:`More from ${w.a}`,
  gen:w=>`Because you listen to ${w.g}`,com:w=>w.n==1?"Someone with your taste loved it":`${w.n} people with your taste loved it`,bk:()=>"You saved it for later"},
 pvLoading:"Finding records for you…",pvEmpty:"No new records this time. Try again later.",pvNone:"Nothing in this category yet.",
 pvUpd:s=>`Updated ${s}`,pvRefresh:"Search again",pvSrc:"With data from ListenBrainz, MusicBrainz and the Audita community."
});

const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||"null")??d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let hoyTab=lsGet("audita.hoytab","dia")=="pv"?"pv":"dia";
let PV=lsGet("audita.pv",null),PVNO=lsGet("audita.pv.no",[]);
let pvBusy=false,pvErr=false,pvLive=[],pvF="all",pvCur="",pvHist=[];

// Perfil de gusto: peso por artista y por género según puntajes, favoritos y re-escuchas.
const pvTaste=()=>{const al=Object.values(S.albums);const ar={},gn={};let liked=0;
 for(const a of al){if(!a.logged&&!a.rating)continue;const r=a.rating||0;let w=r?r-3:0.2;if(a.fav)w+=1;w+=Math.min(3,(a.plays||[]).length)*0.3;if(r>=3.5)liked++;
  const name=mainArtist(a.artist||"");const k=a.artistId||"n:"+norm(name);const o=ar[k]=ar[k]||{id:a.artistId||"",name,w:0,sum:0,n:0};o.w+=w;if(r){o.sum+=r;o.n++}
  if(w>0)((a.info?.genres?.length?a.info.genres:a.artistId&&AC[a.artistId]?.genres)||[]).slice(0,3).forEach(g=>gn[g]=(gn[g]||0)+w)}
 const arts=Object.values(ar).filter(o=>o.w>0).sort((x,y)=>y.w-x.w);
 return {liked,arts,gens:Object.entries(gn).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),
  sig:String(hash(al.filter(a=>a.rating||a.backlog).map(a=>a.id+":"+(a.rating||0)+(a.backlog?"b":"")).sort().join()))}};
const pvHave=()=>{const ids=new Set(),mbs=new Set(),tks=new Set();
 Object.values(S.albums).forEach(a=>{if(!(a.logged||a.rating||a.backlog))return;ids.add(a.id);if(a.mbid)mbs.add(a.mbid);const k=tkeyOf(a);if(k)tks.add(k)});
 return x=>ids.has(x.id)||(x.mbid&&mbs.has(x.mbid))||tks.has(tkeyOf(x))};

// ListenBrainz: discos más escuchados de un artista (acepta el formato plano y el anidado).
const lbTop=async id=>{const r=await fetch(`https://api.listenbrainz.org/1/popularity/top-release-groups-for-artist/${encodeURIComponent(id)}`);if(!r.ok)throw new Error("lb "+r.status);
 const j=await r.json();const arr=Array.isArray(j)?j:(j.payload?.release_groups||j.release_groups||[]);
 return arr.map(x=>{const g=x.release_group||{};return{mbid:x.release_group_mbid||g.mbid||"",title:x.release_group_name||g.name||"",
  artist:x.artist_name||x.artist?.artist_credit_name||g.artist_credit_name||"",artistId:(x.artist_mbids||x.artist?.artist_mbids||[])[0]||id,type:g.type||x.release_group_primary_type||""}})
  .filter(x=>x.mbid&&x.title&&(!x.type||/album|ep/i.test(x.type))).map(x=>({...x,id:x.mbid}))};
const mbAlbums=async id=>{const j=await mb(`release-group?artist=${encodeURIComponent(id)}&type=album&limit=40`);
 return (j["release-groups"]||[]).filter(g=>!(g["secondary-types"]||[]).length).map(fromRG)};
const lbSim=async id=>{if(AC[id]?.sim?.length)return AC[id].sim;for(const al of LB_ALGOS){try{const r=await fetch(`https://labs.api.listenbrainz.org/similar-artists/json?artist_mbids=${encodeURIComponent(id)}&algorithm=${al}`);
 if(r.ok){const s=flatSim(await r.json()).filter(x=>x.id!=id);if(s.length)return s.slice(0,12)}}catch(e){}}return []};

const pvLoad=async force=>{if(pvBusy)return;const T=pvTaste();const bk=Object.values(S.albums).some(a=>a.backlog&&!a.logged&&!a.rating);
 if(T.liked<1&&!bk)return;if(!force&&PV&&PV.sig==T.sig&&Date.now()-PV.at<864e5)return;
 pvBusy=true;pvErr=false;pvLive=[];const have=pvHave();const out=new Map();
 const put=(x,src,why,w)=>{if(!x.title||!x.artist)return;const k=tkeyOf(x);if(!k||(src!="bk"&&have(x)))return;const o=out.get(k);
  if(o){o.w+=w*0.5;if(!o.src.includes(src))o.src.push(src);if(!o.mbid&&x.mbid){o.mbid=x.mbid;o.id=x.mbid}return}
  out.set(k,{id:x.id||x.mbid||"c"+hash(k).toString(36),mbid:x.mbid||"",title:x.title,artist:x.artist,artistId:x.artistId||"",year:String(x.year||""),img:x.img||"",src:[src],why,w})};
 const live=()=>{pvLive=[...out.values()].sort((a,b)=>b.w-a.w);pvPaint()};
 const job=f=>f().then(live,e=>{throw e});const tasks=[];
 Object.values(S.albums).filter(a=>a.backlog&&!a.logged&&!a.rating).forEach(a=>put(a,"bk",{k:"bk"},1.4));
 if(ME&&SB)tasks.push(job(async()=>{const {data,error}=await SB.rpc("for_you",{lim:24});if(error)throw error;
  (data||[]).forEach(r=>put({mbid:r.mbid||"",id:r.mbid||"",title:r.title,artist:r.artist,year:r.year,img:r.img},"com",{k:"com",n:Number(r.n)||1},2+Number(r.n||1)*0.5))}));
 const seeds=T.arts.filter(o=>o.id).slice(0,4);const known=new Set(T.arts.map(o=>o.id).filter(Boolean));
 seeds.forEach((s,i)=>{const sw=Math.min(3,s.w)/(i+1);const why={k:"art",a:s.name,r:s.n?Math.round(s.sum/s.n*2)/2:0};
  tasks.push(job(async()=>{let l;try{l=await lbTop(s.id)}catch(e){l=await mbAlbums(s.id)}l.slice(0,6).forEach((x,j)=>put({...x,artist:x.artist||s.name},"art",why,1.6+sw*0.5-j*0.15))}));
  if(i<3)tasks.push(job(async()=>{const sim=(await lbSim(s.id)).filter(x=>!known.has(x.id)).slice(0,4);if(!sim.length)throw new Error("sin similares");
   await Promise.allSettled(sim.map(async(sa,j)=>{const l=await lbTop(sa.id);l.slice(0,2).forEach((x,m)=>put({...x,artist:x.artist||sa.name},"sim",{k:"sim",a:s.name,b:sa.name},1.9+sw*0.4-j*0.2-m*0.4));live()}))}))});
 T.gens.slice(0,2).forEach((g,i)=>tasks.push(job(async()=>{await loadGenre(g);const al=GC[g]?.al||[];if(!al.length)throw new Error("sin género");
  al.slice(0,10).forEach((x,j)=>put(x,"gen",{k:"gen",g},1.1-i*0.2-j*0.04))})));
 const rs=await Promise.allSettled(tasks);const items=[...out.values()].sort((a,b)=>b.w-a.w).slice(0,60);
 pvErr=!items.length&&rs.length>0&&rs.every(r=>r.status=="rejected");
 if(!pvErr){PV={at:Date.now(),sig:T.sig,items};lsSet("audita.pv",PV)}
 pvBusy=false;pvLive=[];if(pvCur&&!items.some(x=>x.id==pvCur))pvCur="";pvPaint()};

const pvItems=()=>(pvBusy&&pvLive.length?pvLive:PV?.items||[]).filter(x=>!PVNO.includes(tkeyOf(x)));
const pvOf=(l,f)=>f=="all"?l:l.filter(x=>x.src.includes(f));
const pvRoll=(l,avoid)=>{const c=l.filter(x=>x.id!=avoid&&!pvHist.includes(x.id));const pool=c.length?c:l.filter(x=>x.id!=avoid);if(!pool.length)return l[0]?.id||"";
 const tot=pool.reduce((s,x)=>s+Math.max(.2,x.w),0);let r=Math.random()*tot;for(const x of pool){r-=Math.max(.2,x.w);if(r<=0)return x.id}return pool[pool.length-1].id};
const pvWhy=x=>{const w=x.why||{};const f=t("pvWhy")[w.k];return f?f(w):""};
const pvAlbum=x=>{const s=S.albums[x.id]||canonOf({id:x.id,mbid:x.mbid,title:x.title,artist:x.artist});if(S.albums[s.id])return s;
 return tmp[x.id]=tmp[x.id]||{id:x.id,mbid:x.mbid,title:x.title,artist:x.artist,artistId:x.artistId,year:x.year,img:x.img,type:"Album",tracks:null}};
const pvSaveBtn=(x,cls="btn sm")=>{const on=!!S.albums[pvAlbum(x).id]?.backlog;return `<button class="${cls}" data-act="pvSave" data-k="${esc(x.id)}" aria-pressed="${on}">${on?"✓ "+esc(t("saved")):"＋ "+esc(t("saveShort"))}</button>`};
const pvWhen=at=>{const d=new Date(at);const hm=d.toLocaleTimeString(S.lang=="en"?"en-US":"es-AR",{hour:"2-digit",minute:"2-digit"});
 return dstr(d)==dstr(new Date())?(S.lang=="en"?"today at ":"hoy a las ")+hm:fmtDate(dstr(d),{day:"numeric",month:"long"})};

const pvBody=()=>{const T=pvTaste();const all=pvItems();const need=Math.max(0,3-T.liked);let h="";
 if(T.arts.length||T.gens.length)h+=`<div class="pvear"><span class="small">${esc(t("pvEar"))}</span>${T.arts.slice(0,3).map(o=>o.id?`<a class="chip2" href="#artista-${esc(o.id)}">${esc(o.name)}</a>`:`<span class="chip2">${esc(o.name)}</span>`).join("")}${T.gens.slice(0,3).map(gchip).join("")}</div>`;
 if(!all.length){
  if(pvBusy)return h+`<p class="small searching" role="status">${esc(t("pvLoading"))}</p>${skelHTML(4)}`;
  if(need)return h+`<div class="empty pvneed"><p style="margin:0 0 10px">${esc(t("pvNeed")(need))}</p><div class="pvbar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${3-need}"><i style="width:${(3-need)/3*100}%"></i></div><a class="btn sm" href="#buscar">${esc(t("pvNeedBtn"))}</a></div>`;
  if(pvErr)return h+errBox(t("offline"),"pvRetry");
  return h+`<div class="empty"><p style="margin:0 0 10px">${esc(t("pvEmpty"))}</p><button class="btn sm" data-act="pvRetry">${esc(t("pvRefresh"))}</button></div>`}
 const fs=["all",...["sim","art","gen","com","bk"].filter(s=>all.some(x=>x.src.includes(s)))];if(!fs.includes(pvF))pvF="all";
 const l=pvOf(all,pvF);if(!l.some(x=>x.id==pvCur))pvCur=pvRoll(l,"");const c=l.find(x=>x.id==pvCur);
 if(c){const a=pvAlbum(c);h+=`<article class="reco feat pvcard" id="pvcard" aria-live="polite"><button class="rcov" data-act="pvOpen" data-k="${esc(c.id)}" aria-label="${esc(t("open"))}: ${esc(c.title)}">${cover(a)}</button><div><div class="when">🎲 ${esc(t("pvDiceH"))}</div>
  <h3>${esc(c.title)}</h3><div class="small">${esc(c.artist)}${c.year?" · "+esc(c.year):""}</div><p>${esc(pvWhy(c))}</p></div>
  <div class="row racts"><a class="btn solid sm" href="${esc(listenURL(c.artist,c.title))}" target="_blank" rel="noopener">${esc(t("listen"))} ↗</a>${pvSaveBtn(c)}<button class="btn sm" data-act="pvDice" aria-label="${esc(t("pvDiceL"))}">🎲 ${esc(t("pvDice"))}</button></div>
  <p class="pvno"><button class="linkbtn small" data-act="pvNo" data-k="${esc(c.id)}">${esc(t("pvNo"))}</button></p></article>`}
 if(fs.length>2)h+=`<div class="seg pvf" role="group" aria-label="${esc(t("pvMore"))}">${fs.map(f=>`<button data-act="pvFilt" data-k="${f}" aria-pressed="${pvF==f}">${esc(t("pvF")[f])}</button>`).join("")}</div>`;
 const rest=l.filter(x=>x.id!=pvCur).slice(0,12);
 h+=`<h2 class="pvh">${esc(t("pvMore"))}</h2>${rest.length?`<div class="list">${rest.map(x=>`<div class="item pvit"><button class="rcov" data-act="pvOpen" data-k="${esc(x.id)}" aria-hidden="true" tabindex="-1">${cover(pvAlbum(x))}</button><button class="pvt" data-act="pvOpen" data-k="${esc(x.id)}"><span class="t">${esc(x.title)}</span><span class="a">${esc(x.artist)}${x.year?" · "+esc(x.year):""}</span><span class="small">${esc(pvWhy(x))}</span></button>${pvSaveBtn(x)}</div>`).join("")}</div>`:`<p class="small">${esc(t("pvNone"))}</p>`}`;
 if(need)h+=`<p class="small">${esc(t("pvNeed")(need))}</p>`;
 h+=`<p class="small pvfoot">${pvBusy?esc(t("pvLoading")):PV?.at?esc(t("pvUpd")(pvWhen(PV.at)))+` · <button class="linkbtn small" data-act="pvRetry">${esc(t("pvRefresh"))}</button>`:""}<br>${esc(t("pvSrc"))}</p>`;
 return h};
const pvPaint=()=>{const b=$("pvbox");if(b&&hoyTab=="pv")b.innerHTML=pvBody()};

const hoyDia=V.hoy;
V.hoy=()=>{const tabs=`<div class="seg hoyseg" role="tablist" aria-label="${esc(t("today"))}">${[["dia","hoyDay"],["pv","hoyForYou"]].map(([k,l])=>`<button role="tab" data-act="hoyTab" data-k="${k}" aria-selected="${hoyTab==k}" aria-pressed="${hoyTab==k}">${esc(t(l))}</button>`).join("")}</div>`;
 if(hoyTab!="pv")return tabs+hoyDia();pvLoad();
 return tabs+`<div class="hero"><h1>${esc(t("hoyForYou"))}</h1><p>${esc(t("pvSub"))}</p></div><div id="pvbox">${pvBody()}</div>`};

Object.assign(A,{
 hoyTab(k){hoyTab=k=="pv"?"pv":"dia";lsSet("audita.hoytab",hoyTab);route();scrollTo(0,0)},
 pvDice(){const l=pvOf(pvItems(),pvF);pvHist=[pvCur,...pvHist].filter(Boolean).slice(0,6);pvCur=pvRoll(l,pvCur);pvPaint();
  const c=$("pvcard");if(c&&!matchMedia("(prefers-reduced-motion: reduce)").matches)c.classList.add("roll")},
 pvFilt(k){pvF=k;pvCur="";pvPaint()},
 pvOpen(k){const x=pvItems().find(i=>i.id==k);if(!x)return;location.hash="#disco-"+pvAlbum(x).id},
 pvSave(k){const x=pvItems().find(i=>i.id==k);if(!x)return;const a=S.albums[pvAlbum(x).id]||pvAlbum(x);a.backlog=!a.backlog;commit(a);if(a.backlog)toast(t("addedBacklog"));pvPaint()},
 pvNo(k){const x=pvItems().find(i=>i.id==k);if(!x)return;PVNO=[tkeyOf(x),...PVNO.filter(v=>v!=tkeyOf(x))].slice(0,300);lsSet("audita.pv.no",PVNO);if(pvCur==k)pvCur="";toast(t("pvNoT"));pvPaint()},
 pvRetry(){pvLoad(true);pvPaint()}
});
