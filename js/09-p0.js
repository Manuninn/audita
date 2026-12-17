// ---------- P0 (auditoría): cuentas, moderación, legales, Nuevos ----------
Object.assign(TX.es,{quotaErr:"No se pudo guardar: el almacenamiento del navegador está lleno. Creá una cuenta para no perder tu diario.",
 unsyncedQ:"Hay cambios que todavía no se subieron a la nube. Si cerrás sesión ahora, se pierden. ¿Cerrar igual?",
 delAcc:"Borrar mi cuenta",delAccQ:"Se borra tu cuenta con tu diario, reseñas, comentarios y me gusta. No se puede deshacer. ¿Borrar?",accDeleted:"Tu cuenta fue borrada.",
 report:"Denunciar",reportReview:"Denunciar esta reseña",reportUser:"Denunciar usuario",block:"Bloquear",unblock:"Desbloquear",
 reportT:"Denunciar",reportSub:"Contanos qué pasa. Lo revisamos a mano.",reportPh:"Spam, insultos, contenido inapropiado…",reportSent:"Gracias, recibimos la denuncia.",
 blockQ:"Si lo bloqueás, no vas a ver su actividad y no va a poder comentar ni dar me gusta a tus reseñas. ¿Bloquear?",blocked:"Usuario bloqueado.",unblocked:"Usuario desbloqueado.",
 legalPre:"Al crear una cuenta aceptás los",terms:"Términos",privacy:"Privacidad",legalT:"Legales",
 keepT:"Tu diario vive solo en este navegador.",keepShort:"Creá una cuenta o instalá la app para no perderlo.",keepSub:"En iPhone, Safari puede borrarlo si no abrís Audita durante una semana. Instalala en la pantalla de inicio o creá una cuenta para guardarlo en la nube.",
 keepAcc:"Crear cuenta",keepHow:"Cómo instalar",keepHide:"Ahora no",installT:"Instalar Audita",
 installSteps:["Abrí Audita en Safari.","Tocá el botón Compartir (el cuadrado con la flecha).","Elegí «Agregar a inicio» y confirmá.","Abrila desde el ícono: así no se borran tus datos y podés recibir avisos."],
 newTab:"Nuevos",newTitle:"Lo nuevo",newSub:"Discos salidos en los últimos dos meses. Abrilos, puntualos y mirá qué opina el resto.",seeAll:"Ver todo",
 wkThis:"Esta semana",wkMonth:"Este mes",wkOlder:"Antes",myShows:"Mis shows",noNew:"No pudimos traer los lanzamientos ahora. Probá en un rato."});
Object.assign(TX.en,{quotaErr:"Couldn't save: browser storage is full. Create an account so you don't lose your diary.",
 unsyncedQ:"Some changes haven't been uploaded yet. If you log out now, they'll be lost. Log out anyway?",
 delAcc:"Delete my account",delAccQ:"This deletes your account with your diary, reviews, comments and likes. It can't be undone. Delete?",accDeleted:"Your account was deleted.",
 report:"Report",reportReview:"Report this review",reportUser:"Report user",block:"Block",unblock:"Unblock",
 reportT:"Report",reportSub:"Tell us what's going on. We review it by hand.",reportPh:"Spam, insults, inappropriate content…",reportSent:"Thanks, we got your report.",
 blockQ:"If you block them, you won't see their activity and they won't be able to comment on or like your reviews. Block?",blocked:"User blocked.",unblocked:"User unblocked.",
 legalPre:"By creating an account you accept the",terms:"Terms",privacy:"Privacy",legalT:"Legal",
 keepT:"Your diary lives only in this browser.",keepShort:"Create an account or install the app so you don't lose it.",keepSub:"On iPhone, Safari may erase it if you don't open Audita for a week. Install it on your Home Screen or create an account to back it up.",
 keepAcc:"Sign up",keepHow:"How to install",keepHide:"Not now",installT:"Install Audita",
 installSteps:["Open Audita in Safari.","Tap the Share button (the square with the arrow).","Choose “Add to Home Screen” and confirm.","Open it from the icon: your data stays safe and you can get notifications."],
 newTab:"New",newTitle:"New releases",newSub:"Records released in the last two months. Open them, rate them and see what everyone thinks.",seeAll:"See all",
 wkThis:"This week",wkMonth:"This month",wkOlder:"Earlier",myShows:"My shows",noNew:"We couldn't load new releases right now. Try again in a bit."});

// Redibuja sin pisar lo que el usuario está escribiendo: si hay texto en un campo, espera a que salga de él.
let deferR=false;
const typing=()=>{const ae=document.activeElement;return !!(ae&&ae.matches?.("#app input,#app textarea")&&ae.value)};
const softRoute=()=>{if(typing()){deferR=true;return}route()};
document.addEventListener("focusout",()=>{if(deferR)setTimeout(()=>{if(deferR&&!typing()){deferR=false;route()}},0)});
document.addEventListener("error",e=>{const el=e.target;if(el?.tagName=="IMG"&&el.hasAttribute("data-rm"))el.remove()},true);

// Borra el diario y la sesión de este dispositivo (los datos siguen en la nube) y recarga limpio.
const wipeLocal=msg=>{S.albums={};S.profile=undefined;S.owner=null;S.sync={dirty:[],dels:[],seenC:""};persist();
 try{localStorage.removeItem("audita.auth")}catch(e){}if(msg)sessionStorage.setItem("audita.msg",msg);location.hash="hoy";location.reload()};
try{const m=sessionStorage.getItem("audita.msg");if(m){sessionStorage.removeItem("audita.msg");setTimeout(()=>toast(m),300)}}catch(e){}

// Bloqueos
let BLK=null;const okU=id=>!BLK||!BLK.has(id);
const loadBlocks=async()=>{if(!SB||!ME)return;const {data}=await SB.from("blocks").select("blocked").eq("blocker",ME.id);BLK=new Set((data||[]).map(r=>r.blocked))};

// "No pierdas tu diario"
const keepHTML=dismiss=>`<section class="note keep${dismiss?" compact":""}"><b>${esc(t("keepT"))}</b> ${esc(dismiss?t("keepShort"):t("keepSub"))}<div class="row">
 <a class="btn sm dark" href="#amigos">${esc(t("keepAcc"))}</a>${standalone()?"":`<button class="btn sm" data-act="howInstall">${esc(t("keepHow"))}</button>`}${dismiss?`<button class="linkbtn small" data-act="keepHide">${esc(t("keepHide"))}</button>`:""}</div></section>`;

// Legales
const LEGAL={es:{terminos:[["Qué es Audita","Audita es un diario de discos gratuito y un prototipo en desarrollo. Puede cambiar, fallar o dejar de funcionar sin aviso."],
 ["Tu cuenta","Sos responsable de lo que publicás. Tenés que tener al menos 13 años. Podés borrar tu cuenta cuando quieras desde Ajustes."],
 ["Lo que publicás","Tus reseñas y puntajes son tuyos. Al publicarlos nos permitís mostrarlos dentro de Audita a otros usuarios. No publiques insultos, acoso, spam, datos personales de otros ni contenido ilegal."],
 ["Moderación","Podemos ocultar contenido o cerrar cuentas que no respeten estas reglas. Podés denunciar reseñas, comentarios y usuarios desde la app."],
 ["Datos de terceros","La información de discos viene de MusicBrainz, Cover Art Archive, Wikidata, Wikipedia, Apple y otras fuentes públicas. Las marcas y tapas pertenecen a sus dueños."]],
 privacidad:[["Qué guardamos","Sin cuenta, todo queda en tu dispositivo. Con cuenta guardamos en Supabase tu mail, usuario, nombre, foto, bio, tu diario (discos, puntajes, reseñas, fechas), a quién seguís, comentarios, me gusta, bloqueos, denuncias y, si los activás, los datos técnicos para mandarte avisos."],
 ["Quién lo ve","Si tu perfil es público, los usuarios con cuenta ven tu perfil, los discos que marcaste como escuchados o puntuaste, tus reseñas y tus notas por canción, tus listas públicas y a quién seguís. Si activás el perfil privado, eso solo lo ven las personas que se siguen mutuamente con vos. Tu lista de pendientes no se muestra a nadie, salvo los discos que también puntuaste o marcaste como escuchados. Tu mail nunca se muestra. Si bloqueás a alguien, deja de ver tu actividad y vos la suya."],
 ["Para qué","Solo para que la app funcione: sincronizar tu diario, mostrar la actividad social y mandarte avisos. No vendemos datos ni mostramos publicidad."],
 ["Servicios externos","Las búsquedas y fichas consultan a MusicBrainz, Cover Art Archive, Wikidata, Wikipedia, Discogs y Apple. Si conectás Spotify o ponés tu usuario de ListenBrainz, lo que escuchaste se lee solo desde tu dispositivo. Para los avisos de shows, una tarea automática busca en internet fechas anunciadas usando solo los nombres de los artistas seguidos; tus zonas se guardan en tu perfil para filtrar esos avisos."],
 ["Tus derechos","Podés ver y editar tus datos en la app, descargar una copia completa de tu diario desde Ajustes y borrar tu cuenta con todo su contenido. Según la Ley 25.326 podés pedir acceso, rectificación o supresión escribiendo al responsable de Audita."]]}};
LEGAL.en=LEGAL.es;
const legalV=k=>()=>`<p><a class="bklink" href="#ajustes">‹ ${esc(t("settings"))}</a></p><h1>${esc(t(k=="terminos"?"terms":"privacy"))}</h1>
 ${LEGAL[S.lang=="en"?"en":"es"][k].map(([h,b])=>`<h3>${esc(h)}</h3><p>${esc(b)}</p>`).join("")}<p class="small">Última actualización: 17/12/2026 (v2)</p>`;
V.terminos=legalV("terminos");V.privacidad=legalV("privacidad");

// Pestaña Nuevos: lanzamientos recientes con lo que opina la comunidad
Object.assign(TX.es,{nvWeek:"Tu semana",nvWeekTxt:(a,b)=>`Escuchaste ${a} de los ${b} lanzamientos de esta semana.`,nvWeekDone:"¡Escuchaste todo lo nuevo de la semana!",
 nvAll:"Todo",nvAR:"Argentina",nvMine:"Mis artistas",nvFriends:"Mis amigos",nvBuzz:"Lo que más se está puntuando",nvSoon:"Próximamente de tus artistas",
 nvEmpty:"No hay lanzamientos con este filtro todavía.",nvWant:"Quiero escucharlo",nvInList:"En tu lista",nvRate:"Puntuar",nvYou:"Tu puntaje",
 nvChart:(n,c)=>`#${n} en ${c}`,nvReviews:n=>n==1?"1 reseña":`${n} reseñas`,nvFriendsLn:n=>n==1?"lo escuchó":"lo escucharon",nvNoRatings:"Sin puntajes todavía",
 nvSrc:"Según los rankings de Apple Music (Argentina, EE. UU., México y España) y Wikipedia. Se actualiza 3 veces por día.",nvFollowHint:"Seguí artistas desde su ficha para ver acá sus lanzamientos.",
 ccN:{ar:"Argentina",us:"EE. UU.",mx:"México",es:"España"}});
Object.assign(TX.en,{nvWeek:"Your week",nvWeekTxt:(a,b)=>`You've listened to ${a} of this week's ${b} new records.`,nvWeekDone:"You've heard everything new this week!",
 nvAll:"All",nvAR:"Argentina",nvMine:"My artists",nvFriends:"My friends",nvBuzz:"Most rated right now",nvSoon:"Coming soon from your artists",
 nvEmpty:"No releases with this filter yet.",nvWant:"Want to listen",nvInList:"On your list",nvRate:"Rate",nvYou:"Your rating",
 nvChart:(n,c)=>`#${n} in ${c}`,nvReviews:n=>n==1?"1 review":`${n} reviews`,nvFriendsLn:n=>n==1?"listened":"listened",nvNoRatings:"No ratings yet",
 nvSrc:"Based on Apple Music charts (Argentina, US, Mexico and Spain) and Wikipedia. Updated 3 times a day.",nvFollowHint:"Follow artists from their page to see their releases here.",
 ccN:{ar:"Argentina",us:"the US",mx:"Mexico",es:"Spain"}});
let nvF="all",nvPB=0;let NST=null,nstBusy=false;
const myT=()=>{if(typeof MT!="undefined"&&MT&&Date.now()-MTt<400&&MT.n==Object.keys(S.albums).length)return MT.m;const m={};Object.values(S.albums).forEach(a=>{const k=tkeyOf(a);if(k&&(!m[k]||a.rating||a.logged))m[k]=a});if(typeof MT!="undefined"){MT={m,n:Object.keys(S.albums).length};MTt=Date.now()}return m};
const nvKey=x=>x.key||tkeyOf(x);
const dAgo=d=>(new Date(todayStr())-new Date(d))/864e5;
const nvUnseen=()=>{if(!NR?.items?.length)return 0;const seen=new Set(S.nvSeen||[]);return NR.items.filter(x=>dAgo(x.date)<=7&&!seen.has(nvKey(x))).length};
const nvMarkSeen=()=>{if(!NR?.items?.length)return;const seen=new Set(S.nvSeen||[]);let ch=0;NR.items.forEach(x=>{const k=nvKey(x);if(!seen.has(k)){seen.add(k);ch=1}});if(ch){S.nvSeen=[...seen].slice(-400);persist()}};
const loadNST=async list=>{if(nstBusy||!SB)return;nstBusy=true;try{const tks=[...new Set(list.map(tkeyOf).filter(Boolean))];const {data}=await SB.rpc("album_stats_many",{tks});
 NST={};(data||[]).forEach(r=>NST[r.tkey]=r)}catch(e){NST={}}nstBusy=false;if(cur()=="nuevos")softRoute()};
const statOf=x=>x.n!=null?{avg:+x.avg||0,n:+x.n||0,reviews:+x.reviews||0}:(NST?.[nvKey(x)]?{avg:+NST[nvKey(x)].avg,n:+NST[nvKey(x)].n,reviews:0}:{avg:0,n:0,reviews:0});
const followedNames=()=>new Set(Object.values(S.artists).map(a=>norm(mainArtist(a.name||""))));
const nvFilter=(x,f,fol)=>f=="all"?true:f=="ar"?!!x.charts?.ar:f=="mine"?fol.has(norm(mainArtist(x.artist))):f=="friends"?!!(x.friends||[]).length:(x.genres||[]).includes(f);
const nvCard=x=>{const a=nrAlbum(x);const st=statOf(x);const mine=myT()[nvKey(x)];const ch=Object.entries(x.charts||{}).sort((p,q)=>(p[0]=="ar"?-1:0)-(q[0]=="ar"?-1:0)||p[1]-q[1])[0];
 const fr=(x.friends||[]).filter(okU).map(id=>PC[id]).filter(Boolean);const tp=x.top_review&&okU(x.top_user)?PC[x.top_user]:null;
 return `<article class="nvc"><a class="nvh" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}">${cover(a,250)}<div><div class="t">${esc(x.title)}</div><div class="a">${esc(x.artist)}</div>
  <div class="small">${esc(fmtDate(x.date,{day:"numeric",month:"short"}))}${x.type&&x.type!="Album"?" · "+esc(x.type):""}${ch?` · <span class="nvchart">${esc(t("nvChart")(ch[1],t("ccN")[ch[0]]||ch[0].toUpperCase()))}</span>`:""}</div>
  <div class="small nvst">${st.n?`${roStars(Math.round(st.avg*2)/2)} <b>${fmtNum(st.avg)}</b> · ${esc(t("ratingsN")(st.n))}${st.reviews?` · ${esc(t("nvReviews")(st.reviews))}`:""}`:esc(t("nvNoRatings"))}</div></div></a>
  ${fr.length?`<div class="nvfr">${fr.slice(0,4).map(p=>av(p,"sm")).join("")}<span class="small">${esc(fr.slice(0,2).map(p=>p.name||"@"+p.username).join(", "))}${fr.length>2?` +${fr.length-2}`:""} ${esc(t("nvFriendsLn")(fr.length))}</span></div>`:""}
  ${tp?`<a class="nvrev" href="#resena-${esc(x.top_user)}-${encodeURIComponent(x.top_album)}"><span>“${esc(x.top_review.length>160?x.top_review.slice(0,160)+"…":x.top_review)}”</span><span class="small">@${esc(tp.username||"")} ${roStars(+x.top_rating)}${+x.top_likes?` · ♥ ${x.top_likes}`:""}</span></a>`:""}
  <div class="row nvact">${mine?.rating?`<a class="btn sm" href="#disco-${esc(mine.id)}">${esc(t("nvYou"))} ★ ${fmtNum(mine.rating)}</a>`:`<button class="btn sm solid" data-act="nrOpen" data-k="${esc(a.id)}">★ ${esc(t("nvRate"))}</button>`}
  ${mine?.rating||mine?.logged?"":`<button class="btn sm" data-act="nvWant" data-k="${esc(a.id)}" aria-pressed="${!!mine?.backlog}">${esc(t(mine?.backlog?"nvInList":"nvWant"))}</button>`}</div></article>`};
V.nuevos=()=>{loadNR(10*60e3);if(!NR)return `<h1>${esc(t("newTitle"))}</h1><p class="sub">${esc(t("loading"))}</p>`;
 if(!NR.items.length)return `<h1>${esc(t("newTitle"))}</h1><div class="empty">${nrBusy?esc(t("loading")):esc(t("noNew"))}</div>`;
 const all=NR.items.filter(x=>dAgo(x.date)>=-1);if(NR.src!="db"&&!NST)loadNST(all.map(nrAlbum));setTimeout(()=>{nvMarkSeen();renderTabs("nuevos")},0);
 if(ME&&!nvPB){const need=[...new Set(all.flatMap(x=>[...(x.friends||[]),x.top_user]).filter(id=>id&&!PC[id]))];if(need.length){nvPB=1;getProfiles(need).then(()=>{softRoute()})}}
 const fol=followedNames();const mt=myT();
 // progreso de la semana
 const wk=all.filter(x=>dAgo(x.date)<=7);const heard=wk.filter(x=>{const m=mt[nvKey(x)];return m&&(m.logged||m.rating)}).length;
 const prog=wk.length>=3?`<section class="panel nvweek"><div class="row" style="justify-content:space-between;align-items:baseline"><b>${esc(t("nvWeek"))}</b><span class="small"><b>${heard}</b>/${wk.length}</span></div>
  <div class="nvbar"><i style="width:${Math.round(heard/wk.length*100)}%"></i></div><p class="small" style="margin:6px 0 0">${esc(heard>=wk.length?t("nvWeekDone"):t("nvWeekTxt")(heard,wk.length))}</p></section>`:"";
 // filtros
 const gc={};all.forEach(x=>(x.genres||[]).forEach(g=>gc[g]=(gc[g]||0)+1));const gens=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,6).map(g=>g[0]);
 const chips=[["all",t("nvAll")],...(all.some(x=>x.charts?.ar)?[["ar",t("nvAR")]]:[]),["mine",t("nvMine")],...(ME&&all.some(x=>(x.friends||[]).length)?[["friends",t("nvFriends")]]:[]),...gens.map(g=>[g,g])];
 if(!chips.some(c=>c[0]==nvF))nvF="all";
 const L=all.filter(x=>nvFilter(x,nvF,fol));
 // lo más puntuado
 const buzz=nvF=="all"?all.filter(x=>statOf(x).n>0).sort((a,b)=>statOf(b).n-statOf(a).n||statOf(b).avg-statOf(a).avg).slice(0,12):[];
 const buzzH=buzz.length>=2?`<h2>${esc(t("nvBuzz"))}</h2><div class="hscroll">${buzz.map(x=>{const a=nrAlbum(x);const st=statOf(x);return `<a class="dcell" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}">${cover(a)}<div class="dt">${esc(x.title)}</div><div class="small">${esc(x.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(st.avg)} · ${st.n}</div></a>`}).join("")}</div>`:"";
 // próximamente (artistas seguidos)
 const soon=(nvF=="all"||nvF=="mine")?S.news.filter(n=>n.date>todayStr()).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,10):[];
 soon.forEach(n=>{tmp[n.id]=tmp[n.id]||S.albums[n.id]||{id:n.id,mbid:n.id,title:n.title,artist:n.artist,artistId:n.artistId,year:(n.date||"").slice(0,4),type:n.type,tracks:null}});
 const soonH=soon.length?`<h2>${esc(t("nvSoon"))}</h2><div class="list">${soon.map(n=>`<a class="item" href="#disco-${esc(n.id)}">${cover({id:n.id,mbid:n.id,title:n.title,artist:n.artist},250)}<div><div class="t">${esc(n.title)}</div><div class="a">${esc(n.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">${esc(fmtDate(n.date,{day:"numeric",month:"long"}))}</div></div><span class="chev">›</span></a>`).join("")}</div>`:"";
 const groups=[["wkThis",x=>dAgo(x.date)<=7],["wkMonth",x=>dAgo(x.date)>7&&dAgo(x.date)<=31],["wkOlder",x=>dAgo(x.date)>31]];
 const body=groups.map(([k,f])=>{const xs=L.filter(f).sort((a,b)=>(b.score||0)-(a.score||0)||b.date.localeCompare(a.date));return xs.length?`<h2>${esc(t(k))} <span class="small">${xs.length}</span></h2><div class="nvlist">${xs.slice(0,k=="wkOlder"?20:40).map(nvCard).join("")}</div>`:""}).join("");
 return `<h1>${esc(t("newTitle"))}</h1><p class="sub">${esc(t("newSub"))}</p>${prog}
  <div class="chips nvchips" role="group">${chips.map(([k,l])=>`<button class="chip2" data-act="nvF" data-k="${esc(k)}" aria-pressed="${nvF==k}">${esc(l)}</button>`).join("")}</div>
  ${buzzH}${soonH}${body||`<div class="empty">${esc(t(nvF=="mine"&&!Object.keys(S.artists).length?"nvFollowHint":"nvEmpty"))}</div>`}
  <p class="small" style="margin-top:24px;opacity:.75">${esc(t("nvSrc"))}</p>`};

Object.assign(A,{
 nvF(k){nvF=k;route()},
 nvWant(k){const a=getA(k);if(!a)return;const m=myT()[tkeyOf(a)]||a;m.backlog=!m.backlog;commit(m);if(m.backlog)toast(t("addedBacklog"));route()},
 keepHide(){S.keepHide=Date.now()+7*864e5;persist();route()},
 howInstall(){openDlg(`<h2 style="margin-top:0">${esc(t("installT"))}</h2><ol class="steps">${t("installSteps").map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p><button class="btn solid" data-act="closeDlg">OK</button></p>`)},
 report(k){if(!ME)return;const [u,alb,cid]=k.split("|");openDlg(`<form id="rform" data-u="${esc(u)}" data-a="${esc(alb)}" data-c="${esc(cid)}"><h2 style="margin-top:0">${esc(t("reportT"))}</h2><p class="small">${esc(t("reportSub"))}</p>
  <textarea id="rreason" maxlength="500" placeholder="${esc(t("reportPh"))}" style="min-height:90px"></textarea><div class="row" style="margin-top:12px"><button class="btn solid">${esc(t("send"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)},
 block(k){if(!ME)return;if(BLK?.has(k)){A.blockYes(k);return}confirmDlg(t("blockQ"),"blockYes",k)},
 async blockYes(k){closeDlg();BLK=BLK||new Set();const on=BLK.has(k);
  const {error}=on?await SB.from("blocks").delete().eq("blocker",ME.id).eq("blocked",k):await SB.from("blocks").insert({blocker:ME.id,blocked:k});
  if(error){toast(errMsg(error));return}
  if(on)BLK.delete(k);else{BLK.add(k);if(FOL?.has(k)){FOL.delete(k);await SB.from("follows").delete().eq("follower",ME.id).eq("followee",k)}}
  FEED=null;COMM=null;INBOX&&(INBOX=INBOX.filter(c=>okU(c.user_id)));Object.keys(CREV).forEach(x=>delete CREV[x]);Object.keys(RV).forEach(x=>delete RV[x]);loadFeed();
  toast(t(on?"unblocked":"blocked"));route()}});
document.addEventListener("submit",async e=>{if(e.target.id!="rform")return;e.preventDefault();const f=e.target;
 const {error}=await SB.from("reports").insert({reporter:ME.id,target_user:f.dataset.u||null,album_id:f.dataset.a||"",comment_id:f.dataset.c?+f.dataset.c:null,reason:$("rreason").value.trim().slice(0,500)});
 if(error){toast(errMsg(error));return}closeDlg();toast(t("reportSent"))});
