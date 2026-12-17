// ---------- Cuentas y amigos (Supabase) ----------
Object.assign(TX.es,{signup:"Crear cuenta",login:"Entrar",logout:"Cerrar sesión",email:"Mail",password:"Contraseña",username:"Usuario",
 authSub:"Con una cuenta tus puntajes y reseñas se guardan en la nube, los ves en cualquier dispositivo y tus amigos pueden seguirte y comentarte.",
 checkMail:"Listo. Te mandé un mail para confirmar la cuenta. Tocá el link y después entrá acá con tu mail y contraseña.",
 forgot:"Me olvidé la contraseña",resetSent:"Te mandé un mail para cambiar la contraseña.",newPass:"Nueva contraseña",passChanged:"Contraseña cambiada",
 userTaken:"Ese usuario ya existe. Probá con otro.",userBad:"El usuario lleva de 3 a 24 letras, números, punto o guion bajo.",passShort:"La contraseña necesita al menos 8 caracteres.",
 badLogin:"Mail o contraseña incorrectos.",notConfirmed:"Todavía no confirmaste el mail. Buscá el mensaje de Audita en tu casilla.",netErr:"No pude conectarme. Probá de nuevo en un rato.",
 confirmedOk:"Mail confirmado. Ya podés entrar.",findFriends:"Buscar amigos",findPh:"Nombre o @usuario",noUsers:"No encontré a nadie con ese nombre.",
 activity:"Actividad",noFollows:"Todavía no seguís a nadie. Buscá a tus amigos por su @usuario.",noActivity:"Tus amigos todavía no puntuaron discos.",
 loading:"Cargando…",newComments:"Novedades de tus reseñas",likedYour:"le dio me gusta a tu reseña de",commentedOn:"comentó",comments:"Comentarios",noComments:"Todavía no hay comentarios.",
 commentPh:"Escribí un comentario…",send:"Enviar",delComment:"Borrar",reviewBy:"Reseña de",noReview:"Sin reseña escrita, solo puntaje.",
 followers:"seguidores",followingN:"siguiendo",recent:"Lo último que escuchó",syncing:"Sincronizando…",synced:"Sincronizado",account:"Cuenta",
 accountOn:"Tus discos se guardan en la nube con esta cuenta.",seeComments:"Ver comentarios",noAccountShort:"Creá una cuenta para ver a tus amigos.",
 friendsOff:"No pude cargar la parte de cuentas. Revisá la conexión y volvé a abrir la app.",createdUser:"Tu usuario es",listenedOnShort:"escuchado el",
 reviewGone:"Esta reseña ya no existe.",profileLocked:"Entrá o creá tu cuenta para ver tu perfil, tus discos y tus estadísticas.",you:"vos",saveToo:"Guardar para escuchar"});
Object.assign(TX.en,{signup:"Sign up",login:"Log in",logout:"Log out",email:"Email",password:"Password",username:"Username",
 authSub:"With an account your ratings and reviews live in the cloud, show up on any device, and friends can follow and comment.",
 checkMail:"Done. I sent you an email to confirm the account. Tap the link, then log in here with your email and password.",
 forgot:"Forgot my password",resetSent:"I sent you an email to change your password.",newPass:"New password",passChanged:"Password changed",
 userTaken:"That username is taken. Try another.",userBad:"Usernames are 3 to 24 letters, numbers, dots or underscores.",passShort:"The password needs at least 8 characters.",
 badLogin:"Wrong email or password.",notConfirmed:"You haven't confirmed your email yet. Look for the Audita message in your inbox.",netErr:"Couldn't connect. Try again in a bit.",
 confirmedOk:"Email confirmed. You can log in now.",findFriends:"Find friends",findPh:"Name or @username",noUsers:"Nobody found with that name.",
 activity:"Activity",noFollows:"You don't follow anyone yet. Look your friends up by @username.",noActivity:"Your friends haven't rated any records yet.",
 loading:"Loading…",newComments:"On your reviews",likedYour:"liked your review of",commentedOn:"commented on",comments:"Comments",noComments:"No comments yet.",
 commentPh:"Write a comment…",send:"Send",delComment:"Delete",reviewBy:"Review by",noReview:"No written review, just a rating.",
 followers:"followers",followingN:"following",recent:"Recently listened",syncing:"Syncing…",synced:"Synced",account:"Account",
 accountOn:"Your records are saved to the cloud with this account.",seeComments:"See comments",noAccountShort:"Create an account to see your friends.",
 friendsOff:"Couldn't load accounts. Check your connection and reopen the app.",createdUser:"Your username is",listenedOnShort:"listened",
 reviewGone:"This review no longer exists.",profileLocked:"Log in or sign up to see your profile, records and stats.",you:"you",saveToo:"Save to listen"});

const SB_URL="https://cfrvzrvcmdzgrpekigwx.supabase.co",SB_KEY="sb_publishable_WVt9cQtulV6zgWG669eEsg_Ovw5xQFj";
let SB=null,ME=null,MYP=null,authMsg="",authMode="signup";
let authHash=/access_token=|error_description=|error_code=/.test(location.hash);
try{if(window.supabase)SB=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:"implicit",persistSession:true,autoRefreshToken:true,storageKey:"audita.auth",
 detectSessionInUrl:(u,p)=>!!(p.access_token||p.error_description||p.error_code)}})}catch(e){SB=null}
let authReady=!SB;
const SY=()=>S.sync||(S.sync={dirty:[],dels:[],seenC:""});
const roStars=v=>v?`<span class="rostars" aria-label="${fmtNum(v)} ★">${"★".repeat(Math.floor(v))}${v%1?"½":""}</span>`:"";
const av=(p,cls="")=>`<span class="av ${cls}">${p?.photo?`<img alt="" loading="lazy" decoding="async" src="${esc(p.photo)}">`:`<span>${esc((p?.name||p?.username||"?").charAt(0).toUpperCase())}</span>`}</span>`;
const ago=iso=>{const d=(Date.now()-new Date(iso))/1000;const rtf=new Intl.RelativeTimeFormat(S.lang=="en"?"en":"es",{numeric:"auto"});
 return d<60?rtf.format(0,"second"):d<3600?rtf.format(-Math.round(d/60),"minute"):d<86400?rtf.format(-Math.round(d/3600),"hour"):d<604800?rtf.format(-Math.round(d/86400),"day"):fmtDate(iso.slice(0,10),{day:"numeric",month:"short"})};
const errMsg=e=>{const m=(e?.message||"")+(e?.code||"");return /invalid login/i.test(m)?t("badLogin"):/not confirmed/i.test(m)?t("notConfirmed"):/duplicate|23505|already/i.test(m)?t("userTaken"):/fetch|network/i.test(m)?t("netErr"):(e?.message||t("netErr"))};

// Diario ↔ nube
const SKIP=["info","mbRel","resolving","loading","spBusy","spDone","tracksErr","synced","srv"];
const toRow=a=>{const data={};for(const k in a)if(!SKIP.includes(k))data[k]=a[k];if(a.info?.genres)data.genres=a.info.genres.slice(0,6);
 return {user_id:ME.id,album_id:a.id,tkey:tkeyOf(a),title:a.title||"",artist:a.artist||"",artist_id:a.artistId||"",mbid:a.mbid||"",img:a.img||"",year:String(a.year||""),
  rating:a.rating||0,review:a.review||"",listened:a.listened||null,logged:!!a.logged,fav:!!a.fav,backlog:!!a.backlog,data,updated_at:new Date(a.updated||Date.now()).toISOString()}};
const fromRow=r=>{const d=r.data||{};const a={...d,id:r.album_id,title:r.title,artist:r.artist,artistId:r.artist_id,mbid:r.mbid,img:r.img||d.img||"",year:r.year,rating:+r.rating||0,review:r.review,
 listened:r.listened||"",logged:r.logged,fav:r.fav,backlog:r.backlog,updated:+new Date(r.updated_at)};delete a.genres;return a};
let syncT;
const markDirty=id=>{if(!ME)return;const al=S.albums[id];if(al&&typeof STATS!="undefined")delete STATS[skey(al)];if(!SY().dirty.includes(id))SY().dirty.push(id);clearTimeout(syncT);syncT=setTimeout(flush,1500)};
const flush=async()=>{if(!SB||!ME)return;const ids=[...SY().dirty];if(typeof setSync=="function")setSync(ids.length||SY().dels.length?"syncing":SYNC.st);const snap={};ids.forEach(id=>snap[id]=S.albums[id]?.updated);const rows=ids.map(id=>S.albums[id]).filter(Boolean).map(toRow);
 try{if(rows.length){const {data,error}=await SB.from("logs").upsert(rows,{onConflict:"user_id,album_id"}).select("album_id,updated_at");if(error)throw error;
   (data||[]).forEach(r=>{const a=S.albums[r.album_id];if(a){a.synced=true;a.srv=+new Date(r.updated_at)}})}
  // solo se da por subido lo que no cambió mientras se subía
  SY().dirty=SY().dirty.filter(id=>!ids.includes(id)||(S.albums[id]&&S.albums[id].updated!==snap[id]));
  const dels=[...SY().dels];if(dels.length){const {error}=await SB.from("logs").delete().eq("user_id",ME.id).in("album_id",dels);if(error)throw error;SY().dels=SY().dels.filter(id=>!dels.includes(id))}
  persist();if(typeof setSync=="function")setSync("ok")}catch(e){console.warn("sync",e);if(typeof setSync=="function")setSync(navigator.onLine===false?"offline":"error",e)}};
const pull=async()=>{if(!SB||!ME)return;try{let all=[],from=0;for(;;){const {data,error}=await SB.from("logs").select("*").eq("user_id",ME.id).range(from,from+499);if(error)throw error;all=all.concat(data);if(data.length<500)break;from+=500}
 const remote=new Set(all.map(r=>r.album_id));let ch=0;
 for(const r of all){if(SY().dels.includes(r.album_id))continue;const l=S.albums[r.album_id];const ru=+new Date(r.updated_at);
  const take=()=>{const a=fromRow(r);S.albums[r.album_id]=l?{...l,...a,info:l.info,mbRel:l.mbRel}:a;S.albums[r.album_id].synced=true;S.albums[r.album_id].srv=ru;ch=1};
  if(!l)take();
  else if(SY().dirty.includes(l.id))l.synced=true; // cambio local pendiente: gana el local
  else if(l.synced||l.srv){if(ru!==l.srv)take()} // la nube es la verdad (la hora la pone el servidor)
  else{if(ru>(l.updated||0))take();else{l.synced=true;SY().dirty.push(l.id)}}} // primera vez que se junta un diario local con la cuenta
 for(const id in S.albums){const a=S.albums[id];if(!remote.has(id)){if(a.synced){delete S.albums[id];ch=1}else if(!SY().dirty.includes(id))SY().dirty.push(id)}}
 persist();if(ch&&["perfil","hoy"].includes(cur()))route();flush()}catch(e){console.warn("pull",e)}};
const pushProfile=async()=>{if(!SB||!ME)return;const P=S.profile||{};const row={id:ME.id,name:P.name||"",bio:P.bio||"",photo:P.photo||"",top5:P.top5||[],private:!!P.private,updated_at:new Date(P.updated||Date.now()).toISOString()};
 if(P.user&&/^[a-z0-9_.]{3,24}$/.test(P.user))row.username=P.user;
 const {data,error}=await SB.from("profiles").update(row).eq("id",ME.id).select().maybeSingle();
 if(error){if(/duplicate|23505/.test(error.message+error.code)){toast(t("userTaken"));S.profile.user=MYP?.username||"";persist();if(cur()=="perfil")route()}return}if(data)MYP=data};
const syncProfile=async()=>{const {data}=await SB.from("profiles").select("*").eq("id",ME.id).maybeSingle();if(!data)return;MYP=data;const P=S.profile||{};
 if(!P.updated||+new Date(data.updated_at)>P.updated){S.profile={...P,private:!!data.private,name:data.name||P.name||"",user:data.username,bio:data.bio||P.bio||"",photo:data.photo||P.photo||"",top5:(data.top5||[]).length?data.top5:(P.top5||[]),updated:+new Date(data.updated_at)};persist();
  if(!data.name&&P.name||!data.photo&&P.photo||!data.bio&&P.bio)pushProfile()}else if(P.updated>+new Date(data.updated_at)+1000)pushProfile()};
const onLogin=async session=>{const was=ME?.id;ME=session?.user||null;if(!ME){MYP=null;return}if(was==ME.id)return;
 // si los datos de este teléfono son de otra cuenta, no se suben a esta
 if(S.owner&&S.owner!==ME.id){S.albums={};S.profile=undefined;S.sync={dirty:[],dels:[],seenC:""}}S.owner=ME.id;persist();
 if(cur()=="perfil")route();loadBlocks();pullLists();pushArtists();useRef();syncZones();loadAnn();if(NR?.src=="db"){NR.t=0;loadNR()}
 await syncProfile();await pull();loadFollows();loadInbox();if(["amigos","perfil","ajustes"].includes(cur())||cur()=="resena")route()};

// Amigos: datos
let FOL=null,FEED=null,INBOX=null,UQ="",URES=null,feedBusy=false;
const PC={}; // perfiles por id
const getProfiles=async ids=>{ids=[...new Set(ids)].filter(id=>!PC[id]);if(!ids.length)return;const {data}=await SB.from("profiles").select("id,username,name,photo,bio").in("id",ids);(data||[]).forEach(p=>PC[p.id]=p)};
const loadFollows=async()=>{if(!ME)return;const {data,error}=await SB.from("follows").select("followee").eq("follower",ME.id);if(error)return;FOL=new Set(data.map(r=>r.followee));loadFeed()};
let feedEnd=false;
const loadFeed=async more=>{if(!ME||!FOL||feedBusy)return;feedBusy=true;try{const ids=[...FOL];if(!ids.length){FEED=[];return}
 const before=more&&Array.isArray(FEED)&&FEED.length?FEED[FEED.length-1].updated_at:null;
 const rp=await SB.rpc("feed",{before,lim:30});
 if(!rp.error){const rows=(rp.data||[]).filter(r=>okU(r.user_id));await getProfiles(rows.map(r=>r.user_id));
  rows.forEach(r=>LIKES[r.user_id+"|"+r.album_id]={n:+r.nl||0,mine:!!r.liked});const add=rows.map(r=>({...r,nc:+r.nc||0}));
  FEED=before&&Array.isArray(FEED)?[...FEED,...add]:add;feedEnd=rows.length<30;return}
 const {data,error}=await SB.from("logs").select("user_id,album_id,title,artist,mbid,img,rating,review,listened,fav,logged,updated_at").in("user_id",ids).or("logged.eq.true,rating.gt.0").order("updated_at",{ascending:false}).limit(60);
 if(error)throw error;await getProfiles(data.map(r=>r.user_id));
 const cc={};if(data.length){const {data:cs}=await SB.from("comments").select("owner,album_id").in("owner",[...new Set(data.map(r=>r.user_id))]).limit(2000);(cs||[]).forEach(c=>{const k=c.owner+c.album_id;cc[k]=(cc[k]||0)+1})}
 await loadLikes(data);FEED=data.filter(r=>okU(r.user_id)).map(r=>({...r,nc:cc[r.user_id+r.album_id]||0}))}catch(e){FEED=FEED||"err"}finally{feedBusy=false;if(cur()=="amigos")softRoute()}};
const loadInbox=async()=>{if(!ME)return;const [{data:cm},{data:lk}]=await Promise.all([SB.from("comments").select("id,user_id,owner,album_id,body,created_at").eq("owner",ME.id).neq("user_id",ME.id).order("created_at",{ascending:false}).limit(8),
  SB.from("likes").select("user_id,owner,album_id,created_at").eq("owner",ME.id).neq("user_id",ME.id).order("created_at",{ascending:false}).limit(8)]);
 if(!cm&&!lk)return;const data=[...(cm||[]),...(lk||[]).map(l=>({...l,like:1,body:""}))].filter(c=>okU(c.user_id)).sort((x,y)=>y.created_at.localeCompare(x.created_at)).slice(0,10);await getProfiles(data.map(c=>c.user_id));INBOX=data;const titles=await SB.from("logs").select("album_id,title").eq("user_id",ME.id).in("album_id",[...new Set(data.map(c=>c.album_id))]);
 const tt={};(titles.data||[]).forEach(r=>tt[r.album_id]=r.title);INBOX.forEach(c=>c.title=tt[c.album_id]||"");renderTabs(TABOF(cur()))};
const unseenC=()=>INBOX?INBOX.filter(c=>c.created_at>(SY().seenC||"")).length:0;
let userT;const findUsers=q=>{UQ=q;clearTimeout(userT);if(!q.trim()){URES=null;$("ures")&&($("ures").innerHTML="");return}
 userT=setTimeout(async()=>{const s=q.trim().replace(/^@/,"").replace(/[%,()]/g,"");const {data}=await SB.from("profiles").select("id,username,name,photo").or(`username.ilike.%${s}%,name.ilike.%${s}%`).neq("id",ME.id).limit(12);
  URES=(data||[]).filter(p=>okU(p.id));(data||[]).forEach(p=>PC[p.id]={...PC[p.id],...p});if($("ures"))$("ures").innerHTML=usersHTML()},300)};
const folBtn=id=>`<button class="btn sm ${FOL?.has(id)?"":"dark"}" data-act="ufollow" data-k="${esc(id)}">${esc(FOL?.has(id)?t("following"):t("follow"))}</button>`;
const usersHTML=()=>URES==null?"":URES.length?`<div class="list">${URES.map(p=>`<div class="item" style="grid-template-columns:44px minmax(0,1fr) auto"><a href="#usuario-${esc(p.username)}">${av(p)}</a><a href="#usuario-${esc(p.username)}" style="color:inherit;text-decoration:none"><div class="t">${esc(p.name||p.username)}</div><div class="a">@${esc(p.username)}</div></a>${folBtn(p.id)}</div>`).join("")}</div>`:`<p class="small">${esc(t("noUsers"))}</p>`;
const feedCard=r=>{const p=PC[r.user_id]||{};const a={title:r.title,artist:r.artist,img:r.img,mbid:r.mbid};const href=`#resena-${r.user_id}-${encodeURIComponent(r.album_id)}`;
 return `<a class="fcard" href="${href}"><div class="fwho">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b><span class="small">@${esc(p.username||"")} · ${esc(ago(r.updated_at))}</span></div>
 <div class="fbody">${cover(a,250)}<div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div><div>${roStars(+r.rating)}${r.fav?' <span class="fheart">♥</span>':""}</div>
 ${r.review?`<p class="fexc">${esc(r.review.length>220?r.review.slice(0,220)+"…":r.review)}</p>`:""}<div class="row" style="gap:12px">${likeBtn(r.user_id,r.album_id)}<span class="small">💬 ${r.nc}</span></div></div></div></a>`};

// Vistas
const authHTML=()=>`<section class="panel"><div class="seg" style="margin-top:0">${["signup","login"].map(k=>`<button data-act="amode" data-k="${k}" aria-pressed="${authMode==k}">${esc(t(k))}</button>`).join("")}</div>
 <p class="small">${esc(t("authSub"))}</p><p class="small">${esc(t("legalPre"))} <a href="#terminos">${esc(t("terms"))}</a> · <a href="#privacidad">${esc(t("privacy"))}</a></p>${authMsg?`<div class="note">${esc(authMsg)}</div>`:""}
 <form id="aform">${authMode=="signup"?`<label class="f" for="au">${esc(t("username"))}</label><input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" required value="${esc(S.profile?.user||"")}" placeholder="manu">`:""}
 <label class="f" for="ae">${esc(t("email"))}</label><input id="ae" type="email" autocomplete="email" required>
 <label class="f" for="ap">${esc(t("password"))}</label><input id="ap" type="password" autocomplete="${authMode=="signup"?"new-password":"current-password"}" minlength="8" required>
 <p class="row" style="margin-top:14px"><button class="btn solid">${esc(t(authMode))}</button>${authMode=="login"?`<button type="button" class="linkbtn" data-act="forgot">${esc(t("forgot"))}</button>`:""}</p></form></section>`;
V.amigos=()=>{if(authHash)return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("loading"))}</p>`;
 if(!SB)return `<h1>${esc(t("friends"))}</h1><div class="empty">${esc(t("friendsOff"))}</div>`;
 if(!ME)return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("friendsSub"))}</p>${authHTML()}`;
 if(!FOL)loadFollows();const nC=unseenC();const tab=amTab||(FOL&&!FOL.size?"comm":"friends");
 const inbox=INBOX&&INBOX.length?`<h2>${esc(t("newComments"))}${nC?` <span class="chip t">${nC}</span>`:""}</h2><div class="list">${INBOX.slice(0,5).map(c=>{const p=PC[c.user_id]||{};
  return `<a class="item" style="grid-template-columns:44px minmax(0,1fr)" href="#resena-${ME.id}-${encodeURIComponent(c.album_id)}">${av(p)}<div><div class="small"><b>@${esc(p.username||"")}</b> ${esc(t(c.like?"likedYour":"commentedOn"))} <b>${esc(c.title)}</b> · ${esc(ago(c.created_at))}</div>${c.body?`<div class="fexc">${esc(c.body.slice(0,140))}</div>`:""}</div></a>`}).join("")}</div>`:"";
 if(nC){SY().seenC=INBOX[0].created_at;persist();setTimeout(()=>renderTabs("amigos"),0)}
 return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("friendsSub"))}</p>
 <form id="uform" role="search"><input id="uq" type="search" autocomplete="off" autocapitalize="none" placeholder="${esc(t("findPh"))}" aria-label="${esc(t("findFriends"))}" value="${esc(UQ)}"></form><div id="ures">${usersHTML()}</div><p class="row" style="margin-top:10px"><button class="btn sm" data-act="invite">✉ ${esc(t("invite"))}</button></p>
 ${inbox}<div class="seg" style="margin-top:18px">${["friends","comm"].map(k=>`<button data-act="amtab" data-k="${k}" aria-pressed="${tab==k}">${esc(t(k=="friends"?"friends":"community"))}</button>`).join("")}</div>
 ${tab=="comm"?commHTML():FEED==null?`<p class="sub">${esc(t("loading"))}</p>`:FEED=="err"?`<div class="empty">${esc(t("netErr"))}</div>`:!FOL?.size?`<div class="empty">${esc(t("noFollows"))}</div>${suggHTML()}`:!FEED.length?`<div class="empty">${esc(t("noActivity"))}</div>`:`<div class="feed">${FEED.map(feedCard).join("")}</div>${feedEnd?"":`<p style="text-align:center"><button class="btn sm" data-act="feedMore">${esc(t("loadMore"))}</button></p>`}`}`};

const UV={};
V.usuario=u=>{u=decodeURIComponent(u);if(!SB||!ME)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noAccountShort"))}</div>`;
 const d=UV[u];if(!d){UV[u]="busy";(async()=>{const {data:p}=await SB.from("profiles").select("*").eq("username",u).maybeSingle();if(!p){UV[u]={none:1};route();return}PC[p.id]=p;
  const [l,f1,f2]=await Promise.all([SB.from("logs").select("album_id,title,artist,mbid,img,rating,review,listened,fav,logged,backlog,updated_at").eq("user_id",p.id).order("updated_at",{ascending:false}).limit(500),
   SB.from("follows").select("follower",{count:"exact",head:true}).eq("followee",p.id),SB.from("follows").select("followee",{count:"exact",head:true}).eq("follower",p.id)]);
  UV[u]={p,logs:l.data||[],fr:f1.count||0,fg:f2.count||0};if(cur()=="usuario")route()})()}
 if(!d||d=="busy")return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><p class="sub">${esc(t("loading"))}</p>`;
 if(d.none)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noUsers"))}</div>`;
 const {p,logs}=d;const L=logs.filter(r=>r.logged||+r.rating>0).sort((a,b)=>(b.listened||"").localeCompare(a.listened||"")||b.updated_at.localeCompare(a.updated_at));
 const byId={};logs.forEach(r=>byId[r.album_id]=r);const top=(p.top5||[]).map(id=>byId[id]).filter(Boolean);const rated=L.filter(r=>+r.rating);const avg=rated.length?rated.reduce((s,r)=>s+ +r.rating,0)/rated.length:0;
 const cell=r=>`<a href="#resena-${p.id}-${encodeURIComponent(r.album_id)}" class="dcell">${cover({title:r.title,artist:r.artist,img:r.img,mbid:r.mbid})}${+r.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(+r.rating)}</div>`:""}</a>`;
 const me=p.id==ME.id;
 return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><section class="phead"><span class="pav" style="cursor:default">${p.photo?`<img alt="" loading="lazy" decoding="async" src="${esc(p.photo)}">`:`<span>${esc((p.name||p.username).charAt(0))}</span>`}</span>
 <div><h1>${esc(p.name||p.username)}</h1><div class="handle">@${esc(p.username)}</div></div>${me?"":folBtn(p.id)}</section>${p.bio?`<p class="pbio">${esc(p.bio)}</p>`:""}
 <div class="stats four"><div><b>${L.length}</b><span>${esc(t("listened").toLowerCase())}</span></div><div><b>${avg?fmtNum(Math.round(avg*10)/10):"–"}</b><span>${esc(t("avgLbl"))}</span></div>
 <div><b>${d.fr}</b><span>${esc(t("followers"))}</span></div><div><b>${d.fg}</b><span>${esc(t("followingN"))}</span></div></div>
 ${top.length?`<h2>${esc(t(me?"top5":"top5o"))}</h2><div class="shelf">${top.map(cell).join("")}</div>`:""}
 <h2>${esc(t("recent"))}</h2>${L.length?`<div class="shelf wrap">${L.slice(0,40).map(cell).join("")}</div>`:`<div class="empty">${esc(t("noActivity"))}</div>`}
 ${d.lists===undefined?(d.lists=null,SB.from("lists").select("id,title,description,items,public,user_id").eq("user_id",p.id).order("updated_at",{ascending:false}).then(({data})=>{d.lists=(data||[]).map(r=>({id:r.id,title:r.title,desc:r.description,items:r.items||[],pub:r.public,uid:r.user_id}));d.lists.forEach(l=>LV[l.id]=l);if(cur()=="usuario")route()}),""):d.lists?.length?`<h2>${esc(t("lists"))}</h2><div class="lgrid">${d.lists.map(l=>listCard(l,"#lista-"+l.id)).join("")}</div>`:""}
 ${me?"":`<p class="row small modrow"><button class="linkbtn small" data-act="report" data-k="${esc(p.id+"||")}">${esc(t("reportUser"))}</button><button class="linkbtn small" data-act="block" data-k="${esc(p.id)}">${esc(t(BLK?.has(p.id)?"unblock":"block"))}</button></p>`}`};

const RV={};
V.resena=k=>{const uidR=k.slice(0,36),alb=decodeURIComponent(k.slice(37));const key=uidR+"|"+alb;
 if(!SB||!ME)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noAccountShort"))}</div>`;
 const d=RV[key];if(!d||d.stale){if(d!="busy"){RV[key]=d&&d.stale?{...d,stale:0}:"busy";loadReview(uidR,alb,key)}}
 const x=RV[key];if(x=="busy")return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><p class="sub">${esc(t("loading"))}</p>`;
 if(x.none)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("reviewGone"))}</div>`;
 const {r,cs}=x;const p=PC[uidR]||{};const a={title:r.title,artist:r.artist,img:r.img,mbid:r.mbid};const mine=uidR==ME.id;const tr=(r.data?.tracks||[]).filter(q=>q.r||q.note);
 return `<p><a class="bklink" href="${mine?"#disco-"+esc(alb):"#amigos"}">‹ ${esc(mine?r.title:t("friends"))}</a></p>
 <section class="rhead">${cover(a,500)}<div><div class="small">${esc(t("reviewBy"))}</div><a class="fwho" href="#usuario-${esc(p.username||"")}">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b></a>
 <h1>${esc(r.title)}</h1><div class="a">${esc(r.artist)}${r.year?" · "+esc(r.year):""}</div><div style="margin-top:6px">${roStars(+r.rating)} ${r.fav?'<span class="fheart">♥</span>':""}</div>
 ${r.listened?`<div class="small">${esc(t("listenedOnShort"))} ${esc(fmtDate(r.listened))}</div>`:""}</div></section>
 ${r.review?`<div class="rtext">${esc(r.review).replace(/\n/g,"<br>")}</div>`:`<p class="small">${esc(t("noReview"))}</p>`}
 ${tr.length?`<details class="panel"><summary><b>${esc(t("tracks"))}</b> · ${tr.length}</summary>${tr.map(x=>`<div class="track"><span class="n">${esc(x.n||"")}</span><span>${esc(x.title)}</span>${roStars(x.r)}${x.note?`<div class="tmeta">${esc(x.note)}</div>`:""}</div>`).join("")}</details>`:""}
 <p class="row">${mine?"":`<button class="btn sm" data-act="rsave" data-k="${esc(key)}">${S.albums[alb]?.backlog?esc(t("saved")):esc(t("saveToo"))}</button>`}${r.mbid||r.data?.spid?`<a class="btn sm" href="${esc(listenURL(r.artist,r.title,r.data?.spid))}" target="_blank" rel="noopener">${esc(t("listen"))} ↗</a>`:""}</p>
 <div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(t("comments"))} · ${cs.length}</h2>${likeBtn(r.user_id,r.album_id)}</div>
 ${cs.length?`<div class="list">${cs.map(c=>{const q=PC[c.user_id]||{};return `<div class="cmt">${av(q,"sm")}<div><div class="small"><a href="#usuario-${esc(q.username||"")}"><b>@${esc(q.username||"")}</b></a> · ${esc(ago(c.created_at))}</div><div>${esc(c.body).replace(/\n/g,"<br>")}</div></div>
  ${c.user_id==ME.id||mine?`<button class="linkbtn small" data-act="delC" data-k="${esc(key+"|"+c.id)}">${esc(t("delComment"))}</button>`:""}${c.user_id!=ME.id?`<button class="linkbtn small" data-act="report" data-k="${esc(c.user_id+"|"+alb+"|"+c.id)}">${esc(t("report"))}</button>`:""}</div>`}).join("")}</div>`:`<p class="small">${esc(t("noComments"))}</p>`}
 ${mine?"":`<p class="small modrow"><button class="linkbtn small" data-act="report" data-k="${esc(uidR+"|"+alb+"|")}">${esc(t("reportReview"))}</button></p>`}
 <form id="cform" data-k="${esc(key)}"><textarea id="cbody" maxlength="2000" required placeholder="${esc(t("commentPh"))}" style="min-height:70px"></textarea><p><button class="btn solid sm">${esc(t("send"))}</button></p></form>`};
const loadReview=async(u,alb,key)=>{try{const [{data:r},{data:cs}]=await Promise.all([SB.from("logs").select("*").eq("user_id",u).eq("album_id",alb).maybeSingle(),
 SB.from("comments").select("*").eq("owner",u).eq("album_id",alb).order("created_at")]);
 if(!r){RV[key]={none:1}}else{const cc=(cs||[]).filter(c=>okU(c.user_id));await getProfiles([u,...cc.map(c=>c.user_id)]);await loadLikes([r]);RV[key]={r,cs:cc}}}catch(e){RV[key]={none:1}}if(cur()=="resena")route()};
const TABOF=c=>c=="disco"||c=="artista"||c=="top"||c=="artistas"||c=="anio"||c=="shows"||c=="terminos"||c=="privacidad"||c=="lista"||c=="bienvenida"?"perfil":c=="genero"?"buscar":c=="usuario"||c=="resena"?"amigos":c;

const accountHTML=()=>!SB?"":ME?`<section class="panel"><h3>${esc(t("account"))}</h3><p class="small">${esc(t("accountOn"))}</p><p><b>@${esc(MYP?.username||S.profile?.user||"")}</b> · ${esc(ME.email||"")}</p>${syncHTML()}
 <p class="row"><a class="btn sm" href="#usuario-${esc(MYP?.username||"")}">${esc(t("profile"))} ›</a><button class="btn sm" data-act="logout">${esc(t("logout"))}</button></p><p class="row" style="gap:14px"><button class="linkbtn small" data-act="delAcc">${esc(t("delAcc"))}</button><a class="small" href="#terminos">${esc(t("terms"))}</a><a class="small" href="#privacidad">${esc(t("privacy"))}</a></p></section>`
 :`<section class="panel"><h3>${esc(t("account"))}</h3><p class="small">${esc(t("authSub"))}</p><p><a class="btn sm dark" href="#amigos">${esc(t("signup"))} ›</a></p></section>`;

Object.assign(A,{
 amode(k){authMode=k;authMsg="";route()},
 async forgot(){const e=$("ae")?.value.trim();if(!e){$("ae")?.focus();return}const {error}=await SB.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});authMsg=error?errMsg(error):t("resetSent");route()},
 async logout(){await flush();if(SY().dirty.length||SY().dels.length){confirmDlg(t("unsyncedQ"),"logoutYes","");return}A.logoutYes()},
 async logoutYes(){closeDlg();try{await SB.auth.signOut()}catch(e){}wipeLocal()},
 delAcc(){confirmDlg(t("delAccQ"),"delAccYes","")},
 async delAccYes(){closeDlg();const {error}=await SB.rpc("delete_my_account");if(error){toast(errMsg(error));return}try{await SB.auth.signOut({scope:"local"})}catch(e){}wipeLocal(t("accDeleted"))},
 async ufollow(k){if(!ME)return;const on=FOL?.has(k);if(on){FOL.delete(k);await SB.from("follows").delete().eq("follower",ME.id).eq("followee",k)}else{FOL.add(k);await SB.from("follows").insert({follower:ME.id,followee:k});const p=PC[k];if(p)toast(`${t("followedT")} @${p.username}`)}
  Object.keys(UV).forEach(u=>{if(UV[u]?.p?.id==k)UV[u].fr+=on?-1:1});if($("ures"))$("ures").innerHTML=usersHTML();FEED=null;loadFeed();route()},
 rsave(k){const x=RV[k];if(!x?.r)return;const r=x.r;const id=r.album_id;const a=S.albums[id]||{id,title:r.title,artist:r.artist,artistId:r.artist_id,mbid:r.mbid,img:r.img,year:r.year,type:r.data?.type,spid:r.data?.spid};
  a.backlog=!a.backlog;commit(a);if(a.backlog)toast(t("addedBacklog"));route()},
 async delC(k){const [u,alb,id]=k.split("|");const {error}=await SB.from("comments").delete().eq("id",+id);if(error){toast(errMsg(error));return}const x=RV[u+"|"+alb];if(x?.cs)x.cs=x.cs.filter(c=>c.id!=+id);route()}});

document.addEventListener("submit",async e=>{const f=e.target;
 if(f.id=="aform"){e.preventDefault();const email=$("ae").value.trim(),pw=$("ap").value;authMsg="";
  if(pw.length<8){authMsg=t("passShort");route();return}
  if(authMode=="signup"){const u=$("au").value.trim().replace(/^@/,"").toLowerCase();if(!/^[a-z0-9_.]{3,24}$/.test(u)){authMsg=t("userBad");route();return}
   const {data:ex}=await SB.from("profiles").select("id").eq("username",u).maybeSingle();if(ex){authMsg=t("userTaken");route();return}
   const {data,error}=await SB.auth.signUp({email,password:pw,options:{data:{username:u,name:S.profile?.name||""},emailRedirectTo:location.origin+location.pathname}});
   if(error){authMsg=errMsg(error);route();return}S.profile={...(S.profile||{}),user:u};persist();if(data.session)return;authMsg=t("checkMail");authMode="login";route()}
  else{const {error}=await SB.auth.signInWithPassword({email,password:pw});if(error){authMsg=errMsg(error);route()}}}
 if(f.id=="uform"){e.preventDefault();$("uq").blur()}
 if(f.id=="cform"){e.preventDefault();const key=f.dataset.k;const [u,alb]=key.split("|");const body=$("cbody").value.trim();if(!body)return;
  const {data,error}=await SB.from("comments").insert({user_id:ME.id,owner:u,album_id:alb,body}).select().single();if(error){toast(errMsg(error));return}
  await getProfiles([ME.id]);RV[key].cs.push(data);route();scrollTo(0,document.body.scrollHeight)}
 if(f.id=="npform"){e.preventDefault();const pw=$("np").value;if(pw.length<8){toast(t("passShort"));return}const {error}=await SB.auth.updateUser({password:pw});if(error){toast(errMsg(error));return}closeDlg();toast(t("passChanged"))}});
document.addEventListener("input",e=>{if(e.target.id=="uq"&&ME)findUsers(e.target.value)});

// (el arranque de la sesión está en 12-inicio.js, cuando ya cargaron todos los módulos)
setInterval(()=>{if(ME&&document.visibilityState=="visible"){loadInbox();if(cur()=="amigos"&&!feedBusy){loadFeed()}}},120000);
