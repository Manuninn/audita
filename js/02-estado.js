// ---------- Estado ----------
const KEY="audita.v1";
const blank=()=>({v:1,lang:(navigator.language||"es").startsWith("en")?"en":"es",platform:"spotify",zones:["caba","sur"],zoneOther:"",
 albums:{},artists:{},news:[],shows:[],lastCheck:0});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
let quotaWarned=false;
// Si el almacenamiento se llena: borra lo que se puede volver a bajar (cachés, fichas) y reintenta; si igual falla, avisa.
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){
 try{["audita.wdpicks2","audita.newrel","audita.top","audita.top.ar","audita.genres","audita.ac"].forEach(k=>localStorage.removeItem(k));
  Object.values(S.albums).forEach(a=>{if(a.mbid){delete a.info;delete a.mbRel}});localStorage.setItem(KEY,JSON.stringify(S))}
 catch(e2){if(!quotaWarned){quotaWarned=true;setTimeout(()=>toast(t("quotaErr")),0)}}}};
const tmp={}; // discos vistos en búsquedas, sin guardar todavía
const t=k=>(TX[S.lang]||TX.es)[k]??TX.es[k];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const uid=()=>"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const parseD=s=>{const [y,m,d]=(s||"").split("-").map(Number);return new Date(y,(m||1)-1,d||1)};
const fmtDate=(s,opt={day:"numeric",month:"long",year:"numeric"})=>{if(!s)return"";const p=s.split("-");if(p.length==1)return s;if(p.length==2)opt={month:"long",year:"numeric"};
 return new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",opt).format(parseD(s))};
const fmtNum=v=>v?v.toLocaleString(S.lang=="en"?"en-US":"es-AR",{minimumFractionDigits:1,maximumFractionDigits:1}):"–";
let toastT;const toast=m=>{const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),1800)};
const listenURL=(artist,title,spid)=>spid&&S.platform=="spotify"?"https://open.spotify.com/album/"+spid:(PLATFORMS[S.platform]||PLATFORMS.spotify)[1](`${title} ${artist}`);
const platName=()=>(PLATFORMS[S.platform]||PLATFORMS.spotify)[0];

// ---------- MusicBrainz (1 pedido por segundo) ----------
let mbChain=Promise.resolve(),mbLast=0;
const mb=path=>{const run=async()=>{const wait=Math.max(0,mbLast+1100-Date.now());if(wait)await new Promise(r=>setTimeout(r,wait));mbLast=Date.now();
 const r=await fetch("https://musicbrainz.org/ws/2/"+path+(path.includes("?")?"&":"?")+"fmt=json",{headers:{Accept:"application/json"}});
 if(!r.ok)throw new Error("mb "+r.status);return r.json()};
 const p=mbChain.then(run,run);mbChain=p.catch(()=>{});return p};
const credit=ac=>(ac||[]).map(c=>c.name+(c.joinphrase||"")).join("")||"";
const fromRG=rg=>({id:rg.id,mbid:rg.id,title:rg.title,artist:credit(rg["artist-credit"]),artistId:rg["artist-credit"]?.[0]?.artist?.id||"",
 year:(rg["first-release-date"]||"").slice(0,4),date:rg["first-release-date"]||"",type:rg["primary-type"]||"Album",tracks:null});

// ---------- Spotify (opcional, para uso propio) ----------
const SP_ID="af1828d1977248fc956cb86311ef6797"; // Client ID de la app de Spotify for Developers
const SP_REDIRECT=location.origin+location.pathname;
const spTok=()=>{try{return JSON.parse(localStorage.getItem("audita.sp")||"null")}catch(e){return null}};
const spSave=o=>{try{o?localStorage.setItem("audita.sp",JSON.stringify(o)):localStorage.removeItem("audita.sp")}catch(e){}};
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const spLogin=async()=>{const v=b64u(crypto.getRandomValues(new Uint8Array(48)));localStorage.setItem("audita.spv",v);
 const ch=b64u(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)));
 location.href="https://accounts.spotify.com/authorize?"+new URLSearchParams({client_id:SP_ID,response_type:"code",redirect_uri:SP_REDIRECT,code_challenge_method:"S256",code_challenge:ch,scope:"user-read-recently-played"})};
const spTokenReq=async body=>{const r=await fetch("https://accounts.spotify.com/api/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:SP_ID,...body})});
 if(!r.ok)throw new Error("sp token "+r.status);const j=await r.json();const o={at:j.access_token,rt:j.refresh_token||spTok()?.rt,sc:j.scope||spTok()?.sc||"",exp:Date.now()+(j.expires_in-60)*1000};spSave(o);return o};
const spCallback=async()=>{const q=new URLSearchParams(location.search);const code=q.get("code");if(!code&&!q.get("error"))return;
 history.replaceState(null,"",location.pathname+"#ajustes");
 if(code)try{await spTokenReq({grant_type:"authorization_code",code,redirect_uri:SP_REDIRECT,code_verifier:localStorage.getItem("audita.spv")||""});toast(t("spOk"))}catch(e){toast(t("spFail"))}
 route()};
const sp=async path=>{let o=spTok();if(!o)throw new Error("no sp");if(Date.now()>o.exp)o=await spTokenReq({grant_type:"refresh_token",refresh_token:o.rt});
 const r=await fetch("https://api.spotify.com/v1/"+path,{headers:{Authorization:"Bearer "+o.at}});if(r.status==401){spSave(null);throw new Error("sp 401")}if(!r.ok)throw new Error("sp "+r.status);return r.json()};
const spOn=()=>!!(SP_ID&&spTok());
const fromSP=al=>({id:"s"+al.id,spid:al.id,title:al.name,artist:(al.artists||[]).map(x=>x.name).join(", "),year:(al.release_date||"").slice(0,4),date:al.release_date||"",
 type:al.album_type=="single"?(al.total_tracks>3?"EP":"Single"):al.album_type=="compilation"?"Compilation":"Album",img:al.images?.[0]?.url||"",mbid:"",tracks:null});
const spDetails=async a=>{if(!a.spid||a.spDone||a.spBusy)return;a.spBusy=1;try{
 const al=await sp(`albums/${a.spid}`);a.img=al.images?.[0]?.url||a.img;
 const its=al.tracks?.items||[];if(a.tracks?.length==its.length)a.tracks.forEach((x,i)=>{if(x.by===undefined)x.by=(its[i].artists||[]).map(y=>y.name).join(", ")});
 if(!a.tracks?.length)a.tracks=(al.tracks?.items||[]).map(x=>({n:(al.tracks.items.some(y=>y.disc_number>1)?x.disc_number+"-":"")+x.track_number,title:x.name,by:(x.artists||[]).map(y=>y.name).join(", "),len:x.duration_ms,r:0}));
 const upc=al.external_ids?.upc;
 if(upc)try{const j=await mb(`release?query=barcode:${encodeURIComponent(upc)}&limit=1`);const rel=(j.releases||[])[0];if(rel?.["release-group"]?.id){a.mbid=rel["release-group"].id;a.mbRel=rel.id}}catch(e){}
 if(!a.mbid)try{const rg=await findRG(a.title,a.artist.split(", ")[0]);if(rg&&norm(rg.title)==norm(a.title)){a.mbid=rg.id;a.artistId=rg["artist-credit"]?.[0]?.artist?.id||""}}catch(e){}
 if(a.mbid&&!a.artistId)try{const g=await mb(`release-group/${a.mbid}?inc=artist-credits`);a.artistId=g["artist-credit"]?.[0]?.artist?.id||""}catch(e){}
 a.spDone=1;if(S.albums[a.id])persist()}catch(e){a.spDone=1}a.spBusy=0;if(location.hash=="#disco-"+a.id)route()};

const cleanTitle=t2=>(t2||"").replace(/\s+-\s+.*(remaster|version|live|mono|stereo|edit|mix).*$/i,"").replace(/\s*[\(\[](feat|ft|with|remaster|live|mono|stereo|bonus|demo|edit)[^\)\]]*[\)\]]/ig,"").trim();
const mainArtist=a=>(a||"").split(/,|\s+(?:feat\.?|ft\.?)\s+/i)[0].trim();
const wsSeg=x=>encodeURIComponent(x.trim().replace(/\s+/g,"-")).replace(/%2C/g,",").replace(/%27/g,"'");
const wsURL=(artist,title)=>`https://www.whosampled.com/${wsSeg(mainArtist(artist))}/${wsSeg(cleanTitle(title))}/`;
const gSlug=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/['’.]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase();
const geniusURL=(artist,title)=>{const sl=gSlug(mainArtist(artist)+" "+cleanTitle(title));return `https://genius.com/${sl.charAt(0).toUpperCase()+sl.slice(1)}-lyrics`};
// ---------- Tapas ----------
const PAL=[["#FF4A1C","#17161A"],["#17161A","#F3ECDF"],["#CFD3DC","#17161A"],["#F3ECDF","#FF4A1C"],["#2E4BFF","#F3ECDF"],["#F2C14E","#17161A"],["#0F7B6C","#F3ECDF"],["#E8B4C8","#17161A"]];
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const cover=(a,sz=250)=>{const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];const ini=(a.title||"?").replace(/^[^\p{L}\p{N}]+/u,"").charAt(0)||"?";
 const img=a.img?`<img alt="" loading="lazy" decoding="async" src="${esc(a.img)}" data-rm>`:a.mbid?`<img alt="" loading="lazy" decoding="async" src="https://coverartarchive.org/release-group/${esc(a.mbid)}/front-${sz}" data-rm>`:"";
 return `<div class="cover" style="background:${bg};color:${fg}"><div class="ph"><b>${esc(ini)}</b><span>${esc(a.artist)}</span></div>${img}</div>`};

// ---------- Estrellas con medias ----------
const STAR="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z";
const starLbl=v=>(S.lang=="en"?`${v} star${v==1?"":"s"}`:`${String(v).replace(".",",")} ${v==1?"estrella":"estrellas"}`);
const stars=(val,act,key,cls="")=>{let h=`<span class="stars ${cls}" role="group" aria-label="${esc(t("yourRating"))}: ${val?fmtNum(val)+" / 5":esc(t("noStars"))}">`;
 for(let i=1;i<=5;i++){const fill=val>=i?1:val>=i-.5?.5:0;const cid="c"+Math.random().toString(36).slice(2,8);
  h+=`<span class="s"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${cid}"><rect width="${12*fill*2}" height="24"/></clipPath></defs>
  <path d="${STAR}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="${STAR}" fill="var(--tom)" stroke="var(--tom)" stroke-width="1.4" stroke-linejoin="round" clip-path="url(#${cid})"/></svg>
  <button data-act="${act}" data-k="${esc(key)}" data-v="${i-.5}" aria-label="${esc(starLbl(i-.5))}" aria-pressed="${val==i-.5}"></button><button data-act="${act}" data-k="${esc(key)}" data-v="${i}" aria-label="${esc(starLbl(i))}" aria-pressed="${val==i}"></button></span>`}
 return h+"</span>"};

// ---------- Discos ----------
const getA=id=>S.albums[id]||tmp[id];
const commit=a=>{if(!S.albums[a.id]){a.added=Date.now();S.albums[a.id]=a;delete tmp[a.id]}a.updated=Date.now();persist();if(typeof markDirty=="function")markDirty(a.id);return a};
const trackAvg=a=>{const r=(a.tracks||[]).map(x=>x.r).filter(Boolean);if(!r.length)return 0;return Math.round(r.reduce((s,x)=>s+x,0)/r.length*2)/2};
const ROLE={es:{producer:"Producción","co-producer":"Coproducción","executive producer":"Producción ejecutiva",mix:"Mezcla",engineer:"Ingeniería",audio:"Sonido",recording:"Grabación",mastering:"Masterización",arranger:"Arreglos",orchestrator:"Orquestación",conductor:"Dirección",instrument:"Músicos",vocal:"Voces",performer:"Intérpretes",programming:"Programación",composer:"Composición",lyricist:"Letra",writer:"Autoría",remixer:"Remix",design:"Diseño","art direction":"Dirección de arte",photography:"Fotografía",illustration:"Ilustración","graphic design":"Diseño gráfico","liner notes":"Textos del librito",editor:"Edición",sound:"Sonido",balance:"Balance","mix-DJ":"DJ mix"},
 en:{producer:"Producer","co-producer":"Co-producer","executive producer":"Executive producer",mix:"Mixing",engineer:"Engineering",audio:"Audio",recording:"Recording",mastering:"Mastering",arranger:"Arrangement",orchestrator:"Orchestration",conductor:"Conductor",instrument:"Musicians",vocal:"Vocals",performer:"Performers",programming:"Programming",composer:"Composer",lyricist:"Lyrics",writer:"Songwriting",remixer:"Remix",design:"Design","art direction":"Art direction",photography:"Photography",illustration:"Illustration","graphic design":"Graphic design","liner notes":"Liner notes",editor:"Editing",sound:"Sound",balance:"Balance","mix-DJ":"DJ mix"}};
const roleName=r=>(ROLE[S.lang]||ROLE.es)[r]||r.charAt(0).toUpperCase()+r.slice(1);
const ROLE_ORDER=["producer","co-producer","executive producer","composer","writer","lyricist","arranger","vocal","instrument","performer","programming","recording","engineer","mix","mastering","art direction","design","graphic design","photography","illustration"];
const msLen=ms=>{if(!ms)return"";const s=Math.round(ms/1000);return `${Math.floor(s/60)}:${pad(s%60)}`};
const SKIP_AT=["additional","guest","co","executive","assistant","solo","lead vocals"];
const loadDetailsMB=async a=>{if(!a.mbid||a.info||a.loading)return;a.loading=1;try{
 const j=a.mbRel?{releases:[{id:a.mbRel,status:"Official",media:[{"track-count":1}]}]}:await mb(`release?release-group=${a.mbid}&inc=media&limit=50`);
 const rels=(j.releases||[]).filter(r=>r.media?.some(m=>m["track-count"]));
 const rank=r=>(r.status=="Official"?"0":"1")+(r.date||"9999-99-99").padEnd(10,"9");
 rels.sort((x,y)=>rank(x).localeCompare(rank(y)));const rel0=rels[0];
 const info={credits:{},samples:[],sampledBy:[],genres:[],tv:2};
 if(rel0){const r=await mb(`release/${rel0.id}?inc=artist-credits+labels+recordings+artist-rels+recording-rels+recording-level-rels+work-rels+work-level-rels`);
  info.date=r.date||"";info.country=r.country||"";
  info.labels=[...new Set((r["label-info"]||[]).map(l=>[l.label?.name,l["catalog-number"]].filter(Boolean).join(" · ")).filter(Boolean))];
  const C={};const add=(role,name,attrs)=>{if(!role||!name)return;C[role]=C[role]||{};const k=C[role][name]=C[role][name]||{n:0,at:new Set()};k.n++;(attrs||[]).filter(x=>!SKIP_AT.includes(x)).forEach(x=>k.at.add(x))};
  for(const rl of r.relations||[])if(rl["target-type"]=="artist"&&rl.artist)add(rl.type,rl.artist.name,rl.attributes);
  let total=0;const tracks=[];
  for(const m of r.media||[])for(const tr of m.tracks||[]){const rec=tr.recording||{};const len=tr.length||rec.length||0;total+=len;
   const tx={n:(r.media.length>1?m.position+"-":"")+(tr.number||tr.position),title:tr.title,by:credit(tr["artist-credit"]||rec["artist-credit"]),len,r:0,prod:[],writers:[],samples:[]};
   for(const rl of rec.relations||[]){
    if(rl["target-type"]=="artist"&&rl.artist){add(rl.type,rl.artist.name,rl.attributes);if(rl.type=="producer"&&!tx.prod.includes(rl.artist.name))tx.prod.push(rl.artist.name)}
    if(rl.type=="samples material"&&rl.recording){const it={title:rl.recording.title,artist:credit(rl.recording["artist-credit"])};
     if(rl.direction=="backward")info.sampledBy.push({track:tr.title,...it});else{info.samples.push({track:tr.title,...it});tx.samples.push(it)}}
    if(rl.type=="performance"&&rl.work)for(const w of rl.work.relations||[])if(w["target-type"]=="artist"&&w.artist&&["composer","lyricist","writer"].includes(w.type)){add(w.type,w.artist.name);if(!tx.writers.includes(w.artist.name))tx.writers.push(w.artist.name)}}
   tracks.push(tx)}
  info.length=total;
  info.credits=Object.fromEntries(Object.entries(C).map(([role,o])=>[role,Object.entries(o).sort((x,y)=>y[1].n-x[1].n).map(([n,v])=>v.at.size?`${n} (${[...v.at].slice(0,4).join(", ")})`:n)]));
  const old=a.tracks||[];a.tracks=tracks.map((t2,i)=>{const o=old.length==tracks.length?old[i]:old.find(x=>x.title==t2.title);return o?{...t2,r:o.r||0,note:o.note||""}:t2})}
 else if(!a.tracks)a.tracks=[];
 try{const g=await mb(`release-group/${a.mbid}?inc=url-rels+genres`);info.genres=(g.genres||[]).sort((x,y)=>y.count-x.count).slice(0,6).map(x=>x.name);
  const wd=(g.relations||[]).find(x=>x.type=="wikidata")?.url?.resource?.split("/").pop();if(wd)info.wd=wd;info.dcUrl=(g.relations||[]).find(x=>x.type=="discogs")?.url?.resource||""}catch(e){}
 if(info.dcUrl)await dcMerge(info,a.tracks,info.dcUrl);
 a.info=info;if(!a.manual&&trackAvg(a))a.rating=trackAvg(a);if(S.albums[a.id])persist()}catch(e){a.tracksErr=1}
 a.loading=0;if(a.info?.wd)loadWiki(a)};
// Primero la ficha compartida en Supabase (la llenó otro usuario); si no está, MusicBrainz y se guarda para el resto
const loadDetails=async a=>{if(!a.mbid||a.info||a.loading)return;
 if(SB){a.loading=1;try{const {data}=await SB.from("album_cache").select("data").eq("mbid",a.mbid).maybeSingle();const c=data?.data;
  if(c?.info&&c.info.tv==2){a.info=c.info;const old=a.tracks||[];if(c.tracks?.length)a.tracks=c.tracks.map((x,i)=>({...x,r:old[i]?.r||0,note:old[i]?.note||""}));
   if(!a.manual&&trackAvg(a))a.rating=trackAvg(a);if(S.albums[a.id])persist();a.loading=0;if(a.info?.wd)loadWiki(a);return}}catch(e){}a.loading=0}
 await loadDetailsMB(a);
 if(a.info&&!a.tracksErr&&SB&&ME&&a.tracks?.length)SB.from("album_cache").upsert({mbid:a.mbid,data:{info:a.info,tracks:a.tracks.map(({r,note,...x})=>x)}}).then(()=>{},()=>{})};
const loadWiki=async a=>{const lang=S.lang;if(!a.info||a.info.wiki?.lang==lang||a.info.wikiTried==lang)return;a.info.wikiTried=lang;try{
 const w=await (await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(a.info.wd)}&props=sitelinks&format=json&origin=*`)).json();
 const sl=w.entities?.[a.info.wd]?.sitelinks||{};const L=(lang=="en"?["en","es"]:["es","en"]).find(l=>sl[l+"wiki"]);if(!L)return;
 const title=sl[L+"wiki"].title;
 const sm=await (await fetch(`https://${L}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g,"_"))}`)).json();
 if(sm.extract){a.info.wiki={text:sm.extract,url:sm.content_urls?.mobile?.page||`https://${L}.wikipedia.org/wiki/${encodeURIComponent(title)}`,lang};if(S.albums[a.id])persist();if(location.hash=="#disco-"+a.id)route()}}catch(e){}};
