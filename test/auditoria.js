// Prueba de punta a punta con Supabase simulado. Correr con el sitio servido en http://localhost:8765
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
const mk=async()=>{const pg=await b.newPage();await pg.setViewport({width:360,height:780,deviceScaleFactor:2});pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(/error|warn/.test(m.type())||/Refused|Content Security/.test(m.text()))errs.push("c:"+m.text().slice(0,200))});
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();if(u.includes('query.wikidata.org')&&u.includes('P444'))return r.respond(J({results:{bindings:[{score:{value:'8.5/10'},byLabel:{value:'Pitchfork'}},{score:{value:'4/5'},byLabel:{value:'AllMusic'}},{score:{value:'A-'},byLabel:{value:'Robert Christgau'}}]}}));if(u.includes('api.listenbrainz.org'))return r.respond(J({payload:{listens:[1,2,3,4].map(i=>({listened_at:Math.floor(Date.now()/1000)-i*300,track_metadata:{artist_name:'Soda Stereo',release_name:'Canción animal',track_name:'Tema '+i}}))}}));if(u.includes('supabase.co')){const x=handle(r);return x?r.respond(x):r.abort()}r.abort()});return pg};


const AL={};let k=0;const add=(id,title,artist,o={})=>{k++;AL[id]={id,title,artist,year:"1990",type:"Album",tracks:[],mbid:"",logged:true,listened:"2026-12-0"+k,rating:4,review:k==1?"Gran disco":"",added:k,updated:1000+k,...o}};
add("a1","Artaud","Pescado Rabioso");add("a2","Clics modernos","Charly García",{own:["vinyl"]});add("a3","Bocanada","Gustavo Cerati");
const ST={v:1,lang:"es",platform:"spotify",zones:["caba"],zoneOther:"",albums:AL,artists:{},shows:[{id:"s9",artist:"Babasónicos",date:"2027-02-20",venue:"Luna Park",city:"CABA",notes:"",rating:0}],news:[],onb:1,profile:{name:"Manu",user:"manu"},owner:ME,sync:{dirty:[],dels:[],seenC:""}};
const fs=require('fs');const SH=process.env.SHOTS||'/tmp';
let pg=await mk();await pg.goto('http://localhost:8765/#hoy');await pg.evaluate(s=>{localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify(s));localStorage.setItem('audita.sp',JSON.stringify({at:"SECRETO",rt:"x"}))},ST);
await pg.reload();await W(500);await pg.goto('http://localhost:8765/#hoy');await W(1200);
console.log("1 hoy feat:",await pg.$$eval('.reco.feat',x=>x.length),"compact:",await pg.$$eval('.reco:not(.feat)',x=>x.length),"next show:",await pg.$eval('.nextshow',e=>e.innerText.replace(/\n/g," ")).catch(()=>null));
await pg.goto('http://localhost:8765/#perfil');await W(600);
console.log("2 hubs:",await pg.$$eval('.hub',x=>x.map(e=>e.innerText.replace(/\n/g," "))),"sync:",await pg.$eval('[data-sync]',e=>e.innerText.replace(/\n/g," ")));
await pg.$eval('.hub[data-k=own]',e=>e.click());await W(400);console.log("  hub→tab:",await pg.$eval('[data-act=tmode][aria-pressed=true]',e=>e.dataset.k));
// copia: no incluye sesión ni tokens
const txt=await pg.evaluate(()=>bkFile());const o=JSON.parse(txt);
console.log("3 backup:",o.audita,o.version,Object.keys(o.data.albums).length,"owner?",("owner" in o.data),"sync?",("sync" in o.data),"secret?",/SECRETO|access_token|tok"/.test(txt));
fs.writeFileSync('/tmp/bk-ok.json',txt);
const o2=JSON.parse(txt);o2.data.albums.a9={id:"a9",title:"Nuevo",artist:"Alguien",logged:true,rating:5,updated:9e12};o2.data.albums.a1.review="Reseña de la copia";o2.data.albums.a1.updated=9e12;fs.writeFileSync('/tmp/bk-new.json',JSON.stringify(o2));
fs.writeFileSync('/tmp/bk-bad.json','{"hola":1}');
await pg.goto('http://localhost:8765/#ajustes');await W(600);
const up=async f=>{const el=await pg.$('#bkfile');await el.uploadFile(f);await el.evaluate(e=>e.dispatchEvent(new Event('change',{bubbles:true})));await W(500)};
await up('/tmp/bk-bad.json');console.log("4 bad file → dialog open?",await pg.evaluate(()=>document.getElementById('dlg').open),"toast:",await pg.$eval('#toast',e=>e.textContent));
await up('/tmp/bk-new.json');console.log("5 dialog:",await pg.$eval('#dlg',e=>e.innerText.replace(/\n+/g," | ").slice(0,200)));
await pg.screenshot({path:SH+'/aud-restore.png'});
await pg.$eval('[data-act=bkApply][data-k=merge]',e=>e.click());await W(500);
let S2=await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')));console.log("  merge:",Object.keys(S2.albums).sort().join(","),"a1 review:",S2.albums.a1.review,"owner kept:",S2.owner,"undo saved:",await pg.evaluate(()=>!!localStorage.getItem('audita.prerestore')));
await up('/tmp/bk-ok.json');await pg.$eval('[data-act=bkApply][data-k=replace]',e=>e.click());await W(300);console.log("  replace asks again:",await pg.$eval('#dlg',e=>e.innerText.slice(0,60).replace(/\n/g," ")));
await pg.$eval('#dlg [data-act=bkApply][data-k=replace]',e=>e.click());await W(500);S2=await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')));console.log("  replace:",Object.keys(S2.albums).sort().join(","),"a1 review:",S2.albums.a1.review);
await pg.$eval('[data-act=bkUndo]',e=>e.click());await W(500);S2=await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')));console.log("  undo:",Object.keys(S2.albums).sort().join(","),"a1 review:",S2.albums.a1.review);
// pegar texto pasa por la misma validación
await pg.$eval('details.more',e=>e.open=true);await pg.type('#rs','no es json');await pg.$eval('[data-act=restore]',e=>e.click());await W(300);console.log("6 paste bad toast:",await pg.$eval('#toast',e=>e.textContent));
// sin conexión
await pg.setOfflineMode(true);await pg.evaluate(()=>window.dispatchEvent(new Event('offline')));await W(300);console.log("7 offline bar:",await pg.$eval('#netbar',e=>e.textContent).catch(()=>null));
await pg.goto('http://localhost:8765/#perfil').catch(()=>{});await W(300);
await pg.setOfflineMode(false);await pg.evaluate(()=>window.dispatchEvent(new Event('online')));await W(300);console.log("  online, bar gone:",!await pg.$('#netbar'));
// búsqueda sin resultados → agregar a mano
await pg.goto('http://localhost:8765/#buscar');await W(400);await pg.evaluate(()=>{searchQ="zzzz";searchRes=[];document.getElementById('sres').innerHTML=searchHTML()});console.log("8 empty search manual btn:",!!await pg.$('#sres [data-act=manual]'));
// ficha: acciones arriba y estantería aparte
await pg.goto('http://localhost:8765/#disco-a2');await W(800);console.log("9 head actions:",await pg.$$eval('#hacts button',x=>x.map(e=>e.textContent.trim())),"own panel:",!!await pg.$('#ownp .fmt'));
// cuenta + error de sincronización
await pg.goto('http://localhost:8765/#amigos');await W(500);await pg.click('[data-act=amode][data-k=login]');await W(200);await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(2500);
await pg.goto('http://localhost:8765/#perfil');await W(800);console.log("10 sync logged:",await pg.$eval('[data-sync]',e=>e.innerText.replace(/\n/g," ")));
globalThis.FAIL_LOGS=1;await pg.goto('http://localhost:8765/#disco-a3');await W(500);await pg.evaluate(()=>{const a=S.albums.a3;a.rating=2;commit(a)});await W(2500);
await pg.goto('http://localhost:8765/#ajustes');await W(500);console.log("11 sync error:",await pg.$eval('[data-sync]',e=>e.innerText.replace(/\n/g," ")));
globalThis.FAIL_LOGS=0;await pg.$eval('[data-act=syncNow]',e=>e.click());await W(1500);console.log("  retry:",await pg.$eval('[data-sync]',e=>e.innerText.replace(/\n/g," ")));
// tema oscuro + escritorio
await pg.evaluate(()=>{S.theme="dark";persist();applyTheme()});await pg.setViewport({width:1280,height:900});await pg.goto('http://localhost:8765/#disco-a1');await W(900);
console.log("12 desktop sidebar:",await pg.$eval('nav.tabs',e=>Math.round(e.getBoundingClientRect().width)),"disc cols:",await pg.$eval('.disc',e=>getComputedStyle(e).gridTemplateColumns));
await pg.screenshot({path:SH+'/aud-desk-dark.png'});
const ERRS=errs.filter(e=>!/Failed to load resource|ERR_FAILED|net::|sync|ERR_INTERNET_DISCONNECTED/.test(e)).slice(0,12);console.log("ERRS",ERRS);if(ERRS.length)process.exitCode=1;await b.close()})();
