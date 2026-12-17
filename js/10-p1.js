// ---------- P1 (auditoría): estados, duplicados, listas, compartir, invitar, bienvenida, importar, radar ----------
Object.assign(TX.es,{searchingMore:"Buscando en más catálogos…",retry:"Reintentar",loadMore:"Cargar más",
 privTitle:"Perfil privado",privSub:"Tu diario y tus reseñas solo los ven las personas que seguís y te siguen.",
 addToList:"Lista",shareRev:"Compartir",lists:"Listas",newList:"Nueva lista",listTitlePh:"Ej.: Mis 10 discos de rock nacional",listDescPh:"De qué se trata (opcional)",
 listEmpty:"Todavía no tenés listas. Armá una con tus discos favoritos, un ranking o lo que quieras recomendar.",listNoItems:"Esta lista está vacía. Agregá discos desde la ficha de cada uno con el botón «＋ Lista».",
 listsOf:"Listas",listAdd:"Agregar a una lista",listCreate:"Crear",listPublic:"Pública",listDel:"Borrar lista",listDelQ:"¿Borrar esta lista? No se puede deshacer.",
 listEdit:"Editar",listAdded:"Agregado a",listRemoved:"Sacado de",nItems:n=>n==1?"1 disco":`${n} discos`,listShare:"Compartir lista",linkCopied:"Link copiado",
 invite:"Invitar amigos",inviteTxt:"Sumate a Audita, el diario de discos donde puntuamos y reseñamos lo que escuchamos.",nowFollow:"Ahora seguís a",
 whoFollow:"Gente para seguir",
 obHi:"Bienvenido a Audita",obHiSub:"Tu diario de discos. En un minuto lo dejamos listo.",obG:"¿Qué escuchás?",obGSub:"Elegí algunos géneros (los podés cambiar después).",
 obR:"Puntuá discos que conozcas",obRSub:"Tocá las estrellas. Así tu perfil arranca con vida.",obRated:n=>n==1?"1 disco puntuado":`${n} discos puntuados`,
 obF:"Casi listo",obFSub:"Seguí a otras personas para ver qué escuchan, o creá tu cuenta para no perder tu diario.",obNext:"Siguiente",obSkip:"Saltear",obStart:"Empezar",obAcc:"Crear cuenta",
 impT:"Importar tu historial",impSub:"Traé lo que ya escuchaste desde Spotify, Apple Music, Last.fm o Rate Your Music.",impHow:"Spotify: en spotify.com/account/privacy pedí el «Historial de reproducción extendido» y subí los .json. Last.fm: exportá tus scrobbles a CSV (por ejemplo en lastfm.ghan.nl/export). RYM: exportá tu colección en CSV. Apple Music: en privacy.apple.com pedí una copia de tus datos (Servicios multimedia de Apple), descomprimí lo que te mandan y subí «Apple Music Play Activity.csv» o «Apple Music Library Tracks.json».",
 impPick:"Elegir archivos",impFound:(n,r)=>`Encontramos ${n} discos${r?` (${r} con puntaje)`:""}.`,impMin:"Importar los que escuchaste al menos",impTimes:"veces",impGo:n=>`Importar ${n} discos`,impDone:n=>`Listo: ${n} discos agregados a tu diario.`,impNone:"No encontramos discos en esos archivos. Si es el historial común de Spotify (sin álbumes), pedí el extendido.",
 dupMerged:n=>n==1?"Se unió 1 disco repetido en tu diario.":`Se unieron ${n} discos repetidos en tu diario.`,errGeneric:"No se pudo cargar."});
Object.assign(TX.en,{searchingMore:"Searching more catalogs…",retry:"Retry",loadMore:"Load more",
 privTitle:"Private profile",privSub:"Only people you follow who follow you back can see your diary and reviews.",
 addToList:"List",shareRev:"Share",lists:"Lists",newList:"New list",listTitlePh:"E.g.: My top 10 Argentine rock records",listDescPh:"What it's about (optional)",
 listEmpty:"You don't have lists yet. Make one with your favorites, a ranking or anything you want to recommend.",listNoItems:"This list is empty. Add records from each record page with “＋ List”.",
 listsOf:"Lists",listAdd:"Add to a list",listCreate:"Create",listPublic:"Public",listDel:"Delete list",listDelQ:"Delete this list? This can't be undone.",
 listEdit:"Edit",listAdded:"Added to",listRemoved:"Removed from",nItems:n=>n==1?"1 record":`${n} records`,listShare:"Share list",linkCopied:"Link copied",
 invite:"Invite friends",inviteTxt:"Join me on Audita, the record diary where we rate and review what we listen to.",nowFollow:"You now follow",
 whoFollow:"People to follow",
 obHi:"Welcome to Audita",obHiSub:"Your record diary. Let's set it up in a minute.",obG:"What do you listen to?",obGSub:"Pick a few genres (you can change them later).",
 obR:"Rate records you know",obRSub:"Tap the stars. Your profile starts with some life.",obRated:n=>n==1?"1 record rated":`${n} records rated`,
 obF:"Almost there",obFSub:"Follow people to see what they listen to, or sign up so you don't lose your diary.",obNext:"Next",obSkip:"Skip",obStart:"Start",obAcc:"Sign up",
 impT:"Import your history",impSub:"Bring what you've already listened to from Spotify, Apple Music, Last.fm or Rate Your Music.",impHow:"Spotify: at spotify.com/account/privacy request your “Extended streaming history” and upload the .json files. Last.fm: export your scrobbles to CSV (e.g. at lastfm.ghan.nl/export). RYM: export your collection as CSV. Apple Music: at privacy.apple.com request a copy of your data (Apple Media Services), unzip it and upload “Apple Music Play Activity.csv” or “Apple Music Library Tracks.json”.",
 impPick:"Choose files",impFound:(n,r)=>`We found ${n} records${r?` (${r} with ratings)`:""}.`,impMin:"Import the ones you played at least",impTimes:"times",impGo:n=>`Import ${n} records`,impDone:n=>`Done: ${n} records added to your diary.`,impNone:"We didn't find records in those files. If it's Spotify's basic history (no albums), request the extended one.",
 dupMerged:n=>n==1?"1 duplicate record was merged in your diary.":`${n} duplicate records were merged in your diary.`,errGeneric:"Couldn't load."});

// Estados
const errBox=(msg,act,k="")=>`<div class="note errbox"><span>${esc(msg)}</span>${act?` <button class="btn sm" data-act="${act}" data-k="${esc(k)}">${esc(t("retry"))}</button>`:""}</div>`;
const skelHTML=n=>`<div class="list" aria-busy="true">${Array(n).fill('<div class="item skel"><div class="cover"></div><div><i></i><i></i></div></div>').join("")}</div>`;
let searchPartial=false;

// Un mismo disco aunque venga de MusicBrainz, Apple, Spotify o una reco
let MT=null,MTt=0;
const canonOf=a=>{if(!a||S.albums[a.id])return S.albums[a?.id]||a;const k=tkeyOf(a);return (k&&myT()[k])||a};
const dedupeList=L=>{const seen=new Set();return L.filter(a=>{const k=tkeyOf(a)||a.id;if(seen.has(k))return false;seen.add(k);return true})};
const dedupeDiary=()=>{const g={};Object.values(S.albums).forEach(a=>{const k=tkeyOf(a);if(k)(g[k]=g[k]||[]).push(a)});let n=0;
 for(const L of Object.values(g)){if(L.length<2)continue;L.sort((x,y)=>(y.mbid?1:0)-(x.mbid?1:0)||(y.rating?1:0)-(x.rating?1:0)||(y.updated||0)-(x.updated||0));const keep=L[0];
  for(const o of L.slice(1)){["rating","review","listened","fav","backlog","tracks","manual","img","year","info","spid","itid"].forEach(f=>{if(!keep[f]&&o[f])keep[f]=o[f]});if(o.logged)keep.logged=true;if(keep.logged)keep.backlog=false;
   delete S.albums[o.id];if(ME){SY().dels.push(o.id)}n++}
  keep.updated=Date.now();if(ME&&!SY().dirty.includes(keep.id))SY().dirty.push(keep.id)}
 if(n){MT=null;persist();if(ME)flush();toast(t("dupMerged")(n))}return n};

// Efemérides compartidas: el primero del día las guarda para todos
const sharePicks=key=>{if(!SB||!ME)return;const W=WDC[key];if(!W?.items?.length)return;SB.from("daily_picks").upsert({day:key,lang:S.lang=="en"?"en":"es",items:W.items}).then(()=>{},()=>{})};

// Artistas seguidos en la nube (para el radar de lanzamientos)
const syncArtist=(k,ar)=>{if(!SB||!ME)return;(ar?SB.from("artist_follows").upsert({user_id:ME.id,mbid:k,name:ar.name}):SB.from("artist_follows").delete().eq("user_id",ME.id).eq("mbid",k)).then(()=>{},()=>{})};
const pushArtists=async()=>{if(!SB||!ME)return;const rows=Object.values(S.artists).filter(a=>a.mbid&&a.name).map(a=>({user_id:ME.id,mbid:a.mbid,name:a.name}));
 try{const {data}=await SB.from("artist_follows").select("mbid,name").eq("user_id",ME.id);(data||[]).forEach(r=>{if(!S.artists[r.mbid])S.artists[r.mbid]={id:r.mbid,mbid:r.mbid,name:r.name,since:todayStr()}});persist();
  if(rows.length)await SB.from("artist_follows").upsert(rows)}catch(e){}};

// Invitaciones
const useRef=async()=>{if(!S.ref||!ME||!SB)return;const u=S.ref;S.ref=null;persist();try{const {data:p}=await SB.from("profiles").select("id,username").eq("username",u).maybeSingle();
 if(p&&p.id!=ME.id){await SB.from("follows").insert({follower:ME.id,followee:p.id});FOL?.add(p.id);toast(`${t("nowFollow")} @${p.username}`)}}catch(e){}};
try{const rp=new URLSearchParams(location.search).get("ref");if(rp&&/^[a-z0-9_.]{3,24}$/.test(rp)){S.ref=rp;persist();history.replaceState(null,"",location.pathname+location.hash)}}catch(e){}
const shareLink=async(url,title,text)=>{try{if(navigator.share){await navigator.share({title,text,url});return}}catch(e){if(e?.name=="AbortError")return}
 try{await navigator.clipboard.writeText(url);toast(t("linkCopied"))}catch(e){prompt("",url)}};

// Gente para seguir
let SUGG=null;
const loadSugg=async()=>{if(!SB||!ME||SUGG)return;SUGG=[];try{let {data,error}=await SB.rpc("suggest_users",{lim:8});
 if(error){const r=await SB.from("profiles").select("id,username,name,photo").neq("id",ME.id).order("updated_at",{ascending:false}).limit(8);data=r.data}
 SUGG=(data||[]).filter(p=>okU(p.id)&&!FOL?.has(p.id));SUGG.forEach(p=>PC[p.id]={...PC[p.id],...p})}catch(e){}softRoute()};
const suggHTML=()=>{if(!ME)return "";if(!SUGG){loadSugg();return ""}if(!SUGG.length)return "";
 return `<h2>${esc(t("whoFollow"))}</h2><div class="list">${SUGG.map(p=>`<div class="item" style="grid-template-columns:44px minmax(0,1fr) auto"><a href="#usuario-${esc(p.username)}">${av(p)}</a><a href="#usuario-${esc(p.username)}" style="color:inherit;text-decoration:none"><div class="t">${esc(p.name||p.username)}</div><div class="a">@${esc(p.username)}${p.n?` · ${esc(t("nItems")(+p.n))}`:""}</div></a>${folBtn(p.id)}</div>`).join("")}</div>`};

// ---------- Listas ----------
const LV={};
const newId=()=>crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g,()=>(Math.random()*16|0).toString(16));
const listItem=a=>({id:a.id,title:a.title||"",artist:a.artist||"",img:a.img||"",mbid:a.mbid||"",year:a.year||""});
const saveList=L=>{L.updated=Date.now();S.lists=S.lists||{};S.lists[L.id]=L;persist();pushList(L)};
const pushList=async L=>{if(!SB||!ME)return;const {error}=await SB.from("lists").upsert({id:L.id,user_id:ME.id,title:L.title,description:L.desc||"",items:L.items,public:L.pub!==false,updated_at:new Date(L.updated).toISOString()});if(!error){L.synced=true;persist()}};
const pullLists=async()=>{if(!SB||!ME)return;try{const {data,error}=await SB.from("lists").select("*").eq("user_id",ME.id);if(error)return;S.lists=S.lists||{};const remote=new Set();
 for(const r of data||[]){remote.add(r.id);const l=S.lists[r.id];const ru=+new Date(r.updated_at);if(!l||ru>(l.updated||0))S.lists[r.id]={id:r.id,title:r.title,desc:r.description,items:r.items||[],pub:r.public,updated:ru,synced:true}}
 for(const id in S.lists){const l=S.lists[id];if(!remote.has(id)){if(l.synced)delete S.lists[id];else pushList(l)}}
 for(const id of S.listDels||[])SB.from("lists").delete().eq("id",id).then(()=>{},()=>{});S.listDels=[];persist();if(cur()=="perfil"||cur()=="lista")softRoute()}catch(e){}};
const stackHTML=items=>`<div class="lstack">${items.slice(0,4).map((x,i)=>`<span style="--i:${i}">${cover(x,250)}</span>`).join("")||`<span>${cover({title:"+",artist:""},250)}</span>`}</div>`;
const listCard=(L,href)=>`<a class="lcard" href="${href}">${stackHTML(L.items||[])}<div><div class="t">${esc(L.title)}</div><div class="small">${esc(t("nItems")((L.items||[]).length))}${L.pub===false?" · 🔒":""}</div>${L.desc?`<div class="small lcd">${esc(L.desc)}</div>`:""}</div></a>`;
const myListsHTML=()=>{const L=Object.values(S.lists||{}).sort((a,b)=>(b.updated||0)-(a.updated||0));
 return `<p><button class="btn sm dark" data-act="newList">＋ ${esc(t("newList"))}</button></p>${L.length?`<div class="lgrid">${L.map(l=>listCard(l,"#lista-"+l.id)).join("")}</div>`:`<div class="empty">${esc(t("listEmpty"))}</div>`}`};
V.lista=id=>{const mine=S.lists?.[id];let L=mine;let owner=null;
 if(!L){const d=LV[id];if(!d&&SB&&ME){LV[id]="busy";SB.from("lists").select("*").eq("id",id).maybeSingle().then(async({data})=>{if(data){await getProfiles([data.user_id]);LV[id]={id,title:data.title,desc:data.description,items:data.items||[],pub:data.public,uid:data.user_id}}else LV[id]={none:1};if(cur()=="lista")route()})}
  if(!d||d=="busy")return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p>${SB&&ME?skelHTML(4):`<div class="empty">${esc(t("noAccountShort"))}</div>`}`;
  if(d.none)return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p><div class="empty">${esc(t("errGeneric"))}</div>`;L=d;owner=PC[d.uid]}
 const items=L.items||[];items.forEach(x=>{if(!S.albums[x.id]&&!tmp[x.id])tmp[x.id]={...x,type:"Album",tracks:null}});
 return `<p><a class="bklink" href="${owner?"#usuario-"+esc(owner.username):"#perfil"}">‹ ${esc(owner?(owner.name||"@"+owner.username):t("profile"))}</a></p>
 <section class="lhead">${towerHTML(items)}<div><div class="small">${esc(t("listsOf"))}${owner?` · @${esc(owner.username)}`:""}${L.pub===false?" · 🔒":""}</div><h1>${esc(L.title)}</h1>${L.desc?`<p class="sub">${esc(L.desc)}</p>`:""}<div class="small">${esc(t("nItems")(items.length))}</div></div></section>
 <p class="row" style="gap:8px">${mine?`<button class="btn sm" data-act="listEdit" data-k="${esc(id)}">${esc(t("listEdit"))}</button>`:""}${L.pub!==false&&(ME||mine)?`<button class="btn sm" data-act="listShare" data-k="${esc(id)}">↗ ${esc(t("listShare"))}</button>`:""}</p>
 ${items.length?`<ol class="list lol">${items.map((x,i)=>`<li class="item" style="grid-template-columns:28px 56px minmax(0,1fr) auto"><span class="lnum">${i+1}</span><a href="#disco-${esc(x.id)}" aria-hidden="true" tabindex="-1">${cover(x)}</a><a href="#disco-${esc(x.id)}" style="color:inherit;text-decoration:none"><div class="t">${esc(x.title)}</div><div class="a">${esc(x.artist)}${x.year?" · "+esc(x.year):""}</div></a>
  ${mine?`<span class="lctl"><button class="iconbtn" data-act="listMove" data-k="${esc(id+"|"+i+"|-1")}" aria-label="↑" ${i?"":"disabled"}>↑</button><button class="iconbtn" data-act="listMove" data-k="${esc(id+"|"+i+"|1")}" aria-label="↓" ${i<items.length-1?"":"disabled"}>↓</button><button class="iconbtn" data-act="listRm" data-k="${esc(id+"|"+i)}" aria-label="✕">✕</button></span>`:"<span></span>"}</li>`).join("")}</ol>`:`<div class="empty">${esc(t("listNoItems"))}</div>`}`};
const listForm=(L,albumId)=>openDlg(`<form id="lform" data-k="${esc(L?.id||"")}" data-a="${esc(albumId||"")}"><h2 style="margin-top:0">${esc(L?t("listEdit"):t("newList"))}</h2>
 <input id="ltitle" maxlength="80" required placeholder="${esc(t("listTitlePh"))}" value="${esc(L?.title||"")}"><textarea id="ldesc" maxlength="400" placeholder="${esc(t("listDescPh"))}" style="min-height:70px;margin-top:10px">${esc(L?.desc||"")}</textarea>
 <label class="check"><input type="checkbox" id="lpub" ${L?.pub===false?"":"checked"}> ${esc(t("listPublic"))}</label>
 <div class="row" style="margin-top:12px"><button class="btn solid">${esc(L?t("saveBtn"):t("listCreate"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button>${L?`<button type="button" class="btn" data-act="listDel" data-k="${esc(L.id)}">${esc(t("listDel"))}</button>`:""}</div></form>`);
document.addEventListener("submit",e=>{if(e.target.id!="lform")return;e.preventDefault();const f=e.target;const old=S.lists?.[f.dataset.k];
 const L=old?{...old}:{id:newId(),items:[]};L.title=$("ltitle").value.trim()||"…";L.desc=$("ldesc").value.trim();L.pub=$("lpub").checked;
 const a=f.dataset.a&&getA(f.dataset.a);if(a&&!L.items.some(x=>x.id==a.id))L.items.push(listItem(canonOf(a)));saveList(L);closeDlg();if(a)toast(`${t("listAdded")} «${L.title}»`);
 if(!a){location.hash="lista-"+L.id}route()});

// ---------- Tarjeta para compartir una reseña ----------
const wrapLines=(g,text,maxW,maxL)=>{const words=String(text).split(/\s+/);const lines=[];let cur="";for(const w of words){const tt=cur?cur+" "+w:w;if(g.measureText(tt).width>maxW&&cur){lines.push(cur);cur=w;if(lines.length>=maxL)break}else cur=tt}
 if(lines.length<maxL&&cur)lines.push(cur);if(lines.length>=maxL&&words.join(" ").length>lines.join(" ").length)lines[maxL-1]=lines[maxL-1].replace(/\s*\S*$/,"")+"…";return lines.slice(0,maxL)};
const reviewImage=async a=>{const W=1080,H=1920;const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
 try{await document.fonts.load('italic 120px "Instrument Serif"');await document.fonts.load('700 40px Inter')}catch(e){}
 const CR="#F3ECDF",TOM="#FF4A1C",INK="#17161A";g.fillStyle=CR;g.fillRect(0,0,W,H);
 const img=await loadImg(coverSrc(a));const cs=760,cx=(W-cs)/2,cy=150;
 g.fillStyle="rgba(23,22,26,.18)";g.fillRect(cx+18,cy+22,cs,cs);
 const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];g.fillStyle=bg;g.fillRect(cx,cy,cs,cs);
 if(img)g.drawImage(img,cx,cy,cs,cs);else{g.fillStyle=fg;g.font='italic 480px "Instrument Serif", Georgia, serif';g.fillText((a.title||"?").charAt(0),cx+60,cy+560)}
 g.fillStyle=INK;g.fillRect(cx,cy,22,cs);
 let y=cy+cs+120;g.fillStyle=INK;g.font='italic 84px "Instrument Serif", Georgia, serif';wrapLines(g,a.title,W-160,2).forEach(l=>{g.fillText(l,80,y);y+=86});
 g.font='500 40px Inter, sans-serif';g.fillStyle="#5E5A55";g.fillText(`${a.artist||""}${a.year?" · "+a.year:""}`.slice(0,48),80,y+6);y+=90;
 if(a.rating){g.fillStyle=TOM;g.font='700 72px Inter, sans-serif';g.fillText("★".repeat(Math.floor(a.rating))+(a.rating%1?"½":""),80,y);y+=40}
 if(a.review){y+=50;g.fillStyle=INK;g.font='400 40px Inter, sans-serif';wrapLines(g,"“"+a.review.replace(/\s+/g," ")+"”",W-160,Math.max(2,Math.floor((H-200-y)/54))).forEach(l=>{g.fillText(l,80,y);y+=54})}
 g.fillStyle=INK;g.fillRect(0,H-120,W,120);g.fillStyle=CR;g.font='italic 64px "Instrument Serif", Georgia, serif';g.fillText("audita",60,H-40);
 g.font='600 32px Inter, sans-serif';g.fillStyle="#CFD3DC";const who=S.profile?.user?"@"+S.profile.user:"manuninn.github.io/audita";g.textAlign="right";g.fillText(who,W-60,H-50);g.textAlign="left";
 return new Promise(r=>c.toBlob(r,"image/png"))};

// ---------- Bienvenida ----------
let obStep=1;
const obPool=()=>{const out=[];const seen=new Set();const add=a=>{const k=tkeyOf(a);if(!k||seen.has(k))return;seen.add(k);out.push(a)};
 (NR?.items||[]).filter(x=>x.img).slice(0,9).forEach(x=>add(nrAlbum(x)));
 (window.AUDITA_RECOS||[]).filter(r=>r[0]=="r").sort((a,b)=>hash(a[3])-hash(b[3])).slice(0,15).forEach(r=>{const a=recoAlbum(r);tmp[a.id]=tmp[a.id]||a;add(S.albums[a.id]||tmp[a.id])});return out.slice(0,18)};
V.bienvenida=()=>{loadNR();const dots=`<div class="obdots">${[1,2,3].map(i=>`<i class="${i<=obStep?"on":""}"></i>`).join("")}</div>`;
 if(obStep==1)return `${dots}<section class="obhero"><h1>${esc(t("obHi"))}</h1><p class="sub">${esc(t("obHiSub"))}</p></section><h2>${esc(t("obG"))}</h2><p class="small">${esc(t("obGSub"))}</p>
  <div class="row" style="gap:8px">${FEATURED.slice(0,20).map(g=>`<button class="chip2" data-act="obGenre" data-k="${esc(g)}" aria-pressed="${(S.prefG||[]).includes(g)}">${esc(g)}</button>`).join("")}</div>
  <p class="row obnav"><button class="btn solid" data-act="obNext">${esc(t("obNext"))}</button><button class="linkbtn" data-act="obDone">${esc(t("obSkip"))}</button></p>`;
 if(obStep==2){const P=obPool();const n=Object.values(S.albums).filter(a=>a.rating).length;
  return `${dots}<h1>${esc(t("obR"))}</h1><p class="sub">${esc(t("obRSub"))}</p><p class="small"><b>${esc(t("obRated")(n))}</b></p>
  <div class="obgrid">${P.map(a=>{const s=S.albums[a.id];return `<div class="obc">${cover(a,250)}<div class="t">${esc(a.title)}</div><div class="small">${esc(a.artist)}</div>${stars(s?.rating||0,"obRate",a.id,"mini")}</div>`}).join("")}</div>
  <p class="row obnav"><button class="btn solid" data-act="obNext">${esc(t("obNext"))}</button><button class="linkbtn" data-act="obNext">${esc(t("obSkip"))}</button></p>`}
 return `${dots}<h1>${esc(t("obF"))}</h1><p class="sub">${esc(t("obFSub"))}</p>${ME?suggHTML():`<p class="row"><a class="btn solid" href="#amigos" data-act="obAcc">${esc(t("obAcc"))}</a></p>`}
  <p class="row obnav"><button class="btn ${ME?"solid":""}" data-act="obDone">${esc(t("obStart"))}</button></p>`};

// ---------- Importar historial ----------
let IMP=null;
const parseCSV=txt=>{const rows=[];let row=[],f="",q=false;for(let i=0;i<txt.length;i++){const c=txt[i];
 if(q){if(c=='"'){if(txt[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){row.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&txt[i+1]=="\n")i++;row.push(f);rows.push(row);row=[];f=""}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows.filter(r=>r.some(x=>x.trim()))};
const isoDate=s=>{if(!s)return "";if(/^\d{10}$/.test(s))return new Date(+s*1000).toISOString().slice(0,10);const d=new Date(s);return isNaN(d)?"":d.toISOString().slice(0,10)};
const parseImport=async files=>{const agg={};const add=(artist,title,date,rating,plays=1)=>{artist=(artist||"").trim();title=(title||"").trim();if(!artist||!title)return;const k=tkeyOf({artist,title});if(!k)return;
  const x=agg[k]=agg[k]||{artist,title,plays:0,last:"",rating:0};x.plays+=plays;if(date&&date>x.last)x.last=date;if(rating)x.rating=rating};
 for(const f of files){const txt=await f.text();
  if(/\.json$/i.test(f.name)||/^\s*[\[{]/.test(txt)){let j;try{j=JSON.parse(txt)}catch(e){continue}
   if(Array.isArray(j))j.forEach(r=>{if(r.master_metadata_album_album_name&&(r.ms_played||0)>=30000)add(r.master_metadata_album_artist_name,r.master_metadata_album_album_name,isoDate(r.ts),0);
    else if(r.Album&&(r["Album Artist"]||r.Artist)&&!r["Is Podcast"])add(r["Album Artist"]||r.Artist,r.Album,isoDate(r["Last Played Date"]||""),0,+r["Play Count"]||0)});
   else if(Array.isArray(j.albums))j.albums.forEach(r=>add(r.artist,r.album,"",0,99))}
  else{const rows=parseCSV(txt);if(!rows.length)continue;const h=rows[0].map(x=>x.trim().toLowerCase());
   const hi=n=>h.indexOf(n);
   if(hi("album name")>=0&&(hi("artist name")>=0||hi("container artist name")>=0)){const b=hi("album name"),a=hi("artist name")>=0?hi("artist name"):hi("container artist name"),d=hi("event start timestamp")>=0?hi("event start timestamp"):hi("event end timestamp"),ms=hi("play duration milliseconds");
    rows.slice(1).forEach(r=>{if(ms>=0&&(+r[ms]||0)<30000)return;add(r[a],r[b],isoDate(r[d]||""),0)})}
   else if(h.includes("rym album")||h.includes("title")&&h.includes("rating")){const ix=n=>h.indexOf(n);const fn=ix("first name"),ln=ix("last name"),ti=ix("title"),ra=ix("rating");
    rows.slice(1).forEach(r=>{const art=[r[fn],r[ln]].filter(Boolean).join(" ")||r[ix("first name localized")]||"";const rt=Math.round((+r[ra]||0))/2;add(art,r[ti],"",rt>0?Math.min(5,rt):0,rt>0?99:1)})}
   else if(h.includes("artist")&&h.includes("album")){const a=h.indexOf("artist"),b=h.indexOf("album"),d=Math.max(h.indexOf("date"),h.indexOf("uts"));rows.slice(1).forEach(r=>add(r[a],r[b],isoDate(r[d]),0))}
   else rows.forEach(r=>add(r[0],r[1],isoDate(r[3]),0))}}
 return Object.values(agg)};
const importHTML=()=>`<section class="panel" style="margin-top:12px"><h3>${esc(t("impT"))}</h3><p class="small">${esc(t("impSub"))}</p><p class="small">${esc(t("impHow"))}</p>
 <label class="btn sm" for="impf">${esc(t("impPick"))}</label><input type="file" id="impf" accept=".json,.csv,application/json,text/csv" multiple hidden></section>`;
const impCount=min=>IMP.filter(x=>x.rating||x.plays>=min).filter(x=>!myT()[tkeyOf(x)]).length;
const impDlg=()=>{const r=IMP.filter(x=>x.rating).length;const min=IMP.min||3;openDlg(`<h2 style="margin-top:0">${esc(t("impT"))}</h2><p>${esc(t("impFound")(IMP.length,r))}</p>
 <label class="f" for="impmin">${esc(t("impMin"))}</label><select id="impmin">${[1,3,5,10,20].map(n=>`<option value="${n}" ${n==min?"selected":""}>${n} ${esc(t("impTimes"))}</option>`).join("")}</select>
 <div class="row" style="margin-top:14px"><button class="btn solid" data-act="impGo">${esc(t("impGo")(impCount(min)))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`)};
document.addEventListener("change",async e=>{const el=e.target;
 if(el.id=="impf"&&el.files?.length){IMP=await parseImport([...el.files]);el.value="";if(!IMP.length){toast(t("impNone"));IMP=null;return}IMP.min=3;impDlg()}
 if(el.id=="impmin"&&IMP){IMP.min=+el.value;impDlg()}});

Object.assign(A,{
 retrySearch(){doSearch()},
 feedMore(){loadFeed(true)},
 newList(){listForm(null,"")},
 toList(k){const a=getA(k);if(!a)return;const L=Object.values(S.lists||{}).sort((x,y)=>(y.updated||0)-(x.updated||0));const c=canonOf(a);
  openDlg(`<h2 style="margin-top:0">${esc(t("listAdd"))}</h2>${L.length?`<div class="list">${L.map(l=>{const on=l.items.some(x=>x.id==c.id||tkeyOf(x)==tkeyOf(c));return `<button class="item lpick" data-act="listToggle" data-k="${esc(l.id+"|"+k)}" aria-pressed="${on}" style="grid-template-columns:56px minmax(0,1fr) auto">${stackHTML(l.items)}<div style="text-align:left"><div class="t">${esc(l.title)}</div><div class="small">${esc(t("nItems")(l.items.length))}</div></div><span class="chip ${on?"t":""}">${on?"✓":"＋"}</span></button>`}).join("")}</div>`:""}
  <div class="row" style="margin-top:14px"><button class="btn solid" data-act="newListWith" data-k="${esc(k)}">＋ ${esc(t("newList"))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`)},
 newListWith(k){closeDlg();listForm(null,k)},
 listToggle(k){const [lid,aid]=k.split("|");const L=S.lists?.[lid];const a=getA(aid);if(!L||!a)return;const c=canonOf(a);const i=L.items.findIndex(x=>x.id==c.id||tkeyOf(x)==tkeyOf(c));
  if(i>=0){L.items.splice(i,1);toast(`${t("listRemoved")} «${L.title}»`)}else{L.items.push(listItem(c));toast(`${t("listAdded")} «${L.title}»`)}saveList(L);closeDlg()},
 listMove(k){const [lid,i,d]=k.split("|");const L=S.lists?.[lid];if(!L)return;const a=+i,b=a+ +d;if(b<0||b>=L.items.length)return;[L.items[a],L.items[b]]=[L.items[b],L.items[a]];saveList(L);route()},
 listRm(k){const [lid,i]=k.split("|");const L=S.lists?.[lid];if(!L)return;L.items.splice(+i,1);saveList(L);route()},
 listEdit(k){listForm(S.lists?.[k],"")},
 listDel(k){confirmDlg(t("listDelQ"),"listDelYes",k)},
 listDelYes(k){const L=S.lists?.[k];if(!L)return;delete S.lists[k];if(ME&&SB)SB.from("lists").delete().eq("id",k).then(()=>{},()=>{});else if(L.synced)(S.listDels=S.listDels||[]).push(k);persist();closeDlg();towerMode="lists";location.hash="perfil"},
 listShare(k){const L=S.lists?.[k]||LV[k];shareLink(location.origin+location.pathname+"#lista-"+k,L?.title||"Audita",L?.title||"")},
 async shareRev(k){const a=S.albums[k];if(!a)return;toast(t("makingImg"));try{const blob=await reviewImage(a);const f=new File([blob],`audita-${norm(a.title).slice(0,24)||"resena"}.png`,{type:"image/png"});
  if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:a.title});else{const u=URL.createObjectURL(blob);const l=document.createElement("a");l.href=u;l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}}catch(e){if(e?.name!="AbortError")toast(t("netErr"))}},
 invite(){const u=MYP?.username||S.profile?.user||"";shareLink(location.origin+location.pathname+(u?"?ref="+encodeURIComponent(u):"")+"#amigos","Audita",t("inviteTxt"))},
 obGenre(k){S.prefG=S.prefG||[];const i=S.prefG.indexOf(k);if(i>=0)S.prefG.splice(i,1);else S.prefG.push(k);persist();route()},
 obNext(){obStep=Math.min(3,obStep+1);route();scrollTo(0,0)},
 obRate(k,v){const a=getA(k);if(!a)return;setRating(a,+v);route()},
 obAcc(){S.onb=1;persist()},
 obDone(){S.onb=1;persist();obStep=1;location.hash="hoy"},
 impGo(){const min=IMP.min||3;const mt=myT();let n=0;const now=Date.now();
  for(const x of IMP){if(!(x.rating||x.plays>=min))continue;const k=tkeyOf(x);if(mt[k])continue;const id="x"+hash(k).toString(36);
   S.albums[id]={id,title:x.title,artist:x.artist,year:"",type:"Album",tracks:null,mbid:"",logged:true,listened:x.last||"",rating:x.rating||0,manual:!!x.rating,imported:1,added:now,updated:now};
   if(ME)SY().dirty.push(id);n++;if(n>=3000)break}
  MT=null;persist();if(ME)flush();closeDlg();IMP=null;toast(t("impDone")(n));location.hash="perfil"}});

// Al abrir un disco importado, buscar su ficha en MusicBrainz
addEventListener("hashchange",()=>{if(cur()!="disco")return;const a=S.albums[location.hash.slice(7)];if(a&&a.imported&&!a.mbid&&!a.resolving&&!a.tried){a.tried=1;resolveReco(a)}});
if(!S.onb&&Object.keys(S.albums).length){S.onb=1;persist()}
setTimeout(dedupeDiary,1500);
