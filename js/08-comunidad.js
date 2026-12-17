// ---------- Comunidad: promedio del público, reseñas, me gusta, tendencias ----------
Object.assign(TX.es,{pubTitle:"El público",pubNone:"Nadie lo puntuó todavía en Audita. Podés ser el primero.",ratingsN:n=>n==1?"1 puntaje":`${n} puntajes`,
 listenersN:n=>n==1?"1 persona lo escuchó":`${n} personas lo escucharon`,commReviews:"Reseñas de la comunidad",noCommReviews:"Todavía nadie escribió una reseña de este disco.",
 loginToRead:"Entrá a tu cuenta para leer las reseñas de otros.",like:"Me gusta",community:"Comunidad",trendingT:"Lo más escuchado esta semana",trendingM:"Lo más escuchado del mes",
 popularT:"Reseñas populares",noTrending:"Todavía no hay actividad suficiente. Cuando más gente puntúe discos, acá vas a ver lo que se está escuchando.",friendTag:"amigo",yourAvg:"Vos"});
Object.assign(TX.en,{pubTitle:"Everyone",pubNone:"Nobody on Audita has rated it yet. Be the first.",ratingsN:n=>n==1?"1 rating":`${n} ratings`,
 listenersN:n=>n==1?"1 person listened":`${n} people listened`,commReviews:"Community reviews",noCommReviews:"Nobody has reviewed this record yet.",
 loginToRead:"Log in to read other people's reviews.",like:"Like",community:"Community",trendingT:"Most listened this week",trendingM:"Most listened this month",
 popularT:"Popular reviews",noTrending:"Not enough activity yet. As more people rate records, you'll see what's being played here.",friendTag:"friend",yourAvg:"You"});
const tkeyOf=a=>{const k=norm(mainArtist(a.artist||""))+"|"+norm(cleanTitle(a.title||""));return k.length>2?k:""};
const STATS={},CREV={},LIKES={};
const skey=a=>(a.mbid||"")+"#"+tkeyOf(a);
const loadStats=async a=>{const k=skey(a);if(STATS[k])return;STATS[k]="busy";
 try{const {data,error}=await SB.rpc("album_stats",{mb:a.mbid||"",tk:tkeyOf(a)});if(error)throw error;STATS[k]=data||{n:0}}catch(e){STATS[k]={err:1}}
 if(ME&&!CREV[k])await loadCRev(a);paintPub(a)};
const loadCRev=async a=>{const k=skey(a);CREV[k]="busy";try{const tk=tkeyOf(a);const ors=[a.mbid?`mbid.eq.${a.mbid}`:"",tk?`tkey.eq."${tk}"`:""].filter(Boolean).join(",");
 const {data,error}=await SB.from("logs").select("user_id,album_id,rating,review,updated_at,fav").or(ors).neq("review","").neq("user_id",ME.id).order("updated_at",{ascending:false}).limit(30);if(error)throw error;
 const ok=data.filter(r=>okU(r.user_id));await getProfiles(ok.map(r=>r.user_id));await loadLikes(ok);CREV[k]=ok}catch(e){CREV[k]=[]}};
const loadLikes=async rows=>{if(!rows.length||!ME)return;const owners=[...new Set(rows.map(r=>r.user_id))],ids=[...new Set(rows.map(r=>r.album_id))];
 const {data}=await SB.from("likes").select("user_id,owner,album_id").in("owner",owners).in("album_id",ids).limit(5000);
 rows.forEach(r=>LIKES[r.user_id+"|"+r.album_id]={n:0,mine:false});(data||[]).forEach(l=>{const x=LIKES[l.owner+"|"+l.album_id];if(x){x.n++;if(l.user_id==ME.id)x.mine=true}})};
const likeBtn=(owner,alb)=>{const k=owner+"|"+alb;const x=LIKES[k]||{n:0};const mine=owner==ME?.id;
 return `<button class="likeb" data-act="${mine?"":"like"}" data-k="${esc(k)}" aria-pressed="${!!x.mine}" ${mine?"disabled":""} aria-label="${esc(t("like"))}"><span aria-hidden="true">${x.mine?"♥":"♡"}</span> ${x.n||0}</button>`};
const pubBars=d=>{const mx=Math.max(1,...d);return `<div class="pbars" aria-hidden="true">${d.map(c=>`<i style="height:${Math.max(3,c/mx*100)}%"></i>`).join("")}</div>`};
const pubInner=a=>{if(!SB)return "";const k=skey(a);const st=STATS[k];
 if(!st||st=="busy")return `<p class="small">${esc(t("loading"))}</p>`;if(st.err)return `<p class="small">${esc(t("netErr"))}</p>`;
 const head=st.n?`<div class="pubhead"><div><b class="pubavg">${fmtNum(+st.avg)}</b>${roStars(Math.round(+st.avg*2)/2)}<div class="small">${esc(t("ratingsN")(st.n))}${st.listeners?` · ${esc(t("listenersN")(st.listeners))}`:""}</div></div>${pubBars((st.dist||[]).map(Number))}</div>`
  :`<p class="small">${esc(t("pubNone"))}</p>`;
 let rv="";if(!ME)rv=st.reviews?`<p class="small"><a class="linkbtn" href="#amigos">${esc(t("loginToRead"))}</a></p>`:"";
 else{const L=CREV[k];if(!L||L=="busy")rv=`<p class="small">${esc(t("loading"))}</p>`;
  else{const sorted=[...L].sort((x,y)=>(FOL?.has(y.user_id)?1:0)-(FOL?.has(x.user_id)?1:0)||(LIKES[y.user_id+"|"+y.album_id]?.n||0)-(LIKES[x.user_id+"|"+x.album_id]?.n||0));
   rv=`<h3 class="mini-h">${esc(t("commReviews"))}${L.length?` · ${L.length}`:""}</h3>`+(sorted.length?sorted.slice(0,8).map(r=>{const p=PC[r.user_id]||{};
    return `<div class="crev"><a class="fwho" href="#usuario-${esc(p.username||"")}">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b>${FOL?.has(r.user_id)?`<span class="chip2" style="padding:1px 8px;min-height:0">${esc(t("friendTag"))}</span>`:""}<span class="small">${roStars(+r.rating)}</span></a>
     <a class="crevt" href="#resena-${esc(r.user_id)}-${encodeURIComponent(r.album_id)}">${esc(r.review.length>260?r.review.slice(0,260)+"…":r.review)}</a><div class="row" style="gap:12px">${likeBtn(r.user_id,r.album_id)}<a class="linkbtn small" href="#resena-${esc(r.user_id)}-${encodeURIComponent(r.album_id)}">💬 ${esc(t("comments"))}</a><span class="small">${esc(ago(r.updated_at))}</span></div></div>`}).join(""):`<p class="small">${esc(t("noCommReviews"))}</p>`)}}
 return head+rv};
const communityHTML=a=>{if(!SB||!a.title)return "";const k=skey(a);if(!STATS[k])setTimeout(()=>loadStats(a),0);else if(ME&&!CREV[k]&&STATS[k]!="busy")setTimeout(async()=>{await loadCRev(a);paintPub(a)},0);
 return `<section class="panel pub"><h3>${esc(t("pubTitle"))}</h3><div id="pub">${pubInner(a)}</div></section>`};
const pubMini=a=>{if(!SB)return "";const st=STATS[skey(a)];if(!st||st=="busy"||st.err||!st.n)return "";
 return `<button class="pubmini" data-act="toPub">${roStars(Math.round(+st.avg*2)/2)} <b>${fmtNum(+st.avg)}</b> · ${esc(t("ratingsN")(st.n))}</button>`};
const paintPub=a=>{if(!(cur()=="disco"&&location.hash.slice(7)==a.id))return;const el=$("pub");if(el)el.innerHTML=pubInner(a);const m=$("pubmini");if(m)m.innerHTML=pubMini(a)};
const exploreHTML=()=>`<h2>${esc(t("explore"))}</h2><div class="row" style="gap:8px">${FEATURED.slice(0,14).map(gchip).join("")}</div>
 <p class="row" style="margin-top:14px"><a class="btn sm dark" href="#top">${esc(t("exploreTop"))} ›</a></p>${nrHTML()}`;
Object.assign(A,{toPub(){$("pub")?.closest("section")?.scrollIntoView({behavior:"smooth",block:"start"})}});
Object.assign(TX.es,{explore:"Explorar"});Object.assign(TX.en,{explore:"Explore"});

// Amigos → pestaña Comunidad
let amTab=null,COMM=null,commBusy=false;
const loadComm=async()=>{if(commBusy)return;commBusy=true;try{let {data:tr}=await SB.rpc("trending",{days:7,lim:20});let month=false;
  if(!tr||tr.length<4){const r2=await SB.rpc("trending",{days:30,lim:20});tr=r2.data||tr||[];month=true}
  const {data:pr}=await SB.rpc("popular_reviews",{days:30,lim:20});await getProfiles((pr||[]).map(r=>r.user_id));
  (pr||[]).forEach(r=>{LIKES[r.user_id+"|"+r.album_id]=LIKES[r.user_id+"|"+r.album_id]||{n:+r.likes,mine:false}});await loadLikes(pr||[]);
  COMM={tr:tr||[],pr:(pr||[]).filter(r=>okU(r.user_id)),month}}catch(e){COMM={err:1}}commBusy=false;if(cur()=="amigos")softRoute()};
const trAlbum=x=>{const id=x.mbid||("c"+hash(x.tkey).toString(36));if(!S.albums[id]&&!tmp[id])tmp[id]={id,mbid:x.mbid||"",title:x.title,artist:x.artist,img:x.img||"",year:x.year||"",type:"Album",tracks:null};return S.albums[id]||tmp[id]};
const commHTML=()=>{if(!COMM){loadComm();return `<p class="sub">${esc(t("loading"))}</p>`}if(COMM.err)return `<div class="empty">${esc(t("netErr"))}</div>`;
 const tr=COMM.tr.map(trAlbum);
 return `${nrHTML()}<h2>${esc(t(COMM.month?"trendingM":"trendingT"))}</h2>${tr.length?`<div class="hscroll">${tr.map((a,i)=>{const x=COMM.tr[i];return `<a class="dcell" href="#disco-${esc(a.id)}">${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small">${esc(a.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">${x.avg?"★ "+fmtNum(+x.avg)+" · ":""}${x.n} ${esc(t("listensN"))}</div></a>`}).join("")}</div>`:`<div class="empty">${esc(t("noTrending"))}</div>`}
 <h2>${esc(t("popularT"))}</h2>${COMM.pr.length?`<div class="feed">${COMM.pr.map(r=>feedCard({...r,nc:+r.comments})).join("")}</div>`:`<div class="empty">${esc(t("noTrending"))}</div>`}`};
Object.assign(A,{
 amtab(k){amTab=k;route()},
 async like(k){if(!ME)return;const [o,alb]=k.split("|");const x=LIKES[k]=LIKES[k]||{n:0,mine:false};x.mine=!x.mine;x.n+=x.mine?1:-1;
  document.querySelectorAll(`.likeb[data-k="${CSS.escape(k)}"]`).forEach(b=>b.outerHTML=likeBtn(o,alb));
  const {error}=x.mine?await SB.from("likes").insert({user_id:ME.id,owner:o,album_id:alb}):await SB.from("likes").delete().eq("user_id",ME.id).eq("owner",o).eq("album_id",alb);
  if(error&&!/duplicate|23505/.test(error.message+error.code)){x.mine=!x.mine;x.n+=x.mine?1:-1;toast(errMsg(error));document.querySelectorAll(`.likeb[data-k="${CSS.escape(k)}"]`).forEach(b=>b.outerHTML=likeBtn(o,alb))}}});

// Lanzamientos recientes (Wikidata: discos con artículo en Wikipedia salidos en los últimos 60 días)
Object.assign(TX.es,{newRel:"Salió hace poco",newRelSub:"Discos recientes con repercusión. Abrilos, puntualos y fijate qué opina el resto.",listensN:"escuchas"});
Object.assign(TX.en,{newRel:"Out recently",newRelSub:"Recent records people are talking about. Open, rate and see what everyone thinks.",listensN:"listens"});
let NR=null;try{NR=JSON.parse(localStorage.getItem("audita.newrel")||"null")}catch(e){}let nrBusy=false;
const loadNR=async(maxAge=3*36e5)=>{if(nrBusy||(NR&&Date.now()-NR.t<maxAge&&(NR.items.length||NR.fails>2)))return;nrBusy=true;
 if(SB){try{const {data,error}=await SB.rpc("new_releases",{days:75,lim:120});
  if(!error&&data?.length>=5){NR={t:Date.now(),src:"db",items:data.map(r=>({...r,charts:r.charts||{},genres:r.genres||[],friends:r.friends||[]})),fails:0};
   try{localStorage.setItem("audita.newrel",JSON.stringify(NR))}catch(e){}nrBusy=false;
   if(ME){const ids=[...new Set(NR.items.flatMap(x=>[...x.friends,x.top_user].filter(Boolean)))];if(ids.length)await getProfiles(ids)}
   renderTabs(TABOF(cur()));if(onHoy()||cur()=="amigos"||cur()=="nuevos"||(cur()=="buscar"&&document.activeElement?.id!="q"))softRoute();return}}catch(e){}}
 const d=new Date();d.setDate(d.getDate()-60);const from=dstr(d);const L=S.lang=="en"?"en":"es";
 const q=`SELECT ?album ?albumLabel ?artistLabel ?date ?sl WHERE { ?album wdt:P31 wd:Q482994; wdt:P577 ?date; wikibase:sitelinks ?sl. FILTER(?sl > 2)
 FILTER(?date >= "${from}T00:00:00Z"^^xsd:dateTime && ?date <= NOW()) ?album wdt:P175 ?artist.
 SERVICE wikibase:label { bd:serviceParam wikibase:language "${L},es,en". } } ORDER BY DESC(?sl) LIMIT 60`;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),25000);
  const r=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"},signal:ac.signal});clearTimeout(tm);
  const j=await r.json();const seen=new Set(),items=[];
  for(const b of j.results?.bindings||[]){const title=b.albumLabel?.value,artist=b.artistLabel?.value,date=(b.date?.value||"").slice(0,10);
   if(!title||!artist||/^Q\d+$/.test(title)||seen.has(norm(artist+title)))continue;seen.add(norm(artist+title));items.push({title,artist,date,sl:+b.sl?.value||0})}
  items.sort((a,b)=>b.date.localeCompare(a.date));NR={t:Date.now(),items:items.slice(0,40),fails:0}}
 catch(e){NR={t:Date.now(),items:NR?.items||[],fails:(NR?.fails||0)+1}}
 try{localStorage.setItem("audita.newrel",JSON.stringify(NR))}catch(e){}nrBusy=false;
 if(onHoy()||cur()=="amigos"||cur()=="nuevos"||(cur()=="buscar"&&document.activeElement?.id!="q"))softRoute()};
const nrAlbum=x=>{if(x.itid){const id="i"+x.itid;const mine=myT()[x.key||tkeyOf(x)];if(mine)return mine;if(S.albums[id])return S.albums[id];
  return tmp[id]=tmp[id]||{id,itid:x.itid,title:x.title,artist:x.artist,year:(x.date||"").slice(0,4),date:x.date,type:x.type||"Album",img:x.img||"",tracks:null,itGenre:(x.genres||[])[0]||"",mbid:""}}
 const id="w"+hash(x.artist+"|"+x.title).toString(36);if(S.albums[id])return S.albums[id];
 const rmb=(S.recoMB||{})[id];return tmp[id]=tmp[id]||{id,title:x.title,artist:x.artist,year:x.date.slice(0,4),date:x.date,type:"Album",tracks:null,mbid:rmb||""}};
const nrHTML=()=>{loadNR();if(!NR?.items?.length)return "";
 return `<div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(t("newRel"))}</h2>${cur()=="nuevos"?"":`<a class="linkbtn small" href="#nuevos">${esc(t("seeAll"))} ›</a>`}</div><p class="small" style="margin-top:-6px">${esc(t("newRelSub"))}</p><div class="hscroll">${NR.items.slice(0,16).map(x=>{const a=nrAlbum(x);
  return `<a class="dcell" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}" data-nr="1">${cover(a)}<div class="dt">${esc(x.title)}</div><div class="small">${esc(x.artist)}</div><div class="small">${esc(fmtDate(x.date,{day:"numeric",month:"short"}))}</div></a>`}).join("")}</div>`};
Object.assign(A,{nrOpen(k){const a=getA(k);if(!a)return;if(!S.albums[k])tmp[k]=a;if(a.itid||S.albums[k]){location.hash="disco-"+k;return}if(!a.mbid||!a.artistId)a.resolving=1;location.hash="disco-"+k;
 resolveReco(a).then(()=>{if(a.mbid){S.recoMB=S.recoMB||{};S.recoMB[k]=a.mbid;persist()}})}});

// Catálogo de Apple Music (iTunes Search API, gratis y sin clave) como segunda fuente de discos
// Catálogo de Apple vía nuestra función de Supabase: sin scripts de terceros en la página
const itGet=async(op,qs,ms=9000)=>{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),ms);
 try{const r=await fetch(`${SB_URL}/functions/v1/itunes?op=${op}&${qs}`,{signal:ac.signal});if(!r.ok)throw new Error("it "+r.status);return await r.json()}finally{clearTimeout(tm)}};
const itCountry=()=>S.lang=="en"?"US":"AR";
const fromIT=c=>{const nm=c.collectionName||"";const type=/ - EP$/.test(nm)?"EP":/ - Single$/.test(nm)?"Single":"Album";
 return {id:"i"+c.collectionId,itid:String(c.collectionId),title:nm.replace(/ - (EP|Single)$/,""),artist:c.artistName||"",year:(c.releaseDate||"").slice(0,4),date:(c.releaseDate||"").slice(0,10),
  type,img:(c.artworkUrl100||"").replace(/\/\d+x\d+bb\./,"/600x600bb."),tracks:null,itGenre:c.primaryGenreName||"",mbid:""}};
const itSearch=async q=>{const j=await itGet("search",`media=music&entity=album&limit=20&country=${itCountry()}&term=${encodeURIComponent(q)}`);return (j.results||[]).filter(c=>c.collectionId).map(fromIT)};
const itDetails=async a=>{if(a.itBusy)return;a.itBusy=1;a.resolving=1;
 try{const rg=await findRG(cleanTitle(a.title),mainArtist(a.artist));if(rg&&norm(rg.title)==norm(cleanTitle(a.title))){const m=fromRG(rg);a.mbid=m.mbid;a.artistId=m.artistId}}catch(e){}
 if(!a.mbid){try{const j=await itGet("lookup",`id=${encodeURIComponent(a.itid)}&entity=song&country=${itCountry()}`);
  const tr=(j.results||[]).filter(x=>x.wrapperType=="track").sort((x,y)=>(x.discNumber-y.discNumber)||(x.trackNumber-y.trackNumber));
  if(tr.length&&!a.tracks?.length)a.tracks=tr.map((x,i)=>({n:i+1,title:x.trackName,by:x.artistName||"",r:0,len:x.trackTimeMillis}));a.info=a.info||{genres:a.itGenre?[a.itGenre]:[]}}catch(e){a.tracksErr=1}}
 a.itDone=1;a.resolving=0;a.itBusy=0;if(S.albums[a.id])commit(a);if(location.hash=="#disco-"+a.id)route()};

// ---------- Tema y "Tu año en discos" ----------
Object.assign(TX.es,{theme:"Apariencia",themeAuto:"Automática",themeLight:"Clara",themeDark:"Oscura",yearTitle:y=>`Tu ${y} en discos`,yearOpen:y=>`Tu ${y} en discos ›`,
 yearSub:"Un resumen de todo lo que escuchaste, para guardar o compartir.",yRecords:"discos escuchados",yAvg:"puntaje promedio",yReviews:"reseñas",yShows:"shows",
 yTop:"Lo mejor del año",yArtist:"Tu artista del año",yGenre:"Tu género",yMonth:"Tu mes más musical",yDecade:"Tu década favorita",yFirst:"El primero del año",
 share:"Compartir imagen",yEmpty:"Todavía no anotaste discos escuchados este año.",makingImg:"Armando la imagen…",yearOf:"Año"});
Object.assign(TX.en,{theme:"Appearance",themeAuto:"Automatic",themeLight:"Light",themeDark:"Dark",yearTitle:y=>`Your ${y} in records`,yearOpen:y=>`Your ${y} in records ›`,
 yearSub:"A recap of everything you listened to, to keep or share.",yRecords:"records listened",yAvg:"average rating",yReviews:"reviews",yShows:"shows",
 yTop:"Best of the year",yArtist:"Your artist of the year",yGenre:"Your genre",yMonth:"Your most musical month",yDecade:"Your favorite decade",yFirst:"First of the year",
 share:"Share image",yEmpty:"You haven't logged any records this year yet.",makingImg:"Making the image…",yearOf:"Year"});
const applyTheme=()=>{const th=S.theme||"auto";if(th=="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=th;
 const dark=th=="dark"||(th=="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=dark?"#141216":"#F3ECDF")};
applyTheme();
let yearSel=null;
const yearData=y=>{const L=Object.values(S.albums).filter(a=>(a.logged||a.rating)&&(a.listened||"").startsWith(y)).sort((a,b)=>(a.listened||"").localeCompare(b.listened||""));
 const rated=L.filter(a=>a.rating);const avg=rated.length?rated.reduce((s,a)=>s+a.rating,0)/rated.length:0;
 const top=[...rated].sort((a,b)=>b.rating-a.rating||(b.fav?1:0)-(a.fav?1:0)||(b.listened||"").localeCompare(a.listened||"")).slice(0,5);
 const cnt=(arr)=>{const c={};arr.forEach(k=>{if(k)c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]||null};
 const artist=cnt(L.map(a=>mainArtist(a.artist)));const genre=cnt(L.flatMap(a=>(a.info?.genres||[]).slice(0,2)));
 const month=cnt(L.map(a=>a.listened.slice(5,7)));const dec=cnt(L.map(a=>{const yy=parseInt(a.year||(a.date||"").slice(0,4));return yy?Math.floor(yy/10)*10+"s":""}));
 return {y,L,avg,top,artist,genre,month,dec,reviews:L.filter(a=>(a.review||"").trim()).length,shows:S.shows.filter(s=>(s.date||"").startsWith(y)&&s.date<=todayStr()).length,first:L[0]}};
const monthName=m=>new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"long"}).format(new Date(2001,+m-1,1));
V.anio=()=>{const years=[...new Set(Object.values(S.albums).map(a=>(a.listened||"").slice(0,4)).filter(Boolean))].sort().reverse();const cy=String(new Date().getFullYear());
 if(!years.includes(cy))years.unshift(cy);const y=yearSel&&years.includes(yearSel)?yearSel:years[0];const d=yearData(y);
 const big=(n,l)=>`<div><b>${n}</b><span>${esc(l)}</span></div>`;
 return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p><section class="yhero"><div class="small">${esc(t("yearOf"))} ${years.length>1?`<select id="ysel" aria-label="${esc(t("yearOf"))}">${years.map(x=>`<option ${x==y?"selected":""}>${x}</option>`).join("")}</select>`:y}</div>
 <h1>${esc(t("yearTitle")(y))}</h1><p>${esc(t("yearSub"))}</p></section>
 ${!d.L.length?`<div class="empty">${esc(t("yEmpty"))}</div>`:`<div class="stats four ystats">${big(d.L.length,t("yRecords"))}${big(d.avg?fmtNum(Math.round(d.avg*10)/10):"–",t("yAvg"))}${big(d.reviews,t("yReviews"))}${big(d.shows,t("yShows"))}</div>
 ${d.top.length?`<h2>${esc(t("yTop"))}</h2><div class="ytop">${d.top.map((a,i)=>`<a href="#disco-${esc(a.id)}" class="dcell"><span class="yrk">${i+1}</span>${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(a.rating)}</div></a>`).join("")}</div>`:""}
 <div class="yfacts">${d.artist?`<div><span>${esc(t("yArtist"))}</span><b>${esc(d.artist[0])}</b><i>${d.artist[1]} ${esc(d.artist[1]==1?t("rec1"):t("recN"))}</i></div>`:""}
 ${d.genre?`<div><span>${esc(t("yGenre"))}</span><b>${esc(d.genre[0])}</b></div>`:""}${d.month?`<div><span>${esc(t("yMonth"))}</span><b>${esc(monthName(d.month[0]))}</b><i>${d.month[1]} ${esc(d.month[1]==1?t("rec1"):t("recN"))}</i></div>`:""}
 ${d.dec?`<div><span>${esc(t("yDecade"))}</span><b>${esc(d.dec[0])}</b></div>`:""}${d.first?`<div><span>${esc(t("yFirst"))}</span><b>${esc(d.first.title)}</b><i>${esc(d.first.artist)}</i></div>`:""}</div>
 <p class="row" style="margin-top:18px"><button class="btn solid" data-act="shareYear" data-k="${esc(y)}">↗ ${esc(t("share"))}</button></p>`}`};
const loadImg=src=>new Promise(res=>{if(!src)return res(null);const i=new Image();i.crossOrigin="anonymous";i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src;setTimeout(()=>res(null),6000)});
const coverSrc=a=>a.img||(a.mbid?`https://coverartarchive.org/release-group/${a.mbid}/front-500`:"");
const yearImage=async y=>{const d=yearData(y);const W=1080,H=1920;const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
 try{await document.fonts.load('italic 120px "Instrument Serif"');await document.fonts.load('700 40px Inter')}catch(e){}
 const CR="#F3ECDF",TOM="#FF4A1C",INK="#17161A";g.fillStyle=CR;g.fillRect(0,0,W,H);
 g.fillStyle=TOM;g.beginPath();g.roundRect(60,60,W-120,520,48);g.fill();
 g.fillStyle=INK;g.font='italic 120px "Instrument Serif", Georgia, serif';g.fillText(S.lang=="en"?"Your "+y:"Tu "+y,110,250);g.fillText(S.lang=="en"?"in records":"en discos",110,370);
 g.font='600 38px Inter, sans-serif';const who=S.profile?.user?"@"+S.profile.user:"";g.fillText(who,110,520);
 const stats=[[d.L.length,t("yRecords")],[d.avg?fmtNum(Math.round(d.avg*10)/10):"–",t("yAvg")],[d.reviews,t("yReviews")],[d.shows,t("yShows")]];
 stats.forEach(([n,l],i)=>{const x=60+i*((W-120)/4);g.fillStyle=INK;g.font='italic 110px "Instrument Serif", Georgia, serif';g.fillText(String(n),x+10,760);g.font='500 30px Inter, sans-serif';g.fillStyle="#5E5A55";const ws=String(l).split(" ");const l1=ws.length>1?ws.slice(0,Math.ceil(ws.length/2)).join(" "):l,l2=ws.length>1?ws.slice(Math.ceil(ws.length/2)).join(" "):"";g.fillText(l1,x+12,810);if(l2)g.fillText(l2,x+12,848)});
 g.fillStyle=INK;g.font='italic 72px "Instrument Serif", Georgia, serif';g.fillText(t("yTop"),60,960);
 const imgs=await Promise.all(d.top.map(a=>loadImg(coverSrc(a))));const cw=(W-120-4*24)/5;
 d.top.forEach((a,i)=>{const x=60+i*(cw+24),yy=1000;const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];g.fillStyle=bg;g.fillRect(x,yy,cw,cw);
  if(imgs[i])g.drawImage(imgs[i],x,yy,cw,cw);else{g.fillStyle=fg;g.font=`italic ${cw*.6}px "Instrument Serif", Georgia, serif`;g.fillText((a.title||"?").charAt(0),x+14,yy+cw*.62)}
  g.fillStyle=TOM;g.font='700 30px Inter, sans-serif';g.fillText("★ "+fmtNum(a.rating),x,yy+cw+46)});
 const facts=[[t("yArtist"),d.artist?.[0]],[t("yGenre"),d.genre?.[0]],[t("yMonth"),d.month?monthName(d.month[0]):""],[t("yDecade"),d.dec?.[0]]].filter(f=>f[1]);
 let fy=1320;facts.forEach(([l,v])=>{g.fillStyle="#5E5A55";g.font='500 32px Inter, sans-serif';g.fillText(l,60,fy);g.fillStyle=INK;g.font='italic 70px "Instrument Serif", Georgia, serif';
  let s=String(v);while(g.measureText(s).width>W-120&&s.length>3)s=s.slice(0,-2);if(s!=String(v))s=s.trim()+"…";g.fillText(s,60,fy+68);fy+=122});
 g.fillStyle=INK;g.fillRect(0,H-110,W,110);g.fillStyle=CR;g.font='italic 64px "Instrument Serif", Georgia, serif';g.fillText("audita",60,H-36);g.font='500 28px Inter, sans-serif';g.fillStyle="#CFD3DC";g.fillText("manuninn.github.io/audita",W-430,H-46);
 return new Promise(r=>c.toBlob(r,"image/png"))};
Object.assign(A,{async shareYear(k){toast(t("makingImg"));try{const blob=await yearImage(k);const f=new File([blob],`audita-${k}.png`,{type:"image/png"});
 if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:t("yearTitle")(k)});else{const u=URL.createObjectURL(blob);const l=document.createElement("a");l.href=u;l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}}catch(e){if(e?.name!="AbortError")toast(t("netErr"))}}});
document.addEventListener("change",e=>{const el=e.target;if(el.id=="ysel"){yearSel=el.value;route()}if(el.id=="stheme"){S.theme=el.value;persist();applyTheme()}});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",applyTheme);

// ---------- Avisos al celular (Web Push) ----------
Object.assign(TX.es,{pushT:"Avisos",pushSub:"Recibí un aviso en el celular cuando alguien comenta o le da me gusta a tus reseñas, y los viernes un resumen con los discos nuevos de la semana.",pushOn:"Activar avisos",pushOff:"Desactivar avisos",
 pushActive:"Avisos activados en este dispositivo.",pushInstall:"En iPhone los avisos funcionan solo con Audita instalada en la pantalla de inicio (Compartir → «Agregar a inicio»). Abrila desde ahí y activalos.",
 pushDenied:"Los avisos están bloqueados. Activalos en Ajustes del iPhone → Notificaciones → Audita.",pushNo:"Este navegador no permite avisos."});
Object.assign(TX.en,{pushT:"Notifications",pushSub:"Get a notification when someone comments on or likes your reviews, and a recap of the week's new records every Friday.",pushOn:"Turn on notifications",pushOff:"Turn off notifications",
 pushActive:"Notifications are on for this device.",pushInstall:"On iPhone, notifications only work with Audita installed on the Home Screen (Share → “Add to Home Screen”). Open it from there and turn them on.",
 pushDenied:"Notifications are blocked. Turn them on in iPhone Settings → Notifications → Audita.",pushNo:"This browser doesn't support notifications."});
const VAPID="BDn6NQvNuBIcGY1Q1IkZTXWlfC9HQ8Nr_M476Hm9vPM2MqhJEKYQ9P0V8MSv92YLia4GGcAevOfmn3E_LwYOtWU";
let pushState=null;
const b64k=s=>{const p="=".repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,c=>c.charCodeAt(0))};
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const pushCheck=async()=>{if(!("serviceWorker" in navigator)||!("PushManager" in window)){pushState=/iPhone|iPad/.test(navigator.userAgent)&&!standalone()?"install":"no";return}
 if(Notification.permission=="denied"){pushState="denied";return}try{const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j(0),4000))]);const s=await reg.pushManager.getSubscription();pushState=s?"on":"off"}catch(e){pushState="off"}};
const PUSH_READY=true;
const pushHTML=()=>{if(!PUSH_READY||!SB||!ME)return "";if(pushState==null){pushCheck().then(()=>{if(cur()=="ajustes")route()});return ""}
 const msg={install:"pushInstall",denied:"pushDenied",no:"pushNo",on:"pushActive",off:"pushSub"}[pushState];
 return `<section class="panel" style="margin-top:12px"><h3>${esc(t("pushT"))}</h3><p class="small">${esc(t(msg))}</p>${pushState=="on"?`<p><button class="btn sm" data-act="pushOff">${esc(t("pushOff"))}</button></p>`:pushState=="off"?`<p><button class="btn sm dark" data-act="pushOn">🔔 ${esc(t("pushOn"))}</button></p>`:""}</section>`};
Object.assign(A,{
 async pushOn(){try{const perm=await Notification.requestPermission();if(perm!="granted"){pushState=perm=="denied"?"denied":"off";route();return}
  const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64k(VAPID)});const j=sub.toJSON();
  const {error}=await SB.from("push_subs").upsert({endpoint:j.endpoint,user_id:ME.id,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:S.lang},{onConflict:"endpoint"});if(error)throw error;pushState="on";route()}
  catch(e){toast(errMsg(e))}},
 async pushOff(){try{const reg=await navigator.serviceWorker.ready;const s=await reg.pushManager.getSubscription();if(s){await SB.from("push_subs").delete().eq("endpoint",s.endpoint);await s.unsubscribe()}pushState="off";route()}catch(e){toast(errMsg(e))}}});
