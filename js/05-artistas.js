// ---------- Discogs (créditos extra) ----------
const DC_ROLE={"producer":"producer","co-producer":"co-producer","executive-producer":"executive producer","executive producer":"executive producer","mixed by":"mix","mastered by":"mastering","engineer":"engineer","recorded by":"recording","written-by":"writer","lyrics by":"lyricist","music by":"composer","composed by":"composer","arranged by":"arranger","vocals":"vocal","lead vocals":"vocal","backing vocals":"vocal","design":"design","art direction":"art direction","photography by":"photography","artwork":"design","illustration":"illustration","programmed by":"programming","remix":"remixer","liner notes":"liner notes"};
const INSTR=/^(guitar|bass|drums|keyboards|piano|synthesizer|percussion|saxophone|trumpet|violin|cello|organ|strings|horns|harmonica|turntables|flute|trombone|viola|banjo|mandolin|clarinet|accordion|bandoneon|programming|sampler|drum programming)/i;
const dcName=n=>(n||"").replace(/\s\(\d+\)$/,"").replace(/\*$/,"");
const dcFetch=async path=>{const r=await fetch("https://api.discogs.com/"+path);if(!r.ok)throw new Error("dc "+r.status);return r.json()};
const dcMerge=async(info,tracks,dcUrl)=>{try{
 const m=dcUrl.match(/discogs\.com\/(master|release)\/(\d+)/);if(!m)return;
 let relId=m[2];if(m[1]=="master"){const ms=await dcFetch("masters/"+m[2]);relId=ms.main_release;const have=new Set(info.genres.map(norm));for(const x of [...(ms.styles||[]),...(ms.genres||[])].map(x=>x.toLowerCase()))if(!have.has(norm(x))&&info.genres.length<7){info.genres.push(x);have.add(norm(x))}}
 const r=await dcFetch("releases/"+relId);info.dc=`https://www.discogs.com/release/${relId}`;
 const add=(roleRaw,name,track)=>{for(let role of roleRaw.split(/,\s*/)){const at=(role.match(/\[([^\]]+)\]/)||[])[1];role=role.replace(/\s*\[[^\]]*\]/,"").trim();const low=role.toLowerCase();
  let key=DC_ROLE[low],label=name;if(!key&&INSTR.test(role)){key="instrument";label=`${name} (${role.toLowerCase()}${at?" "+at.toLowerCase():""})`}
  if(!key)key=low;const list=info.credits[key]=info.credits[key]||[];const base=n=>n.toLowerCase().split(" (")[0];
  const ins=key=="instrument"?role.toLowerCase()+(at?" "+at.toLowerCase():""):"";
  const ex=list.findIndex(x=>base(x)==base(label));
  if(ex<0)list.push(label);else if(ins&&!list[ex].includes(ins))list[ex]=list[ex].includes("(")?list[ex].replace(/\)$/,`, ${ins})`):`${list[ex]} (${ins})`;
  if(track){track.prod=track.prod||[];track.writers=track.writers||[]}if(track&&(key=="producer"&&!track.prod.includes(name)))track.prod.push(name);if(track&&["writer","composer","lyricist"].includes(key)&&!track.writers.includes(name))track.writers.push(name)}};
 for(const ea of r.extraartists||[])add(ea.role||"",dcName(ea.anv||ea.name));
 const dts=(r.tracklist||[]).filter(x=>x.type_!="heading");
 dts.forEach((dt,i)=>{const tr=tracks?.[i]&&norm(tracks[i].title)==norm(dt.title)?tracks[i]:tracks?.find(x=>norm(x.title)==norm(dt.title));
  for(const ea of dt.extraartists||[])add(ea.role||"",dcName(ea.anv||ea.name),tr)});
 if(!info.labels?.length)info.labels=(r.labels||[]).map(l=>[dcName(l.name),l.catno].filter(Boolean).join(" · "));
 info.src=[...new Set([...(info.src||["MusicBrainz"]),"Discogs"])]}catch(e){}};

// ---------- Artistas: perfil ----------
const AC={};try{Object.assign(AC,JSON.parse(localStorage.getItem("audita.ac")||"{}"))}catch(e){}
const acSave=()=>{try{const keys=Object.keys(AC);if(keys.length>60)keys.sort((x,y)=>AC[x].at-AC[y].at).slice(0,keys.length-60).forEach(k=>delete AC[k]);localStorage.setItem("audita.ac",JSON.stringify(AC))}catch(e){}};
const LB_ALGOS=["session_based_days_9000_session_300_contribution_5_threshold_15_limit_50_skip_30","session_based_days_7500_session_300_contribution_5_threshold_10_limit_100_filter_True_skip_30"];
const flatSim=j=>{const out=[];const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x=="object"){if(x.artist_mbid&&x.name)out.push({id:x.artist_mbid,name:x.name,score:x.score||0});else Object.values(x).forEach(walk)}};walk(j);return out};
const artistBusy={};
const loadArtist=async(id,full)=>{const c=AC[id];if(c&&Date.now()-c.at<7*864e5&&(!full||c.full))return c;if(artistBusy[id])return artistBusy[id];
 return artistBusy[id]=(async()=>{const o=c&&c.name?{...c}:{id};try{
  const ar=await mb(`artist/${id}?inc=url-rels+artist-rels+genres`);
  Object.assign(o,{name:ar.name,type:ar.type||"",country:ar.country||"",area:ar.area?.name||"",begin:ar["life-span"]?.begin||"",end:ar["life-span"]?.ended?ar["life-span"]?.end||"":"",dis:ar.disambiguation||"",
   genres:(ar.genres||[]).sort((x,y)=>y.count-x.count).slice(0,4).map(g=>g.name)});
  const urls=(ar.relations||[]).filter(r=>r.url);const u=t2=>urls.find(r=>r.type==t2)?.url?.resource||"";
  o.wd=u("wikidata").split("/").pop();o.dc=u("discogs");o.sp=urls.map(r=>r.url.resource).find(x=>x.includes("open.spotify.com/artist"))||"";
  o.members=(ar.relations||[]).filter(r=>r.artist&&r.type=="member of band"&&r.direction=="backward").map(r=>({id:r.artist.id,name:r.artist.name,ended:!!r.ended}));
  o.memberOf=(ar.relations||[]).filter(r=>r.artist&&r.type=="member of band"&&r.direction!="backward").map(r=>({id:r.artist.id,name:r.artist.name}));
  o.collabRel=(ar.relations||[]).filter(r=>r.artist&&["collaboration","is person","supporting musician","vocal supporting musician","instrumental supporting musician"].includes(r.type)).map(r=>({id:r.artist.id,name:r.artist.name}));
  if(o.wd&&(!o.img||!o.bio||o.bioLang!=S.lang))try{
   const w=await (await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(o.wd)}&props=claims|sitelinks&format=json&origin=*`)).json();
   const en=w.entities?.[o.wd]||{};const p18=en.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
   if(p18)o.img=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p18.replace(/ /g,"_"))}?width=480`;
   const sl=en.sitelinks||{};const L=(S.lang=="en"?["en","es"]:["es","en"]).find(l=>sl[l+"wiki"]);
   if(L){const sm=await (await fetch(`https://${L}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(sl[L+"wiki"].title.replace(/ /g,"_"))}`)).json();
    if(sm.extract){o.bio=sm.extract;o.bioLang=S.lang;o.wiki=sm.content_urls?.mobile?.page||""}if(!o.img&&sm.thumbnail?.source)o.img=sm.thumbnail.source}}catch(e){}
  if(spOn()&&!o.spImg)try{const j=await sp(`search?type=artist&limit=3&q=${encodeURIComponent(o.name)}`);const hit=(j.artists?.items||[]).find(x=>norm(x.name)==norm(o.name));if(hit){o.spImg=hit.images?.[0]?.url||"";o.sp=o.sp||hit.external_urls?.spotify||""}}catch(e){}
  if(full){let off=0,total=1;const rgs=[];
   while(off<total&&off<500){const j=await mb(`release-group?artist=${id}&type=album|ep&inc=artist-credits&limit=100&offset=${off}`);total=j["release-group-count"]||0;const l=j["release-groups"]||[];rgs.push(...l);off+=100;if(!l.length)break}
   const pick=rg=>({id:rg.id,t:rg.title,y:(rg["first-release-date"]||"").slice(0,4),d:rg["first-release-date"]||"",ty:rg["primary-type"]||"",a:credit(rg["artist-credit"]),sec:rg["secondary-types"]||[]});
   const all=rgs.map(pick).sort((x,y)=>(x.d||"9999").localeCompare(y.d||"9999"));
   const solo=rg=>(rgs.find(r=>r.id==rg.id)["artist-credit"]||[]).length<=1;
   o.disco=all.filter(x=>solo(x)&&!x.sec.length);o.other=all.filter(x=>solo(x)&&x.sec.length);o.collabs=all.filter(x=>!solo(x));
   o.sim=[];for(const al of LB_ALGOS){try{const r=await fetch(`https://labs.api.listenbrainz.org/similar-artists/json?artist_mbids=${id}&algorithm=${al}`);if(r.ok){o.sim=flatSim(await r.json()).filter(x=>x.id!=id).slice(0,12);if(o.sim.length)break}}catch(e){}}
   o.full=1}
  o.at=Date.now();AC[id]=o;acSave()}catch(e){if(!o.name)o.err=1}delete artistBusy[id];return o})()};
const artPhoto=(o,cls)=>{const src=o.spImg||o.img;const ini=(o.name||"?").charAt(0);const [bg,fg]=PAL[hash(o.name||"")%PAL.length];
 return `<div class="aph ${cls||""}" style="background:${bg};color:${fg}"><span>${esc(ini)}</span>${src?`<img alt="" src="${esc(src)}" data-rm>`:""}</div>`};
const yearsActive=o=>{const b=parseInt(o.begin);if(!b)return "";const e=parseInt(o.end)||new Date().getFullYear();return e-b};
const myStats=o=>{const mine=Object.values(S.albums).filter(a=>a.artistId==o.id||(o.name&&norm(a.artist)==norm(o.name)));const rated=mine.filter(a=>a.rating);
 return{n:mine.filter(a=>a.logged||a.rating).length,avg:rated.length?Math.round(rated.reduce((s,a)=>s+a.rating,0)/rated.length*10)/10:0}};
const miniArtist=a=>{if(!a.artistId)return "";const o=AC[a.artistId];
 if(!o||!o.name){loadArtist(a.artistId).then(()=>{if(location.hash=="#disco-"+a.id){const el=$("mini-ar");if(el)el.outerHTML=miniArtist(a)}});
  return `<a class="mini-ar" id="mini-ar" href="#artista-${esc(a.artistId)}"><div class="aph"><span>${esc(a.artist.charAt(0))}</span></div><div><b>${esc(a.artist)}</b><div class="small">${esc(t("seeArtist"))}</div></div></a>`}
 const st=myStats(o);const ya=yearsActive(o);
 const nums=[o.country?cName(o.country):o.area,ya?`${ya} ${t("yearsShort")}`:"",o.disco?`${o.disco.length} ${t("albumsShort")}`:"",st.n?`${st.n} ${t("yourRated")}${st.avg?` · ★ ${fmtNum(st.avg)}`:""}`:""].filter(Boolean);
 return `<a class="mini-ar" id="mini-ar" href="#artista-${esc(a.artistId)}">${artPhoto(o)}<div><b>${esc(o.name)}</b><div class="small">${esc(nums.join(" · "))}</div>${o.genres?.length?`<div class="small">${esc(o.genres.join(", "))}</div>`:""}</div><span aria-hidden="true" class="chev">›</span></a>`};
const discoGrid=(list,o)=>`<div class="dgrid">${list.map(x=>{const a=S.albums[x.id]||tmp[x.id]||(tmp[x.id]={id:x.id,mbid:x.id,title:x.t,artist:x.a||o.name,artistId:o.id,year:x.y,date:x.d,type:x.ty,tracks:null});
 const r=S.albums[x.id]?.rating;return `<a href="#disco-${esc(x.id)}" class="dcell">${cover(a)}<div class="dt">${esc(x.t)}</div><div class="small">${esc(x.y)}${x.ty&&x.ty!="Album"?" · "+esc(x.ty):""}${r?` · <b style="color:var(--tomInk)">★${fmtNum(r)}</b>`:""}</div></a>`}).join("")}</div>`;
V.artista=id=>{const o=AC[id];
 if(!o||!o.full){loadArtist(id,true).then(()=>{if(location.hash=="#artista-"+id)route()});if(!o||!o.name)return `<p class="sub" style="margin-top:20px">${esc(t("loadingArtist"))}</p>`}
 if(o.err&&!o.name)return `<div class="note">${esc(t("offline"))}</div>`;
 const st=myStats(o);const ya=yearsActive(o);const f=S.artists[id];
 const numbers=[[o.disco?o.disco.length:"…",t("albumsShort")],[ya||"–",t("yearsShort")],[st.n,t("yourRated")],[st.avg?fmtNum(st.avg):"–",t("yourAvg")]];
 const link=(u,n)=>u?`<a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`:"";
 const plist=(l)=>l.map(x=>`<a class="chip2" href="#artista-${esc(x.id)}">${esc(x.name)}</a>`).join("");
 return `<section class="ahero">${artPhoto(o,"big")}<div><h1>${esc(o.name)}</h1><div class="sub">${esc([o.type=="Group"?t("band"):o.type=="Person"?t("soloist"):o.type,o.area||cName(o.country),o.begin?(o.begin.slice(0,4)+(o.end?"–"+o.end.slice(0,4):"")):""].filter(Boolean).join(" · "))}</div>
  ${o.genres?.length?`<div class="row" style="gap:6px">${o.genres.map(gchip).join("")}</div>`:""}
  <div class="row" style="margin-top:10px"><button class="btn sm ${f?"":"solid"}" data-act="follow" data-k="${esc(id)}" data-n="${esc(o.name)}" aria-pressed="${f?"true":"false"}">${esc(f?t("following"):t("follow"))}</button>
  <a class="btn sm" href="${esc(o.sp&&S.platform=="spotify"?o.sp:(PLATFORMS[S.platform]||PLATFORMS.spotify)[1](o.name))}" target="_blank" rel="noopener">${esc(t("listen"))}</a></div></div></section>
 <div class="stats four">${numbers.map(([n,l])=>`<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
 ${o.bio?`<p class="wiki">${esc(o.bio)}</p>`:""}
 ${!o.full?`<p class="sub">${esc(t("loadingArtist"))}</p>`:""}
 ${o.disco?.length?`<h2>${esc(t("discography"))}</h2>${discoGrid(o.disco,o)}`:""}
 ${o.collabs?.length?`<h2>${esc(t("collabs"))}</h2>${discoGrid(o.collabs,o)}`:""}
 ${o.other?.length?`<details class="more"><summary>${esc(t("liveComp"))} · ${o.other.length}</summary>${discoGrid(o.other,o)}</details>`:""}
 ${o.members?.length?`<h2>${esc(t("members"))}</h2><div class="row" style="gap:6px">${plist(o.members)}</div>`:""}
 ${o.memberOf?.length?`<h2>${esc(t("memberOf"))}</h2><div class="row" style="gap:6px">${plist(o.memberOf)}</div>`:""}
 ${o.collabRel?.length?`<h2>${esc(t("workedWith"))}</h2><div class="row" style="gap:6px">${plist(o.collabRel)}</div>`:""}
 ${o.full?`<h2>${esc(t("similar"))}</h2>${o.sim?.length?`<div class="row" style="gap:6px">${plist(o.sim)}</div>`:`<p class="small">${esc(t("noSimilar"))}</p>`}`:""}
 <div class="row" style="margin-top:22px">${link(o.wiki,"Wikipedia")}${link(`https://musicbrainz.org/artist/${id}`,"MusicBrainz")}${link(o.dc,"Discogs")}${link("https://www.whosampled.com/search/?q="+encodeURIComponent(o.name),"WhoSampled")}${link("https://genius.com/search?q="+encodeURIComponent(o.name),"Genius")}</div>`};

// ---------- Géneros ----------
const GSLUG={};const gslug=g=>{const s=g.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"x";GSLUG[s]=g;return s};
const gchip=g=>`<a class="chip2 g" href="#genero-${esc(gslug(g))}">${esc(g)}</a>`;
const FEATURED=["rock","rock en español","pop rock","indie rock","alternative rock","post-punk","shoegaze","dream pop","psychedelic rock","punk rock","heavy metal","pop","synth-pop","hip hop","trap","r&b","soul","funk","jazz","bossa nova","tango","cumbia","reggaeton","reggae","folk","singer-songwriter","electronic","house","techno","trip hop","ambient","latin","salsa","flamenco"];
let GALL=null;const loadGenreList=async()=>{if(GALL)return GALL;try{GALL=JSON.parse(localStorage.getItem("audita.genres")||"null")}catch(e){}
 if(!GALL){const r=await fetch("https://musicbrainz.org/ws/2/genre/all?fmt=txt");if(!r.ok)throw new Error("genres");GALL=(await r.text()).split("\n").map(s=>s.trim()).filter(Boolean);try{localStorage.setItem("audita.genres",JSON.stringify(GALL))}catch(e){}}
 return GALL};
const genreMatches=q=>{const n=norm(q);if(!n)return FEATURED;const list=GALL||FEATURED;const starts=list.filter(g=>norm(g).startsWith(n)),inc=list.filter(g=>!norm(g).startsWith(n)&&norm(g).includes(n));return [...starts,...inc].slice(0,60)};
const tagCount=(x,g)=>((x.tags||[]).find(tg=>tg.name.toLowerCase()==g.toLowerCase())?.count)||0;
const GC={};
const loadGenre=async g=>{if(GC[g]&&(GC[g].done||GC[g].busy))return;const o=GC[g]={busy:1,sp:[],ar:[],al:[]};const q=`tag:"${g.replace(/"/g,"")}"`;
 if(spOn())try{const j=await sp(`search?type=artist&limit=10&q=${encodeURIComponent(`genre:"${g}"`)}`);o.sp=(j.artists?.items||[]).map(x=>({name:x.name,img:x.images?.[1]?.url||x.images?.[0]?.url||""}))}catch(e){}
 try{const j=await mb(`artist?query=${encodeURIComponent(q)}&limit=60`);o.ar=(j.artists||[]).map(x=>({id:x.id,name:x.name,c:tagCount(x,g),country:x.country||"",dis:x.disambiguation||""})).sort((a,b)=>b.c-a.c).slice(0,30)}catch(e){o.err=1}
 try{const j=await mb(`release-group?query=${encodeURIComponent(q+" AND primarytype:album")}&limit=60`);o.al=(j["release-groups"]||[]).map(x=>({...fromRG(x),c:tagCount(x,g)})).sort((a,b)=>b.c-a.c).slice(0,24)}catch(e){o.err=1}
 o.busy=0;o.done=1};
V.genero=slug=>{const g=GSLUG[slug]||slug.replace(/-/g," ");const o=GC[g];
 if(!o||(!o.done&&!o.busy))loadGenre(g).then(()=>{if(location.hash=="#genero-"+slug)route()});
 const mine=Object.values(S.albums).filter(a=>(a.info?.genres||[]).some(x=>x.toLowerCase()==g.toLowerCase()));
 const spNames=new Set((o?.sp||[]).map(x=>norm(x.name)));
 const arts=[...(o?.sp||[]).map(x=>{const m=(o.ar||[]).find(y=>norm(y.name)==norm(x.name));return{...x,id:m?.id||""}}),...(o?.ar||[]).filter(x=>!spNames.has(norm(x.name)))];
 return `<div class="ghero"><div class="small">${esc(t("genre"))}</div><h1 style="text-transform:capitalize">${esc(g)}</h1></div>
 ${!o||o.busy?`<p class="sub">${esc(t("loadingGenre"))}</p>`:o.err&&!arts.length&&!o.al.length?`<div class="note">${esc(t("offline"))}</div>`:""}
 ${mine.length?`<h2>${esc(t("inYourTower"))}</h2><div class="dgrid">${mine.map(a=>`<a href="#disco-${esc(a.id)}" class="dcell">${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small">${esc(a.artist)}</div></a>`).join("")}</div>`:""}
 ${arts.length?`<h2>${esc(t("artistsTab"))}</h2><div class="glist">${arts.map(x=>{const c=AC[x.id];const ph=artPhoto({name:x.name,img:x.img||c?.img||"",spImg:c?.spImg});
  return x.id?`<a class="gart" href="#artista-${esc(x.id)}">${ph}<span>${esc(x.name)}</span></a>`:`<button class="gart" data-act="artByName" data-k="${esc(x.name)}">${ph}<span>${esc(x.name)}</span></button>`}).join("")}</div>`:""}
 ${o?.al?.length?`<h2>${esc(t("albums"))}</h2><div class="dgrid">${o.al.map(a=>{if(!S.albums[a.id])tmp[a.id]=tmp[a.id]||a;return `<a href="#disco-${esc(a.id)}" class="dcell">${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small">${esc(a.artist)}${a.year?" · "+esc(a.year):""}</div></a>`}).join("")}</div>`:""}`};

// ---------- Autocompletar (artistas y lugares) ----------
const allVenues=()=>{const base=(window.AUDITA_VENUES||[]).map(v=>({name:v[0],area:v[1],zone:v[2]}));const mine=(S.venues||[]).filter(v=>!base.some(b=>norm(b.name)==norm(v.name)));return [...mine,...base]};
const zoneLabel=z=>ZONES[z]||z||"";
let suggT,suggSeq=0;
const suggBox=(inp,items,pick)=>{let box=inp.parentElement.querySelector(".sugg");if(!box){box=document.createElement("div");box.className="sugg";box.setAttribute("role","listbox");inp.insertAdjacentElement("afterend",box)}
 if(!items.length){box.remove();return}
 box.innerHTML=items.map((it,i)=>`<button type="button" role="option" data-i="${i}"><b>${esc(it.label)}</b>${it.sub?`<span>${esc(it.sub)}</span>`:""}</button>`).join("");
 box.onpointerdown=e=>e.preventDefault();
 box.onclick=e=>{const b=e.target.closest("button[data-i]");if(!b)return;pick(items[+b.dataset.i]);box.remove()}};
const suggArtist=inp=>{const q=inp.value.trim();const seq=++suggSeq;const n=norm(q);
 const local=[...new Map([...Object.values(S.artists).map(a=>({label:a.name,id:a.mbid})),...Object.values(S.albums).map(a=>({label:a.artist,id:a.artistId||""}))].filter(x=>x.label&&(!n||norm(x.label).includes(n))).map(x=>[norm(x.label),x])).values()].slice(0,5);
 const pick=it=>{inp.value=it.label;inp.dataset.id=it.id||""};
 suggBox(inp,n?local:[],pick);clearTimeout(suggT);if(n.length<2)return;
 suggT=setTimeout(async()=>{try{const j=await mb(`artist?query=${encodeURIComponent(q)}&limit=8`);if(seq!=suggSeq||document.activeElement!==inp)return;
  const seen=new Set(local.map(x=>norm(x.label)));const rem=(j.artists||[]).filter(a=>!seen.has(norm(a.name))).map(a=>({label:a.name,id:a.id,sub:[a.disambiguation,a.area?.name||a.country].filter(Boolean).join(" · ")}));
  suggBox(inp,[...local,...rem].slice(0,9),pick)}catch(e){}},450)};
const suggVenue=inp=>{const n=norm(inp.value);if(!n){suggBox(inp,[],()=>{});return}
 const L=allVenues();const hit=[...L.filter(v=>norm(v.name).startsWith(n)||norm(v.area).startsWith(n)),...L.filter(v=>!norm(v.name).startsWith(n)&&!norm(v.area).startsWith(n)&&norm(v.name).includes(n))].slice(0,8);
 const items=hit.map(v=>({label:v.name,sub:[v.area,zoneLabel(v.zone)].filter(Boolean).join(" · "),v}));
 if(!L.some(v=>norm(v.name)==n))items.push({label:`${t("useNewVenue")} «${inp.value.trim()}»`,sub:t("newVenueSub"),manual:1});
 suggBox(inp,items,it=>{if(it.manual){inp.focus();return}inp.value=it.v.name;const c=$("sc");if(c)c.value=[it.v.area,zoneLabel(it.v.zone)].filter((x,i,a)=>x&&a.indexOf(x)==i).join(", ")})};

// ---------- Los 1000 artistas más importantes (Wikidata, por presencia en Wikipedia) ----------
const TOPS={};try{TOPS.world=JSON.parse(localStorage.getItem("audita.top")||"null");TOPS.ar=JSON.parse(localStorage.getItem("audita.top.ar")||"null")}catch(e){}
let topScope="world",topBusy={},topErr={},topQ="",topC="";
const loadTop=async(sc=topScope)=>{const T0=TOPS[sc];if(T0&&Date.now()-T0.at<30*864e5)return;if(topBusy[sc])return;topBusy[sc]=true;topErr[sc]=false;
 const L=S.lang=="en"?"en":"es";
 const q=`SELECT ?a ?mbid ?sl (SAMPLE(?img) AS ?im) (SAMPLE(?cl) AS ?c) (SAMPLE(?lb) AS ?name) WHERE {
 ?a wdt:P434 ?mbid; wikibase:sitelinks ?sl. ${sc=="ar"?"{ ?a wdt:P27 wd:Q414 } UNION { ?a wdt:P495 wd:Q414 } FILTER(?sl > 2)":"FILTER(?sl > 35)"}
 { ?a wdt:P106 ?occ. VALUES ?occ { wd:Q177220 wd:Q639669 wd:Q488205 wd:Q2252262 wd:Q36834 wd:Q183945 wd:Q130857 wd:Q855091 wd:Q753110 } }
 UNION { ?a wdt:P31 ?ty. VALUES ?ty { wd:Q215380 wd:Q5741069 wd:Q216337 wd:Q641066 wd:Q2088357 } }
 OPTIONAL { ?a wdt:P18 ?img }
 OPTIONAL { ?a wdt:P27|wdt:P495 ?co. ?co rdfs:label ?cl. FILTER(LANG(?cl) = "${L}") }
 OPTIONAL { ?a rdfs:label ?lb. FILTER(LANG(?lb) = "en") }
 } GROUP BY ?a ?mbid ?sl ORDER BY DESC(?sl) LIMIT 1000`;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),55000);
  const r=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"},signal:ac.signal});clearTimeout(tm);
  if(!r.ok)throw new Error("wd "+r.status);const j=await r.json();const seen=new Set();const list=[];
  for(const b of j.results?.bindings||[]){const id=b.mbid?.value;if(!id||seen.has(id))continue;seen.add(id);
   const im=b.im?.value?b.im.value.replace(/^http:/,"https:")+"?width=240":"";
   list.push({id,n:b.name?.value||"",c:b.c?.value||"",im});
   if(im&&!AC[id])AC[id]={id,name:b.name?.value||"",img:im.replace("width=240","width=480"),at:0}}
  TOPS[sc]={at:Date.now(),list};try{localStorage.setItem(sc=="ar"?"audita.top.ar":"audita.top",JSON.stringify(TOPS[sc]))}catch(e){}}catch(e){topErr[sc]=true}
 topBusy[sc]=false;if(location.hash=="#top")route()};
let topLimit=60;
V.top=()=>{const TOP=TOPS[topScope];if(!TOP)loadTop();const list=TOP?.list||[];
 const countries=[...list.reduce((m,x)=>x.c?m.set(x.c,(m.get(x.c)||0)+1):m,new Map())].sort((a,b)=>b[1]-a[1]).slice(0,30);
 const n=norm(topQ);const f=list.map((x,i)=>({...x,rk:i+1})).filter(x=>(!n||norm(x.n).includes(n))&&(!topC||x.c==topC));
 return `<div class="ghero"><div class="small">${esc(t("ranking"))}</div><h1>${esc(t(topScope=="ar"?"topTitleAr":"topTitle"))}</h1></div>
 <div class="seg"><button data-act="topScope" data-k="world" aria-pressed="${topScope=="world"}">${esc(t("world"))}</button><button data-act="topScope" data-k="ar" aria-pressed="${topScope=="ar"}">Argentina</button></div>
 <p class="sub">${esc(t("topSub"))}</p>
 ${!TOP?(topErr[topScope]?`<div class="note">${esc(t("offline"))}</div><p><button class="btn" data-act="topRetry">${esc(t("retry"))}</button></p>`:`<p class="sub">${esc(t("loadingTop"))}</p>`):`
 <div class="row" style="flex-wrap:nowrap"><input type="search" id="topq" placeholder="${esc(t("filterName"))}" value="${esc(topQ)}" autocomplete="off">
 ${topScope=="ar"?"":`<select id="topc" style="max-width:44%"><option value="">${esc(t("allCountries"))}</option>${countries.map(([c,k])=>`<option value="${esc(c)}" ${topC==c?"selected":""}>${esc(c)} · ${k}</option>`).join("")}</select>`}</div>
 <div class="glist top" id="toplist">${topCells(f)}</div>
 ${f.length>topLimit?`<p style="text-align:center"><button class="btn" data-act="topMore">${esc(t("showMore"))} (${f.length-topLimit})</button></p>`:""}`}`};
const topCells=f=>f.slice(0,topLimit).map(x=>`<a class="gart" href="#artista-${esc(x.id)}"><span class="rk">${x.rk}</span>${artPhoto({name:x.n,img:x.im})}<span>${esc(x.n)}</span></a>`).join("")||`<p class="sub">${esc(t("noRes"))}</p>`;

let checking=false;
V.artistas=()=>{const ars=Object.values(S.artists).sort((a,b)=>a.name.localeCompare(b.name));const news=[...S.news].sort((a,b)=>(b.date||"").localeCompare(a.date||""));
 setTimeout(()=>{if(S.news.some(n=>!n.seen)){S.news.forEach(n=>n.seen=1);persist()}},1500);
 return `<h1>${esc(t("artistsTitle"))}</h1><p class="sub">${esc(t("artistsSub"))}</p>
 <a class="btn dark" href="#top">${esc(t("exploreTop"))} ›</a>
 <h2>${esc(t("news"))}</h2><div class="row"><button class="btn dark" data-act="check" ${checking||!ars.length?"disabled":""}>${esc(checking?t("checking"):t("checkNow"))}</button>
 <span class="small">${esc(t("lastCheck"))}: ${S.lastCheck?esc(new Date(S.lastCheck).toLocaleString(S.lang=="en"?"en-US":"es-AR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})):esc(t("never"))}</span></div>
 ${news.length?`<div class="list" style="margin-top:8px">${news.slice(0,40).map(n=>{tmp[n.id]=tmp[n.id]||S.albums[n.id]||{id:n.id,mbid:n.id,title:n.title,artist:n.artist,artistId:n.artistId,year:(n.date||"").slice(0,4),type:n.type,tracks:null};
  return itemHTML(tmp[n.id],`<div style="text-align:right">${n.date>todayStr()?`<span class="chip t">${esc(t("upcoming"))}</span>`:""}<div class="small">${esc(fmtDate(n.date,{day:"numeric",month:"short",year:"numeric"}))}</div></div>`)}).join("")}</div>`:`<p class="sub">${esc(t("noNews"))}</p>`}
 <h2>${esc(t("following"))} · ${ars.length}</h2>
 ${ars.length?`<div class="list">${ars.map(ar=>`<div class="item" style="grid-template-columns:minmax(0,1fr) auto;cursor:default"><div><div class="t">${ar.mbid?`<a class="alink" href="#artista-${esc(ar.mbid)}">${esc(ar.name)}</a>`:esc(ar.name)}</div>${ar.mbid?"":`<div class="small">${esc(t("manualArtistNote"))}</div>`}
  <a class="small" href="${esc(showsURL(ar.name))}" target="_blank" rel="noopener">${esc(t("findShows"))}</a></div>
  <button class="btn sm" data-act="unfollow" data-k="${esc(ar.id)}">${esc(t("unfollow"))}</button></div>`).join("")}</div>`:`<div class="empty">${esc(t("noArtists"))}</div>`}
 <div class="note">${esc(t("showsAuto"))}</div>`};
const zoneText=()=>[...S.zones.map(z=>ZONES[z]),S.zoneOther].filter(Boolean);
const showsURL=name=>"https://www.google.com/search?q="+encodeURIComponent(`${name} show ${new Date().getFullYear()} ${zoneText().join(" OR ")||"Buenos Aires"} entradas`);
const checkNews=async(silent)=>{const ars=Object.values(S.artists).filter(a=>a.mbid);if(!ars.length||checking)return;checking=true;if(!silent&&location.hash=="#artistas")route();
 let found=0;const since=new Date(Date.now()-60*864e5);const sinceS=`${since.getFullYear()}-${pad(since.getMonth()+1)}-${pad(since.getDate())}`;
 try{for(const ar of ars){let off=0,total=1;const got=[];
  while(off<total&&off<400){const j=await mb(`release-group?artist=${ar.mbid}&type=album|ep|single&limit=100&offset=${off}`);total=j["release-group-count"]||0;const rgs=j["release-groups"]||[];got.push(...rgs);off+=100;if(!rgs.length)break}
  for(const rg of got){const d=rg["first-release-date"]||"";if(d&&d>=sinceS&&d>=(ar.since||"")&&!S.news.some(n=>n.id==rg.id)){
   S.news.push({id:rg.id,title:rg.title,artist:ar.name,artistId:ar.mbid,date:d,type:rg["primary-type"]||"",seen:0});found++}}}
  S.lastCheck=Date.now();persist();if(!silent||found)toast(t("newsFound")(found))}catch(e){if(!silent)toast(t("offline").split(".")[0])}
 checking=false;if(["#artistas",""].includes(location.hash)||location.hash=="#hoy")route();else renderTabs(cur())};

let showMode="went",editShow=null;
V.shows=()=>{const td=todayStr();const went=S.shows.filter(s=>s.date<=td).sort((a,b)=>b.date.localeCompare(a.date));const going=S.shows.filter(s=>s.date>td).sort((a,b)=>a.date.localeCompare(b.date));
 const L=showMode=="went"?went:going;
 return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p><h1>${esc(t("showsTitle"))}</h1><p class="sub">${esc(t("showsSub"))}</p>
 <div class="seg"><button data-act="shmode" data-k="went" aria-pressed="${showMode=="went"}">${esc(t("went"))} · ${went.length}</button><button data-act="shmode" data-k="going" aria-pressed="${showMode=="going"}">${esc(t("going"))} · ${going.length}</button></div>
 <p><button class="btn solid" data-act="addShow">${esc(t("addShow"))}</button></p>${annHTML()}
 ${L.length?L.map(s=>{const d=parseD(s.date);const mon=new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"short"}).format(d);
  return `<div class="show"><div class="ticket ${s.date>td?"future":""}"><small>${esc(mon)}</small><b>${d.getDate()}</b><small>${d.getFullYear()}</small></div>
  <div><h3>${s.artistId?`<a class="alink" href="#artista-${esc(s.artistId)}">${esc(s.artist)}</a>`:esc(s.artist)}</h3><div class="small">${esc([s.venue,s.city].filter(Boolean).join(" · "))}</div>${s.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(s.rating)}</div>`:""}${s.notes?`<div class="small">${esc(s.notes)}</div>`:""}</div>
  <button class="btn sm" data-act="editShow" data-k="${esc(s.id)}">${esc(t("edit"))}</button></div>`}).join(""):`<div class="empty">${esc(t(showMode=="went"?"emptyWent":"emptyGoing"))}</div>`}`};

V.ajustes=()=>{let bk="";try{bk=JSON.stringify(S)}catch(e){}
 return `<h1>${esc(t("settings"))}</h1><div style="margin-top:12px">${accountHTML()}${pushHTML()}${scrobSetHTML()}${importHTML()}</div>
 <label class="f" for="stheme">${esc(t("theme"))}</label><select id="stheme">${["auto","light","dark"].map(k=>`<option value="${k}" ${(S.theme||"auto")==k?"selected":""}>${esc(t({auto:"themeAuto",light:"themeLight",dark:"themeDark"}[k]))}</option>`).join("")}</select>
 <label class="f" for="slang">${esc(t("lang"))}</label><select id="slang"><option value="es" ${S.lang=="es"?"selected":""}>Castellano</option><option value="en" ${S.lang=="en"?"selected":""}>English</option></select>
 <label class="f" for="splat">${esc(t("platform"))}</label><select id="splat">${Object.entries(PLATFORMS).map(([k,[n]])=>`<option value="${k}" ${S.platform==k?"selected":""}>${n}</option>`).join("")}</select>
 <h2>${esc(t("zones"))}</h2>${Object.entries(ZONES).map(([k,n])=>`<label class="check"><input type="checkbox" class="zone" value="${k}" ${S.zones.includes(k)?"checked":""}>${esc(n)}</label>`).join("")}
 <label class="f" for="szone">${esc(t("otherZone"))}</label><input id="szone" value="${esc(S.zoneOther)}">
 ${SP_ID?`<h2>Spotify</h2><p class="sub">${esc(t("spTxt"))}</p><p>${spTok()?`<span class="chip t">${esc(t("spConnected"))}</span> <button class="btn sm" data-act="spOut">${esc(t("spOut"))}</button>`:`<button class="btn solid" data-act="spIn">${esc(t("spIn"))}</button>`}</p>`:""}
 <h2>${esc(t("install"))}</h2><p>${esc(t("installTxt"))}</p>
 <h2>${esc(t("backup"))}</h2><p class="sub">${esc(t("backupSub"))}</p><textarea id="bk" readonly style="min-height:80px;font-size:12px">${esc(bk)}</textarea>
 <p><button class="btn" data-act="copyBk">${esc(t("copy"))}</button></p>
 <label class="f" for="rs">${esc(t("restore"))}</label><textarea id="rs" placeholder="${esc(t("restorePh"))}" style="min-height:80px"></textarea><p><button class="btn" data-act="restore">${esc(t("restore"))}</button></p>
 <p class="small">${esc(t("credits"))} · Audita v0.1</p>`};
