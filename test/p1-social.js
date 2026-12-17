// Prueba de punta a punta con Supabase simulado. Correr con el sitio servido en http://localhost:8765
const p=require('puppeteer-core');const fs=require('fs');
const ME="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",F="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const now=new Date().toISOString(),hr=new Date(Date.now()-3*3600e3).toISOString();
const DB={profiles:[{id:ME,username:"manu",name:"",bio:"",photo:"",top5:[],updated_at:"2026-12-01T00:00:00Z"},{id:F,username:"sofi",name:"Sofía",bio:"Escucho de todo",photo:"",top5:["sofi1"],updated_at:now}],
 logs:[{user_id:F,album_id:"sofi1",title:"Artaud",artist:"Pescado Rabioso",artist_id:"",mbid:"",img:"",year:"1973",rating:5,review:"Un disco que cambia cada vez que lo escucho. Spinetta en estado puro.",listened:"2026-12-16",logged:true,fav:true,backlog:false,data:{tracks:[{n:1,title:"Todas las hojas son del viento",r:5,note:"Hermosa"}]},updated_at:hr},
  {user_id:F,album_id:"sofi2",title:"Clics modernos",artist:"Charly García",artist_id:"",mbid:"",img:"",year:"1983",rating:4,review:"",listened:"2026-12-10",logged:true,fav:false,backlog:false,data:{},updated_at:"2026-12-10T12:00:00Z"}],
 follows:[{follower:ME,followee:F,created_at:now}],
 comments:[],blocks:[],reports:[],likes:[],push_subs:[],lists:[],album_cache:[],daily_picks:[],artist_follows:[]};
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
 if(u.pathname.includes("/rpc/")){const fn=u.pathname.split("/").pop();log.push("rpc "+fn);if(fn=="new_releases")return J(REL);if(fn=="feed"){const b=JSON.parse(r.postData()||"{}");let rows=DB.logs.filter(l=>l.user_id==F).map(l=>({...l,nc:0,nl:2,liked:false}));if(b.before)rows=rows.filter(l=>l.updated_at<b.before);return J(rows.slice(0,1))}if(fn=="suggest_users")return J([{id:F,username:"sofi",name:"Sofía",photo:"",n:7}]);if(fn=="album_stats_many")return J([{tkey:JSON.parse(r.postData()).tks[0],avg:4.25,n:3}]);if(fn=="album_stats")return J({n:0,dist:[0,0,0,0,0,0,0,0,0,0]});if(fn=="delete_my_account")return J(null,204);return J([])}
 const tb=u.pathname.split("/").pop();const T=DB[tb];if(!T)return J({message:"no"},404);const sp=[...u.searchParams];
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
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();if(u.includes('supabase.co')){const x=handle(r);return x?r.respond(x):r.abort()}r.abort()});return pg};
let pg=await mk();await pg.goto('http://localhost:8765/#hoy');await pg.evaluate(()=>localStorage.clear());await pg.reload();await W(1500);
console.log("1 onboarding:",pg.url(),(await pg.evaluate(()=>document.getElementById('app').innerText)).slice(0,60).replace(/\n/g," | "));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/ob1.png'});
await pg.click('[data-act=obGenre]');await W(150);await pg.click('[data-act=obNext]');await W(600);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/ob2.png'});
const st=await pg.$$('.obc .stars button');console.log("2 grid cells:",await pg.$$eval('.obc',x=>x.length),"star btns",st.length);if(st.length>8){await st[8].click();await W(300)}
console.log("  rated:",await pg.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('audita.v1')).albums).filter(a=>a.rating).length));
await pg.click('[data-act=obNext]');await W(300);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/ob3.png'});await pg.click('[data-act=obDone]');await W(800);console.log("3 after:",pg.url());
// listas
const aid=await pg.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('audita.v1')).albums)[0]?.id);
await pg.goto('http://localhost:8765/#disco-'+aid);await W(1200);await pg.click('[data-act=toList]');await W(300);await pg.click('[data-act=newListWith]');await W(300);
await pg.type('#ltitle','Mis favoritos');await pg.evaluate(()=>document.getElementById('lform').requestSubmit());await W(500);
console.log("4 lists:",await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('audita.v1'));return Object.values(s.lists||{}).map(l=>l.title+":"+l.items.length)}));
await pg.goto('http://localhost:8765/#perfil');await W(500);await pg.click('[data-act=tmode][data-k=lists]');await W(300);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/lists.png'});
await pg.click('.lcard');await W(500);console.log("5 list page:",pg.url(),(await pg.evaluate(()=>document.getElementById('app').innerText)).replace(/\n+/g," | ").slice(0,200));await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/lista.png'});
// compartir reseña (descarga)
await pg.goto('http://localhost:8765/#disco-'+aid);await W(800);console.log("6 share btn:",!!await pg.$('[data-act=shareRev]'));
const img=await pg.evaluate(async()=>{const a=Object.values(JSON.parse(localStorage.getItem('audita.v1')).albums)[0];return null});
// búsqueda esqueleto/partial
await pg.goto('http://localhost:8765/#buscar');await W(300);await pg.type('#q','cerati');await pg.keyboard.press('Enter');await W(400);console.log("7 skel/partial:",await pg.$$eval('.skel',x=>x.length),await pg.evaluate(()=>document.getElementById('sres').innerText.slice(0,80)));await W(4000);
// importar
await pg.goto('http://localhost:8765/#ajustes');await W(500);const fi=await pg.$('#impf');
require('fs').writeFileSync((process.env.SHOTS||'/tmp')+'/sp.json',JSON.stringify([...Array(5)].map((_,i)=>({ts:"2026-11-0"+(i+1)+"T10:00:00Z",ms_played:200000,master_metadata_album_album_name:"Bocanada",master_metadata_album_artist_name:"Gustavo Cerati"})).concat([{ts:"2026-11-01T10:00:00Z",ms_played:200000,master_metadata_album_album_name:"Raro",master_metadata_album_artist_name:"X"}])));
require('fs').writeFileSync((process.env.SHOTS||'/tmp')+'/rym.csv','RYM Album,First Name,Last Name,First Name localized,Last Name localized,Title,Release_Date,Rating,Ownership,Purchase Date,Media Type,Review\n1,,Spinetta,,,"Artaud",1973,10,,,,\n');
await fi.uploadFile((process.env.SHOTS||'/tmp')+'/sp.json',(process.env.SHOTS||'/tmp')+'/rym.csv');await W(800);console.log("8 import dlg:",await pg.evaluate(()=>document.querySelector('dialog,.dlg')?.innerText?.replace(/\n+/g," | ")));
await pg.click('[data-act=impGo]');await W(500);console.log("  imported:",await pg.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('audita.v1')).albums).filter(a=>a.imported).map(a=>a.title+" "+a.rating+" "+a.listened)));
// login + feed + sugeridos + invitar
await pg.goto('http://localhost:8765/?ref=sofi#amigos');await W(600);await pg.click('[data-act=amode][data-k=login]');await W(200);
await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(3000);
const p2=await mk();await p2.goto('http://localhost:8765/#amigos');await W(2500);await pg.close();pg=p2;
console.log("9 feed cards:",await pg.$$eval('.fcard',x=>x.length),"more btn:",!!await pg.$('[data-act=feedMore]'),"invite:",!!await pg.$('[data-act=invite]'));
if(await pg.$('[data-act=feedMore]')){await pg.click('[data-act=feedMore]');await W(800);console.log("  after more:",await pg.$$eval('.fcard',x=>x.length))}
console.log("10 log:",log.filter(x=>/lists|artist_follows|follows|album_cache|daily/.test(x)));
await pg.goto('http://localhost:8765/#nuevos');await W(800);
const ERRS=errs.filter(e=>!/Failed to load resource|ERR_FAILED|net::/.test(e)).slice(0,12);console.log("ERRS",ERRS);if(ERRS.length)process.exitCode=1;await b.close()})();
