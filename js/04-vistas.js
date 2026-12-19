// ---------- Vistas ----------
const ICONS={hoy:'<path d="M4 7h16M4 12h16M4 17h10"/>',buscar:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 perfil:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 amigos:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5M15 15c2.8 0 5 1.6 6 4.5"/>',
 shows:'<path d="M4 7a2 2 0 0 0 0 4v6h16v-6a2 2 0 0 0 0-4V5H4z"/><path d="M14 5v12" stroke-dasharray="2 2"/>',
 nuevos:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 6.2a5.8 5.8 0 0 1 5.8 5.8"/>'};
const renderTabs=cur=>{const unseen=S.news.filter(n=>!n.seen).length;
 $("tabs").innerHTML=["hoy","buscar","nuevos","amigos","perfil"].map(k=>{const lbl={hoy:t("today"),buscar:t("search"),perfil:t("profile"),amigos:t("friends"),artistas:t("artists"),shows:t("shows"),nuevos:t("newTab")}[k];
 return `<a href="#${k}" ${cur==k?'aria-current="page"':""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>${lbl}${k=="amigos"&&typeof unseenC=="function"&&unseenC()?`<span class="tbadge">${unseenC()}</span>`:""}${k=="perfil"&&unseen?`<span class="tbadge">${unseen}</span>`:""}${k=="nuevos"&&cur!="nuevos"&&typeof nvUnseen=="function"&&nvUnseen()?`<span class="tbadge">${nvUnseen()>9?"9+":nvUnseen()}</span>`:""}</a>`}).join("")};

const V={};
V.hoy=()=>{wdToday();const p=picks();const verb={r:t("rel"),b:t("born"),d:t("died"),c:t("gig"),s:t("songDate"),g:t("recorded"),x:""};const fri=!dayOff&&viewDate().getDay()==5;
 const nn=S.news.filter(n=>!n.seen).length;
 const keepB=!ME&&authReady&&!authHash&&!standalone()&&Object.keys(S.albums).length&&!(S.keepHide>Date.now())?keepHTML(true):"";
 return `${nn?`<a class="note" href="#artistas" style="display:block;text-decoration:none;color:inherit;margin-top:8px"><b>${esc(t("newsFound")(nn))}</b> ${esc(t("ofYourArtists"))} ›</a>`:""}${dayOff?"":scrobHTML()}<div class="hero"><h1>${esc(t(dayOff?"picksTitleDay":"picksTitle"))}</h1><p>${esc(t(dayOff?"picksSubDay":"picksSub"))}</p></div>
 <div class="daynav"><button class="btn sm" data-act="dayNav" data-v="-1" aria-label="${esc(t("prevDay"))}">‹</button><b>${esc(dayOff==-1?t("yesterday")+", ":"")}${esc(fmtDate(dstr(viewDate()),{weekday:dayOff<-1?"long":undefined,day:"numeric",month:"long",year:"numeric"}))}</b><button class="btn sm" data-act="dayNav" data-v="1" aria-label="${esc(t("nextDay"))}" ${dayOff?"":"disabled"}>›</button></div>
 ${wdNote()}${dayOff?`<p style="text-align:center;margin:0 0 6px"><button class="linkbtn" data-act="dayNav" data-v="0">${esc(t("backToday"))}</button></p>`:""}
 ${fri?nrHTML():""}<div class="recos">${p.map(({r,diff,y},ri)=>{const a=recoAlbum(r);const yrs=viewDate().getFullYear()-y;const inBack=S.albums[a.id]?.backlog;const ex=r[7]||{};const rb=diff==0&&r[0]!="x"&&r[0]!="s"&&roundYears(yrs);
  const rel=r[0]=="s"?(diff==0?t(dayOff?"isThatDay":"isToday"):diff>0?t(dayOff?"daysAfter":"inDays")(diff):t(dayOff?"daysBefore":"agoDays")(-diff)):diff==0?(dayOff?t("thatDayYears")(yrs):t("todayYears")(yrs)):diff>0?t(dayOff?"daysAfter":"inDays")(diff):t(dayOff?"daysBefore":"agoDays")(-diff);
  return `<article class="reco${ri?"":" feat"}" data-reco="${esc(a.id)}"><button class="rcov" data-act="recoOpen" data-k="${esc(a.id)}" aria-label="${esc(t("open"))}: ${esc(r[3])}">${cover(a)}</button><div>${rb?`<span class="rbadge">${esc(t(dayOff?"roundYearsThen":"roundYears")(yrs))}</span>`:""}<div class="when">${diff==0?"● ":""}${r[0]=="x"?`${esc(S.lang=="en"&&ex.dayEn||ex.day||"")} · ${esc(diff==0?t(dayOff?"isThatDay":"isToday"):diff>0?t(dayOff?"daysAfter":"inDays")(diff):t(dayOff?"daysBefore":"agoDays")(-diff))}`:`${ex.p&&(r[0]=="b"||r[0]=="d")?esc(S.lang=="en"&&ex.pe||ex.p)+" · ":""}${esc(verb[r[0]])} ${esc(r[0]=="s"?fmtDate(r[1],{day:"numeric",month:"long"}):fmtDate(r[1]))} · ${esc(rel)}`}</div>
  <h3>${esc(r[3])}</h3><div class="small">${esc(r[2])} · ${esc(r[4])}</div><p>${esc(recoText(r))}</p></div>
  <div class="row racts">${ri?"":`<a class="btn solid sm" href="${esc(listenURL(r[2],r[3]))}" target="_blank" rel="noopener">${esc(t("listen"))} ↗</a>`}
  <button class="btn sm" data-act="recoOpen" data-k="${esc(a.id)}">★ ${esc(t("open"))}</button>
  ${ri?`<button class="btn sm ico" data-act="recoSave" data-k="${esc(a.id)}" aria-pressed="${inBack?"true":"false"}" aria-label="${esc(inBack?t("saved"):t("saveShort"))}" title="${esc(inBack?t("saved"):t("saveShort"))}">${inBack?"✓":"＋"}</button>`:`<button class="btn sm" data-act="recoSave" data-k="${esc(a.id)}" aria-pressed="${inBack?"true":"false"}">${inBack?"✓ "+esc(t("saved")):"＋ "+esc(t("saveShort"))}</button>`}
  ${ri?`<a class="linkbtn small" href="${esc(listenURL(r[2],r[3]))}" target="_blank" rel="noopener">${esc(t("listen"))} ↗</a>`:""}</div></article>`}).join("")}</div>${dayOff?"":rescueHTML()+yearAgoHTML()+nextShowHTML()+keepB+(fri?"":nrHTML())}`};

let searchQ="",searchMode="rg",searchRes=null,searchErr=false;
V.buscar=()=>`<h1>${esc(t("search"))}</h1>
 <form id="sform" class="row" style="flex-wrap:nowrap"><input type="search" id="q" placeholder="${esc(t("searchPh"))}" value="${esc(searchQ)}" autocomplete="off" enterkeyhint="search"><button class="btn dark">${esc(t("search"))}</button></form>
 <div class="seg"><button data-act="smode" data-k="rg" aria-pressed="${searchMode=="rg"}">${esc(t("albums"))}</button><button data-act="smode" data-k="ar" aria-pressed="${searchMode=="ar"}">${esc(t("artistsTab"))}</button><button data-act="smode" data-k="ge" aria-pressed="${searchMode=="ge"}">${esc(t("genresTab"))}</button></div>
 <div id="sres">${searchHTML()}</div>
 ${!searchQ&&searchMode=="rg"&&!searchRes?exploreHTML():""}
 ${searchMode=="ar"&&!searchQ?`<p><a class="btn dark" href="#top">${esc(t("exploreTop"))} ›</a></p>`:""}${searchMode=="ge"?"":`<p><button class="btn" data-act="manual">${esc(t("addManual"))}</button>`}${searchMode=="ar"&&searchQ?` <button class="btn" data-act="followName">${esc(t("followByName"))}: ${esc(searchQ)}</button>`:""}${searchMode=="ge"?"":"</p>"}`;
const searchHTML=()=>{if(searchMode=="ge")return `<div class="row" style="gap:8px;margin-top:6px">${genreMatches(searchQ).map(gchip).join("")||`<p class="sub">${esc(t("noRes"))}</p>`}</div>`;if(searchErr)return errBox(t("offline"),"retrySearch");if(searchRes==="…")return skelHTML(6);
 if(!searchRes)return "";if(!searchRes.length)return `<div class="empty"><p style="margin:0 0 10px">${esc(t("noRes"))}</p><p class="small" style="margin:0 0 12px">${esc(t("addManualHint"))}</p><button class="btn sm" data-act="manual">${esc(t("addManual"))}</button></div>`;
 if(searchMode=="rg")return `<div class="list">${dedupeList(searchRes).map(a=>itemHTML(a)).join("")}</div>${searchPartial?`<p class="small searching">${esc(t("searchingMore"))}</p>`:""}`;
 return `<div class="list">${searchRes.map(ar=>{const f=S.artists[ar.id];const c=AC[ar.id];return `<div class="item" style="grid-template-columns:auto minmax(0,1fr) auto;cursor:default"><a href="#artista-${esc(ar.id)}" aria-hidden="true" tabindex="-1">${artPhoto({name:ar.name,img:c?.img,spImg:c?.spImg})}</a><a href="#artista-${esc(ar.id)}" style="color:inherit;text-decoration:none"><div class="t">${esc(ar.name)}</div><div class="a">${esc([ar.disambiguation,ar.area?.name||ar.country].filter(Boolean).join(" · "))}</div><div class="small" style="color:var(--tomInk);font-weight:600">${esc(t("seeArtist"))} ›</div></a>
 <button class="btn sm" data-act="follow" data-k="${esc(ar.id)}" data-n="${esc(ar.name)}" aria-pressed="${f?"true":"false"}">${esc(f?t("following"):t("follow"))}</button></div>`}).join("")}</div>`};
const itemHTML=(a,right="")=>{a=canonOf(a);const s=S.albums[a.id];const r=right||(s?.rating?`<span class="chip t">★ ${fmtNum(s.rating)}</span>`:s?.backlog?`<span class="chip">${esc(t("saved"))}</span>`:"");
 return `<a class="item" href="#disco-${esc(a.id)}">${cover(a)}<div><div class="t">${esc(a.title)}</div><div class="a">${esc(a.artist)}${a.year?" · "+esc(a.year):""}${a.type&&a.type!="Album"?" · "+esc(a.type):""}</div></div><div>${r}${s?.fav?` <span aria-label="${esc(t("favorite"))}" style="color:var(--tom)">♥</span>`:""}</div></a>`};
const doSearch=async()=>{searchErr=false;if(searchMode=="ge"){try{await loadGenreList()}catch(e){}if($("sres"))$("sres").innerHTML=searchHTML();return}if(!searchQ.trim()){searchRes=null;return route()}searchRes="…";$("sres").innerHTML=searchHTML();
 try{if(searchMode=="rg"&&spOn()){const j=await sp(`search?type=album&limit=10&q=${encodeURIComponent(searchQ)}`);
  searchRes=(j.albums?.items||[]).map(fromSP);searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a})}
 else if(searchMode=="rg"){const q0=searchQ;searchPartial=false;
  const itP=itSearch(searchQ);itP.then(l=>{if(q0==searchQ&&searchRes==="…"&&l.length){searchRes=l.filter(x=>x.type!="Single");searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a});searchPartial=true;if(location.hash=="#buscar"&&$("sres"))$("sres").innerHTML=searchHTML()}},()=>{});
  const [m,i]=await Promise.allSettled([mb(`release-group?query=${encodeURIComponent(searchQ+" AND (primarytype:album OR primarytype:ep)")}&limit=20`),itP]);searchPartial=false;
  if(q0!=searchQ)return;if(m.status=="rejected"&&i.status=="rejected")throw m.reason;
  const mbL=m.status=="fulfilled"?(m.value["release-groups"]||[]).map(fromRG):[];const itL=i.status=="fulfilled"?i.value:[];
  const key=x=>norm(mainArtist(x.artist))+"|"+norm(cleanTitle(x.title));const have=new Map(mbL.map(x=>[key(x),x]));
  itL.forEach(x=>{const h=have.get(key(x));if(h){if(!h.img)h.img=x.img}});
  const extra=itL.filter(x=>!have.has(key(x))&&x.type!="Single");
  const qn=norm(searchQ);const good=x=>norm(x.title+x.artist).includes(qn.slice(0,5))||qn.includes(norm(x.title).slice(0,5));
  searchRes=[...mbL.filter(good),...extra,...mbL.filter(x=>!good(x))];searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a})}
 else{const j=await mb(`artist?query=${encodeURIComponent(searchQ)}&limit=15`);searchRes=j.artists||[]}}
 catch(e){searchErr=true;searchRes=null}
 if(location.hash=="#buscar"&&$("sres"))$("sres").innerHTML=searchHTML()};

let towerMode="backlog";
let starF=null;
const profTabs=["backlog","listened","favs","own","lists","followed"];
V.perfil=()=>{const P=S.profile||{};const banner=!ME&&authReady&&!authHash?keepHTML():"";const all=Object.values(S.albums);const y=String(new Date().getFullYear());
 const logged=all.filter(a=>a.logged||a.rating).sort((a,b)=>lastPlay(b).localeCompare(lastPlay(a))||(b.updated||0)-(a.updated||0));
 const rated=logged.filter(a=>a.rating);const avg=rated.length?rated.reduce((s,a)=>s+a.rating,0)/rated.length:0;
 const favs=all.filter(a=>a.fav).sort((a,b)=>(b.rating||0)-(a.rating||0));
 const top5=(P.top5||[]).map(id=>S.albums[id]).filter(Boolean);const top=(top5.length?top5:favs).slice(0,5);
 const ars=Object.values(S.artists).sort((a,b)=>a.name.localeCompare(b.name));
 const lists={listened:logged,backlog:all.filter(a=>a.backlog).sort((a,b)=>(b.added||0)-(a.added||0)),favs,own:all.filter(a=>ownL(a).length).sort((a,b)=>(a.artist||"").localeCompare(b.artist||"")),followed:ars,lists:Object.values(S.lists||{})};
 if(!profTabs.includes(towerMode))towerMode="backlog";
 const steps=[.5,1,1.5,2,2.5,3,3.5,4,4.5,5];const cnt=steps.map(v=>logged.filter(a=>a.rating==v).length);const mx=Math.max(1,...cnt);
 const shelf=(L,emptyK)=>L.length?`<div class="shelf">${L.map(a=>`<a href="#disco-${esc(a.id)}" class="dcell">${cover(a)}${a.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(a.rating)}</div>`:""}</a>`).join("")}${Array(5-L.length).fill('<div class="cover ghost"></div>').join("")}</div>`:`<p class="small">${esc(t(emptyK))}</p>`;
 let body="";
 if(towerMode=="lists")body=myListsHTML();else if(towerMode=="followed")body=`<p><a class="btn sm dark" href="#artistas">${esc(t("news"))}${S.news.some(n=>!n.seen)?` · ${S.news.filter(n=>!n.seen).length}`:""} ›</a> <a class="btn sm" href="#top">${esc(t("exploreTop"))} ›</a></p>`+(ars.length?`<div class="list">${ars.map(ar=>{const c=AC[ar.mbid];return `<a class="item" style="grid-template-columns:56px minmax(0,1fr) auto" href="${ar.mbid?"#artista-"+esc(ar.mbid):"#artistas"}">${artPhoto({name:ar.name,img:c?.img,spImg:c?.spImg})}<div><div class="t">${esc(ar.name)}</div></div><span class="chev">›</span></a>`}).join("")}</div>`:`<div class="empty">${esc(t("noArtists"))}</div>`);
 else{const base=lists[towerMode];const L=starF===null?base:base.filter(a=>starF==0?!a.rating:a.rating==starF);
  const em={listened:"emptyListened",backlog:"emptyBacklog",favs:"emptyFavs",own:"emptyOwn"}[towerMode];
  body=`${starF!==null?`<div class="row" style="gap:6px;margin:4px 0"><span class="small">${esc(t("showing"))} ${starF?"★ "+fmtNum(starF):esc(t("noStars"))} · ${L.length}</span><button class="chip2" data-act="starF" data-v="-1">${esc(t("allStars"))} ✕</button></div>`:""}
  ${L.length?`<div class="list">${L.map(a=>itemHTML(a,towerMode=="own"?`<span class="chip">${esc(fmtLbl(a.own))}</span>`:towerMode=="listened"&&a.listened?`<div style="text-align:right">${a.rating?`<span class="chip t">★ ${fmtNum(a.rating)}</span>`:""}<div class="small">${esc(fmtDate(lastPlay(a),{day:"numeric",month:"short"}))}${(a.plays||[]).length?` · ×${a.plays.length+1}`:""}</div></div>`:"")).join("")}</div>`:`<div class="empty">${esc(t(em))}</div>`}`}
 return `${banner}<section class="phead">
  <button class="pav" data-act="editProfile" aria-label="${esc(t("editProfile"))}">${P.photo?`<img alt="" src="${esc(P.photo)}">`:`<span>${esc((P.name||P.user||"a").charAt(0))}</span>`}</button>
  <div><h1>${esc(P.name||t("yourName"))}</h1><div class="handle">@${esc(P.user||"usuario")}</div></div>
  <button class="btn sm" data-act="editProfile">${esc(t("edit"))}</button></section>
 ${P.bio?`<p class="pbio">${esc(P.bio)}</p>`:`<p class="small"><button class="linkbtn" data-act="editProfile">${esc(t("addBio"))}</button></p>`}
 <div class="stats four"><div><b>${logged.length}</b><span>${esc(t("listened").toLowerCase())}</span></div><div><b>${logged.filter(a=>(a.listened||"").startsWith(y)).length}</b><span>${esc(t("thisYear"))}</span></div>
 <div><b>${avg?fmtNum(Math.round(avg*10)/10):"–"}</b><span>${esc(t("avgLbl"))}</span></div><div><b>${S.shows.filter(s=>s.date<=todayStr()).length}</b><span>shows</span></div></div>
 ${syncHTML()}${hubHTML()}
 <h2>${esc(t("top5"))} <button class="linkbtn" data-act="pickTop" style="font:600 13px var(--sans)">${esc(t("choose"))}</button></h2>${shelf(top,"emptyTop5")}
 <h2>${esc(t("last5"))}</h2>${shelf(logged.slice(0,5),"emptyListened")}
 ${spinesHTML(logged)}
 <h2>${esc(t("ratings"))}</h2>
 <div class="hist" role="group" aria-label="${esc(t("filterStars"))}">${steps.map((v,i)=>`<button data-act="starF" data-v="${v}" aria-pressed="${starF===v}" aria-label="${fmtNum(v)} ★: ${cnt[i]}"><i style="height:${Math.max(4,cnt[i]/mx*100)}%"></i><span>${Number.isInteger(v)?v:fmtNum(v)}</span></button>`).join("")}</div>
 ${(()=>{const d=dnaHTML(logged);return d?`<details class="more pdna"${innerWidth>=1024?" open":""}><summary>${esc(t("dna"))}</summary>${d.replace(/^<h2>[^<]*<\/h2>/,"")}</details>`:""})()}
 <div class="seg ptabs" id="ptabs">${profTabs.map(k=>`<button data-act="tmode" data-k="${k}" aria-pressed="${towerMode==k}">${esc(t(k=="backlog"?"toListen":k))}<b>${lists[k].length}</b></button>`).join("")}</div>
 ${body}`};
const dnaHTML=logged=>{if(logged.length<2)return "";
 const gc={};logged.forEach(a=>(a.info?.genres||[]).slice(0,3).forEach(g=>gc[g]=(gc[g]||0)+1));const gens=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const ac={};logged.forEach(a=>{const k=a.artistId||"n:"+a.artist;ac[k]=ac[k]||{id:a.artistId,name:a.artist,n:0,sum:0,r:0};ac[k].n++;if(a.rating){ac[k].sum+=a.rating;ac[k].r++}});
 const tops=Object.values(ac).sort((a,b)=>b.n-a.n||b.sum-a.sum).slice(0,6);
 const dc={};logged.forEach(a=>{const y=parseInt(a.year||(a.date||"").slice(0,4));if(y)dc[Math.floor(y/10)*10]=(dc[Math.floor(y/10)*10]||0)+1});const decs=Object.entries(dc).sort((a,b)=>a[0]-b[0]);const dmx=Math.max(1,...decs.map(d=>d[1]));
 const y=String(new Date().getFullYear());const mo=Array(12).fill(0);logged.forEach(a=>{if((a.listened||"").startsWith(y))mo[+a.listened.slice(5,7)-1]++});const mmx=Math.max(1,...mo);
 const mn=i=>new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"narrow"}).format(new Date(2001,i,1));
 return `<h2>${esc(t("dna"))}</h2>
 ${gens.length?`<div class="row" style="gap:6px">${gens.map(([g,n])=>`<a class="chip2 g" href="#genero-${esc(gslug(g))}">${esc(g)} <b style="margin-left:4px;opacity:.6">${n}</b></a>`).join("")}</div>`:""}
 ${tops.length?`<h3 class="mini-h">${esc(t("topArtists"))}</h3><div class="glist">${tops.map(x=>{const c=AC[x.id];const ph=artPhoto({name:x.name,img:c?.img,spImg:c?.spImg});
  return `${x.id?`<a class="gart" href="#artista-${esc(x.id)}">`:`<div class="gart">`}${ph}<span>${esc(x.name)}</span><span class="small">${x.n} ${esc(x.n==1?t("rec1"):t("recN"))}${x.r?` · ★${fmtNum(Math.round(x.sum/x.r*10)/10)}`:""}</span>${x.id?"</a>":"</div>"}`}).join("")}</div>`:""}
 ${decs.length?`<h3 class="mini-h">${esc(t("decades"))}</h3><div class="bars">${decs.map(([d,n])=>`<div class="bar"><span>${d.slice(2)}s</span><i style="width:${n/dmx*100}%"></i><b>${n}</b></div>`).join("")}</div>`:""}
 ${mo.some(Boolean)?`<h3 class="mini-h">${esc(t("yourYear"))} ${y}</h3><div class="hist months">${mo.map((n,i)=>`<div><i style="height:${Math.max(4,n/mmx*100)}%"></i><span>${esc(mn(i))}</span></div>`).join("")}</div>`:""}`};
const avatarFrom=file=>new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=256;const s=Math.min(img.width,img.height);
 c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,256,256);res(c.toDataURL("image/jpeg",.85));URL.revokeObjectURL(img.src)};img.onerror=rej;img.src=URL.createObjectURL(file)});
let newPhoto=null;
const profileForm=()=>{const P=S.profile||{};newPhoto=P.photo||"";openDlg(`<form id="pform"><h2 style="margin-top:0">${esc(t("editProfile"))}</h2>
 <div class="row"><div class="pav" id="pprev">${P.photo?`<img alt="" src="${esc(P.photo)}">`:`<span>${esc((P.name||"a").charAt(0))}</span>`}</div>
 <label class="btn sm" for="pphoto">${esc(t("changePhoto"))}</label><input type="file" id="pphoto" accept="image/*" hidden>${P.photo?`<button type="button" class="btn sm" data-act="rmPhoto">${esc(t("remove"))}</button>`:""}</div>
 <label class="f" for="pname">${esc(t("nameLbl"))}</label><input id="pname" value="${esc(P.name||"")}" maxlength="40">
 <label class="f" for="puser">${esc(t("userLbl"))}</label><input id="puser" value="${esc(P.user||"")}" maxlength="24" autocapitalize="off" placeholder="manu">
 <label class="f" for="pbio">${esc(t("bioLbl"))}</label><textarea id="pbio" maxlength="160" style="min-height:80px">${esc(P.bio||"")}</textarea>
 ${SB?`<label class="check" style="margin-top:12px"><input type="checkbox" id="ppriv" ${P.private?"checked":""}> <span><b>${esc(t("privTitle"))}</b><br><span class="small">${esc(t("privSub"))}</span></span></label>`:""}
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)};
const pickTopForm=()=>{const P=S.profile||{};const sel=new Set(P.top5||[]);const pool=Object.values(S.albums).filter(a=>a.fav||a.rating).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||(b.rating||0)-(a.rating||0));
 openDlg(`<form id="tform"><h2 style="margin-top:0">${esc(t("top5"))}</h2><p class="small">${esc(t("pickTopSub"))}</p>
 ${pool.length?`<div style="max-height:50vh;overflow-y:auto">${pool.map(a=>`<label class="check"><input type="checkbox" class="tpick" value="${esc(a.id)}" ${sel.has(a.id)?"checked":""}><span>${esc(a.title)} <span class="small">· ${esc(a.artist)}${a.rating?" · ★"+fmtNum(a.rating):""}</span></span></label>`).join("")}</div>`:`<p class="sub">${esc(t("emptyFavs"))}</p>`}
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)};
V.disco=id=>{const a=getA(id);if(!a)return `<p class="sub">${esc(t("noRes"))}</p><a class="btn" href="#perfil">${esc(t("back"))}</a>`;
 const avg=trackAvg(a);const saved=!!S.albums[a.id];const followed=a.artistId&&S.artists[a.artistId];
 if(a.mbid&&a.info&&a.info.tv!=2&&!a.loading)a.info=null;
 if(a.spid&&a.spDone&&a.tracks?.length&&a.tracks.every(x=>x.by===undefined))a.spDone=0;
 if(a.spid&&!a.spDone)spDetails(a);else if(a.itid&&!a.mbid&&!a.itDone)itDetails(a);else if(a.mbid&&!a.info&&!a.tracksErr&&!a.loading)loadDetails(a).then(()=>{if(location.hash=="#disco-"+id)route()});else if(a.info?.wd&&!a.info.wiki)loadWiki(a);
 const tr=a.tracks;
 const ratedN=(tr||[]).filter(x=>x.r).length;const wasOpen=openedId==a.id;openedId=a.id;
 const jc=`<div class="jc ${wasOpen&&jcClosed!=a.id?"open still":""}" id="jc" data-id="${esc(a.id)}"><div class="stage">
  <div class="base" data-act="jcToggle" role="button" tabindex="0" aria-label="${esc(t("jcClose"))}"><div class="tray"><div class="cd">${(()=>{const src=a.img||(a.mbid?`https://coverartarchive.org/release-group/${a.mbid}/front-500`:"");const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];
   return `<div class="cdface" style="background:${bg};color:${fg}"><b>${esc((a.title||"?").charAt(0))}</b>${src?`<img alt="" src="${esc(src)}" data-rm>`:""}</div><i class="cdshine"></i><i class="cdhub"></i>`})()}</div></div></div>
  <div class="lid"><div class="face front" data-act="jcToggle" role="button" tabindex="0" aria-label="${esc(t("jcOpen"))}">${cover(a,500)}<i class="sheen"></i></div>
  <a class="face back" href="#librito" data-act="toBooklet"><div class="bk-t">${esc(t("booklet"))}</div><div class="bk-s">${esc(a.title)}</div>
   <ol>${(tr||[]).slice(0,8).map(x=>`<li><span>${esc(x.title)}</span>${x.r?`<b>★${fmtNum(x.r)}</b>`:""}</li>`).join("")}</ol>
   <div class="bk-f">${tr&&tr.length?`${ratedN}/${tr.length} ${esc(t("rated"))} · `:""}${esc(t("openBooklet"))} →</div></a></div></div></div>`;
 return `<div class="disc"><div class="head">${jc}<h1>${esc(a.title)}</h1><div class="sub">${a.artistId?`<a href="#artista-${esc(a.artistId)}" class="alink">${esc(a.artist)}</a>`:a.artist?`<button class="alink abtn" data-act="artByName" data-k="${esc(a.artist)}" data-v="${esc(a.id)}">${esc(a.artist)}</button>`:""}${a.year?" · "+esc(a.year):""}${a.type?" · "+esc(a.type):""}</div><div id="pubmini">${typeof pubMini=="function"?pubMini(a):""}</div><div id="critics">${criticsHTML(a)}</div>${(()=>{const gs=a.info?.genres||[];const ag=!gs.length&&a.artistId?AC[a.artistId]?.genres||[]:[];
  return gs.length?`<div class="hgen">${gs.map(gchip).join("")}</div>`:ag.length?`<div class="hgen">${ag.map(gchip).join("")}<span class="small">${esc(t("artistGenres"))}</span></div>`:""})()}
 <div class="row" style="justify-content:center"><a class="btn solid" href="${esc(listenURL(a.artist,a.title,a.spid))}" target="_blank" rel="noopener">${esc(t("listen"))} · ${esc(platName())}</a>
 ${a.artistId?`<button class="btn" data-act="follow" data-k="${esc(a.artistId)}" data-n="${esc(a.artist)}" aria-pressed="${followed?"true":"false"}">${esc(followed?t("following"):t("follow"))}</button>`:""}</div>
 <div class="row hacts" id="hacts"><button class="btn sm" data-act="toList" data-k="${esc(a.id)}">＋ ${esc(t("addToList"))}</button>${saved&&(a.rating||a.review)?`<button class="btn sm" data-act="shareRev" data-k="${esc(a.id)}">↗ ${esc(t("shareRev"))}</button>`:""}</div></div>
 ${miniArtist(a)}
 <section class="panel" id="rpanel"><h3>${esc(t("yourRating"))}</h3><div class="row" style="justify-content:space-between">${stars(a.rating||0,"rate",a.id)}<span class="big">${a.rating?fmtNum(a.rating):"–"}</span></div>
 <div class="avg">${avg?`<span>${esc(t("tracksAvg"))}: <b>${fmtNum(avg)}</b> · ${esc(a.manual?t("usingManual"):t("usingAvg"))}</span>${a.manual?`<button class="btn sm" data-act="useAvg" data-k="${esc(a.id)}">${esc(t("backToAvg"))}</button>`:""}`:`<span>${esc(t("noTracksAvg"))}</span>`}</div>
 <div class="row" style="margin-top:12px"><button class="btn sm" data-act="logged" data-k="${esc(a.id)}" aria-pressed="${a.logged?"true":"false"}">${esc(a.logged?t("listenedChip"):t("markListened"))}</button>
 <button class="btn sm" data-act="backlog" data-k="${esc(a.id)}" aria-pressed="${a.backlog?"true":"false"}">${esc(a.backlog?t("saved"):t("save"))}</button>
 <button class="btn sm" data-act="fav" data-k="${esc(a.id)}" aria-pressed="${a.fav?"true":"false"}">${a.fav?"♥":"♡"} ${esc(t("favorite"))}</button></div>
 ${a.logged?`<label class="f" for="ldate">${esc(t("listenedOn"))}</label><input type="date" id="ldate" data-k="${esc(a.id)}" value="${esc(a.listened||"")}">${playsHTML(a)}`:""}</section>
 <section class="panel"><h3>${esc(t("review"))}</h3><textarea id="review" data-k="${esc(a.id)}" placeholder="${esc(t("reviewPh"))}">${esc(a.review||"")}</textarea>${ME&&a.synced?`<p style="margin:8px 0 0"><a class="linkbtn" href="#resena-${ME.id}-${encodeURIComponent(a.id)}">💬 ${esc(t("seeComments"))} ›</a></p>`:""}</section>
 <section class="panel" id="ownp">${ownHTML(a)}</section>
 ${communityHTML(a)}
 ${fichaHTML(a)}
 <section class="booklet" id="librito"><h2>${esc(t("booklet"))}</h2><p class="small">${esc(t("bookletSub"))}</p>
 ${tr&&tr.length?tr.map((x,i)=>`<div class="track"><span class="n">${esc(x.n||i+1)}</span><span>${esc(x.title)}${trackBy(a,x)}</span><span class="tst" id="tst${i}">${stars(x.r||0,"trate",a.id+"|"+i,"mini")}</span>
  ${`<div class="tmeta">${[msLen(x.len),x.writers?.length?esc(t("wrote"))+" "+esc(x.writers.join(", ")):"",x.prod?.length?esc(t("prodBy"))+" "+esc(x.prod.join(", ")):"",...(x.samples||[]).map(sm=>`<span class="smp">${esc(t("samples"))}: ${esc(sm.title)} · ${esc(sm.artist)}</span>`)].filter(Boolean).join(" · ")}${x.len||x.writers?.length||x.prod?.length?" · ":""}<a href="${esc(wsURL(a.artist,x.title))}" target="_blank" rel="noopener">WhoSampled</a> · <a href="${esc(geniusURL(a.artist,x.title))}" target="_blank" rel="noopener">Genius</a></div>`}
  <details class="tn" ${x.note?"open":""}><summary>✎ ${esc(t("trackNote"))}</summary><textarea class="tnote" data-k="${esc(a.id+"|"+i)}" placeholder="${esc(t("trackNotePh"))}">${esc(x.note||"")}</textarea></details></div>`).join("")
  :(a.mbid&&!a.info&&!a.tracksErr)||a.resolving||(a.spid&&!a.spDone)?`<p class="sub">${esc(t("loadingTracks"))}</p>`
  :`<p class="small">${esc(t("noTracks"))}</p><details class="tn"><summary>✎ ${esc(t("pasteTracks"))}</summary><textarea id="tpaste" aria-label="${esc(t("pasteTracks"))}"></textarea><p><button class="btn sm" data-act="saveTracks" data-k="${esc(a.id)}">${esc(t("saveTracks"))}</button></p></details>`}
 </section>
 <div id="delp"><p class="row" style="gap:8px">${saved?`<button class="btn sm" data-act="delAlbum" data-k="${esc(a.id)}">${esc(t("del"))}</button>`:""}</p></div></div>`};

let openedId="",jcClosed="";
const cName=c=>{if(!c||c=="XW")return c=="XW"?(S.lang=="en"?"Worldwide":"Mundial"):"";try{return new Intl.DisplayNames([S.lang],{type:"region"}).of(c)}catch(e){return c}};
const fichaHTML=a=>{const i=a.info;if(!a.mbid)return "";if(!i)return a.tracksErr?"":`<section class="panel ficha"><h3>${esc(t("info"))}</h3><p class="sub">${esc(t("loadingInfo"))}</p></section>`;
 const facts=[[t("released"),fmtDate(i.date||a.date||a.year)],[t("label"),(i.labels||[]).join(" / ")],[t("country"),cName(i.country)],[t("duration"),i.length?`${Math.round(i.length/60000)} min`:""]].filter(x=>x[1]);
 const roles=Object.keys(i.credits||{}).sort((x,y)=>{const p=ROLE_ORDER.indexOf(x),q=ROLE_ORDER.indexOf(y);return(p<0?99:p)-(q<0?99:q)});
 return `<section class="panel ficha"><h3>${esc(t("info"))}</h3>
 ${i.wiki?`<p class="wiki">${esc(i.wiki.text)}</p><p class="small"><a href="${esc(i.wiki.url)}" target="_blank" rel="noopener">${esc(t("readWiki"))}</a></p>`:""}
 <dl>${facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
 ${i.genres?.length?`<div class="row" style="gap:6px;margin:4px 0 6px">${i.genres.map(gchip).join("")}</div>`:""}
 ${roles.length?`<h4>${esc(t("creditsH"))}</h4><dl>${roles.map(r=>`<dt>${esc(roleName(r))}</dt><dd>${esc(i.credits[r].slice(0,r=="instrument"||r=="vocal"?14:8).join(" · "))}</dd>`).join("")}</dl>`:`<p class="small">${esc(t("noCredits"))}</p>`}
 ${i.samples?.length?`<h4>${esc(t("samplesH"))}</h4><ul>${i.samples.map(x=>`<li><b>${esc(x.track)}</b> ${esc(t("samplesV"))} <i>${esc(x.title)}</i> · ${esc(x.artist)}</li>`).join("")}</ul>`:""}
 ${i.sampledBy?.length?`<h4>${esc(t("sampledByH"))}</h4><ul>${i.sampledBy.slice(0,15).map(x=>`<li><i>${esc(x.title)}</i> · ${esc(x.artist)} ← <b>${esc(x.track)}</b></li>`).join("")}</ul>`:""}
 <p class="small">${esc(t("infoSrc"))} <a href="https://musicbrainz.org/release-group/${esc(a.mbid)}" target="_blank" rel="noopener">MusicBrainz</a>${i.dc?` · <a href="${esc(i.dc)}" target="_blank" rel="noopener">Discogs</a>`:""}${i.wiki?" · Wikipedia":""}.</p></section>`};
