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
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.startsWith('http://localhost'))return r.continue();if(u.includes('query.wikidata.org')&&u.includes('P444'))return r.respond(J({results:{bindings:[{score:{value:'8.5/10'},byLabel:{value:'Pitchfork'}},{score:{value:'4/5'},byLabel:{value:'AllMusic'}},{score:{value:'A-'},byLabel:{value:'Robert Christgau'}}]}}));if(u.includes('api.listenbrainz.org'))return r.respond(J({payload:{listens:[1,2,3,4].map(i=>({listened_at:Math.floor(Date.now()/1000)-i*300,track_metadata:{artist_name:'Soda Stereo',release_name:'Canción animal',track_name:'Tema '+i}}))}}));if(u.includes('supabase.co')){const x=handle(r);return x?r.respond(x):r.abort()}r.abort()});return pg};

const MB="11111111-2222-4333-8444-555555555555";
const AL={};const add=(id,title,artist,o={})=>AL[id]={id,title,artist,year:"1990",type:"Album",tracks:[],mbid:"",logged:true,listened:"2026-12-0"+(Object.keys(AL).length+1),rating:4,added:1,updated:1,...o};
add("a1","Artaud","Pescado Rabioso",{mbid:MB});add("a2","Clics modernos","Charly García",{own:"vinyl"});add("a3","Bocanada","Gustavo Cerati",{own:"cd"});add("a4","Oktubre","Patricio Rey");add("a5","Mil coros","Duki",{tracks:[{n:1,title:"Intro",by:"Duki",r:0},{n:2,title:"Tumbando",by:"Duki feat. Bizarrap",r:0},{n:3,title:"Remix",by:"Duki & Nicki Nicole",r:0}],info:{tv:2,credits:{},samples:[],sampledBy:[],genres:[]}});add("a6","Tributo","Varios artistas",{tracks:[{n:1,title:"Uno",by:"Fito Páez",r:0},{n:2,title:"Dos",by:"Charly García",r:0}],info:{tv:2,credits:{},samples:[],sampledBy:[],genres:[]}});
let pg=await mk();await pg.goto('http://localhost:8765/#hoy');
await pg.evaluate(al=>{const s={v:1,lang:"es",platform:"spotify",zones:["caba"],zoneOther:"",albums:al,artists:{},shows:[],news:[],onb:1,lbUser:"manu",profile:{name:"Manu",user:"manu"}};localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify(s))},AL);
await pg.reload();await W(800);await pg.goto("http://localhost:8765/#hoy");await W(2000);
console.log("1 hoy scrob:",await pg.$$eval('.scrob .item',x=>x.map(e=>e.innerText.replace(/\n/g," ").slice(0,60))));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/p2hoy.png'});
const sb=await pg.$$('.scrob .stars button');if(sb.length){await sb[7].click();await W(400)}
console.log("  logged from scrob:",await pg.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('audita.v1')).albums).filter(a=>a.title=="Canción animal").map(a=>[a.rating,a.logged,a.listened])),"scrob left",await pg.$$eval('.scrob .item',x=>x.length));
await pg.goto('http://localhost:8765/#perfil');await W(800);
console.log("2 spines:",await pg.$$eval('.spines .spine',x=>x.length),"own tab:",await pg.$eval('[data-act=tmode][data-k=own]',e=>e.innerText.replace(/\n/g," ")));
await pg.evaluate(()=>document.querySelector('.spines').scrollIntoView());await W(200);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/p2shelf.png'});
await pg.click('[data-act=shelfOwn][data-v="1"]');await W(300);console.log("  owned spines:",await pg.$$eval('.spines .spine',x=>x.length));
await pg.click('[data-act=tmode][data-k=own]');await W(300);console.log("  own list:",await pg.$$eval('#app .list .item',x=>x.map(e=>e.innerText.replace(/\n/g," ").slice(0,50))));
await pg.goto('http://localhost:8765/#disco-a1');await W(1500);
console.log("3 critics:",await pg.$eval('#critics',e=>e.innerText.replace(/\n/g," ")));
await pg.$eval('[data-act=playAdd]',e=>e.click());await W(400);await pg.$eval('[data-act=own][data-v=cd]',e=>e.click());await W(400);
console.log("  plays/own:",await pg.evaluate(()=>{const a=JSON.parse(localStorage.getItem('audita.v1')).albums.a1;return [a.plays,a.own]}),"chips",await pg.$$eval('.plays .chip',x=>x.length));
await pg.evaluate(()=>document.getElementById('rpanel').scrollIntoView());await W(200);await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/p2disco.png'});
await pg.$eval('[data-act=playRm]',e=>e.click());await W(300);console.log("  after rm:",await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')).albums.a1.plays));
await pg.$eval('[data-act=own][data-v=vinyl]',e=>e.click());await W(300);console.log("  multi own:",await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')).albums.a1.own));
await pg.goto('http://localhost:8765/#disco-a5');await W(800);console.log("6 feats:",await pg.$$eval('.track .tby',x=>x.map(e=>e.textContent)));
await pg.goto('http://localhost:8765/#disco-a6');await W(800);console.log("  VA:",await pg.$$eval('.track .tby',x=>x.map(e=>e.textContent)));
await pg.goto('http://localhost:8765/#ajustes');await W(600);console.log("4 lbuser:",await pg.$eval('#lbuser',e=>e.value));
await pg.goto('http://localhost:8765/#amigos');await W(600);await pg.click('[data-act=amode][data-k=login]');await W(200);
await pg.type('#ae','manu@example.com');await pg.type('#ap','12345678');await pg.evaluate(()=>document.getElementById('aform').requestSubmit());await W(3000);
await pg.goto('http://localhost:8765/#shows');await W(1500);
console.log("5 ann:",await pg.$$eval('#app .panel .show',x=>x.map(e=>e.innerText.replace(/\n/g," ").slice(0,70))));
console.log('btn',await pg.$eval('[data-act=annGo]',e=>[e.outerHTML,e.disabled]));await pg.$eval('[data-act=annGo]',e=>e.click());await W(500);console.log('after',await pg.$eval('[data-act=annGo]',e=>e.outerHTML));console.log("  going:",await pg.evaluate(()=>JSON.parse(localStorage.getItem('audita.v1')).shows.map(s=>s.artist+" "+s.date)));
await pg.screenshot({path:(process.env.SHOTS||'/tmp')+'/p2shows.png'});
console.log("  log:",log.filter(x=>/profiles|my_show/.test(x)));
const ERRS=errs.filter(e=>!/Failed to load resource|ERR_FAILED|net::/.test(e)).slice(0,12);console.log("ERRS",ERRS);if(ERRS.length)process.exitCode=1;await b.close()})();
