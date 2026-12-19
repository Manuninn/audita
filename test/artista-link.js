// Disco sin artista vinculado: el nombre y la tarjeta buscan al artista y guardan el vínculo.
const puppeteer=require('puppeteer-core');const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const br=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await br.newPage();await pg.setViewport({width:390,height:844});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.setRequestInterception(true);
pg.on('request',r=>{const u=r.url();if(u.includes('musicbrainz.org/ws/2/artist?'))return r.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({artists:[{id:'11111111-1111-1111-1111-111111111111',name:'Charly García'}]})});if(!u.startsWith('http://localhost'))return r.abort();r.continue()});
const ST={v:1,lang:"es",platform:"spotify",zones:["caba"],albums:{a1:{id:"a1",title:"Clics modernos",artist:"Charly García",year:"1983",type:"Album",tracks:[],mbid:"",logged:true,listened:"2026-12-01",rating:5,review:"",added:1,updated:1}},artists:{},shows:[],news:[],onb:1,profile:{name:"M",user:"m"},sync:{dirty:[],dels:[],seenC:""}};
await pg.goto('http://localhost:8765/#hoy');await pg.evaluate(s=>{localStorage.clear();localStorage.setItem('audita.v1',JSON.stringify(s))},ST);await pg.reload();await W(300);
await pg.goto('http://localhost:8765/#disco-a1');await W(1200);
console.log('buttons',await pg.$$eval('[data-act=artByName]',x=>x.map(b=>b.className+":"+b.offsetWidth)));

await pg.click('.disc .sub [data-act=artByName]');await W(1200);
console.log('hash',await pg.evaluate(()=>location.hash),'saved',await pg.evaluate(()=>S.albums.a1.artistId));
await pg.goto('http://localhost:8765/#disco-a1');await W(800);console.log('now link',await pg.$$eval('.disc .sub a.alink, a.mini-ar',x=>x.length));
console.log('ERRS',errs);if(errs.length)process.exit(1);await br.close()})().catch(e=>{console.error(e);process.exit(1)});
