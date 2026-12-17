// Pestaña Hoy › Para vos con ListenBrainz, MusicBrainz y Supabase simulados. Correr con el sitio servido en http://localhost:8765
const p=require('puppeteer-core');const fs=require('fs');
const ME="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",F="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const now=new Date().toISOString(),hr=new Date(Date.now()-3*3600e3).toISOString();
const DB={profiles:[{id:ME,username:"manu",name:"",bio:"",photo:"",top5:[],updated_at:"2026-12-01T00:00:00Z"},{id:F,username:"sofi",name:"Sofía",bio:"Escucho de todo",photo:"",top5:["sofi1"],updated_at:now}],
 logs:[{user_id:F,album_id:"sofi1",title:"Artaud",artist:"Pescado Rabioso",artist_id:"",mbid:"",img:"",year:"1973",rating:5,review:"Un disco que cambia cada vez que lo escucho. Spinetta en estado puro.",listened:"2026-12-16",logged:true,fav:true,backlog:false,data:{tracks:[{n:1,title:"Todas las hojas son del viento",r:5,note:"Hermosa"}]},updated_at:hr},
  {user_id:F,album_id:"sofi2",title:"Clics modernos",artist:"Charly García",artist_id:"",mbid:"",img:"",year:"1983",rating:4,review:"",listened:"2026-12-10",logged:true,fav:false,backlog:false,data:{},updated_at:"2026-12-10T12:00:00Z"}],
 follows:[{follower:ME,followee:F,created_at:now}],
 comments:[],blocks:[],reports:[],likes:[],push_subs:[],lists:[],album_cache:[],daily_picks:[],artist_follows:[{user_id:ME,mbid:'m1',name:'Wos'}]};
let cid=1;const log=[];
const J=(o,st=200,h={})=>({status:st,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','access-control-expose-headers':'content-range',...h},body:JSON.stringify(o)});
const val=v=>v=="true"?true:v=="false"?false:v=="null"?null:v;
function cond(row,k,expr){const i=expr.indexOf(".");const op=expr.slice(0,i),v=expr.slice(i+1);const x=row[k];
 if(op=="eq")return String(x)==v;if(op=="neq")return String(x)!=v;if(op=="gt")return +x>+v;
 if(op=="in"){const l=v.replace(/^\(|\)$/g,"").split(",").map(s=>s.replace(/^"|"$/g,""));return l.includes(String(x))}
 if(op=="ilike"){const re=new RegExp("^"+v.replace(/[%*]/g,".*")+"$","i");return re.test(x||"")}return true}
function filt(rows,sp){for(const [k,v] of sp){if(["select","order","limit","offset","on_conflict","columns"].includes(k))continue;
 if(k=="or"){const parts=v.replace(/^\(|\)$/g,"").split(",");rows=rows.filter(r=>parts.some(pt=>{const [c,...rest]=pt.split(".");return cond(r,c,rest.join("."))}));continue}
 rows=rows.filter(r=>cond(r,k,v))}return rows}
function handle(r){const u=new URL(r.url());const m=r.method();
 if(m=="OPTIONS")return J({},200);
 if(u.pathname.startsWith("/auth/v1/token")){log.push("login");return J({access_token:"tok",token_type:"bearer",expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,refresh_token:"rt",user:{id:ME,email:"manu@example.com",aud:"authenticated",role:"authenticated"}})}
 if(u.pathname.startsWith("/auth/v1/logout"))return J({},204);
 if(u.pathname.startsWith("/auth/v1/user"))return J({id:ME,email:"manu@example.com"});
 if(u.pathname.includes("/functions/v1/itunes")){log.push("itunes "+u.searchParams.get("op"));return J({results:u.searchParams.get("op")=="lookup"?[]:[{collectionId:123,collectionName:"Fuerza natural",artistName:"Gustavo Cerati",releaseDate:"2009-09-01T00:00:00Z",artworkUrl100:""}]})}
 if(u.pathname.includes("/rpc/")){const fn=u.pathname.split("/").pop();log.push("rpc "+fn);if(fn=="new_releases")return J(REL);if(fn=="my_show_alerts")return J([{id:"sh1",artist:"Wos",date:"2027-03-14",venue:"Movistar Arena",city:"Buenos Aires",zone:"caba",url:"https://example.com"}]);if(fn=="feed"){const b=JSON.parse(r.postData()||"{}");let rows=DB.logs.filter(l=>l.user_id==F).map(l=>({...l,nc:0,nl:2,liked:false}));if(b.before)rows=rows.filter(l=>l.updated_at<b.before);return J(rows.slice(0,1))}if(fn=="suggest_users")return J([{id:F,username:"sofi",name:"Sofía",photo:"",n:7}]);if(fn=="album_stats_many")return J([{tkey:JSON.parse(r.postData()).tks[0],avg:4.25,n:3}]);if(fn=="album_stats")return J({n:0,dist:[0,0,0,0,0,0,0,0,0,0]});if(fn=="delete_my_account")return J(null,204);return J([])}
 const tb=u.pathname.split("/").pop();const T=DB[tb];if(globalThis.FAIL_LOGS&&tb=="logs"&&r.method()=="POST")return J({message:"boom"},500);if(!T)return J({message:"no"},404);const sp=[...u.searchParams];
 const one=(r.headers()['accept']||"").includes("pgrst.object");
 if(m=="GET"||m=="HEAD"){let rows=filt(T,sp);const o=u.searchParams.get("order");if(o){const [c,d]=o.split(".");rows=[...rows].sort((a,b)=>String(a[c]).localeCompare(String(b[c]))*(d=="desc"?-1:1))}
  const lim=u.searchParams.get("limit");if(lim)rows=rows.slice(0,+lim);const rg=r.headers()['range'];if(rg){const [s,e]=rg.split("-").map(Number);rows=rows.slice(s,e+1)}
  if(m=="HEAD")return {status:200,headers:{'access-control-allow-origin':'*','access-control-expose-headers':'content-range','content-range':`0-0/${rows.length}`},body:""};
  if(one)return rows.length?J(rows[0]):J({code:"PGRST116",message:"0 rows"},406);return J(rows)}
 const body=JSON.parse(r.postData()||"null");
 if(m=="POST"){const arr=Array.isArray(body)?body:[body];const out=[];for(const b of arr){if(tb=="logs"){b.updated_at=new Date().toISOString();const i=T.findIndex(x=>x.user_id==b.user_id&&x.album_id==b.album_id);if(i>=0)T[i]={...T[i],...b};else T.push(b);out.push(b);log.push("upsert "+b.album_id+" "+b.rating)}
  else if(tb=="comments"){const c={id:cid++,created_at:new Date().toISOString(),...b};T.push(c);out.push(c);log.push("comment "+b.body)}else{T.push(b);out.push(b);log.push("insert "+tb)}}
  return one?J(out[0],201):J(out,201)}
 if(m=="PATCH"){const rows=filt(T,sp);rows.forEach(x=>Object.assign(x,body));log.push("patch "+tb+" "+JSON.stringify(body).slice(0,80));return one?(rows[0]?J(rows[0]):J({code:"PGRST116"},406)):J(rows)}
 if(m=="DELETE"){const rows=filt(T,sp);DB[tb]=T.filter(x=>!rows.includes(x));log.push("delete "+tb);return J([],200)}}
const today=new Date();const dd=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
const REL=[
 {key:"arianagrande|theeternalsunshinetourlive",title:"the eternal sunshine tour live",artist:"Ariana Grande",itid:"6839351321",img:"",date:dd(5),type:"Album",genres:["Pop"],charts:{ar:4,us:21},score:371,avg:4.5,n:3,reviews:2,friends:[F],top_user:F,top_album:"ari",top_review:"Un vivo que suena mejor que el disco de estudio. La banda está enorme.",top_rating:4.5,top_likes:3},
 {key:"airbag|elclubdelapeleaii",title:"El Club de la Pelea II",artist:"Airbag",itid:"6842010139",img:"",date:dd(2),type:"Album",genres:["Música latina"],charts:{ar:7},score:143,avg:4,n:1,reviews:0,friends:null,top_user:null,top_album:null,top_review:null,top_rating:null,top_likes:null},
 {key:"dontoliver|nitrous",title:"NITROUS",artist:"Don Toliver",itid:"6842594048",img:"",date:dd(13),type:"Album",genres:["Hip-Hop/Rap"],charts:{us:1,ar:15},score:355,avg:null,n:0,reviews:0,friends:null},
 {key:"duki|avecessolomedivierto",title:"A Veces Solo Me Divierto",artist:"Duki",itid:"6830187889",img:"",date:dd(42),type:"Album",genres:["Música latina"],charts:{ar:8},score:144,avg:null,n:0,reviews:0,friends:null},
 {key:"bom|bailaromorir",title:"BAILAR O MORIR",artist:"BOM, Miranda! & Lali",itid:"6826373481",img:"",date:dd(44),type:"Album",genres:["Música latina"],charts:{ar:2},score:150,avg:null,n:0,reviews:0,friends:null},
 {key:"justice|grandtheftautovioriginalscore",title:"Grand Theft Auto VI: Original Score",artist:"Justice",itid:"6844984231",img:"",date:dd(6),type:"Album",genres:["Electrónica"],charts:{ar:42},score:229,avg:null,n:0,reviews:0,friends:null},
 {key:"u2|carnavaldeluz",title:"Carnaval De Luz",artist:"U2",itid:"6833589758",img:"",date:dd(1),type:"EP",genres:["Alternativa"],charts:{es:41},score:154,avg:null,n:0,reviews:0,friends:null}];
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await p.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const errs=[];
const RG=(id,title,artist,arId,year,sec)=>({id,title,"primary-type":"Album","secondary-types":sec||[],"first-release-date":year+"-01-01","artist-credit":[{name:artist,artist:{id:arId,name:artist}}],tags:[{name:"rock argentino",count:5}]});
const TOP={s1:[["rg-artaud","Artaud","Pescado Rabioso"],["rg-kamikaze","Kamikaze","Luis Alberto Spinetta"],["rg-pelusa","Pelusa de Pelusa"]],c1:[["rg-bocanada","Bocanada","Gustavo Cerati"],["rg-siempre","Siempre es hoy","Gustavo Cerati"],["rg-ahi","Ahí vamos","Gustavo Cerati"]],
 f1:[["rg-fito1","El amor después del amor","Fito Páez"],["rg-fito2","Giros","Fito Páez"]],v1:[["rg-virus","Locura","Virus"]],z1:[["rg-sui","Pequeñas anécdotas sobre las instituciones","Sui Generis"]]};
globalThis.LB_DOWN=false;
const mk=async()=>{const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:1});pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(/error/.test(m.type())||/Refused|Content Security/.test(m.text()))errs.push("c:"+m.text().slice(0,200))});
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();
  if(u.includes('listenbrainz.org')){if(globalThis.LB_DOWN)return r.respond(J({error:"down"},503));
   if(u.includes('similar-artists')){const id=new URL(u).searchParams.get('artist_mbids');return r.respond(J(id=="s1"?[{artist_mbid:"f1",name:"Fito Páez",score:90},{artist_mbid:"c1",name:"Gustavo Cerati",score:80}]:id=="c1"?[{artist_mbid:"v1",name:"Virus",score:70}]:[]))}
   const m=u.match(/top-release-groups-for-artist\/([^/?]+)/);if(m){const id=m[1];const l=TOP[id]||[];
    return r.respond(J(id=="c1"?l.map(([g,n,a])=>({release_group_mbid:g,release_group_name:n,artist_name:a,artist_mbids:[id],total_listen_count:100})):l.map(([g,n,a])=>({release_group:{mbid:g,name:n,type:"Album"},artist:{artist_credit_name:a||"",artist_mbids:[id]},total_listen_count:50}))))}
   return r.respond(J({payload:{listens:[]}}))}
  if(u.includes('musicbrainz.org')){const q=new URL(u);if(q.pathname.endsWith('/release-group')&&q.searchParams.get('artist')){globalThis.MB_BROWSE=(globalThis.MB_BROWSE||0)+1;return r.respond(J({"release-groups":[RG("rg-mb1","Durazno sangrando","Invisible","s1","1975"),RG("rg-live","En vivo","Spinetta","s1","1980",["Live"])]}))}
   if(q.pathname.endsWith('/release-group'))return r.respond(J({"release-groups":[RG("rg-g1","Oktubre","Patricio Rey y sus Redonditos de Ricota","p1","1986"),RG("rg-g2","Bajo Belgrano","Spinetta Jade","s2","1983")]}));
   if(q.pathname.endsWith('/artist'))return r.respond(J({artists:[]}));return r.respond(J({}))}
  if(u.includes('coverartarchive')||u.includes('wikidata')||u.includes('wikipedia'))return r.respond({status:404,body:""});
  if(u.includes('supabase.co')){if(u.includes('/rpc/for_you')){globalThis.FORYOU=(globalThis.FORYOU||0)+1;return r.respond(J([{tkey:"x",mbid:"",title:"Artaud",artist:"Pescado Rabioso",img:"",year:"1973",album_id:"sofi1",n:1,avg:5},{tkey:"y",mbid:"rg-clics",title:"Yendo de la cama al living",artist:"Charly García",img:"",year:"1982",album_id:"q",n:2,avg:4.5}]))}
   const x=handle(r);return x?r.respond(x):r.abort()}r.abort()});return pg};
const AL={};const add=(id,title,artist,o={})=>{AL[id]={id,title,artist,year:"1990",type:"Album",tracks:[],mbid:"",logged:true,listened:"2026-12-01",rating:4.5,review:"",added:1,updated:1001,info:{genres:["rock argentino"],tv:2},...o}};
add("a1","Artaud","Pescado Rabioso",{artistId:"s1",mbid:"rg-artaud",rating:5,fav:true});add("a2","Bocanada","Gustavo Cerati",{artistId:"c1",mbid:"rg-bocanada"});add("a3","Clics modernos","Charly García",{artistId:"g1",rating:4});
add("a4","Ahí vamos","Gustavo Cerati",{logged:false,rating:0,backlog:true,mbid:"rg-ahi"});
const ST={v:1,lang:"es",platform:"spotify",zones:["caba"],zoneOther:"",albums:AL,artists:{},shows:[],news:[],onb:1,profile:{name:"Manu",user:"manu"},owner:ME,sync:{dirty:[],dels:[],seenC:""}};
const SH=process.env.SHOTS||'/tmp';const txt=async(pg,s)=>pg.$$eval(s,x=>x.map(e=>e.innerText.replace(/\s*\n\s*/g," | ")));
let pg=await mk();await pg.goto('http://localhost:8765/#hoy');await pg.evaluate(s=>{localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify(s))},ST);
await pg.reload();await W(400);await pg.goto('http://localhost:8765/#hoy');await W(800);
console.log("1 tabs:",await txt(pg,'.hoyseg button'),"selected:",await pg.$eval('.hoyseg [aria-selected=true]',e=>e.textContent),"day picks:",await pg.$$eval('.reco',x=>x.length));
await pg.$eval('.hoyseg [data-k=pv]',e=>e.click());await W(300);console.log("  loading:",await pg.$eval('#pvbox',e=>e.innerText.slice(0,60).replace(/\n/g," ")));
await W(9000);
const ids=await pg.evaluate(()=>pvItems().map(x=>x.title+" ["+x.src.join(",")+"]"));console.log("2 items:",ids.join(" · "));
console.log("  excluded diary (Artaud/Bocanada absent):",!ids.some(x=>/^Artaud|^Bocanada/.test(x)),"backlog Ahí vamos kept:",ids.some(x=>/^Ahí vamos/.test(x)),"live album filtered:",!ids.some(x=>/^En vivo/.test(x)));
console.log("  ear:",(await txt(pg,'.pvear'))[0],"filters:",await txt(pg,'.pvf button'));
console.log("  card:",(await txt(pg,'#pvcard'))[0]);console.log("  list:",(await txt(pg,'.pvit .pvt')).slice(0,4));
await pg.screenshot({path:SH+'/pv-390.png',fullPage:true});
const c1=await pg.evaluate(()=>pvCur);const seen=new Set([c1]);for(let i=0;i<5;i++){await pg.$eval('[data-act=pvDice]',e=>e.click());await W(80);seen.add(await pg.evaluate(()=>pvCur))}console.log("3 dice distinct picks in 6:",seen.size);
await pg.$eval('.pvf [data-k=sim]',e=>e.click());await W(200);console.log("4 filter sim → reasons:",await txt(pg,'.pvit .pvt .small'),"card:",await pg.$eval('#pvcard p',e=>e.textContent));
await pg.$eval('.pvf [data-k=all]',e=>e.click());await W(100);
const sv=await pg.evaluate(()=>{const x=pvItems().find(i=>i.src.includes("sim"));A.pvSave(x.id);const a=Object.values(S.albums).find(a=>a.title==x.title);return x.title+" saved="+!!a?.backlog});console.log("5 save:",sv,"btn:",await pg.evaluate(()=>[...document.querySelectorAll('[data-act=pvSave][aria-pressed=true]')].length));
const cur=await pg.evaluate(()=>{const c=pvItems().find(x=>x.id==pvCur);return c.title});await pg.$eval('#pvcard [data-act=pvNo]',e=>e.click());await W(200);
console.log("6 no me interesa:",cur,"gone:",await pg.evaluate(t=>!pvItems().some(x=>x.title==t),cur),"stored:",await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.pv.no')).length));
await pg.$eval('#pvcard .rcov',e=>e.click());await W(800);console.log("7 open →",await pg.evaluate(()=>location.hash),await pg.$eval('.disc h1',e=>e.textContent).catch(()=>null));
await pg.goto('http://localhost:8765/#hoy');await W(500);console.log("  tab remembered:",await pg.$eval('.hoyseg [aria-selected=true]',e=>e.dataset.k),"cached (no reload):",await pg.evaluate(()=>!pvBusy&&pvItems().length));
// ListenBrainz caído → discografía desde MusicBrainz
globalThis.LB_DOWN=true;await pg.evaluate(()=>{for(const k in AC)delete AC[k];A.pvRetry()});await W(9000);
console.log("8 LB down → MB browse calls:",globalThis.MB_BROWSE,"items:",await pg.evaluate(()=>pvItems().map(x=>x.title+" ["+x.src+"]").join(" · ")));globalThis.LB_DOWN=false;
// todo caído → error con reintentar
await pg.setOfflineMode(true);await pg.evaluate(()=>{PV=null;localStorage.removeItem('audita.pv');A.pvRetry()});await W(4000);console.log("  offline:",(await txt(pg,'#pvbox'))[0].slice(0,120));await pg.setOfflineMode(false);
// con cuenta: suma la comunidad
await pg.goto('http://localhost:8765/#amigos');await W(500);await pg.click('[data-act=amode][data-k=login]');await W(200);await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(2500);
await pg.goto('http://localhost:8765/#hoy');await W(300);await pg.evaluate(()=>A.pvRetry());await W(9000);
console.log("9 community rpc calls:",globalThis.FORYOU,"com items:",await pg.evaluate(()=>pvItems().filter(x=>x.src.includes("com")).map(x=>x.title+" · "+pvWhy(x))));
// pocos puntajes → estado guiado
const p2=await mk();await p2.goto('http://localhost:8765/#hoy');await p2.evaluate(s=>{localStorage.clear();const o=JSON.parse(JSON.stringify(s));o.albums={a1:o.albums.a1};localStorage.setItem('audita.v1',JSON.stringify(o));localStorage.setItem('audita.hoytab','"pv"')},ST);
await p2.reload();await W(400);await p2.goto('http://localhost:8765/#hoy');await W(9000);console.log("10 one rating:",(await txt(p2,'#pvbox .small')).join(" / ").slice(0,200));
const p3=await mk();await p3.goto('http://localhost:8765/#hoy');await p3.evaluate(s=>{localStorage.clear();const o=JSON.parse(JSON.stringify(s));o.albums={};localStorage.setItem('audita.v1',JSON.stringify(o));localStorage.setItem('audita.hoytab','"pv"')},ST);
await p3.reload();await W(400);await p3.goto('http://localhost:8765/#hoy');await W(600);console.log("11 empty diary:",(await txt(p3,'.pvneed'))[0],"bar:",await p3.$eval('.pvbar',e=>e.getAttribute('aria-valuenow')));
// escritorio
await pg.setViewport({width:1280,height:900,deviceScaleFactor:1});await pg.goto('http://localhost:8765/#hoy');await W(800);await pg.screenshot({path:SH+'/pv-1280.png'});
console.log("12 desktop card cols:",await pg.$eval('#pvcard',e=>getComputedStyle(e).gridTemplateColumns),"overflow:",await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await pg.setViewport({width:360,height:780,deviceScaleFactor:1});await pg.goto('http://localhost:8765/#hoy');await W(500);console.log("  360 overflow:",await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth));await p2.close();await p3.close();await pg.bringToFront();await pg.screenshot({path:SH+'/pv-360.png'});
console.log("ERRS",errs.filter(e=>!/Failed to load resource|ERR_|net::|wikidata/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
