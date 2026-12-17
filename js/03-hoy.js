// ---------- Recomendaciones del día ----------
const doy=(m,d)=>Math.round((Date.UTC(2001,m-1,d)-Date.UTC(2001,0,1))/864e5);
let dayOff=0;
const viewDate=()=>{const d=new Date();d.setDate(d.getDate()+dayOff);return d};
const dstr=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const mmdd=()=>{const n=viewDate();return `${pad(n.getMonth()+1)}-${pad(n.getDate())}`};
let WDC={};try{WDC=JSON.parse(localStorage.getItem("audita.wdpicks2")||"{}")||{}}catch(e){}
const wdSave=()=>{const ks=Object.keys(WDC).sort().reverse();ks.slice(20).forEach(k=>delete WDC[k]);try{localStorage.setItem("audita.wdpicks2",JSON.stringify(WDC))}catch(e){}};
const onHoy=()=>location.hash==""||location.hash=="#hoy";
let wdBusy=false;
let wdErr=false;
const wdToday=async()=>{const key=dstr(viewDate());const W=WDC[key];if(W&&(W.items.length||W.tried>2))return;if(wdBusy)return;wdBusy=true;
 const [mo,da]=mmdd().split("-").map(Number);const L=S.lang=="en"?"en":"es";
 if(SB&&!W){try{const {data}=await SB.from("daily_picks").select("items").eq("day",key).eq("lang",L).maybeSingle();
  if(data?.items?.length){WDC[key]={items:data.items,tried:1,shared:1};wdSave();wdBusy=false;if(onHoy())route();wdStories(key);return}}catch(e){}}
 const q=`SELECT ?album ?albumLabel ?artistLabel ?date ?sl ?title WHERE {
 ?album wdt:P31 wd:Q482994; p:P577/psv:P577 [wikibase:timeValue ?date; wikibase:timePrecision 11]; wikibase:sitelinks ?sl.
 FILTER(?sl > 12) FILTER(MONTH(?date) = ${mo} && DAY(?date) = ${da})
 ?album wdt:P175 ?artist.
 OPTIONAL { ?art schema:about ?album; schema:isPartOf <https://${L}.wikipedia.org/>; schema:name ?title. }
 SERVICE wikibase:label { bd:serviceParam wikibase:language "${L},es,en". } } ORDER BY DESC(?sl) LIMIT 40`;
 const prev=W?.tried||0;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),30000);
  const r=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"},signal:ac.signal});clearTimeout(tm);
  const j=await r.json();const seen=new Set();const items=[];
  for(const b of j.results?.bindings||[]){const artist=b.artistLabel?.value,title=b.albumLabel?.value,date=(b.date?.value||"").slice(0,10);
   if(!artist||!title||/^Q\d+$/.test(title)||seen.has(norm(artist)))continue;seen.add(norm(artist));
   items.push(["r",date,artist,title,+date.slice(0,4),"","",{wt:b.title?.value||"",wl:L}]);if(items.length>=8)break}
  WDC[key]={items,tried:prev+1};wdSave();if(items.length)sharePicks(key);
  wdBusy=false;wdErr=false;if(onHoy())route();wdStories(key)}catch(e){WDC[key]={items:W?.items||[],tried:prev+1};wdBusy=false;wdErr=true;if(onHoy())route()}
 wdBusy=false};
const wdStories=async key=>{const W=WDC[key];if(!W)return;let ch=false;for(const it of W.items.slice(0,5)){const x=it[7];if(it[5]||!x?.wt)continue;
 try{const sm=await (await fetch(`https://${x.wl}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(x.wt.replace(/ /g,"_"))}`)).json();
  const txt=(sm.extract||"").split(/(?<=\.)\s+/).slice(0,2).join(" ");if(txt){it[5]=it[6]=txt;ch=true}}catch(e){}}
 if(ch){wdSave();if(onHoy())route();sharePicks(key)}};
const picks=()=>{const n=viewDate(),td=doy(n.getMonth()+1,n.getDate()),md=mmdd();
 const list=(window.AUDITA_RECOS||[]).map((r,i)=>{const [y,m,d]=r[1].split("-").map(Number);let diff=doy(m,d)-td;if(diff>182)diff-=365;if(diff<-182)diff+=365;return{r,i,diff,y}});
 list.sort((a,b)=>Math.abs(a.diff)-Math.abs(b.diff)||a.diff-b.diff);
 const exact=list.filter(x=>x.diff==0);const near=list.filter(x=>x.diff!=0);
 const wd=(WDC[dstr(n)]?.items||[]).filter(r=>r[1].slice(5)==md).map(r=>({r,diff:0,y:+r[1].slice(0,4)}));
 const out=[],seen=new Set(),arts=new Set();
 for(const x of [...exact,...wd,...near]){const k=norm(x.r[2]+x.r[3]);if(seen.has(k)||(x.diff==0&&arts.has(norm(x.r[2]))&&out.length<4))continue;seen.add(k);arts.add(norm(x.r[2]));out.push(x);if(out.length==5)break}
 return out};
const recoAlbum=r=>{const id="r"+hash(r[2]+"|"+r[3]).toString(36);return{id,title:r[3],artist:r[2],year:String(r[4]),type:"Album",tracks:null,mbid:(S.recoMB||{})[id]||""}};
const norm=s=>(s||"").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,"");
const findRG=async(title,artist)=>{const j=await mb(`release-group?query=${encodeURIComponent(`releasegroup:"${title}" AND artist:"${artist}"`)}&limit=5`);
 const list=j["release-groups"]||[];return list.find(rg=>norm(credit(rg["artist-credit"])).includes(norm(artist).slice(0,6))&&norm(rg.title)==norm(title))||list[0]};
let recoBusy=false;
const fillRecoCovers=async()=>{if(recoBusy)return;recoBusy=true;S.recoMB=S.recoMB||{};
 for(const {r} of picks()){const a=recoAlbum(r);if(a.id in S.recoMB)continue;
  try{const rg=await findRG(a.title,a.artist);S.recoMB[a.id]=rg?rg.id:"";persist();
   if(rg&&(location.hash==""||location.hash=="#hoy")){const el=document.querySelector(`[data-reco="${a.id}"] .cover`);if(el)el.outerHTML=cover({...a,mbid:rg.id})}}
  catch(e){break}}
 recoBusy=false};
