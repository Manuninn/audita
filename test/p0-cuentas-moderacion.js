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
 if(u.pathname.includes("/rpc/")){const fn=u.pathname.split("/").pop();log.push("rpc "+fn);if(fn=="album_stats_many")return J([{tkey:JSON.parse(r.postData()).tks[0],avg:4.25,n:3}]);if(fn=="album_stats")return J({n:0,dist:[0,0,0,0,0,0,0,0,0,0]});if(fn=="delete_my_account")return J(null,204);return J([])}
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
const WD={results:{bindings:[{albumLabel:{value:"Disco Nuevo"},artistLabel:{value:"Banda X"},date:{value:new Date(Date.now()-3*864e5).toISOString()},sl:{value:"5"}},{albumLabel:{value:"Otro Viejo"},artistLabel:{value:"Banda Y"},date:{value:new Date(Date.now()-40*864e5).toISOString()},sl:{value:"4"}}]}};
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await p.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const mk=async()=>{const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:1});pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(/error|warn/.test(m.type())||/Refused|Content Security/.test(m.text()))errs.push("c:"+m.text().slice(0,200))});
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();if(u.includes('supabase.co')){const x=handle(r);return x?r.respond(x):r.abort()}
  if(u.includes('query.wikidata.org')&&u.includes('Q482994'))return r.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(WD)});r.abort()});return pg};
const errs=[];let pg=await mk();
await pg.goto('http://localhost:8765/#hoy');
await pg.evaluate(()=>{localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify({v:1,lang:"es",platform:"spotify",zones:["caba"],zoneOther:"",albums:{x1:{id:"x1",title:"Bocanada",artist:"Gustavo Cerati",year:"1999",rating:4.5,logged:true,listened:"2026-12-15",review:"Obra maestra",updated:Date.now()}},artists:{},news:[],shows:[],lastCheck:Date.now(),profile:{name:"Manu",user:"manu",bio:"Melómano"}}))});
await pg.reload();await W(500);await pg.goto('http://localhost:8765/#hoy');await W(1200);
console.log("1 tabs:",await pg.$$eval('#tabs a',as=>as.map(a=>a.textContent.trim())),"keep banner:",!!await pg.$('.keep'));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/q_hoy.png'});
await pg.click('[data-act=howInstall]');await W(200);console.log("2 install dlg:",await pg.evaluate(()=>document.querySelectorAll('.steps li').length));await pg.click('[data-act=closeDlg]');
await pg.click('[data-act=keepHide]');await W(200);console.log("3 banner hidden:",!await pg.$('.keep'));
await pg.goto('http://localhost:8765/#nuevos');await W(1500);console.log("4 nuevos:",(await pg.evaluate(()=>document.getElementById('app').innerText)).replace(/\n+/g," | ").slice(0,300));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/q_nuevos.png'});
await pg.goto('http://localhost:8765/#buscar');await W(300);await pg.type('#q','cerati');await pg.keyboard.press('Enter');await W(4000);console.log("5 search itunes:",log.filter(x=>x.startsWith("itunes")),await pg.evaluate(()=>document.getElementById('app').innerText.includes("Fuerza natural")));
await pg.goto('http://localhost:8765/#perfil');await W(500);console.log("6 perfil keep+shows:",!!await pg.$('.keep'),!!await pg.$('a[href="#shows"]'));
await pg.goto('http://localhost:8765/#amigos');await W(800);
console.log("6b legal link:",!!await pg.$('a[href="#terminos"]'));
await pg.click('[data-act=amode][data-k=login]');await W(200);
await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(3500);
const p2=await mk();await p2.goto('http://localhost:8765/#amigos');await W(2500);await pg.close();pg=p2;
console.log("7 owner:",await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')).owner),"x1 srv:",await pg.evaluate(()=>!!JSON.parse(localStorage.getItem('audita.v1')).albums.x1?.srv),log.filter(x=>x.startsWith("upsert")));

await pg.goto('http://localhost:8765/#usuario-sofi');await W(1500);
await pg.click('[data-act=report]');await W(200);await pg.type('#rreason','spam');await pg.evaluate(()=>document.getElementById('rform').requestSubmit());await W(800);
await pg.click('[data-act=block]');await W(200);await pg.click('.dlg [data-act=blockYes], [data-act=blockYes]');await W(1200);
console.log("9 reports:",DB.reports.length,"blocks:",DB.blocks.length,"follows:",DB.follows.length,"btn:",await pg.$eval('[data-act=block]',b=>b.textContent));
await pg.goto('http://localhost:8765/#amigos');await W(1500);console.log("10 feed cards after block:",await pg.$$eval(".fcard",x=>x.length));
await pg.goto('http://localhost:8765/#resena-'+F+'-sofi1');await W(1200);
await pg.goto('http://localhost:8765/#terminos');await W(300);console.log("11 terms:",(await pg.evaluate(()=>document.getElementById('app').innerText)).slice(0,80).replace(/\n/g," | "));
await pg.goto('http://localhost:8765/#ajustes');await W(800);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/q_ajustes.png',fullPage:true});
await pg.click('[data-act=logout]');await W(2500);
console.log("12 after logout:",await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('audita.v1'));return [Object.keys(s.albums).length,s.owner,localStorage.getItem('audita.auth'),location.hash]}));
await pg.goto('http://localhost:8765/#ajustes');await W(600);await pg.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k=="audita.v1")throw new DOMException("q","QuotaExceededError");return o.call(this,k,v)}});await pg.select('#stheme','dark');await W(700);
console.log("13 quota toast:",await pg.evaluate(()=>document.body.innerText.includes("almacenamiento")));
const ERRS=errs.filter(e=>!/Failed to load resource|ERR_FAILED|net::/.test(e)).slice(0,12);console.log("ERRS",ERRS);if(ERRS.length)process.exitCode=1;console.log(log.slice(0,40));await b.close()})();
