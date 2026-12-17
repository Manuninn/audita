// Prueba de punta a punta con Supabase simulado. Correr con el sitio servido en http://localhost:8765
const p=require('puppeteer-core');const fs=require('fs');
const ME="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",F="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const now=new Date().toISOString(),hr=new Date(Date.now()-3*3600e3).toISOString();
const DB={profiles:[{id:ME,username:"manu",name:"",bio:"",photo:"",top5:[],updated_at:"2026-12-01T00:00:00Z"},{id:F,username:"sofi",name:"Sofía",bio:"Escucho de todo",photo:"",top5:["sofi1"],updated_at:now}],
 logs:[{user_id:F,album_id:"sofi1",title:"Artaud",artist:"Pescado Rabioso",artist_id:"",mbid:"",img:"",year:"1973",rating:5,review:"Un disco que cambia cada vez que lo escucho. Spinetta en estado puro.",listened:"2026-12-16",logged:true,fav:true,backlog:false,data:{tracks:[{n:1,title:"Todas las hojas son del viento",r:5,note:"Hermosa"}]},updated_at:hr},
  {user_id:F,album_id:"sofi2",title:"Clics modernos",artist:"Charly García",artist_id:"",mbid:"",img:"",year:"1983",rating:4,review:"",listened:"2026-12-10",logged:true,fav:false,backlog:false,data:{},updated_at:"2026-12-10T12:00:00Z"}],
 follows:[{follower:ME,followee:F,created_at:now}],
 comments:[],blocks:[],reports:[],likes:[],push_subs:[]};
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
 if(u.pathname.includes("/rpc/")){const fn=u.pathname.split("/").pop();log.push("rpc "+fn);if(fn=="new_releases")return J(REL);if(fn=="album_stats_many")return J([{tkey:JSON.parse(r.postData()).tks[0],avg:4.25,n:3}]);if(fn=="album_stats")return J({n:0,dist:[0,0,0,0,0,0,0,0,0,0]});if(fn=="delete_my_account")return J(null,204);return J([])}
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
const mk=async()=>{const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(/error|warn/.test(m.type())||/Refused|Content Security/.test(m.text()))errs.push("c:"+m.text().slice(0,200))});
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();if(u.includes('supabase.co')){const x=handle(r);return x?r.respond(x):r.abort()}r.abort()});return pg};
let pg=await mk();await pg.goto('http://localhost:8765/#hoy');
await pg.evaluate(()=>{localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify({v:1,lang:"es",platform:"spotify",zones:["caba"],zoneOther:"",albums:{x1:{id:"x1",title:"El Club de la Pelea II",artist:"Airbag",year:"2026",rating:4,logged:true,listened:"2026-12-15",updated:Date.now()}},artists:{a1:{id:"a1",mbid:"a1",name:"Duki"}},news:[{id:"n1",title:"Disco Futuro",artist:"Duki",artistId:"a1",date:"2027-01-20",type:"Album",seen:1}],shows:[],lastCheck:Date.now(),profile:{name:"Manu",user:"manu"}}))});
await pg.reload();await W(1500);
console.log("1 badge:",await pg.$$eval('#tabs a',as=>as.map(a=>a.textContent.trim())));
await pg.goto('http://localhost:8765/#amigos');await W(500);await pg.click('[data-act=amode][data-k=login]');await W(200);
await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(3000);
const p2=await mk();await p2.goto('http://localhost:8765/#nuevos');await W(2500);await pg.close();pg=p2;
console.log("2 text:",(await pg.evaluate(()=>document.getElementById('app').innerText)).replace(/\n+/g," | ").slice(0,900));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/nv1.png'});await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/nv_full.png',fullPage:true});
console.log("3 badge after visit:",await pg.$$eval('#tabs .tbadge',x=>x.length));
await pg.click('[data-act=nvF][data-k=ar]');await W(300);console.log("4 AR:",await pg.$$eval('.nvc .t',x=>x.map(e=>e.textContent)));
await pg.click('[data-act=nvF][data-k=mine]');await W(300);console.log("5 mine:",await pg.$$eval('.nvc .t',x=>x.map(e=>e.textContent)),await pg.evaluate(()=>document.getElementById('app').innerText.includes("Disco Futuro")));
await pg.click('[data-act=nvF][data-k=friends]');await W(300);console.log("6 friends:",await pg.$$eval('.nvc .t',x=>x.map(e=>e.textContent)));
await pg.click('[data-act=nvF][data-k=all]');await W(300);
const wb=await pg.$('[data-act=nvWant]');await wb.click();await W(400);console.log("7 want:",await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('audita.v1'));return Object.values(s.albums).filter(a=>a.backlog).map(a=>a.id+" "+a.title)}));
await pg.click('.nvc .nvh');await W(1500);console.log("8 disco:",pg.url(),log.filter(x=>x.startsWith("itunes")));
await pg.goto('http://localhost:8765/#hoy');await W(800);console.log("9 hoy has see all:",!!await pg.$('a[href="#nuevos"]'));
const ERRS=errs.filter(e=>!/Failed to load resource|ERR_FAILED|net::/.test(e)).slice(0,12);console.log("ERRS",ERRS);if(ERRS.length)process.exitCode=1;await b.close()})();
