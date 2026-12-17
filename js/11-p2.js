// ---------- P2: re-escuchas, colección física, estante de lomos, crítica, registro asistido, shows anunciados ----------
Object.assign(TX.es,{own:"Colección",emptyOwn:"Marcá en cada disco si lo tenés en CD, vinilo o casete y armá tu colección.",vinyl:"Vinilo",cassette:"Casete",
 ownT:"En tu estantería",discogsEd:"Ver ediciones en Discogs",playsT:"Re-escuchas",playAgain:"＋ Lo volví a escuchar",playsN:n=>n==1?"1 vez":`${n} veces`,
 shelfT:"Tu estante",shelfSub:"Tus discos como lomos de CD, ordenados por artista.",shelfOwn:"Solo lo que tenés",shelfAll:"Todo",
 criticsT:"La crítica",criticsAvg:"promedio de la crítica",criticsSrc:"Puntajes de medios cargados en Wikidata.",
 scrobT:"Escuchaste esto",scrobSub:"Lo vimos en tu historial. ¿Lo puntuás?",scrobTracks:n=>`${n} canciones`,scrobDismiss:"No es un disco que quiera anotar",scrobOpen:"Abrir",
 scrobSetT:"Registro asistido",scrobSetTxt:"Audita mira lo que escuchaste y te propone anotar los discos en la pantalla Hoy.",lbLbl:"Usuario de ListenBrainz (opcional)",
 lbHelp:"Si usás Last.fm, podés conectarlo a ListenBrainz (listenbrainz.org) y queda todo junto.",spScope:"Para ver lo que escuchaste en Spotify, volvé a conectar Spotify.",spReconnect:"Volver a conectar Spotify",
 spScrobOk:"Spotify: listo, se usa tu historial reciente.",annT:"Anunciados para tus artistas",annSub:"Shows en tus zonas de artistas que seguís. Se actualiza cada semana.",annGo:"Voy",annGoing:"Anotado",annLogin:"Iniciá sesión y seguí artistas para recibir avisos de shows en tus zonas.",annNone:"Todavía no hay shows anunciados de tus artistas en tus zonas."});
Object.assign(TX.en,{own:"Collection",emptyOwn:"Mark whether you own each record on CD, vinyl or cassette to build your collection.",vinyl:"Vinyl",cassette:"Cassette",
 ownT:"On your shelf",discogsEd:"See editions on Discogs",playsT:"Re-listens",playAgain:"＋ I listened again",playsN:n=>n==1?"once":`${n} times`,
 shelfT:"Your shelf",shelfSub:"Your records as CD spines, sorted by artist.",shelfOwn:"Only what you own",shelfAll:"All",
 criticsT:"Critics",criticsAvg:"critics' average",criticsSrc:"Press scores from Wikidata.",
 scrobT:"You listened to this",scrobSub:"We saw it in your history. Want to rate it?",scrobTracks:n=>`${n} tracks`,scrobDismiss:"Not a record I want to log",scrobOpen:"Open",
 scrobSetT:"Assisted logging",scrobSetTxt:"Audita looks at what you've been listening to and suggests records to log on the Today screen.",lbLbl:"ListenBrainz username (optional)",
 lbHelp:"If you use Last.fm, connect it to ListenBrainz (listenbrainz.org) and everything ends up together.",spScope:"To see what you played on Spotify, reconnect Spotify.",spReconnect:"Reconnect Spotify",
 spScrobOk:"Spotify: ready, using your recent history.",annT:"Announced for your artists",annSub:"Shows in your areas by artists you follow. Updated weekly.",annGo:"Going",annGoing:"Saved",annLogin:"Log in and follow artists to get show alerts in your areas.",annNone:"No announced shows by your artists in your areas yet."});

// Re-escuchas
const lastPlay=a=>[a.listened||"",...(a.plays||[])].sort().pop()||"";
const playsHTML=a=>{const P=(a.plays||[]).slice().sort().reverse();
 return `<div class="plays"><div class="row" style="justify-content:space-between;margin-top:10px"><b class="small">${esc(t("playsT"))}${P.length?` · ${esc(t("playsN")(P.length+1))}`:""}</b><button class="btn sm" data-act="playAdd" data-k="${esc(a.id)}">${esc(t("playAgain"))}</button></div>
 ${P.length?`<div class="pchips">${P.map(d=>`<span class="chip">${esc(fmtDate(d,{day:"numeric",month:"short",year:"numeric"}))}<button class="x" data-act="playRm" data-k="${esc(a.id+"|"+d)}" aria-label="✕">✕</button></span>`).join("")}</div>`:""}</div>`};

// Colección física
const FMTS=["cd","vinyl","cassette"];
const ownL=a=>(Array.isArray(a.own)?a.own:a.own?[a.own]:[]).filter(f=>FMTS.includes(f));
const fmtLbl=f=>Array.isArray(f)?f.map(fmtLbl).join(" · "):f=="cd"?"CD":f?t(f):"";
const dcURL=a=>a.info?.dcUrl||`https://www.discogs.com/search/?type=release&q=${encodeURIComponent((a.artist||"")+" "+(a.title||""))}`;
const FICON={cd:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 vinyl:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" fill="none" stroke="var(--card)" stroke-width=".8" opacity=".5"/><circle cx="12" cy="12" r="2.4" fill="var(--tom)"/></svg>',
 cassette:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="11.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="15" cy="11.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 18l1.5-3h7L17 18" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};
const ownHTML=a=>{const L=ownL(a);return `<div class="ownrow"><div class="ownhd"><b>${esc(t("ownT"))}</b><a class="small" href="${esc(dcURL(a))}" target="_blank" rel="noopener">Discogs ↗</a></div>
 <div class="fmts" role="group" aria-label="${esc(t("ownT"))}">${FMTS.map(f=>{const on=L.includes(f);return `<button class="fmt${on?" on":""}" data-act="own" data-k="${esc(a.id)}" data-v="${f}" aria-pressed="${on}">${FICON[f]}<span>${esc(fmtLbl(f))}</span>${on?'<i aria-hidden="true">✓</i>':""}</button>`}).join("")}</div></div>`};

// Estante de lomos y torres
const spineCol=a=>PAL[hash((a.title||"")+(a.artist||""))%PAL.length];
let shelfOwn=false;
const spinesHTML=logged=>{const owned=Object.values(S.albums).filter(a=>ownL(a).length);const base=shelfOwn&&owned.length?owned:logged;if(base.length<(base===owned?1:3))return "";
 const L=[...base].sort((a,b)=>norm(mainArtist(a.artist||"")).localeCompare(norm(mainArtist(b.artist||"")))||(a.year||"").localeCompare(b.year||"")).slice(0,120);
 return `<h2>${esc(t("shelfT"))}</h2>${owned.length?`<div class="seg shelfseg" role="group" aria-label="${esc(t("shelfT"))}"><button data-act="shelfOwn" data-v="0" aria-pressed="${!shelfOwn}">${esc(t("shelfAll"))}</button><button data-act="shelfOwn" data-v="1" aria-pressed="${shelfOwn}">${esc(t("shelfOwn"))}</button></div>`:""}<p class="small">${esc(t("shelfSub"))}</p>
 <div class="spines" role="list">${L.map(a=>{const [bg,fg]=spineCol(a);const h=a.type=="EP"||a.type=="Single"?84:ownL(a).includes("vinyl")?100:92;
  return `<a role="listitem" class="spine${ownL(a).length?" owned":""}" href="#disco-${esc(a.id)}" style="--sb:${bg};--sf:${fg};--h:${h}%" title="${esc(a.artist+" · "+a.title)}"><span>${esc(a.artist)} <i>${esc(a.title)}</i></span></a>`}).join("")}</div>`};
const towerHTML=items=>{const L=items.slice(0,9);if(!L.length)return stackHTML(items);
 return `<div class="tower" aria-hidden="true">${L.map(x=>{const [bg,fg]=spineCol(x);return `<span style="--sb:${bg};--sf:${fg}">${esc(x.artist||"")} <i>${esc(x.title||"")}</i></span>`}).join("")}${items.length>9?`<span class="more">+${items.length-9}</span>`:""}</div>`};

// Puntajes de la crítica (Wikidata P444)
const CRIT=(()=>{try{return JSON.parse(localStorage.getItem("audita.crit")||"{}")}catch(e){return {}}})();
const critSave=()=>{const ks=Object.keys(CRIT);if(ks.length>300)ks.slice(0,ks.length-300).forEach(k=>delete CRIT[k]);try{localStorage.setItem("audita.crit",JSON.stringify(CRIT))}catch(e){}};
const LETTER={"A+":5,"A":4.75,"A-":4.5,"B+":4,"B":3.75,"B-":3.5,"C+":3,"C":2.75,"C-":2.5,"D+":2,"D":1.75,"D-":1.5,"E":1,"F":.5};
const critNorm=s=>{s=String(s||"").trim();const m=s.match(/(\d+(?:[.,]\d+)?)\s*(?:\/|out of|de)\s*(\d+(?:[.,]\d+)?)/i);
 if(m){const v=parseFloat(m[1].replace(",",".")),mx=parseFloat(m[2].replace(",","."));return mx>0&&v<=mx?Math.round(v/mx*50)/10:null}
 const l=s.replace(/\s/g,"").toUpperCase();return LETTER[l]??null};
const critKey=a=>a.info?.wd||a.mbid||"";
const loadCrit=async a=>{const k=critKey(a);if(!k||CRIT[k])return;CRIT[k]={busy:1};
 const wd=/^Q\d+$/.test(a.info?.wd||"")?a.info.wd:"";const mb=/^[0-9a-f-]{36}$/.test(a.mbid||"")?a.mbid:"";if(!wd&&!mb){CRIT[k]={items:[]};return}
 const q=`SELECT ?score ?byLabel WHERE { ${wd?`BIND(wd:${wd} AS ?al)`:`?al wdt:P436 "${mb}".`} ?al p:P444 ?st. ?st ps:P444 ?score. OPTIONAL{?st pq:P447 ?by.} SERVICE wikibase:label{bd:serviceParam wikibase:language "en".} } LIMIT 30`;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),15000);
  const r=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"},signal:ac.signal});clearTimeout(tm);
  const j=await r.json();const seen=new Set();const items=[];
  for(const b of j.results?.bindings||[]){const by=b.byLabel?.value||"";const sc=b.score?.value||"";const v=critNorm(sc);if(v==null||!by||/^Q\d+$/.test(by)||seen.has(by))continue;seen.add(by);items.push({by,sc,v})}
  CRIT[k]={items:items.slice(0,8),t:Date.now()};critSave()}catch(e){delete CRIT[k];return}
 if(cur()=="disco"&&location.hash.slice(7)==a.id){const el=document.getElementById("critics");if(el)el.innerHTML=criticsHTML(a)}};
const criticsHTML=a=>{const k=critKey(a);if(!k)return "";const c=CRIT[k];if(!c){setTimeout(()=>loadCrit(a),0);return ""}if(c.busy||!c.items?.length)return "";
 const avg=c.items.reduce((s,x)=>s+x.v,0)/c.items.length;
 return `<div class="critics"><span class="cavg" title="${esc(t("criticsSrc"))}"><b>★ ${fmtNum(Math.round(avg*10)/10)}</b> ${esc(t("criticsAvg"))}</span>${c.items.map(x=>`<span class="chip">${esc(x.by)} · ${esc(x.sc)}</span>`).join("")}</div>`};

// Registro asistido (Spotify reciente / ListenBrainz)
let SCROB=null,scrobBusy=false;
const spScrob=()=>spOn()&&(spTok()?.sc||"").includes("user-read-recently-played");
const loadScrob=async()=>{if(scrobBusy||(SCROB&&Date.now()-SCROB.t<30*60e3))return;if(!spScrob()&&!S.lbUser)return;scrobBusy=true;const by={};const since=Date.now()-4*864e5;
 const add=(key,o,track,ts)=>{if(ts<since)return;const x=by[key]||(by[key]={...o,tracks:new Set(),last:0});x.tracks.add(norm(track));x.last=Math.max(x.last,ts)};
 try{if(spScrob()){const j=await sp("me/player/recently-played?limit=50");for(const it of j.items||[]){const al=it.track?.album;if(!al||al.album_type=="single"&&al.total_tracks<3)continue;
   const m=fromSP(al);add(tkeyOf(m)||m.id,m,it.track.name,+new Date(it.played_at))}}}catch(e){}
 try{if(S.lbUser){const r=await fetch(`https://api.listenbrainz.org/1/user/${encodeURIComponent(S.lbUser)}/listens?count=100`);const j=await r.json();
   for(const l of j.payload?.listens||[]){const m=l.track_metadata||{};if(!m.release_name||!m.artist_name)continue;const o={title:m.release_name,artist:m.artist_name,mbid:m.additional_info?.release_group_mbid||m.mbid_mapping?.release_group_mbid||""};
    const k=tkeyOf(o);if(k)add(k,{...o,id:"x"+hash(k)},m.track_name||"",(l.listened_at||0)*1000)}}}catch(e){}
 const have=new Set(Object.values(S.albums).filter(a=>a.logged||a.rating).map(tkeyOf));const X=S.scrobX||[];
 SCROB={t:Date.now(),items:Object.entries(by).filter(([k,x])=>x.tracks.size>=3&&!have.has(k)&&!X.includes(k)).sort((a,b)=>b[1].last-a[1].last).slice(0,3).map(([k,x])=>({...x,k,n:x.tracks.size,tracks:undefined}))};
 scrobBusy=false;if(cur()=="hoy"&&SCROB.items.length)softRoute()};
const scrobHTML=()=>{setTimeout(loadScrob,0);const L=SCROB?.items||[];if(!L.length)return "";
 return `<section class="panel scrob"><h3 style="margin:0">${esc(t("scrobT"))}</h3><p class="small" style="margin:2px 0 8px">${esc(t("scrobSub"))}</p>
 ${L.map((x,i)=>`<div class="item" style="grid-template-columns:56px minmax(0,1fr) auto"><button class="rcov" data-act="scrobOpen" data-k="${i}" aria-label="${esc(t("open"))}: ${esc(x.title)}">${cover(x)}</button><div><button class="pvt" data-act="scrobOpen" data-k="${i}"><span class="t">${esc(x.title)}</span><span class="a">${esc(x.artist)} · ${esc(t("scrobTracks")(x.n))} · ${esc(fmtDate(dstr(new Date(x.last)),{day:"numeric",month:"short"}))}</span></button>${stars(0,"scrobRate",String(i),"mini")}</div>
  <button class="iconbtn" data-act="scrobX" data-k="${i}" aria-label="${esc(t("scrobDismiss"))}" title="${esc(t("scrobDismiss"))}">✕</button></div>`).join("")}</section>`};
const scrobSetHTML=()=>`<section class="panel"><h3>${esc(t("scrobSetT"))}</h3><p class="small">${esc(t("scrobSetTxt"))}</p>
 <label class="f" for="lbuser">${esc(t("lbLbl"))}</label><input id="lbuser" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.lbUser||"")}" placeholder="usuario">
 <p class="small">${esc(t("lbHelp"))}</p>${spOn()?spScrob()?`<p class="small">✓ ${esc(t("spScrobOk"))}</p>`:`<p class="small">${esc(t("spScope"))} <button class="btn sm" data-act="spIn">${esc(t("spReconnect"))}</button></p>`:""}</section>`;
document.addEventListener("change",e=>{const el=e.target;if(el.id=="lbuser"){S.lbUser=el.value.trim().replace(/^@/,"");persist();SCROB=null;loadScrob()}});

// Shows anunciados (los busca una tarea semanal y avisa el radar)
let ANN=null;
const syncZones=async()=>{if(!SB||!ME)return;try{await SB.from("profiles").update({zones:S.zones||[]}).eq("id",ME.id)}catch(e){}};
const loadAnn=async()=>{if(!SB||!ME)return;try{const {data,error}=await SB.rpc("my_show_alerts");if(error)throw error;ANN=data||[]}catch(e){ANN=ANN||[]}if(cur()=="shows")softRoute()};
const annHTML=()=>{if(!SB||!ME)return `<p class="small">${esc(t("annLogin"))}</p>`;if(ANN===null){setTimeout(loadAnn,0);return skelHTML(2)}
 return `<section class="panel"><h3>${esc(t("annT"))}</h3><p class="small">${esc(t("annSub"))}</p>${ANN.length?ANN.map(s=>{const d=parseD(s.date);const mon=new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"short"}).format(d);
  const going=S.shows.some(x=>norm(x.artist)==norm(s.artist)&&x.date==s.date);
  return `<div class="show"><div class="ticket future"><small>${esc(mon)}</small><b>${d.getDate()}</b><small>${d.getFullYear()}</small></div><div><h3>${esc(s.artist)}</h3><div class="small">${esc([s.venue,s.city].filter(Boolean).join(" · "))}</div>
  <div class="row" style="gap:6px;margin-top:4px"><button class="btn sm" data-act="annGo" data-k="${esc(s.id)}" aria-pressed="${going}" ${going?"disabled":""}>${esc(going?t("annGoing"):t("annGo"))}</button>${s.url?`<a class="btn sm" href="${esc(s.url)}" target="_blank" rel="noopener">↗</a>`:""}</div></div></div>`}).join(""):`<p class="small">${esc(t("annNone"))}</p>`}</section>`};

Object.assign(A,{
 playAdd(k){const a=getA(k);a.plays=[...(a.plays||[]),todayStr()];commit(a);patchDisco(k);toast("✓ "+t("playsN")((a.plays.length)+1))},
 playRm(k){const i=k.lastIndexOf("|");const id=k.slice(0,i),d=k.slice(i+1);const a=getA(id);const j=(a.plays||[]).indexOf(d);if(j>=0)a.plays.splice(j,1);commit(a);patchDisco(id)},
 own(k,v,el){const a=getA(k);const f=el.dataset.v;const L=ownL(a);const n=L.includes(f)?L.filter(x=>x!=f):[...L,f];a.own=n.length?FMTS.filter(x=>n.includes(x)):"";commit(a);patchDisco(k)},
 shelfOwn(k,v,el){shelfOwn=el.dataset.v=="1";route()},
 scrobRate(k,v,el){const x=SCROB?.items?.[+k];if(!x)return;const r=+el.dataset.v;const id=x.id;const now=Date.now();
  const a=S.albums[id]||{id,title:x.title,artist:x.artist,year:x.year||"",type:x.type||"Album",tracks:null,mbid:x.mbid||"",img:x.img||"",spid:x.spid||"",date:x.date||"",imported:x.spid?0:1};
  a.rating=r;a.manual=true;a.logged=true;a.listened=a.listened||dstr(new Date(x.last));a.backlog=false;commit(a);if(!a.mbid&&typeof resolveReco=="function")resolveReco(a).then(()=>{persist();if(typeof markDirty=="function")markDirty(a.id)}).catch(()=>{});
  SCROB.items.splice(+k,1);toast(t("savedTick"));route()},
 scrobOpen(k){const x=SCROB?.items?.[+k];if(!x)return;const c=canonOf({id:x.id,mbid:x.mbid||"",title:x.title,artist:x.artist});
  const a=S.albums[c.id]||(tmp[x.id]=tmp[x.id]||{id:x.id,title:x.title,artist:x.artist,year:x.year||"",type:x.type||"Album",tracks:null,mbid:x.mbid||"",img:x.img||"",spid:x.spid||"",date:x.date||""});location.hash="#disco-"+a.id},
 scrobX(k){const x=SCROB?.items?.[+k];if(!x)return;S.scrobX=[...(S.scrobX||[]),x.k].slice(-200);persist();SCROB.items.splice(+k,1);route()},
 annGo(k){const s=(ANN||[]).find(x=>x.id==k);if(!s)return;S.shows.push({id:"s"+Date.now().toString(36),artist:s.artist,date:s.date,venue:s.venue||"",city:s.city||"",notes:"",rating:0});persist();route()}
});

// Artista por canción: en discos de varios artistas se muestra siempre; si no, solo los invitados (feat.)
const VA=/^(various artists|varios artistas|various|varios|artistas varios)$/i;
const trackBy=(a,x)=>{const by=(x.by||"").trim();if(!by)return "";const al=(a.artist||"").trim();
 const va=VA.test(al)||a.type=="Compilation"||(a.tracks||[]).filter(y=>y.by&&!norm(y.by).startsWith(norm(al))).length>(a.tracks||[]).length/2;
 let s="";if(va)s=by;else if(norm(by)==norm(al))return "";
 else if(by.toLowerCase().startsWith(al.toLowerCase())){s=by.slice(al.length).trim();if(!/^(feat|ft|featuring|con|with)\b/i.test(s))s=(S.lang=="en"?"with ":"con ")+s.replace(/^(,|&|\+|x|y|and|e)\s*/i,"")}
 else s=by;
 if(!va&&/\(\s*(feat|ft)\.?\s/i.test(x.title||"")&&norm(x.title).includes(norm(s.replace(/^(feat\.?|ft\.?|featuring|con|with)\s*/i,""))))return "";
 return s?`<span class="tby">${esc(s)}</span>`:""};
