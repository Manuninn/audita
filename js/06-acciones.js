// ---------- Diálogos ----------
const dlg=$("dlg");
const openDlg=html=>{dlg.innerHTML=html;try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
const closeDlg=()=>{try{dlg.close()}catch(e){dlg.removeAttribute("open")}};
const manualForm=()=>openDlg(`<form id="mform"><h2 style="margin-top:0">${esc(t("addManual"))}</h2>
 <label class="f" for="mt">${esc(t("title"))}</label><input id="mt" required value="${esc(searchMode=="rg"?searchQ:"")}">
 <label class="f" for="ma">${esc(t("artist"))}</label><input id="ma" required value="${esc(searchMode=="ar"?searchQ:"")}">
 <div class="row" style="flex-wrap:nowrap"><div style="flex:1"><label class="f" for="my">${esc(t("year"))}</label><input id="my" inputmode="numeric"></div>
 <div style="flex:1"><label class="f" for="mty">${esc(t("type"))}</label><select id="mty"><option value="Album">${esc(t("album"))}</option><option value="EP">EP</option><option value="Single">${esc(t("single"))}</option></select></div></div>
 <label class="f" for="mtr">${esc(t("pasteTracks"))}</label><textarea id="mtr"></textarea>
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("add"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`);
let dlgRating=0;
const showForm=id=>{const s=S.shows.find(x=>x.id==id)||{id:"",artist:"",date:showMode=="went"?todayStr():"",venue:"",city:ZONES[S.zones[0]]||"",notes:"",rating:0};editShow=s.id;dlgRating=s.rating||0;
 openDlg(`<form id="shform"><h2 style="margin-top:0">${esc(s.id?t("edit"):t("addShow"))}</h2>
 <label class="f" for="sa">${esc(t("artist"))}</label><div class="ac"><input id="sa" required autocomplete="off" value="${esc(s.artist)}" data-id="${esc(s.artistId||"")}" placeholder="${esc(t("typeArtist"))}"></div>
 <label class="f" for="sd">${esc(t("date"))}</label><input id="sd" type="date" required value="${esc(s.date)}">
 <label class="f" for="sv">${esc(t("venue"))}</label><div class="ac"><input id="sv" autocomplete="off" value="${esc(s.venue)}" placeholder="${esc(t("typeVenue"))}"></div>
 <label class="f" for="sc">${esc(t("city"))}</label><input id="sc" value="${esc(s.city)}" list="zlist"><datalist id="zlist">${Object.values(ZONES).map(z=>`<option value="${esc(z)}">`).join("")}</datalist>
 <label class="f">${esc(t("showRating"))}</label><div id="srate">${stars(dlgRating,"srate","x")}</div>
 <label class="f" for="sn">${esc(t("notes"))}</label><textarea id="sn" style="min-height:80px">${esc(s.notes)}</textarea>
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button>
 ${s.id?`<button type="button" class="btn" data-act="delShow" data-k="${esc(s.id)}">${esc(t("delShow"))}</button>`:""}</div></form>`)};
const confirmDlg=(q,act,k)=>openDlg(`<h3 style="margin-bottom:14px">${esc(q)}</h3><div class="row"><button class="btn solid" data-act="${act}" data-k="${esc(k)}">${esc(t("yes"))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`);

// ---------- Router ----------
const cur=()=>{const h=location.hash.slice(1)||"hoy";return h.includes("=")?"amigos":h.startsWith("usuario-")?"usuario":h.startsWith("resena-")?"resena":h=="torre"?"perfil":h.startsWith("disco-")?"disco":h.startsWith("artista-")?"artista":h.startsWith("genero-")?"genero":h.startsWith("lista-")?"lista":h};
const route=()=>{const h=location.hash.slice(1)||"hoy";const c=cur();
 if(c=="disco"){const id=h.slice(6);if(!S.albums[id]&&tmp[id]){const cn=canonOf(tmp[id]);if(cn.id!=id){location.replace("#disco-"+cn.id);return}}}
 if(c=="hoy"&&!S.onb&&!Object.keys(S.albums).length&&!ME){location.replace("#bienvenida");return}document.documentElement.lang=S.lang;$("gear").setAttribute("aria-label",t("settings"));
 const y=c==lastView?scrollY:0;
 $("app").innerHTML=c=="disco"?V.disco(h.slice(6)):c=="artista"?V.artista(h.slice(8)):c=="genero"?V.genero(h.slice(7)):c=="usuario"?V.usuario(h.slice(8)):c=="lista"?V.lista(h.slice(6)):c=="resena"?V.resena(h.slice(7)):(V[c]||V.hoy)();renderTabs(TABOF(c));if(c=="hoy")fillRecoCovers();if(c=="disco"){const j=$("jc");if(j&&!j.classList.contains("open")&&jcClosed!=j.dataset.id)setTimeout(()=>j.classList.add("open"),350)}else{openedId="";jcClosed=""}
 if(c!=lastView)scrollTo(0,0);else scrollTo(0,y);lastView=c};
let lastView="";
addEventListener("hashchange",()=>{lastView="";route()});

// ---------- Acciones ----------
const setRating=(a,v)=>{a.rating=a.rating==v?0:v;a.manual=a.rating?true:false;if(!a.manual)a.rating=trackAvg(a);if(a.rating&&!a.logged){a.logged=true;a.listened=a.listened||todayStr();a.backlog=false}commit(a)};
const resolveReco=async a=>{if(a.mbid&&a.artistId)return;a.resolving=1;try{const rg=await findRG(a.title,a.artist);if(rg){const m=fromRG(rg);a.mbid=m.mbid;a.artistId=m.artistId;a.type=m.type||a.type;if(!a.tracks?.length){a.tracks=null;a.tracksErr=0}if(S.albums[a.id])persist()}}catch(e){}a.resolving=0;if(location.hash=="#disco-"+a.id)route()};
const recoFind=id=>{const r=[...(window.AUDITA_RECOS||[]),...Object.values(WDC).flatMap(w=>w.items||[]),...Object.values(EF).flatMap(m=>Object.values(m).flat())].find(r=>recoAlbum(r).id==id);return r?recoAlbum(r):null};
// Actualiza solo partes de la vista de disco, sin redibujar todo (evita parpadeos y saltos)
const patchDisco=(id,ti)=>{if(cur()!="disco"||location.hash.slice(7)!=id)return route();const d=document.createElement("div");d.innerHTML=V.disco(id);
 const sw=sel=>{const n=d.querySelector(sel),o=document.querySelector("#app "+sel);if(n&&o)o.replaceWith(n)};
 sw("#rpanel");sw("#ownp");sw("#hacts");sw("#delp");sw(".jc .back ol");sw(".jc .bk-f");if(ti!=null)sw("#tst"+ti);renderTabs("perfil")};
const flashSaved=el=>{let s=el.parentElement.querySelector(":scope > .savedtick");if(!s){s=document.createElement("span");s.className="savedtick";s.setAttribute("role","status");el.after(s)}
 s.textContent=t("savedTick");s.classList.add("on");clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove("on"),1600)};
const A={
 recoSave(k){const a=S.albums[k]||recoFind(k);a.backlog=!a.backlog;commit(a);if(a.backlog)toast(t("addedBacklog"));route();resolveReco(a)},
 recoOpen(k){const a=S.albums[k]||tmp[k]||recoFind(k);if(!S.albums[k])tmp[k]=a;if(!a.mbid||!a.artistId)a.resolving=1;location.hash="disco-"+k;resolveReco(a)},
 rate(k,v){setRating(getA(k),v);patchDisco(k)},
 jcToggle(){const j=$("jc");if(!j)return;j.classList.remove("still");const open=j.classList.toggle("open");jcClosed=open?"":j.dataset.id},
 trate(k,v){const [id,i]=k.split("|");const a=getA(id);const tr=a.tracks[+i];tr.r=tr.r==v?0:v;if(!a.manual)a.rating=trackAvg(a);if(a.rating&&!a.logged){a.logged=true;a.listened=todayStr();a.backlog=false}commit(a);patchDisco(id,+i)},
 useAvg(k){const a=getA(k);a.manual=false;a.rating=trackAvg(a);commit(a);patchDisco(k)},
 logged(k){const a=getA(k);a.logged=!a.logged;if(a.logged){a.listened=a.listened||todayStr();a.backlog=false}commit(a);patchDisco(k)},
 backlog(k){const a=getA(k);a.backlog=!a.backlog;commit(a);patchDisco(k)},
 fav(k){const a=getA(k);a.fav=!a.fav;commit(a);patchDisco(k)},
 saveTracks(k){const a=getA(k);const lines=$("tpaste").value.split("\n").map(s=>s.trim()).filter(Boolean);if(!lines.length)return;a.tracks=lines.map((x,i)=>({n:i+1,title:x.replace(/^\d+[\.\-\)]\s*/,""),r:0}));commit(a);route()},
 delAlbum(k){confirmDlg(t("delQ"),"delAlbumYes",k)},
 delAlbumYes(k){delete S.albums[k];if(ME){SY().dels.push(k);flush()}persist();closeDlg();location.hash="perfil"},
 follow(k,v,el){if(S.artists[k]){delete S.artists[k];syncArtist(k,null)}else{S.artists[k]={id:k,mbid:k,name:el.dataset.n,since:todayStr()};syncArtist(k,S.artists[k]);toast(`${t("followedT")} ${el.dataset.n}`)}persist();
  if(location.hash=="#buscar")$("sres").innerHTML=searchHTML();else route();if(S.artists[k])checkNews(true)},
 followName(){const n=searchQ.trim();if(!n)return;const id="n"+hash(n.toLowerCase()).toString(36);S.artists[id]={id,mbid:"",name:n,since:todayStr()};persist();toast(`${t("followedT")} ${n}`)},
 unfollow(k){delete S.artists[k];S.news=S.news.filter(n=>n.artistId!=k);persist();route()},
 check(){checkNews(false)},
 smode(k){searchMode=k;searchRes=null;route();if(searchQ||k=="ge")doSearch()},
 artByName:async(k,_,b)=>{const v=b?.dataset.v;try{const find=async q=>{const j=await mb(`artist?query=${encodeURIComponent(`artist:"${q}"`)}&limit=5`);return (j.artists||[]).find(x=>norm(x.name)==norm(q))||(j.artists||[])[0]};let m=await find(k);if(!m){const p=k.split(/\s+(?:&|y|and|feat\.?|ft\.?|con|x|vs\.?)\s+|,\s*/i)[0];if(p&&p!=k)m=await find(p)}
  if(!m)return toast(t("noRes"));const a=v&&getA(v);if(a&&!a.artistId){a.artistId=m.id;if(S.albums[a.id])commit(a)}location.hash="artista-"+m.id}catch(e){toast(t("offline").split(".")[0])}},
 tmode(k){towerMode=k;route()},
 dayNav(k,v,el){const n=+el.dataset.v;dayOff=n==0?0:Math.min(0,dayOff+n);lastView="";route()},
 topMore(){topLimit+=120;route()},
 topRetry(){topErr[topScope]=false;loadTop();route()},
 topScope(k){topScope=k;topQ="";topC="";topLimit=60;route()},
 starF(k,v,el){const n=+el.dataset.v;starF=n<0||starF===n?null:n;if(starF!==null&&!["listened","favs","backlog"].includes(towerMode))towerMode="listened";if(starF!==null&&towerMode=="backlog")towerMode="listened";route();if(starF!==null)$("ptabs")?.scrollIntoView({behavior:"smooth",block:"start"})},
 editProfile(){profileForm()},
 pickTop(){pickTopForm()},
 rmPhoto(){newPhoto="";$("pprev").innerHTML="<span>a</span>"},
 shmode(k){showMode=k;route()},
 manual(){manualForm()},
 addShow(){showForm()},
 editShow(k){showForm(k)},
 srate(k,v){dlgRating=dlgRating==v?0:v;$("srate").innerHTML=stars(dlgRating,"srate","x")},
 delShow(k){S.shows=S.shows.filter(s=>s.id!=k);persist();closeDlg();route()},
 closeDlg(){closeDlg()},
 spIn(){spLogin()},
 spOut(){spSave(null);route()},
 toBooklet(){$("librito")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},
 async copyBk(){try{await navigator.clipboard.writeText($("bk").value);toast(t("copied"))}catch(e){$("bk").select()}},
 restore(){try{const o=JSON.parse($("rs").value);if(!o||o.v!==1||typeof o.albums!="object")throw 0;S=Object.assign(blank(),o);persist();toast(t("restored"));route()}catch(e){toast(t("badBackup"))}}};
document.addEventListener("keydown",e=>{if((e.key=="Enter"||e.key==" ")&&e.target.matches?.("[role=button][data-act]")){e.preventDefault();e.target.click()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;e.preventDefault();const f=A[b.dataset.act];if(f)f(b.dataset.k,+b.dataset.v||0,b)});
$("gear").addEventListener("click",()=>{location.hash="ajustes"});
$("homelink").addEventListener("click",e=>{if(location.hash=="#hoy"||location.hash==""){e.preventDefault();dayOff=0;route()}scrollTo({top:0,behavior:"smooth"})});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target;
 if(f.id=="pform"){S.profile={...(S.profile||{}),name:$("pname").value.trim(),user:$("puser").value.trim().replace(/^@/,"").replace(/\s+/g,"").toLowerCase(),bio:$("pbio").value.trim(),photo:newPhoto,private:!!$("ppriv")?.checked,updated:Date.now()};persist();pushProfile();closeDlg();route()}
 if(f.id=="tform"){S.profile={...(S.profile||{}),top5:[...document.querySelectorAll(".tpick:checked")].map(x=>x.value).slice(0,5),updated:Date.now()};persist();pushProfile();closeDlg();route()}
 if(f.id=="sform"){searchQ=$("q").value;$("q").blur();doSearch()}
 if(f.id=="mform"){const a={id:uid(),mbid:"",title:$("mt").value.trim(),artist:$("ma").value.trim(),year:$("my").value.trim(),type:$("mty").value,
  tracks:$("mtr").value.split("\n").map(s=>s.trim()).filter(Boolean).map((x,i)=>({n:i+1,title:x.replace(/^\d+[\.\-\)]\s*/,""),r:0}))};
  if(!a.title||!a.artist)return;commit(a);closeDlg();location.hash="disco-"+a.id}
 if(f.id=="shform"){const s={id:editShow||uid(),artistId:$("sa").dataset.id||"",artist:$("sa").value.trim(),date:$("sd").value,venue:$("sv").value.trim(),city:$("sc").value.trim(),notes:$("sn").value.trim(),rating:dlgRating};
  if(!s.artist||!s.date)return;if(s.venue&&!allVenues().some(v=>norm(v.name)==norm(s.venue))){S.venues=S.venues||[];S.venues.push({name:s.venue,area:s.city,zone:""})}S.shows=S.shows.filter(x=>x.id!=s.id);S.shows.push(s);persist();showMode=s.date>todayStr()?"going":"went";closeDlg();route()}});
let revT;
document.addEventListener("input",e=>{const el=e.target;
 if(el.id=="review"){const a=getA(el.dataset.k);a.review=el.value;clearTimeout(revT);revT=setTimeout(()=>{commit(a);flashSaved(el)},400)}
 if(el.classList.contains("tnote")){const [id,i]=el.dataset.k.split("|");const a=getA(id);a.tracks[+i].note=el.value;clearTimeout(revT);revT=setTimeout(()=>{commit(a);flashSaved(el)},400)}
 if(el.id=="q"&&searchMode=="ge"){searchQ=el.value;$("sres").innerHTML=searchHTML()}
 if(el.id=="sa"){el.dataset.id="";suggArtist(el)}
 if(el.id=="sv")suggVenue(el)
 if(el.id=="topq"){topQ=el.value;topLimit=60;const n=norm(topQ);$("toplist").innerHTML=topCells((TOPS[topScope]?.list||[]).map((x,i)=>({...x,rk:i+1})).filter(x=>(!n||norm(x.n).includes(n))&&(!topC||x.c==topC)))}
 if(el.id=="szone"){S.zoneOther=el.value;persist()}});
document.addEventListener("change",e=>{const el=e.target;
 if(el.id=="ldate"){const a=getA(el.dataset.k);a.listened=el.value;commit(a)}
 if(el.id=="topc"){topC=el.value;topLimit=60;route()}
 if(el.id=="pphoto"&&el.files[0])avatarFrom(el.files[0]).then(d=>{newPhoto=d;$("pprev").innerHTML=`<img alt="" src="${d}">`}).catch(()=>toast("No se pudo leer la foto"));
 if(el.classList.contains("tpick")&&document.querySelectorAll(".tpick:checked").length>5){el.checked=false;toast(t("max5"))}
 if(el.id=="slang"){S.lang=el.value;persist();route()}
 if(el.id=="splat"){S.platform=el.value;persist();toast(t("savedT"))}
 if(el.classList.contains("zone")){S.zones=[...document.querySelectorAll(".zone:checked")].map(x=>x.value);persist();syncZones()}});

Object.assign(TX.es,{picksTitleDay:"Cinco discos para ese día",picksSubDay:"Lo que pasó en la música en esta fecha.",prevDay:"Día anterior",nextDay:"Día siguiente",yesterday:"Ayer",backToday:"Volver a hoy",
 thatDayYears:n=>`ese día se cumplían ${n} años`,daysAfter:n=>n==1?"un día después":`${n} días después`,daysBefore:n=>n==1?"un día antes":`${n} días antes`,isThatDay:"es ese día",top5o:"Sus 5 favoritos"});
Object.assign(TX.en,{picksTitleDay:"Five records for that day",picksSubDay:"What happened in music on this date.",prevDay:"Previous day",nextDay:"Next day",yesterday:"Yesterday",backToday:"Back to today",
 thatDayYears:n=>`${n} years that day`,daysAfter:n=>n==1?"a day later":`${n} days later`,daysBefore:n=>n==1?"a day earlier":`${n} days earlier`,isThatDay:"that's the day",top5o:"Their top 5"});
