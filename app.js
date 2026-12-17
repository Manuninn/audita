{
// ---------- Textos (castellano / inglés) ----------
const TX = {
es:{today:"Hoy",search:"Buscar",tower:"Torre",artists:"Artistas",shows:"Shows",settings:"Ajustes",
 picksTitle:"Cinco discos para hoy",savedTick:"Guardado ✓",jcOpen:"Abrir la caja",jcClose:"Cerrar la caja",localOnly:"Tus discos viven solo en este teléfono.",localCta:"Creá una cuenta o entrá para guardarlos en la nube y ver a tus amigos.",saveShort:"Guardar",picksSub:"Discos que salieron, artistas que nacieron, shows y canciones que tienen que ver con la fecha de hoy.",
 listen:"Escuchar",save:"Guardar para después",saved:"En la bandeja",open:"Puntuar",
 rel:"Salió el",born:"Nació el",died:"Murió el",gig:"Fue el",todayYears:n=>`hoy se cumplen ${n} años`,inDays:n=>n==1?"mañana":`en ${n} días`,agoDays:n=>n==1?"ayer":`hace ${n} días`,
 searchPh:"Disco, EP o artista",albums:"Discos y EPs",artistsTab:"Artistas",noRes:"No encontré nada con ese nombre.",
 offline:"No pude conectarme con la base de discos (MusicBrainz). En la vista previa la búsqueda no funciona; en la app instalada sí. Mientras tanto podés agregarlo a mano.",
 addManual:"Agregar a mano",follow:"Seguir",following:"Siguiendo",unfollow:"Dejar de seguir",
 towerTitle:"Tu torre",profile:"Perfil",friends:"Amigos",friendsSub:"Lo que escuchan tus amigos: sus puntajes, reseñas y comentarios.",friendsSoonT:"Se activa con las cuentas de usuario.",friendsSoon:"Para ver la actividad de tus amigos cada uno necesita una cuenta en Audita. Estoy preparando esa parte.",ofYourArtists:"de tus artistas",dna:"Tu ADN musical",topArtists:"Tus artistas más escuchados",rec1:"disco",recN:"discos",decades:"Tus décadas",yourYear:"Tu año",yourName:"Tu nombre",editProfile:"Editar perfil",addBio:"Agregá una mini bio",top5:"Tus 5 favoritos",choose:"Elegir",emptyTop5:"Marcá discos como favoritos o elegí tus 5.",last5:"Últimos escuchados",ratings:"Tus puntajes",toListen:"Por escuchar",followed:"Artistas",changePhoto:"Cambiar foto",remove:"Quitar",nameLbl:"Nombre",userLbl:"Usuario",bioLbl:"Mini bio",pickTopSub:"Elegí hasta 5 discos para mostrar en tu perfil.",max5:"Máximo 5 discos",listened:"Escuchados",backlog:"En la bandeja",favs:"Favoritos",
 thisYear:"este año",avgLbl:"promedio",favCount:"favoritos",emptyListened:"Todavía no puntuaste ningún disco. Buscá uno o arrancá por las recomendaciones de hoy.",
 emptyBacklog:"Nada en la bandeja. Guardá discos para escuchar después.",emptyFavs:"Marcá tus discos favoritos con el corazón.",
 yourRating:"Tu puntaje",tracks:"Canciones",tracksAvg:"Promedio de canciones",usingAvg:"Se usa el promedio",usingManual:"Usás tu propio puntaje",backToAvg:"Usar el promedio",
 noTracksAvg:"Puntuá canciones y el disco toma el promedio solo. También podés ponerle tu nota directamente.",
 review:"Tu reseña",reviewPh:"Qué te pareció el disco…",booklet:"El librito",ranking:"Ranking",topTitle:"Los 1000 artistas más importantes",topTitleAr:"Los 1000 artistas argentinos más importantes",world:"Mundo",topSub:"Ordenados por su presencia en Wikipedia en todos los idiomas (datos de Wikidata). Tocá uno para ver su perfil completo.",loadingTop:"Armando el ranking… puede tardar hasta un minuto la primera vez.",filterName:"Filtrar por nombre",allCountries:"Todos los países",showMore:"Mostrar más",retry:"Reintentar",exploreTop:"Explorar los 1000 más importantes",filterStars:"Filtrar por estrellas",allStars:"Todas",noStars:"Sin puntaje",showing:"Mostrando",songDate:"Una canción nombra el",isToday:"es hoy",wdFallback:"Salió un día como hoy.",typeArtist:"Escribí y elegí de la lista",typeVenue:"Ej: Movistar Arena, Luna Park…",useNewVenue:"Usar",newVenueSub:"Lugar nuevo: queda guardado para la próxima",artistGenres:"(géneros del artista)",genre:"Género",genresTab:"Géneros",loadingGenre:"Buscando artistas y discos del género…",inYourTower:"En tu torre",seeArtist:"Ver perfil",yearsShort:"años de carrera",albumsShort:"discos",yourRated:"puntuados por vos",yourAvg:"tu promedio",loadingArtist:"Armando el perfil…",band:"Banda",soloist:"Solista",discography:"Discografía",collabs:"Colaboraciones",liveComp:"En vivo, compilados y otros",members:"Integrantes",memberOf:"Integró",workedWith:"Trabajó con",similar:"Artistas similares",noSimilar:"Todavía no hay similares para este artista.",spTxt:"Conectá tu cuenta para buscar en el catálogo de Spotify y abrir cada disco directo en la app.",spIn:"Conectar Spotify",spOut:"Desconectar",spConnected:"Spotify conectado",spOk:"Spotify conectado",spFail:"No se pudo conectar Spotify",info:"Ficha del disco",loadingInfo:"Buscando canciones, créditos y samples…",released:"Salida",label:"Sello",country:"País",duration:"Duración",genres:"Géneros",creditsH:"Créditos",noCredits:"Todavía no hay créditos cargados para este disco en la base.",samplesH:"Samples",samplesV:"samplea",sampledByH:"Lo samplearon",readWiki:"Seguir leyendo en Wikipedia",infoSrc:"Datos de la comunidad, pueden estar incompletos. Fuente:",wrote:"Escrita por",prodBy:"Prod.",samples:"Samplea",bookletSub:"Canción por canción",trackNote:"Nota",trackNotePh:"Qué te pareció esta canción…",openBooklet:"Abrir el librito",rated:"puntuadas",listenedOn:"Lo escuchaste el",markListened:"Lo escuché",listenedChip:"Escuchado",
 favorite:"Favorito",loadingTracks:"Buscando canciones…",noTracks:"No hay canciones cargadas.",pasteTracks:"Pegá las canciones, una por línea",saveTracks:"Guardar canciones",
 del:"Borrar de mi diario",delQ:"¿Borrar este disco y todo lo que escribiste?",yes:"Sí, borrar",cancel:"Cancelar",
 title:"Título",artist:"Artista",year:"Año",type:"Tipo",add:"Agregar",album:"Disco",ep:"EP",single:"Simple",
 artistsTitle:"Tus artistas",artistsSub:"Seguí artistas y Audita te avisa cuando aparece un lanzamiento nuevo o anunciado.",
 news:"Novedades",checkNow:"Buscar novedades",checking:"Buscando…",noNews:"Sin novedades por ahora.",upcoming:"Próximo",
 lastCheck:"Última búsqueda",never:"nunca",noArtists:"No seguís a nadie todavía. Buscá un artista y tocá Seguir.",
 findShows:"Buscar shows en tus zonas",followByName:"Seguir por nombre",manualArtistNote:"Sin conexión a la base: no se buscan sus lanzamientos solos.",
 showsAuto:"El aviso automático de shows llega en la próxima etapa, con una búsqueda diaria. Por ahora: buscá con el botón y anotalos en Shows.",
 showsTitle:"Entradas",showsSub:"Los shows a los que fuiste y los que se vienen.",went:"Fui",going:"Voy a ir",addShow:"Agregar show",
 venue:"Lugar",city:"Zona o ciudad",date:"Fecha",notes:"Notas",showRating:"Qué tal estuvo",emptyWent:"Anotá el primer show al que fuiste.",emptyGoing:"Anotá los shows que tenés en agenda.",
 edit:"Editar",saveBtn:"Guardar",delShow:"Borrar show",
 lang:"Idioma",platform:"Dónde escuchás",zones:"Zonas para avisos de shows",otherZone:"Otra zona (opcional)",
 backup:"Copia de seguridad",backupSub:"Tus datos viven en este teléfono. Copiá este texto y guardalo en Notas para no perderlos.",copy:"Copiar",copied:"Copiado",
 restore:"Restaurar copia",restorePh:"Pegá acá una copia guardada",restored:"Datos restaurados",badBackup:"Ese texto no es una copia válida de Audita.",
 install:"Instalar en el iPhone",installTxt:"Abrí Audita en Safari, tocá Compartir y después «Agregar a inicio». Queda como una app más.",
 credits:"Datos de discos: MusicBrainz y Cover Art Archive.",savedT:"Guardado",followedT:"Siguiendo a",addedBacklog:"Guardado en la bandeja",
 newsFound:n=>n==1?"1 lanzamiento nuevo":`${n} lanzamientos nuevos`,back:"Volver"},
en:{today:"Today",search:"Search",tower:"Tower",artists:"Artists",shows:"Shows",settings:"Settings",
 picksTitle:"Five records for today",savedTick:"Saved ✓",jcOpen:"Open the case",jcClose:"Close the case",localOnly:"Your records live only on this phone.",localCta:"Sign up or log in to back them up and see your friends.",saveShort:"Save",picksSub:"Records released, artists born, shows and songs tied to today's date.",
 listen:"Listen",save:"Save for later",saved:"On deck",open:"Rate",
 rel:"Released",born:"Born",died:"Died",gig:"Played",todayYears:n=>`${n} years ago today`,inDays:n=>n==1?"tomorrow":`in ${n} days`,agoDays:n=>n==1?"yesterday":`${n} days ago`,
 searchPh:"Album, EP or artist",albums:"Albums & EPs",artistsTab:"Artists",noRes:"Nothing found with that name.",
 offline:"Couldn't reach the record database (MusicBrainz). Search doesn't work in the preview, only in the installed app. You can add it by hand meanwhile.",
 addManual:"Add by hand",follow:"Follow",following:"Following",unfollow:"Unfollow",
 towerTitle:"Your tower",profile:"Profile",friends:"Friends",friendsSub:"What your friends are listening to: their ratings, reviews and comments.",friendsSoonT:"Turns on with user accounts.",friendsSoon:"To see your friends' activity everyone needs an Audita account. That part is in progress.",ofYourArtists:"from your artists",dna:"Your music DNA",topArtists:"Your most listened artists",rec1:"record",recN:"records",decades:"Your decades",yourYear:"Your year",yourName:"Your name",editProfile:"Edit profile",addBio:"Add a short bio",top5:"Your top 5",choose:"Choose",emptyTop5:"Mark records as favorites or choose your 5.",last5:"Recently listened",ratings:"Your ratings",toListen:"To listen",followed:"Artists",changePhoto:"Change photo",remove:"Remove",nameLbl:"Name",userLbl:"Username",bioLbl:"Short bio",pickTopSub:"Pick up to 5 records to show on your profile.",max5:"5 records max",listened:"Listened",backlog:"On deck",favs:"Favorites",
 thisYear:"this year",avgLbl:"average",favCount:"favorites",emptyListened:"You haven't rated any records yet. Search one or start with today's picks.",
 emptyBacklog:"Nothing on deck. Save records to listen later.",emptyFavs:"Mark your favorite records with the heart.",
 yourRating:"Your rating",tracks:"Tracks",tracksAvg:"Track average",usingAvg:"Using the average",usingManual:"Using your own rating",backToAvg:"Use the average",
 noTracksAvg:"Rate tracks and the record takes their average. You can also set your own rating.",
 review:"Your review",reviewPh:"What did you think of the record…",booklet:"The booklet",ranking:"Ranking",topTitle:"The 1000 most important artists",topTitleAr:"The 1000 most important Argentine artists",world:"World",topSub:"Ranked by their presence on Wikipedia across languages (Wikidata data). Tap one for the full profile.",loadingTop:"Building the ranking… it can take up to a minute the first time.",filterName:"Filter by name",allCountries:"All countries",showMore:"Show more",retry:"Retry",exploreTop:"Explore the top 1000",filterStars:"Filter by stars",allStars:"All",noStars:"Unrated",showing:"Showing",songDate:"A song names",isToday:"that's today",wdFallback:"Released on a day like today.",typeArtist:"Type and pick from the list",typeVenue:"E.g. Movistar Arena, Luna Park…",useNewVenue:"Use",newVenueSub:"New venue: saved for next time",artistGenres:"(artist genres)",genre:"Genre",genresTab:"Genres",loadingGenre:"Finding artists and records in this genre…",inYourTower:"In your tower",seeArtist:"See profile",yearsShort:"years active",albumsShort:"albums",yourRated:"rated by you",yourAvg:"your average",loadingArtist:"Building the profile…",band:"Band",soloist:"Solo artist",discography:"Discography",collabs:"Collaborations",liveComp:"Live, compilations and more",members:"Members",memberOf:"Member of",workedWith:"Worked with",similar:"Similar artists",noSimilar:"No similar artists for this one yet.",spTxt:"Connect your account to search Spotify's catalog and open each record straight in the app.",spIn:"Connect Spotify",spOut:"Disconnect",spConnected:"Spotify connected",spOk:"Spotify connected",spFail:"Couldn't connect Spotify",info:"Record info",loadingInfo:"Finding tracks, credits and samples…",released:"Released",label:"Label",country:"Country",duration:"Length",genres:"Genres",creditsH:"Credits",noCredits:"No credits in the database for this record yet.",samplesH:"Samples",samplesV:"samples",sampledByH:"Sampled by",readWiki:"Keep reading on Wikipedia",infoSrc:"Community data, may be incomplete. Source:",wrote:"Written by",prodBy:"Prod.",samples:"Samples",bookletSub:"Track by track",trackNote:"Note",trackNotePh:"What did you think of this track…",openBooklet:"Open the booklet",rated:"rated",listenedOn:"Listened on",markListened:"I listened",listenedChip:"Listened",
 favorite:"Favorite",loadingTracks:"Finding tracks…",noTracks:"No tracks loaded.",pasteTracks:"Paste the tracks, one per line",saveTracks:"Save tracks",
 del:"Remove from my diary",delQ:"Remove this record and everything you wrote?",yes:"Yes, remove",cancel:"Cancel",
 title:"Title",artist:"Artist",year:"Year",type:"Type",add:"Add",album:"Album",ep:"EP",single:"Single",
 artistsTitle:"Your artists",artistsSub:"Follow artists and Audita tells you when a new or announced release shows up.",
 news:"New releases",checkNow:"Check now",checking:"Checking…",noNews:"Nothing new for now.",upcoming:"Upcoming",
 lastCheck:"Last check",never:"never",noArtists:"You don't follow anyone yet. Search an artist and tap Follow.",
 findShows:"Find shows in your areas",followByName:"Follow by name",manualArtistNote:"Not linked to the database: releases aren't checked automatically.",
 showsAuto:"Automatic show alerts arrive in the next stage, with a daily search. For now, search with the button and log them in Shows.",
 showsTitle:"Tickets",showsSub:"Shows you went to and shows coming up.",went:"Went",going:"Going",addShow:"Add show",
 venue:"Venue",city:"Area or city",date:"Date",notes:"Notes",showRating:"How was it",emptyWent:"Log the first show you went to.",emptyGoing:"Log the shows on your calendar.",
 edit:"Edit",saveBtn:"Save",delShow:"Delete show",
 lang:"Language",platform:"Where you listen",zones:"Areas for show alerts",otherZone:"Another area (optional)",
 backup:"Backup",backupSub:"Your data lives on this phone. Copy this text and keep it in Notes so you don't lose it.",copy:"Copy",copied:"Copied",
 restore:"Restore backup",restorePh:"Paste a saved backup here",restored:"Data restored",badBackup:"That text isn't a valid Audita backup.",
 install:"Install on iPhone",installTxt:"Open Audita in Safari, tap Share, then “Add to Home Screen”. It works like any other app.",
 credits:"Record data: MusicBrainz and Cover Art Archive.",savedT:"Saved",followedT:"Following",addedBacklog:"Saved to on deck",
 newsFound:n=>n==1?"1 new release":`${n} new releases`,back:"Back"}};

const PLATFORMS={spotify:["Spotify",q=>"https://open.spotify.com/search/"+encodeURIComponent(q)],
 apple:["Apple Music",q=>"https://music.apple.com/search?term="+encodeURIComponent(q)],
 ytmusic:["YouTube Music",q=>"https://music.youtube.com/search?q="+encodeURIComponent(q)],
 deezer:["Deezer",q=>"https://www.deezer.com/search/"+encodeURIComponent(q)],
 tidal:["Tidal",q=>"https://listen.tidal.com/search?q="+encodeURIComponent(q)]};
const ZONES={caba:"Capital Federal",sur:"Zona Sur AMBA",norte:"Zona Norte AMBA",oeste:"Zona Oeste AMBA",laplata:"La Plata",rosario:"Rosario",cordoba:"Córdoba",mendoza:"Mendoza"};

// ---------- Estado ----------
const KEY="audita.v1";
const blank=()=>({v:1,lang:(navigator.language||"es").startsWith("en")?"en":"es",platform:"spotify",zones:["caba","sur"],zoneOther:"",
 albums:{},artists:{},news:[],shows:[],lastCheck:0});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
let quotaWarned=false;
// Si el almacenamiento se llena: borra lo que se puede volver a bajar (cachés, fichas) y reintenta; si igual falla, avisa.
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){
 try{["audita.wdpicks2","audita.newrel","audita.top","audita.top.ar","audita.genres","audita.ac"].forEach(k=>localStorage.removeItem(k));
  Object.values(S.albums).forEach(a=>{if(a.mbid){delete a.info;delete a.mbRel}});localStorage.setItem(KEY,JSON.stringify(S))}
 catch(e2){if(!quotaWarned){quotaWarned=true;setTimeout(()=>toast(t("quotaErr")),0)}}}};
const tmp={}; // discos vistos en búsquedas, sin guardar todavía
const t=k=>(TX[S.lang]||TX.es)[k]??TX.es[k];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const uid=()=>"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const parseD=s=>{const [y,m,d]=(s||"").split("-").map(Number);return new Date(y,(m||1)-1,d||1)};
const fmtDate=(s,opt={day:"numeric",month:"long",year:"numeric"})=>{if(!s)return"";const p=s.split("-");if(p.length==1)return s;if(p.length==2)opt={month:"long",year:"numeric"};
 return new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",opt).format(parseD(s))};
const fmtNum=v=>v?v.toLocaleString(S.lang=="en"?"en-US":"es-AR",{minimumFractionDigits:1,maximumFractionDigits:1}):"–";
let toastT;const toast=m=>{const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),1800)};
const listenURL=(artist,title,spid)=>spid&&S.platform=="spotify"?"https://open.spotify.com/album/"+spid:(PLATFORMS[S.platform]||PLATFORMS.spotify)[1](`${title} ${artist}`);
const platName=()=>(PLATFORMS[S.platform]||PLATFORMS.spotify)[0];

// ---------- MusicBrainz (1 pedido por segundo) ----------
let mbChain=Promise.resolve(),mbLast=0;
const mb=path=>{const run=async()=>{const wait=Math.max(0,mbLast+1100-Date.now());if(wait)await new Promise(r=>setTimeout(r,wait));mbLast=Date.now();
 const r=await fetch("https://musicbrainz.org/ws/2/"+path+(path.includes("?")?"&":"?")+"fmt=json",{headers:{Accept:"application/json"}});
 if(!r.ok)throw new Error("mb "+r.status);return r.json()};
 const p=mbChain.then(run,run);mbChain=p.catch(()=>{});return p};
const credit=ac=>(ac||[]).map(c=>c.name+(c.joinphrase||"")).join("")||"";
const fromRG=rg=>({id:rg.id,mbid:rg.id,title:rg.title,artist:credit(rg["artist-credit"]),artistId:rg["artist-credit"]?.[0]?.artist?.id||"",
 year:(rg["first-release-date"]||"").slice(0,4),date:rg["first-release-date"]||"",type:rg["primary-type"]||"Album",tracks:null});

// ---------- Spotify (opcional, para uso propio) ----------
const SP_ID="af1828d1977248fc956cb86311ef6797"; // Client ID de la app de Spotify for Developers
const SP_REDIRECT=location.origin+location.pathname;
const spTok=()=>{try{return JSON.parse(localStorage.getItem("audita.sp")||"null")}catch(e){return null}};
const spSave=o=>{try{o?localStorage.setItem("audita.sp",JSON.stringify(o)):localStorage.removeItem("audita.sp")}catch(e){}};
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const spLogin=async()=>{const v=b64u(crypto.getRandomValues(new Uint8Array(48)));localStorage.setItem("audita.spv",v);
 const ch=b64u(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)));
 location.href="https://accounts.spotify.com/authorize?"+new URLSearchParams({client_id:SP_ID,response_type:"code",redirect_uri:SP_REDIRECT,code_challenge_method:"S256",code_challenge:ch})};
const spTokenReq=async body=>{const r=await fetch("https://accounts.spotify.com/api/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:SP_ID,...body})});
 if(!r.ok)throw new Error("sp token "+r.status);const j=await r.json();const o={at:j.access_token,rt:j.refresh_token||spTok()?.rt,exp:Date.now()+(j.expires_in-60)*1000};spSave(o);return o};
const spCallback=async()=>{const q=new URLSearchParams(location.search);const code=q.get("code");if(!code&&!q.get("error"))return;
 history.replaceState(null,"",location.pathname+"#ajustes");
 if(code)try{await spTokenReq({grant_type:"authorization_code",code,redirect_uri:SP_REDIRECT,code_verifier:localStorage.getItem("audita.spv")||""});toast(t("spOk"))}catch(e){toast(t("spFail"))}
 route()};
const sp=async path=>{let o=spTok();if(!o)throw new Error("no sp");if(Date.now()>o.exp)o=await spTokenReq({grant_type:"refresh_token",refresh_token:o.rt});
 const r=await fetch("https://api.spotify.com/v1/"+path,{headers:{Authorization:"Bearer "+o.at}});if(r.status==401){spSave(null);throw new Error("sp 401")}if(!r.ok)throw new Error("sp "+r.status);return r.json()};
const spOn=()=>!!(SP_ID&&spTok());
const fromSP=al=>({id:"s"+al.id,spid:al.id,title:al.name,artist:(al.artists||[]).map(x=>x.name).join(", "),year:(al.release_date||"").slice(0,4),date:al.release_date||"",
 type:al.album_type=="single"?(al.total_tracks>3?"EP":"Single"):al.album_type=="compilation"?"Compilation":"Album",img:al.images?.[0]?.url||"",mbid:"",tracks:null});
const spDetails=async a=>{if(!a.spid||a.spDone||a.spBusy)return;a.spBusy=1;try{
 const al=await sp(`albums/${a.spid}`);a.img=al.images?.[0]?.url||a.img;
 if(!a.tracks?.length)a.tracks=(al.tracks?.items||[]).map(x=>({n:(al.tracks.items.some(y=>y.disc_number>1)?x.disc_number+"-":"")+x.track_number,title:x.name,len:x.duration_ms,r:0}));
 const upc=al.external_ids?.upc;
 if(upc)try{const j=await mb(`release?query=barcode:${encodeURIComponent(upc)}&limit=1`);const rel=(j.releases||[])[0];if(rel?.["release-group"]?.id){a.mbid=rel["release-group"].id;a.mbRel=rel.id}}catch(e){}
 if(!a.mbid)try{const rg=await findRG(a.title,a.artist.split(", ")[0]);if(rg&&norm(rg.title)==norm(a.title)){a.mbid=rg.id;a.artistId=rg["artist-credit"]?.[0]?.artist?.id||""}}catch(e){}
 if(a.mbid&&!a.artistId)try{const g=await mb(`release-group/${a.mbid}?inc=artist-credits`);a.artistId=g["artist-credit"]?.[0]?.artist?.id||""}catch(e){}
 a.spDone=1;if(S.albums[a.id])persist()}catch(e){a.spDone=1}a.spBusy=0;if(location.hash=="#disco-"+a.id)route()};

const cleanTitle=t2=>(t2||"").replace(/\s+-\s+.*(remaster|version|live|mono|stereo|edit|mix).*$/i,"").replace(/\s*[\(\[](feat|ft|with|remaster|live|mono|stereo|bonus|demo|edit)[^\)\]]*[\)\]]/ig,"").trim();
const mainArtist=a=>(a||"").split(/,|\s+(?:feat\.?|ft\.?)\s+/i)[0].trim();
const wsSeg=x=>encodeURIComponent(x.trim().replace(/\s+/g,"-")).replace(/%2C/g,",").replace(/%27/g,"'");
const wsURL=(artist,title)=>`https://www.whosampled.com/${wsSeg(mainArtist(artist))}/${wsSeg(cleanTitle(title))}/`;
const gSlug=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/['’.]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase();
const geniusURL=(artist,title)=>{const sl=gSlug(mainArtist(artist)+" "+cleanTitle(title));return `https://genius.com/${sl.charAt(0).toUpperCase()+sl.slice(1)}-lyrics`};
// ---------- Tapas ----------
const PAL=[["#FF4A1C","#17161A"],["#17161A","#F3ECDF"],["#CFD3DC","#17161A"],["#F3ECDF","#FF4A1C"],["#2E4BFF","#F3ECDF"],["#F2C14E","#17161A"],["#0F7B6C","#F3ECDF"],["#E8B4C8","#17161A"]];
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const cover=(a,sz=250)=>{const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];const ini=(a.title||"?").replace(/^[^\p{L}\p{N}]+/u,"").charAt(0)||"?";
 const img=a.img?`<img alt="" loading="lazy" src="${esc(a.img)}" data-rm>`:a.mbid?`<img alt="" loading="lazy" src="https://coverartarchive.org/release-group/${esc(a.mbid)}/front-${sz}" data-rm>`:"";
 return `<div class="cover" style="background:${bg};color:${fg}"><div class="ph"><b>${esc(ini)}</b><span>${esc(a.artist)}</span></div>${img}</div>`};

// ---------- Estrellas con medias ----------
const STAR="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z";
const stars=(val,act,key,cls="")=>{let h=`<span class="stars ${cls}" role="group" aria-label="${esc(t("yourRating"))}: ${val||0}">`;
 for(let i=1;i<=5;i++){const fill=val>=i?1:val>=i-.5?.5:0;const cid="c"+Math.random().toString(36).slice(2,8);
  h+=`<span class="s"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${cid}"><rect width="${12*fill*2}" height="24"/></clipPath></defs>
  <path d="${STAR}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="${STAR}" fill="var(--tom)" stroke="var(--tom)" stroke-width="1.4" stroke-linejoin="round" clip-path="url(#${cid})"/></svg>
  <button data-act="${act}" data-k="${esc(key)}" data-v="${i-.5}" aria-label="${i-.5}"></button><button data-act="${act}" data-k="${esc(key)}" data-v="${i}" aria-label="${i}"></button></span>`}
 return h+"</span>"};

// ---------- Discos ----------
const getA=id=>S.albums[id]||tmp[id];
const commit=a=>{if(!S.albums[a.id]){a.added=Date.now();S.albums[a.id]=a;delete tmp[a.id]}a.updated=Date.now();persist();if(typeof markDirty=="function")markDirty(a.id);return a};
const trackAvg=a=>{const r=(a.tracks||[]).map(x=>x.r).filter(Boolean);if(!r.length)return 0;return Math.round(r.reduce((s,x)=>s+x,0)/r.length*2)/2};
const ROLE={es:{producer:"Producción","co-producer":"Coproducción","executive producer":"Producción ejecutiva",mix:"Mezcla",engineer:"Ingeniería",audio:"Sonido",recording:"Grabación",mastering:"Masterización",arranger:"Arreglos",orchestrator:"Orquestación",conductor:"Dirección",instrument:"Músicos",vocal:"Voces",performer:"Intérpretes",programming:"Programación",composer:"Composición",lyricist:"Letra",writer:"Autoría",remixer:"Remix",design:"Diseño","art direction":"Dirección de arte",photography:"Fotografía",illustration:"Ilustración","graphic design":"Diseño gráfico","liner notes":"Textos del librito",editor:"Edición",sound:"Sonido",balance:"Balance","mix-DJ":"DJ mix"},
 en:{producer:"Producer","co-producer":"Co-producer","executive producer":"Executive producer",mix:"Mixing",engineer:"Engineering",audio:"Audio",recording:"Recording",mastering:"Mastering",arranger:"Arrangement",orchestrator:"Orchestration",conductor:"Conductor",instrument:"Musicians",vocal:"Vocals",performer:"Performers",programming:"Programming",composer:"Composer",lyricist:"Lyrics",writer:"Songwriting",remixer:"Remix",design:"Design","art direction":"Art direction",photography:"Photography",illustration:"Illustration","graphic design":"Graphic design","liner notes":"Liner notes",editor:"Editing",sound:"Sound",balance:"Balance","mix-DJ":"DJ mix"}};
const roleName=r=>(ROLE[S.lang]||ROLE.es)[r]||r.charAt(0).toUpperCase()+r.slice(1);
const ROLE_ORDER=["producer","co-producer","executive producer","composer","writer","lyricist","arranger","vocal","instrument","performer","programming","recording","engineer","mix","mastering","art direction","design","graphic design","photography","illustration"];
const msLen=ms=>{if(!ms)return"";const s=Math.round(ms/1000);return `${Math.floor(s/60)}:${pad(s%60)}`};
const SKIP_AT=["additional","guest","co","executive","assistant","solo","lead vocals"];
const loadDetailsMB=async a=>{if(!a.mbid||a.info||a.loading)return;a.loading=1;try{
 const j=a.mbRel?{releases:[{id:a.mbRel,status:"Official",media:[{"track-count":1}]}]}:await mb(`release?release-group=${a.mbid}&inc=media&limit=50`);
 const rels=(j.releases||[]).filter(r=>r.media?.some(m=>m["track-count"]));
 const rank=r=>(r.status=="Official"?"0":"1")+(r.date||"9999-99-99").padEnd(10,"9");
 rels.sort((x,y)=>rank(x).localeCompare(rank(y)));const rel0=rels[0];
 const info={credits:{},samples:[],sampledBy:[],genres:[]};
 if(rel0){const r=await mb(`release/${rel0.id}?inc=artist-credits+labels+recordings+artist-rels+recording-rels+recording-level-rels+work-rels+work-level-rels`);
  info.date=r.date||"";info.country=r.country||"";
  info.labels=[...new Set((r["label-info"]||[]).map(l=>[l.label?.name,l["catalog-number"]].filter(Boolean).join(" · ")).filter(Boolean))];
  const C={};const add=(role,name,attrs)=>{if(!role||!name)return;C[role]=C[role]||{};const k=C[role][name]=C[role][name]||{n:0,at:new Set()};k.n++;(attrs||[]).filter(x=>!SKIP_AT.includes(x)).forEach(x=>k.at.add(x))};
  for(const rl of r.relations||[])if(rl["target-type"]=="artist"&&rl.artist)add(rl.type,rl.artist.name,rl.attributes);
  let total=0;const tracks=[];
  for(const m of r.media||[])for(const tr of m.tracks||[]){const rec=tr.recording||{};const len=tr.length||rec.length||0;total+=len;
   const tx={n:(r.media.length>1?m.position+"-":"")+(tr.number||tr.position),title:tr.title,len,r:0,prod:[],writers:[],samples:[]};
   for(const rl of rec.relations||[]){
    if(rl["target-type"]=="artist"&&rl.artist){add(rl.type,rl.artist.name,rl.attributes);if(rl.type=="producer"&&!tx.prod.includes(rl.artist.name))tx.prod.push(rl.artist.name)}
    if(rl.type=="samples material"&&rl.recording){const it={title:rl.recording.title,artist:credit(rl.recording["artist-credit"])};
     if(rl.direction=="backward")info.sampledBy.push({track:tr.title,...it});else{info.samples.push({track:tr.title,...it});tx.samples.push(it)}}
    if(rl.type=="performance"&&rl.work)for(const w of rl.work.relations||[])if(w["target-type"]=="artist"&&w.artist&&["composer","lyricist","writer"].includes(w.type)){add(w.type,w.artist.name);if(!tx.writers.includes(w.artist.name))tx.writers.push(w.artist.name)}}
   tracks.push(tx)}
  info.length=total;
  info.credits=Object.fromEntries(Object.entries(C).map(([role,o])=>[role,Object.entries(o).sort((x,y)=>y[1].n-x[1].n).map(([n,v])=>v.at.size?`${n} (${[...v.at].slice(0,4).join(", ")})`:n)]));
  const old=a.tracks||[];a.tracks=tracks.map((t2,i)=>{const o=old.length==tracks.length?old[i]:old.find(x=>x.title==t2.title);return o?{...t2,r:o.r||0,note:o.note||""}:t2})}
 else if(!a.tracks)a.tracks=[];
 try{const g=await mb(`release-group/${a.mbid}?inc=url-rels+genres`);info.genres=(g.genres||[]).sort((x,y)=>y.count-x.count).slice(0,6).map(x=>x.name);
  const wd=(g.relations||[]).find(x=>x.type=="wikidata")?.url?.resource?.split("/").pop();if(wd)info.wd=wd;info.dcUrl=(g.relations||[]).find(x=>x.type=="discogs")?.url?.resource||""}catch(e){}
 if(info.dcUrl)await dcMerge(info,a.tracks,info.dcUrl);
 a.info=info;if(!a.manual&&trackAvg(a))a.rating=trackAvg(a);if(S.albums[a.id])persist()}catch(e){a.tracksErr=1}
 a.loading=0;if(a.info?.wd)loadWiki(a)};
// Primero la ficha compartida en Supabase (la llenó otro usuario); si no está, MusicBrainz y se guarda para el resto
const loadDetails=async a=>{if(!a.mbid||a.info||a.loading)return;
 if(SB){a.loading=1;try{const {data}=await SB.from("album_cache").select("data").eq("mbid",a.mbid).maybeSingle();const c=data?.data;
  if(c?.info){a.info=c.info;const old=a.tracks||[];if(c.tracks?.length)a.tracks=c.tracks.map((x,i)=>({...x,r:old[i]?.r||0,note:old[i]?.note||""}));
   if(!a.manual&&trackAvg(a))a.rating=trackAvg(a);if(S.albums[a.id])persist();a.loading=0;if(a.info?.wd)loadWiki(a);return}}catch(e){}a.loading=0}
 await loadDetailsMB(a);
 if(a.info&&!a.tracksErr&&SB&&ME&&a.tracks?.length)SB.from("album_cache").upsert({mbid:a.mbid,data:{info:a.info,tracks:a.tracks.map(({r,note,...x})=>x)}}).then(()=>{},()=>{})};
const loadWiki=async a=>{const lang=S.lang;if(!a.info||a.info.wiki?.lang==lang||a.info.wikiTried==lang)return;a.info.wikiTried=lang;try{
 const w=await (await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(a.info.wd)}&props=sitelinks&format=json&origin=*`)).json();
 const sl=w.entities?.[a.info.wd]?.sitelinks||{};const L=(lang=="en"?["en","es"]:["es","en"]).find(l=>sl[l+"wiki"]);if(!L)return;
 const title=sl[L+"wiki"].title;
 const sm=await (await fetch(`https://${L}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g,"_"))}`)).json();
 if(sm.extract){a.info.wiki={text:sm.extract,url:sm.content_urls?.mobile?.page||`https://${L}.wikipedia.org/wiki/${encodeURIComponent(title)}`,lang};if(S.albums[a.id])persist();if(location.hash=="#disco-"+a.id)route()}}catch(e){}};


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
  wdBusy=false;if(onHoy())route();wdStories(key)}catch(e){WDC[key]={items:W?.items||[],tried:prev+1}}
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

// ---------- Vistas ----------
const ICONS={hoy:'<path d="M4 7h16M4 12h16M4 17h10"/>',buscar:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 perfil:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 amigos:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5M15 15c2.8 0 5 1.6 6 4.5"/>',
 shows:'<path d="M4 7a2 2 0 0 0 0 4v6h16v-6a2 2 0 0 0 0-4V5H4z"/><path d="M14 5v12" stroke-dasharray="2 2"/>',
 nuevos:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 6.2a5.8 5.8 0 0 1 5.8 5.8"/>'};
const renderTabs=cur=>{const unseen=S.news.filter(n=>!n.seen).length;
 $("tabs").innerHTML=["hoy","buscar","nuevos","amigos","perfil"].map(k=>{const lbl={hoy:t("today"),buscar:t("search"),perfil:t("profile"),amigos:t("friends"),artistas:t("artists"),shows:t("shows"),nuevos:t("newTab")}[k];
 return `<a href="#${k}" ${cur==k?'aria-current="page"':""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>${lbl}${k=="amigos"&&typeof unseenC=="function"&&unseenC()?`<span class="tbadge">${unseenC()}</span>`:""}${k=="perfil"&&unseen?`<span class="tbadge">${unseen}</span>`:""}${k=="nuevos"&&cur!="nuevos"&&typeof nvUnseen=="function"&&nvUnseen()?`<span class="tbadge">${nvUnseen()>9?"9+":nvUnseen()}</span>`:""}</a>`}).join("")};

const V={};
V.hoy=()=>{wdToday();const p=picks();const verb={r:t("rel"),b:t("born"),d:t("died"),c:t("gig"),s:t("songDate")};
 const nn=S.news.filter(n=>!n.seen).length;
 return `${!ME&&authReady&&!authHash&&!standalone()&&Object.keys(S.albums).length&&!(S.keepHide>Date.now())?keepHTML(true):""}${nn?`<a class="note" href="#artistas" style="display:block;text-decoration:none;color:inherit;margin-top:8px"><b>${esc(t("newsFound")(nn))}</b> ${esc(t("ofYourArtists"))} ›</a>`:""}<div class="hero"><h1>${esc(t(dayOff?"picksTitleDay":"picksTitle"))}</h1><p>${esc(t(dayOff?"picksSubDay":"picksSub"))}</p></div>
 <div class="daynav"><button class="btn sm" data-act="dayNav" data-v="-1" aria-label="${esc(t("prevDay"))}">‹</button><b>${esc(dayOff==-1?t("yesterday")+", ":"")}${esc(fmtDate(dstr(viewDate()),{weekday:dayOff<-1?"long":undefined,day:"numeric",month:"long",year:"numeric"}))}</b><button class="btn sm" data-act="dayNav" data-v="1" aria-label="${esc(t("nextDay"))}" ${dayOff?"":"disabled"}>›</button></div>
 ${dayOff?`<p style="text-align:center;margin:0 0 6px"><button class="linkbtn" data-act="dayNav" data-v="0">${esc(t("backToday"))}</button></p>`:""}
 ${p.map(({r,diff,y})=>{const a=recoAlbum(r);const yrs=viewDate().getFullYear()-y;const inBack=S.albums[a.id]?.backlog;
  const rel=r[0]=="s"?(diff==0?t(dayOff?"isThatDay":"isToday"):diff>0?t(dayOff?"daysAfter":"inDays")(diff):t(dayOff?"daysBefore":"agoDays")(-diff)):diff==0?(dayOff?t("thatDayYears")(yrs):t("todayYears")(yrs)):diff>0?t(dayOff?"daysAfter":"inDays")(diff):t(dayOff?"daysBefore":"agoDays")(-diff);
  return `<article class="reco" data-reco="${esc(a.id)}"><button class="rcov" data-act="recoOpen" data-k="${esc(a.id)}" aria-label="${esc(t("open"))}: ${esc(r[3])}">${cover(a)}</button><div><div class="when">${diff==0?"● ":""}${esc(verb[r[0]])} ${esc(r[0]=="s"?fmtDate(r[1],{day:"numeric",month:"long"}):fmtDate(r[1]))} · ${esc(rel)}</div>
  <h3>${esc(r[3])}</h3><div class="small">${esc(r[2])} · ${esc(r[4])}</div><p>${esc((S.lang=="en"?r[6]:r[5])||t("wdFallback"))}</p></div>
  <div class="row racts"><a class="btn solid sm" href="${esc(listenURL(r[2],r[3]))}" target="_blank" rel="noopener">${esc(t("listen"))}</a>
  <button class="btn sm" data-act="recoSave" data-k="${esc(a.id)}" aria-pressed="${inBack?"true":"false"}">${inBack?"✓ "+esc(t("saved")):"＋ "+esc(t("saveShort"))}</button>
  <button class="btn sm" data-act="recoOpen" data-k="${esc(a.id)}">★ ${esc(t("open"))}</button></div></article>`}).join("")}${dayOff?"":nrHTML()}`};

let searchQ="",searchMode="rg",searchRes=null,searchErr=false;
V.buscar=()=>`<h1>${esc(t("search"))}</h1>
 <form id="sform" class="row" style="flex-wrap:nowrap"><input type="search" id="q" placeholder="${esc(t("searchPh"))}" value="${esc(searchQ)}" autocomplete="off" enterkeyhint="search"><button class="btn dark">${esc(t("search"))}</button></form>
 <div class="seg"><button data-act="smode" data-k="rg" aria-pressed="${searchMode=="rg"}">${esc(t("albums"))}</button><button data-act="smode" data-k="ar" aria-pressed="${searchMode=="ar"}">${esc(t("artistsTab"))}</button><button data-act="smode" data-k="ge" aria-pressed="${searchMode=="ge"}">${esc(t("genresTab"))}</button></div>
 <div id="sres">${searchHTML()}</div>
 ${!searchQ&&searchMode=="rg"&&!searchRes?exploreHTML():""}
 ${searchMode=="ar"&&!searchQ?`<p><a class="btn dark" href="#top">${esc(t("exploreTop"))} ›</a></p>`:""}${searchMode=="ge"?"":`<p><button class="btn" data-act="manual">${esc(t("addManual"))}</button>`}${searchMode=="ar"&&searchQ?` <button class="btn" data-act="followName">${esc(t("followByName"))}: ${esc(searchQ)}</button>`:""}${searchMode=="ge"?"":"</p>"}`;
const searchHTML=()=>{if(searchMode=="ge")return `<div class="row" style="gap:8px;margin-top:6px">${genreMatches(searchQ).map(gchip).join("")||`<p class="sub">${esc(t("noRes"))}</p>`}</div>`;if(searchErr)return errBox(t("offline"),"retrySearch");if(searchRes==="…")return skelHTML(6);
 if(!searchRes)return "";if(!searchRes.length)return `<p class="sub">${esc(t("noRes"))}</p>`;
 if(searchMode=="rg")return `<div class="list">${dedupeList(searchRes).map(a=>itemHTML(a)).join("")}</div>${searchPartial?`<p class="small searching">${esc(t("searchingMore"))}</p>`:""}`;
 return `<div class="list">${searchRes.map(ar=>{const f=S.artists[ar.id];const c=AC[ar.id];return `<div class="item" style="grid-template-columns:auto minmax(0,1fr) auto;cursor:default"><a href="#artista-${esc(ar.id)}" aria-hidden="true" tabindex="-1">${artPhoto({name:ar.name,img:c?.img,spImg:c?.spImg})}</a><a href="#artista-${esc(ar.id)}" style="color:inherit;text-decoration:none"><div class="t">${esc(ar.name)}</div><div class="a">${esc([ar.disambiguation,ar.area?.name||ar.country].filter(Boolean).join(" · "))}</div><div class="small" style="color:var(--tomInk);font-weight:600">${esc(t("seeArtist"))} ›</div></a>
 <button class="btn sm" data-act="follow" data-k="${esc(ar.id)}" data-n="${esc(ar.name)}" aria-pressed="${f?"true":"false"}">${esc(f?t("following"):t("follow"))}</button></div>`}).join("")}</div>`};
const itemHTML=(a,right="")=>{a=canonOf(a);const s=S.albums[a.id];const r=right||(s?.rating?`<span class="chip t">★ ${fmtNum(s.rating)}</span>`:s?.backlog?`<span class="chip">${esc(t("saved"))}</span>`:"");
 return `<a class="item" href="#disco-${esc(a.id)}">${cover(a)}<div><div class="t">${esc(a.title)}</div><div class="a">${esc(a.artist)}${a.year?" · "+esc(a.year):""}${a.type&&a.type!="Album"?" · "+esc(a.type):""}</div></div><div>${r}${s?.fav?` <span aria-label="${esc(t("favorite"))}" style="color:var(--tom)">♥</span>`:""}</div></a>`};
const doSearch=async()=>{searchErr=false;if(searchMode=="ge"){try{await loadGenreList()}catch(e){}if($("sres"))$("sres").innerHTML=searchHTML();return}if(!searchQ.trim()){searchRes=null;return route()}searchRes="…";$("sres").innerHTML=searchHTML();
 try{if(searchMode=="rg"&&spOn()){const j=await sp(`search?type=album&limit=10&q=${encodeURIComponent(searchQ)}`);
  searchRes=(j.albums?.items||[]).map(fromSP);searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a})}
 else if(searchMode=="rg"){const q0=searchQ;searchPartial=false;
  const itP=itSearch(searchQ);itP.then(l=>{if(q0==searchQ&&searchRes==="…"&&l.length){searchRes=l.filter(x=>x.type!="Single");searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a});searchPartial=true;if(location.hash=="#buscar"&&$("sres"))$("sres").innerHTML=searchHTML()}},()=>{});
  const [m,i]=await Promise.allSettled([mb(`release-group?query=${encodeURIComponent(searchQ+" AND (primarytype:album OR primarytype:ep)")}&limit=20`),itP]);searchPartial=false;
  if(q0!=searchQ)return;if(m.status=="rejected"&&i.status=="rejected")throw m.reason;
  const mbL=m.status=="fulfilled"?(m.value["release-groups"]||[]).map(fromRG):[];const itL=i.status=="fulfilled"?i.value:[];
  const key=x=>norm(mainArtist(x.artist))+"|"+norm(cleanTitle(x.title));const have=new Map(mbL.map(x=>[key(x),x]));
  itL.forEach(x=>{const h=have.get(key(x));if(h){if(!h.img)h.img=x.img}});
  const extra=itL.filter(x=>!have.has(key(x))&&x.type!="Single");
  const qn=norm(searchQ);const good=x=>norm(x.title+x.artist).includes(qn.slice(0,5))||qn.includes(norm(x.title).slice(0,5));
  searchRes=[...mbL.filter(good),...extra,...mbL.filter(x=>!good(x))];searchRes.forEach(a=>{if(!S.albums[a.id])tmp[a.id]=a})}
 else{const j=await mb(`artist?query=${encodeURIComponent(searchQ)}&limit=15`);searchRes=j.artists||[]}}
 catch(e){searchErr=true;searchRes=null}
 if(location.hash=="#buscar"&&$("sres"))$("sres").innerHTML=searchHTML()};

let towerMode="backlog";
let starF=null;
const profTabs=["backlog","listened","favs","lists","followed"];
V.perfil=()=>{const P=S.profile||{};const banner=!ME&&authReady&&!authHash?keepHTML():"";const all=Object.values(S.albums);const y=String(new Date().getFullYear());
 const logged=all.filter(a=>a.logged||a.rating).sort((a,b)=>(b.listened||"").localeCompare(a.listened||"")||(b.updated||0)-(a.updated||0));
 const rated=logged.filter(a=>a.rating);const avg=rated.length?rated.reduce((s,a)=>s+a.rating,0)/rated.length:0;
 const favs=all.filter(a=>a.fav).sort((a,b)=>(b.rating||0)-(a.rating||0));
 const top5=(P.top5||[]).map(id=>S.albums[id]).filter(Boolean);const top=(top5.length?top5:favs).slice(0,5);
 const ars=Object.values(S.artists).sort((a,b)=>a.name.localeCompare(b.name));
 const lists={listened:logged,backlog:all.filter(a=>a.backlog).sort((a,b)=>(b.added||0)-(a.added||0)),favs,followed:ars,lists:Object.values(S.lists||{})};
 if(!profTabs.includes(towerMode))towerMode="backlog";
 const steps=[.5,1,1.5,2,2.5,3,3.5,4,4.5,5];const cnt=steps.map(v=>logged.filter(a=>a.rating==v).length);const mx=Math.max(1,...cnt);
 const shelf=(L,emptyK)=>L.length?`<div class="shelf">${L.map(a=>`<a href="#disco-${esc(a.id)}" class="dcell">${cover(a)}${a.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(a.rating)}</div>`:""}</a>`).join("")}${Array(5-L.length).fill('<div class="cover ghost"></div>').join("")}</div>`:`<p class="small">${esc(t(emptyK))}</p>`;
 let body="";
 if(towerMode=="lists")body=myListsHTML();else if(towerMode=="followed")body=`<p><a class="btn sm dark" href="#artistas">${esc(t("news"))}${S.news.some(n=>!n.seen)?` · ${S.news.filter(n=>!n.seen).length}`:""} ›</a> <a class="btn sm" href="#top">${esc(t("exploreTop"))} ›</a></p>`+(ars.length?`<div class="list">${ars.map(ar=>{const c=AC[ar.mbid];return `<a class="item" style="grid-template-columns:56px minmax(0,1fr) auto" href="${ar.mbid?"#artista-"+esc(ar.mbid):"#artistas"}">${artPhoto({name:ar.name,img:c?.img,spImg:c?.spImg})}<div><div class="t">${esc(ar.name)}</div></div><span class="chev">›</span></a>`}).join("")}</div>`:`<div class="empty">${esc(t("noArtists"))}</div>`);
 else{const base=lists[towerMode];const L=starF===null?base:base.filter(a=>starF==0?!a.rating:a.rating==starF);
  const em={listened:"emptyListened",backlog:"emptyBacklog",favs:"emptyFavs"}[towerMode];
  body=`${starF!==null?`<div class="row" style="gap:6px;margin:4px 0"><span class="small">${esc(t("showing"))} ${starF?"★ "+fmtNum(starF):esc(t("noStars"))} · ${L.length}</span><button class="chip2" data-act="starF" data-v="-1">${esc(t("allStars"))} ✕</button></div>`:""}
  ${L.length?`<div class="list">${L.map(a=>itemHTML(a,towerMode=="listened"&&a.listened?`<div style="text-align:right">${a.rating?`<span class="chip t">★ ${fmtNum(a.rating)}</span>`:""}<div class="small">${esc(fmtDate(a.listened,{day:"numeric",month:"short"}))}</div></div>`:"")).join("")}</div>`:`<div class="empty">${esc(t(em))}</div>`}`}
 return `${banner}<section class="phead">
  <button class="pav" data-act="editProfile" aria-label="${esc(t("editProfile"))}">${P.photo?`<img alt="" src="${esc(P.photo)}">`:`<span>${esc((P.name||P.user||"a").charAt(0))}</span>`}</button>
  <div><h1>${esc(P.name||t("yourName"))}</h1><div class="handle">@${esc(P.user||"usuario")}</div></div>
  <button class="btn sm" data-act="editProfile">${esc(t("edit"))}</button></section>
 ${P.bio?`<p class="pbio">${esc(P.bio)}</p>`:`<p class="small"><button class="linkbtn" data-act="editProfile">${esc(t("addBio"))}</button></p>`}
 <div class="stats four"><div><b>${logged.length}</b><span>${esc(t("listened").toLowerCase())}</span></div><div><b>${logged.filter(a=>(a.listened||"").startsWith(y)).length}</b><span>${esc(t("thisYear"))}</span></div>
 <div><b>${avg?fmtNum(Math.round(avg*10)/10):"–"}</b><span>${esc(t("avgLbl"))}</span></div><div><b>${S.shows.filter(s=>s.date<=todayStr()).length}</b><span>shows</span></div></div>
 <h2>${esc(t("top5"))} <button class="linkbtn" data-act="pickTop" style="font:600 13px var(--sans)">${esc(t("choose"))}</button></h2>${shelf(top,"emptyTop5")}
 <h2>${esc(t("last5"))}</h2>${shelf(logged.slice(0,5),"emptyListened")}
 <h2>${esc(t("ratings"))}</h2>
 <div class="hist" role="group" aria-label="${esc(t("filterStars"))}">${steps.map((v,i)=>`<button data-act="starF" data-v="${v}" aria-pressed="${starF===v}" aria-label="${fmtNum(v)} ★: ${cnt[i]}"><i style="height:${Math.max(4,cnt[i]/mx*100)}%"></i><span>${Number.isInteger(v)?v:fmtNum(v)}</span></button>`).join("")}</div>
 ${dnaHTML(logged)}
 <a class="ycard" href="#anio"><span>✦</span><b>${esc(t("yearOpen")(y))}</b></a>
 <a class="ycard" href="#shows"><span>◎</span><b>${esc(t("myShows"))}${S.shows.length?` · ${S.shows.length}`:""}</b></a>
 <div class="seg ptabs" id="ptabs">${profTabs.map(k=>`<button data-act="tmode" data-k="${k}" aria-pressed="${towerMode==k}">${esc(t(k=="backlog"?"toListen":k))}<b>${lists[k].length}</b></button>`).join("")}</div>
 ${body}`};
const dnaHTML=logged=>{if(logged.length<2)return "";
 const gc={};logged.forEach(a=>(a.info?.genres||[]).slice(0,3).forEach(g=>gc[g]=(gc[g]||0)+1));const gens=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const ac={};logged.forEach(a=>{const k=a.artistId||"n:"+a.artist;ac[k]=ac[k]||{id:a.artistId,name:a.artist,n:0,sum:0,r:0};ac[k].n++;if(a.rating){ac[k].sum+=a.rating;ac[k].r++}});
 const tops=Object.values(ac).sort((a,b)=>b.n-a.n||b.sum-a.sum).slice(0,6);
 const dc={};logged.forEach(a=>{const y=parseInt(a.year||(a.date||"").slice(0,4));if(y)dc[Math.floor(y/10)*10]=(dc[Math.floor(y/10)*10]||0)+1});const decs=Object.entries(dc).sort((a,b)=>a[0]-b[0]);const dmx=Math.max(1,...decs.map(d=>d[1]));
 const y=String(new Date().getFullYear());const mo=Array(12).fill(0);logged.forEach(a=>{if((a.listened||"").startsWith(y))mo[+a.listened.slice(5,7)-1]++});const mmx=Math.max(1,...mo);
 const mn=i=>new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"narrow"}).format(new Date(2001,i,1));
 return `<h2>${esc(t("dna"))}</h2>
 ${gens.length?`<div class="row" style="gap:6px">${gens.map(([g,n])=>`<a class="chip2 g" href="#genero-${esc(gslug(g))}">${esc(g)} <b style="margin-left:4px;opacity:.6">${n}</b></a>`).join("")}</div>`:""}
 ${tops.length?`<h3 class="mini-h">${esc(t("topArtists"))}</h3><div class="glist">${tops.map(x=>{const c=AC[x.id];const ph=artPhoto({name:x.name,img:c?.img,spImg:c?.spImg});
  return `${x.id?`<a class="gart" href="#artista-${esc(x.id)}">`:`<div class="gart">`}${ph}<span>${esc(x.name)}</span><span class="small">${x.n} ${esc(x.n==1?t("rec1"):t("recN"))}${x.r?` · ★${fmtNum(Math.round(x.sum/x.r*10)/10)}`:""}</span>${x.id?"</a>":"</div>"}`}).join("")}</div>`:""}
 ${decs.length?`<h3 class="mini-h">${esc(t("decades"))}</h3><div class="bars">${decs.map(([d,n])=>`<div class="bar"><span>${d.slice(2)}s</span><i style="width:${n/dmx*100}%"></i><b>${n}</b></div>`).join("")}</div>`:""}
 ${mo.some(Boolean)?`<h3 class="mini-h">${esc(t("yourYear"))} ${y}</h3><div class="hist months">${mo.map((n,i)=>`<div><i style="height:${Math.max(4,n/mmx*100)}%"></i><span>${esc(mn(i))}</span></div>`).join("")}</div>`:""}`};
const avatarFrom=file=>new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=256;const s=Math.min(img.width,img.height);
 c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,256,256);res(c.toDataURL("image/jpeg",.85));URL.revokeObjectURL(img.src)};img.onerror=rej;img.src=URL.createObjectURL(file)});
let newPhoto=null;
const profileForm=()=>{const P=S.profile||{};newPhoto=P.photo||"";openDlg(`<form id="pform"><h2 style="margin-top:0">${esc(t("editProfile"))}</h2>
 <div class="row"><div class="pav" id="pprev">${P.photo?`<img alt="" src="${esc(P.photo)}">`:`<span>${esc((P.name||"a").charAt(0))}</span>`}</div>
 <label class="btn sm" for="pphoto">${esc(t("changePhoto"))}</label><input type="file" id="pphoto" accept="image/*" hidden>${P.photo?`<button type="button" class="btn sm" data-act="rmPhoto">${esc(t("remove"))}</button>`:""}</div>
 <label class="f" for="pname">${esc(t("nameLbl"))}</label><input id="pname" value="${esc(P.name||"")}" maxlength="40">
 <label class="f" for="puser">${esc(t("userLbl"))}</label><input id="puser" value="${esc(P.user||"")}" maxlength="24" autocapitalize="off" placeholder="manu">
 <label class="f" for="pbio">${esc(t("bioLbl"))}</label><textarea id="pbio" maxlength="160" style="min-height:80px">${esc(P.bio||"")}</textarea>
 ${SB?`<label class="check" style="margin-top:12px"><input type="checkbox" id="ppriv" ${P.private?"checked":""}> <span><b>${esc(t("privTitle"))}</b><br><span class="small">${esc(t("privSub"))}</span></span></label>`:""}
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)};
const pickTopForm=()=>{const P=S.profile||{};const sel=new Set(P.top5||[]);const pool=Object.values(S.albums).filter(a=>a.fav||a.rating).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||(b.rating||0)-(a.rating||0));
 openDlg(`<form id="tform"><h2 style="margin-top:0">${esc(t("top5"))}</h2><p class="small">${esc(t("pickTopSub"))}</p>
 ${pool.length?`<div style="max-height:50vh;overflow-y:auto">${pool.map(a=>`<label class="check"><input type="checkbox" class="tpick" value="${esc(a.id)}" ${sel.has(a.id)?"checked":""}><span>${esc(a.title)} <span class="small">· ${esc(a.artist)}${a.rating?" · ★"+fmtNum(a.rating):""}</span></span></label>`).join("")}</div>`:`<p class="sub">${esc(t("emptyFavs"))}</p>`}
 <div class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)};
V.disco=id=>{const a=getA(id);if(!a)return `<p class="sub">${esc(t("noRes"))}</p><a class="btn" href="#perfil">${esc(t("back"))}</a>`;
 const avg=trackAvg(a);const saved=!!S.albums[a.id];const followed=a.artistId&&S.artists[a.artistId];
 if(a.spid&&!a.spDone)spDetails(a);else if(a.itid&&!a.mbid&&!a.itDone)itDetails(a);else if(a.mbid&&!a.info&&!a.tracksErr&&!a.loading)loadDetails(a).then(()=>{if(location.hash=="#disco-"+id)route()});else if(a.info?.wd&&!a.info.wiki)loadWiki(a);
 const tr=a.tracks;
 const ratedN=(tr||[]).filter(x=>x.r).length;const wasOpen=openedId==a.id;openedId=a.id;
 const jc=`<div class="jc ${wasOpen&&jcClosed!=a.id?"open still":""}" id="jc" data-id="${esc(a.id)}"><div class="stage">
  <div class="base" data-act="jcToggle" role="button" tabindex="0" aria-label="${esc(t("jcClose"))}"><div class="tray"><div class="cd">${(()=>{const src=a.img||(a.mbid?`https://coverartarchive.org/release-group/${a.mbid}/front-500`:"");const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];
   return `<div class="cdface" style="background:${bg};color:${fg}"><b>${esc((a.title||"?").charAt(0))}</b>${src?`<img alt="" src="${esc(src)}" data-rm>`:""}</div><i class="cdshine"></i><i class="cdhub"></i>`})()}</div></div></div>
  <div class="lid"><div class="face front" data-act="jcToggle" role="button" tabindex="0" aria-label="${esc(t("jcOpen"))}">${cover(a,500)}<i class="sheen"></i></div>
  <a class="face back" href="#librito" data-act="toBooklet"><div class="bk-t">${esc(t("booklet"))}</div><div class="bk-s">${esc(a.title)}</div>
   <ol>${(tr||[]).slice(0,8).map(x=>`<li><span>${esc(x.title)}</span>${x.r?`<b>★${fmtNum(x.r)}</b>`:""}</li>`).join("")}</ol>
   <div class="bk-f">${tr&&tr.length?`${ratedN}/${tr.length} ${esc(t("rated"))} · `:""}${esc(t("openBooklet"))} →</div></a></div></div></div>`;
 return `<div class="disc"><div class="head">${jc}<h1>${esc(a.title)}</h1><div class="sub">${a.artistId?`<a href="#artista-${esc(a.artistId)}" class="alink">${esc(a.artist)}</a>`:esc(a.artist)}${a.year?" · "+esc(a.year):""}${a.type?" · "+esc(a.type):""}</div><div id="pubmini">${typeof pubMini=="function"?pubMini(a):""}</div>${(()=>{const gs=a.info?.genres||[];const ag=!gs.length&&a.artistId?AC[a.artistId]?.genres||[]:[];
  return gs.length?`<div class="hgen">${gs.map(gchip).join("")}</div>`:ag.length?`<div class="hgen">${ag.map(gchip).join("")}<span class="small">${esc(t("artistGenres"))}</span></div>`:""})()}
 <div class="row" style="justify-content:center"><a class="btn solid" href="${esc(listenURL(a.artist,a.title,a.spid))}" target="_blank" rel="noopener">${esc(t("listen"))} · ${esc(platName())}</a>
 ${a.artistId?`<button class="btn" data-act="follow" data-k="${esc(a.artistId)}" data-n="${esc(a.artist)}" aria-pressed="${followed?"true":"false"}">${esc(followed?t("following"):t("follow"))}</button>`:""}</div></div>
 ${miniArtist(a)}
 <section class="panel" id="rpanel"><h3>${esc(t("yourRating"))}</h3><div class="row" style="justify-content:space-between">${stars(a.rating||0,"rate",a.id)}<span class="big">${a.rating?fmtNum(a.rating):"–"}</span></div>
 <div class="avg">${avg?`<span>${esc(t("tracksAvg"))}: <b>${fmtNum(avg)}</b> · ${esc(a.manual?t("usingManual"):t("usingAvg"))}</span>${a.manual?`<button class="btn sm" data-act="useAvg" data-k="${esc(a.id)}">${esc(t("backToAvg"))}</button>`:""}`:`<span>${esc(t("noTracksAvg"))}</span>`}</div>
 <div class="row" style="margin-top:12px"><button class="btn sm" data-act="logged" data-k="${esc(a.id)}" aria-pressed="${a.logged?"true":"false"}">${esc(a.logged?t("listenedChip"):t("markListened"))}</button>
 <button class="btn sm" data-act="backlog" data-k="${esc(a.id)}" aria-pressed="${a.backlog?"true":"false"}">${esc(a.backlog?t("saved"):t("save"))}</button>
 <button class="btn sm" data-act="fav" data-k="${esc(a.id)}" aria-pressed="${a.fav?"true":"false"}">${a.fav?"♥":"♡"} ${esc(t("favorite"))}</button></div>
 ${a.logged?`<label class="f" for="ldate">${esc(t("listenedOn"))}</label><input type="date" id="ldate" data-k="${esc(a.id)}" value="${esc(a.listened||"")}">`:""}</section>
 <section class="panel"><h3>${esc(t("review"))}</h3><textarea id="review" data-k="${esc(a.id)}" placeholder="${esc(t("reviewPh"))}">${esc(a.review||"")}</textarea>${ME&&a.synced?`<p style="margin:8px 0 0"><a class="linkbtn" href="#resena-${ME.id}-${encodeURIComponent(a.id)}">💬 ${esc(t("seeComments"))} ›</a></p>`:""}</section>
 ${communityHTML(a)}
 ${fichaHTML(a)}
 <section class="booklet" id="librito"><h2>${esc(t("booklet"))}</h2><p class="small">${esc(t("bookletSub"))}</p>
 ${tr&&tr.length?tr.map((x,i)=>`<div class="track"><span class="n">${esc(x.n||i+1)}</span><span>${esc(x.title)}</span><span class="tst" id="tst${i}">${stars(x.r||0,"trate",a.id+"|"+i,"mini")}</span>
  ${`<div class="tmeta">${[msLen(x.len),x.writers?.length?esc(t("wrote"))+" "+esc(x.writers.join(", ")):"",x.prod?.length?esc(t("prodBy"))+" "+esc(x.prod.join(", ")):"",...(x.samples||[]).map(sm=>`<span class="smp">${esc(t("samples"))}: ${esc(sm.title)} · ${esc(sm.artist)}</span>`)].filter(Boolean).join(" · ")}${x.len||x.writers?.length||x.prod?.length?" · ":""}<a href="${esc(wsURL(a.artist,x.title))}" target="_blank" rel="noopener">WhoSampled</a> · <a href="${esc(geniusURL(a.artist,x.title))}" target="_blank" rel="noopener">Genius</a></div>`}
  <details class="tn" ${x.note?"open":""}><summary>✎ ${esc(t("trackNote"))}</summary><textarea class="tnote" data-k="${esc(a.id+"|"+i)}" placeholder="${esc(t("trackNotePh"))}">${esc(x.note||"")}</textarea></details></div>`).join("")
  :(a.mbid&&!a.info&&!a.tracksErr)||a.resolving||(a.spid&&!a.spDone)?`<p class="sub">${esc(t("loadingTracks"))}</p>`
  :`<p class="small">${esc(t("noTracks"))}</p><details class="tn"><summary>✎ ${esc(t("pasteTracks"))}</summary><textarea id="tpaste" aria-label="${esc(t("pasteTracks"))}"></textarea><p><button class="btn sm" data-act="saveTracks" data-k="${esc(a.id)}">${esc(t("saveTracks"))}</button></p></details>`}
 </section>
 <div id="delp"><p class="row" style="gap:8px"><button class="btn sm" data-act="toList" data-k="${esc(a.id)}">＋ ${esc(t("addToList"))}</button>${saved&&(a.rating||a.review)?`<button class="btn sm" data-act="shareRev" data-k="${esc(a.id)}">↗ ${esc(t("shareRev"))}</button>`:""}${saved?`<button class="btn sm" data-act="delAlbum" data-k="${esc(a.id)}">${esc(t("del"))}</button>`:""}</p></div></div>`};

let openedId="",jcClosed="";
const cName=c=>{if(!c||c=="XW")return c=="XW"?(S.lang=="en"?"Worldwide":"Mundial"):"";try{return new Intl.DisplayNames([S.lang],{type:"region"}).of(c)}catch(e){return c}};
const fichaHTML=a=>{const i=a.info;if(!a.mbid)return "";if(!i)return a.tracksErr?"":`<section class="panel ficha"><h3>${esc(t("info"))}</h3><p class="sub">${esc(t("loadingInfo"))}</p></section>`;
 const facts=[[t("released"),fmtDate(i.date||a.date||a.year)],[t("label"),(i.labels||[]).join(" / ")],[t("country"),cName(i.country)],[t("duration"),i.length?`${Math.round(i.length/60000)} min`:""]].filter(x=>x[1]);
 const roles=Object.keys(i.credits||{}).sort((x,y)=>{const p=ROLE_ORDER.indexOf(x),q=ROLE_ORDER.indexOf(y);return(p<0?99:p)-(q<0?99:q)});
 return `<section class="panel ficha"><h3>${esc(t("info"))}</h3>
 ${i.wiki?`<p class="wiki">${esc(i.wiki.text)}</p><p class="small"><a href="${esc(i.wiki.url)}" target="_blank" rel="noopener">${esc(t("readWiki"))}</a></p>`:""}
 <dl>${facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
 ${i.genres?.length?`<div class="row" style="gap:6px;margin:4px 0 6px">${i.genres.map(gchip).join("")}</div>`:""}
 ${roles.length?`<h4>${esc(t("creditsH"))}</h4><dl>${roles.map(r=>`<dt>${esc(roleName(r))}</dt><dd>${esc(i.credits[r].slice(0,r=="instrument"||r=="vocal"?14:8).join(" · "))}</dd>`).join("")}</dl>`:`<p class="small">${esc(t("noCredits"))}</p>`}
 ${i.samples?.length?`<h4>${esc(t("samplesH"))}</h4><ul>${i.samples.map(x=>`<li><b>${esc(x.track)}</b> ${esc(t("samplesV"))} <i>${esc(x.title)}</i> · ${esc(x.artist)}</li>`).join("")}</ul>`:""}
 ${i.sampledBy?.length?`<h4>${esc(t("sampledByH"))}</h4><ul>${i.sampledBy.slice(0,15).map(x=>`<li><i>${esc(x.title)}</i> · ${esc(x.artist)} ← <b>${esc(x.track)}</b></li>`).join("")}</ul>`:""}
 <p class="small">${esc(t("infoSrc"))} <a href="https://musicbrainz.org/release-group/${esc(a.mbid)}" target="_blank" rel="noopener">MusicBrainz</a>${i.dc?` · <a href="${esc(i.dc)}" target="_blank" rel="noopener">Discogs</a>`:""}${i.wiki?" · Wikipedia":""}.</p></section>`};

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
 <p><button class="btn solid" data-act="addShow">${esc(t("addShow"))}</button></p>
 ${L.length?L.map(s=>{const d=parseD(s.date);const mon=new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"short"}).format(d);
  return `<div class="show"><div class="ticket ${s.date>td?"future":""}"><small>${esc(mon)}</small><b>${d.getDate()}</b><small>${d.getFullYear()}</small></div>
  <div><h3>${s.artistId?`<a class="alink" href="#artista-${esc(s.artistId)}">${esc(s.artist)}</a>`:esc(s.artist)}</h3><div class="small">${esc([s.venue,s.city].filter(Boolean).join(" · "))}</div>${s.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(s.rating)}</div>`:""}${s.notes?`<div class="small">${esc(s.notes)}</div>`:""}</div>
  <button class="btn sm" data-act="editShow" data-k="${esc(s.id)}">${esc(t("edit"))}</button></div>`}).join(""):`<div class="empty">${esc(t(showMode=="went"?"emptyWent":"emptyGoing"))}</div>`}`};

V.ajustes=()=>{let bk="";try{bk=JSON.stringify(S)}catch(e){}
 return `<h1>${esc(t("settings"))}</h1><div style="margin-top:12px">${accountHTML()}${pushHTML()}${importHTML()}</div>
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
const recoFind=id=>{const r=[...(window.AUDITA_RECOS||[]),...Object.values(WDC).flatMap(w=>w.items||[])].find(r=>recoAlbum(r).id==id);return r?recoAlbum(r):null};
// Actualiza solo partes de la vista de disco, sin redibujar todo (evita parpadeos y saltos)
const patchDisco=(id,ti)=>{if(cur()!="disco"||location.hash.slice(7)!=id)return route();const d=document.createElement("div");d.innerHTML=V.disco(id);
 const sw=sel=>{const n=d.querySelector(sel),o=document.querySelector("#app "+sel);if(n&&o)o.replaceWith(n)};
 sw("#rpanel");sw("#delp");sw(".jc .back ol");sw(".jc .bk-f");if(ti!=null)sw("#tst"+ti);renderTabs("perfil")};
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
 artByName:async(k)=>{try{const j=await mb(`artist?query=${encodeURIComponent(`artist:"${k}"`)}&limit=5`);const m=(j.artists||[]).find(x=>norm(x.name)==norm(k))||(j.artists||[])[0];if(m)location.hash="artista-"+m.id;else toast(t("noRes"))}catch(e){toast(t("offline").split(".")[0])}},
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
 if(el.classList.contains("zone")){S.zones=[...document.querySelectorAll(".zone:checked")].map(x=>x.value);persist()}});

Object.assign(TX.es,{picksTitleDay:"Cinco discos para ese día",picksSubDay:"Lo que pasó en la música en esta fecha.",prevDay:"Día anterior",nextDay:"Día siguiente",yesterday:"Ayer",backToday:"Volver a hoy",
 thatDayYears:n=>`ese día se cumplían ${n} años`,daysAfter:n=>n==1?"un día después":`${n} días después`,daysBefore:n=>n==1?"un día antes":`${n} días antes`,isThatDay:"es ese día",top5o:"Sus 5 favoritos"});
Object.assign(TX.en,{picksTitleDay:"Five records for that day",picksSubDay:"What happened in music on this date.",prevDay:"Previous day",nextDay:"Next day",yesterday:"Yesterday",backToday:"Back to today",
 thatDayYears:n=>`${n} years that day`,daysAfter:n=>n==1?"a day later":`${n} days later`,daysBefore:n=>n==1?"a day earlier":`${n} days earlier`,isThatDay:"that's the day",top5o:"Their top 5"});
// ---------- Cuentas y amigos (Supabase) ----------
Object.assign(TX.es,{signup:"Crear cuenta",login:"Entrar",logout:"Cerrar sesión",email:"Mail",password:"Contraseña",username:"Usuario",
 authSub:"Con una cuenta tus puntajes y reseñas se guardan en la nube, los ves en cualquier dispositivo y tus amigos pueden seguirte y comentarte.",
 checkMail:"Listo. Te mandé un mail para confirmar la cuenta. Tocá el link y después entrá acá con tu mail y contraseña.",
 forgot:"Me olvidé la contraseña",resetSent:"Te mandé un mail para cambiar la contraseña.",newPass:"Nueva contraseña",passChanged:"Contraseña cambiada",
 userTaken:"Ese usuario ya existe. Probá con otro.",userBad:"El usuario lleva de 3 a 24 letras, números, punto o guion bajo.",passShort:"La contraseña necesita al menos 8 caracteres.",
 badLogin:"Mail o contraseña incorrectos.",notConfirmed:"Todavía no confirmaste el mail. Buscá el mensaje de Audita en tu casilla.",netErr:"No pude conectarme. Probá de nuevo en un rato.",
 confirmedOk:"Mail confirmado. Ya podés entrar.",findFriends:"Buscar amigos",findPh:"Nombre o @usuario",noUsers:"No encontré a nadie con ese nombre.",
 activity:"Actividad",noFollows:"Todavía no seguís a nadie. Buscá a tus amigos por su @usuario.",noActivity:"Tus amigos todavía no puntuaron discos.",
 loading:"Cargando…",newComments:"Novedades de tus reseñas",likedYour:"le dio me gusta a tu reseña de",commentedOn:"comentó",comments:"Comentarios",noComments:"Todavía no hay comentarios.",
 commentPh:"Escribí un comentario…",send:"Enviar",delComment:"Borrar",reviewBy:"Reseña de",noReview:"Sin reseña escrita, solo puntaje.",
 followers:"seguidores",followingN:"siguiendo",recent:"Lo último que escuchó",syncing:"Sincronizando…",synced:"Sincronizado",account:"Cuenta",
 accountOn:"Tus discos se guardan en la nube con esta cuenta.",seeComments:"Ver comentarios",noAccountShort:"Creá una cuenta para ver a tus amigos.",
 friendsOff:"No pude cargar la parte de cuentas. Revisá la conexión y volvé a abrir la app.",createdUser:"Tu usuario es",listenedOnShort:"escuchado el",
 reviewGone:"Esta reseña ya no existe.",profileLocked:"Entrá o creá tu cuenta para ver tu perfil, tus discos y tus estadísticas.",you:"vos",saveToo:"Guardar para escuchar"});
Object.assign(TX.en,{signup:"Sign up",login:"Log in",logout:"Log out",email:"Email",password:"Password",username:"Username",
 authSub:"With an account your ratings and reviews live in the cloud, show up on any device, and friends can follow and comment.",
 checkMail:"Done. I sent you an email to confirm the account. Tap the link, then log in here with your email and password.",
 forgot:"Forgot my password",resetSent:"I sent you an email to change your password.",newPass:"New password",passChanged:"Password changed",
 userTaken:"That username is taken. Try another.",userBad:"Usernames are 3 to 24 letters, numbers, dots or underscores.",passShort:"The password needs at least 8 characters.",
 badLogin:"Wrong email or password.",notConfirmed:"You haven't confirmed your email yet. Look for the Audita message in your inbox.",netErr:"Couldn't connect. Try again in a bit.",
 confirmedOk:"Email confirmed. You can log in now.",findFriends:"Find friends",findPh:"Name or @username",noUsers:"Nobody found with that name.",
 activity:"Activity",noFollows:"You don't follow anyone yet. Look your friends up by @username.",noActivity:"Your friends haven't rated any records yet.",
 loading:"Loading…",newComments:"On your reviews",likedYour:"liked your review of",commentedOn:"commented on",comments:"Comments",noComments:"No comments yet.",
 commentPh:"Write a comment…",send:"Send",delComment:"Delete",reviewBy:"Review by",noReview:"No written review, just a rating.",
 followers:"followers",followingN:"following",recent:"Recently listened",syncing:"Syncing…",synced:"Synced",account:"Account",
 accountOn:"Your records are saved to the cloud with this account.",seeComments:"See comments",noAccountShort:"Create an account to see your friends.",
 friendsOff:"Couldn't load accounts. Check your connection and reopen the app.",createdUser:"Your username is",listenedOnShort:"listened",
 reviewGone:"This review no longer exists.",profileLocked:"Log in or sign up to see your profile, records and stats.",you:"you",saveToo:"Save to listen"});

const SB_URL="https://cfrvzrvcmdzgrpekigwx.supabase.co",SB_KEY="sb_publishable_WVt9cQtulV6zgWG669eEsg_Ovw5xQFj";
let SB=null,ME=null,MYP=null,authMsg="",authMode="signup";
let authHash=/access_token=|error_description=|error_code=/.test(location.hash);
try{if(window.supabase)SB=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:"implicit",persistSession:true,autoRefreshToken:true,storageKey:"audita.auth",
 detectSessionInUrl:(u,p)=>!!(p.access_token||p.error_description||p.error_code)}})}catch(e){SB=null}
let authReady=!SB;
const SY=()=>S.sync||(S.sync={dirty:[],dels:[],seenC:""});
const roStars=v=>v?`<span class="rostars" aria-label="${fmtNum(v)} ★">${"★".repeat(Math.floor(v))}${v%1?"½":""}</span>`:"";
const av=(p,cls="")=>`<span class="av ${cls}">${p?.photo?`<img alt="" src="${esc(p.photo)}">`:`<span>${esc((p?.name||p?.username||"?").charAt(0).toUpperCase())}</span>`}</span>`;
const ago=iso=>{const d=(Date.now()-new Date(iso))/1000;const rtf=new Intl.RelativeTimeFormat(S.lang=="en"?"en":"es",{numeric:"auto"});
 return d<60?rtf.format(0,"second"):d<3600?rtf.format(-Math.round(d/60),"minute"):d<86400?rtf.format(-Math.round(d/3600),"hour"):d<604800?rtf.format(-Math.round(d/86400),"day"):fmtDate(iso.slice(0,10),{day:"numeric",month:"short"})};
const errMsg=e=>{const m=(e?.message||"")+(e?.code||"");return /invalid login/i.test(m)?t("badLogin"):/not confirmed/i.test(m)?t("notConfirmed"):/duplicate|23505|already/i.test(m)?t("userTaken"):/fetch|network/i.test(m)?t("netErr"):(e?.message||t("netErr"))};

// Diario ↔ nube
const SKIP=["info","mbRel","resolving","loading","spBusy","spDone","tracksErr","synced","srv"];
const toRow=a=>{const data={};for(const k in a)if(!SKIP.includes(k))data[k]=a[k];if(a.info?.genres)data.genres=a.info.genres.slice(0,6);
 return {user_id:ME.id,album_id:a.id,tkey:tkeyOf(a),title:a.title||"",artist:a.artist||"",artist_id:a.artistId||"",mbid:a.mbid||"",img:a.img||"",year:String(a.year||""),
  rating:a.rating||0,review:a.review||"",listened:a.listened||null,logged:!!a.logged,fav:!!a.fav,backlog:!!a.backlog,data,updated_at:new Date(a.updated||Date.now()).toISOString()}};
const fromRow=r=>{const d=r.data||{};const a={...d,id:r.album_id,title:r.title,artist:r.artist,artistId:r.artist_id,mbid:r.mbid,img:r.img||d.img||"",year:r.year,rating:+r.rating||0,review:r.review,
 listened:r.listened||"",logged:r.logged,fav:r.fav,backlog:r.backlog,updated:+new Date(r.updated_at)};delete a.genres;return a};
let syncT;
const markDirty=id=>{if(!ME)return;const al=S.albums[id];if(al&&typeof STATS!="undefined")delete STATS[skey(al)];if(!SY().dirty.includes(id))SY().dirty.push(id);clearTimeout(syncT);syncT=setTimeout(flush,1500)};
const flush=async()=>{if(!SB||!ME)return;const ids=[...SY().dirty];const snap={};ids.forEach(id=>snap[id]=S.albums[id]?.updated);const rows=ids.map(id=>S.albums[id]).filter(Boolean).map(toRow);
 try{if(rows.length){const {data,error}=await SB.from("logs").upsert(rows,{onConflict:"user_id,album_id"}).select("album_id,updated_at");if(error)throw error;
   (data||[]).forEach(r=>{const a=S.albums[r.album_id];if(a){a.synced=true;a.srv=+new Date(r.updated_at)}})}
  // solo se da por subido lo que no cambió mientras se subía
  SY().dirty=SY().dirty.filter(id=>!ids.includes(id)||(S.albums[id]&&S.albums[id].updated!==snap[id]));
  const dels=[...SY().dels];if(dels.length){const {error}=await SB.from("logs").delete().eq("user_id",ME.id).in("album_id",dels);if(error)throw error;SY().dels=SY().dels.filter(id=>!dels.includes(id))}
  persist()}catch(e){console.warn("sync",e)}};
const pull=async()=>{if(!SB||!ME)return;try{let all=[],from=0;for(;;){const {data,error}=await SB.from("logs").select("*").eq("user_id",ME.id).range(from,from+499);if(error)throw error;all=all.concat(data);if(data.length<500)break;from+=500}
 const remote=new Set(all.map(r=>r.album_id));let ch=0;
 for(const r of all){if(SY().dels.includes(r.album_id))continue;const l=S.albums[r.album_id];const ru=+new Date(r.updated_at);
  const take=()=>{const a=fromRow(r);S.albums[r.album_id]=l?{...l,...a,info:l.info,mbRel:l.mbRel}:a;S.albums[r.album_id].synced=true;S.albums[r.album_id].srv=ru;ch=1};
  if(!l)take();
  else if(SY().dirty.includes(l.id))l.synced=true; // cambio local pendiente: gana el local
  else if(l.synced||l.srv){if(ru!==l.srv)take()} // la nube es la verdad (la hora la pone el servidor)
  else{if(ru>(l.updated||0))take();else{l.synced=true;SY().dirty.push(l.id)}}} // primera vez que se junta un diario local con la cuenta
 for(const id in S.albums){const a=S.albums[id];if(!remote.has(id)){if(a.synced){delete S.albums[id];ch=1}else if(!SY().dirty.includes(id))SY().dirty.push(id)}}
 persist();if(ch&&["perfil","hoy"].includes(cur()))route();flush()}catch(e){console.warn("pull",e)}};
const pushProfile=async()=>{if(!SB||!ME)return;const P=S.profile||{};const row={id:ME.id,name:P.name||"",bio:P.bio||"",photo:P.photo||"",top5:P.top5||[],private:!!P.private,updated_at:new Date(P.updated||Date.now()).toISOString()};
 if(P.user&&/^[a-z0-9_.]{3,24}$/.test(P.user))row.username=P.user;
 const {data,error}=await SB.from("profiles").update(row).eq("id",ME.id).select().maybeSingle();
 if(error){if(/duplicate|23505/.test(error.message+error.code)){toast(t("userTaken"));S.profile.user=MYP?.username||"";persist();if(cur()=="perfil")route()}return}if(data)MYP=data};
const syncProfile=async()=>{const {data}=await SB.from("profiles").select("*").eq("id",ME.id).maybeSingle();if(!data)return;MYP=data;const P=S.profile||{};
 if(!P.updated||+new Date(data.updated_at)>P.updated){S.profile={...P,private:!!data.private,name:data.name||P.name||"",user:data.username,bio:data.bio||P.bio||"",photo:data.photo||P.photo||"",top5:(data.top5||[]).length?data.top5:(P.top5||[]),updated:+new Date(data.updated_at)};persist();
  if(!data.name&&P.name||!data.photo&&P.photo||!data.bio&&P.bio)pushProfile()}else if(P.updated>+new Date(data.updated_at)+1000)pushProfile()};
const onLogin=async session=>{const was=ME?.id;ME=session?.user||null;if(!ME){MYP=null;return}if(was==ME.id)return;
 // si los datos de este teléfono son de otra cuenta, no se suben a esta
 if(S.owner&&S.owner!==ME.id){S.albums={};S.profile=undefined;S.sync={dirty:[],dels:[],seenC:""}}S.owner=ME.id;persist();
 if(cur()=="perfil")route();loadBlocks();pullLists();pushArtists();useRef();if(NR?.src=="db"){NR.t=0;loadNR()}
 await syncProfile();await pull();loadFollows();loadInbox();if(["amigos","perfil","ajustes"].includes(cur())||cur()=="resena")route()};

// Amigos: datos
let FOL=null,FEED=null,INBOX=null,UQ="",URES=null,feedBusy=false;
const PC={}; // perfiles por id
const getProfiles=async ids=>{ids=[...new Set(ids)].filter(id=>!PC[id]);if(!ids.length)return;const {data}=await SB.from("profiles").select("id,username,name,photo,bio").in("id",ids);(data||[]).forEach(p=>PC[p.id]=p)};
const loadFollows=async()=>{if(!ME)return;const {data,error}=await SB.from("follows").select("followee").eq("follower",ME.id);if(error)return;FOL=new Set(data.map(r=>r.followee));loadFeed()};
let feedEnd=false;
const loadFeed=async more=>{if(!ME||!FOL||feedBusy)return;feedBusy=true;try{const ids=[...FOL];if(!ids.length){FEED=[];return}
 const before=more&&Array.isArray(FEED)&&FEED.length?FEED[FEED.length-1].updated_at:null;
 const rp=await SB.rpc("feed",{before,lim:30});
 if(!rp.error){const rows=(rp.data||[]).filter(r=>okU(r.user_id));await getProfiles(rows.map(r=>r.user_id));
  rows.forEach(r=>LIKES[r.user_id+"|"+r.album_id]={n:+r.nl||0,mine:!!r.liked});const add=rows.map(r=>({...r,nc:+r.nc||0}));
  FEED=before&&Array.isArray(FEED)?[...FEED,...add]:add;feedEnd=rows.length<30;return}
 const {data,error}=await SB.from("logs").select("user_id,album_id,title,artist,mbid,img,rating,review,listened,fav,logged,updated_at").in("user_id",ids).or("logged.eq.true,rating.gt.0").order("updated_at",{ascending:false}).limit(60);
 if(error)throw error;await getProfiles(data.map(r=>r.user_id));
 const cc={};if(data.length){const {data:cs}=await SB.from("comments").select("owner,album_id").in("owner",[...new Set(data.map(r=>r.user_id))]).limit(2000);(cs||[]).forEach(c=>{const k=c.owner+c.album_id;cc[k]=(cc[k]||0)+1})}
 await loadLikes(data);FEED=data.filter(r=>okU(r.user_id)).map(r=>({...r,nc:cc[r.user_id+r.album_id]||0}))}catch(e){FEED=FEED||"err"}finally{feedBusy=false;if(cur()=="amigos")softRoute()}};
const loadInbox=async()=>{if(!ME)return;const [{data:cm},{data:lk}]=await Promise.all([SB.from("comments").select("id,user_id,owner,album_id,body,created_at").eq("owner",ME.id).neq("user_id",ME.id).order("created_at",{ascending:false}).limit(8),
  SB.from("likes").select("user_id,owner,album_id,created_at").eq("owner",ME.id).neq("user_id",ME.id).order("created_at",{ascending:false}).limit(8)]);
 if(!cm&&!lk)return;const data=[...(cm||[]),...(lk||[]).map(l=>({...l,like:1,body:""}))].filter(c=>okU(c.user_id)).sort((x,y)=>y.created_at.localeCompare(x.created_at)).slice(0,10);await getProfiles(data.map(c=>c.user_id));INBOX=data;const titles=await SB.from("logs").select("album_id,title").eq("user_id",ME.id).in("album_id",[...new Set(data.map(c=>c.album_id))]);
 const tt={};(titles.data||[]).forEach(r=>tt[r.album_id]=r.title);INBOX.forEach(c=>c.title=tt[c.album_id]||"");renderTabs(TABOF(cur()))};
const unseenC=()=>INBOX?INBOX.filter(c=>c.created_at>(SY().seenC||"")).length:0;
let userT;const findUsers=q=>{UQ=q;clearTimeout(userT);if(!q.trim()){URES=null;$("ures")&&($("ures").innerHTML="");return}
 userT=setTimeout(async()=>{const s=q.trim().replace(/^@/,"").replace(/[%,()]/g,"");const {data}=await SB.from("profiles").select("id,username,name,photo").or(`username.ilike.%${s}%,name.ilike.%${s}%`).neq("id",ME.id).limit(12);
  URES=(data||[]).filter(p=>okU(p.id));(data||[]).forEach(p=>PC[p.id]={...PC[p.id],...p});if($("ures"))$("ures").innerHTML=usersHTML()},300)};
const folBtn=id=>`<button class="btn sm ${FOL?.has(id)?"":"dark"}" data-act="ufollow" data-k="${esc(id)}">${esc(FOL?.has(id)?t("following"):t("follow"))}</button>`;
const usersHTML=()=>URES==null?"":URES.length?`<div class="list">${URES.map(p=>`<div class="item" style="grid-template-columns:44px minmax(0,1fr) auto"><a href="#usuario-${esc(p.username)}">${av(p)}</a><a href="#usuario-${esc(p.username)}" style="color:inherit;text-decoration:none"><div class="t">${esc(p.name||p.username)}</div><div class="a">@${esc(p.username)}</div></a>${folBtn(p.id)}</div>`).join("")}</div>`:`<p class="small">${esc(t("noUsers"))}</p>`;
const feedCard=r=>{const p=PC[r.user_id]||{};const a={title:r.title,artist:r.artist,img:r.img,mbid:r.mbid};const href=`#resena-${r.user_id}-${encodeURIComponent(r.album_id)}`;
 return `<a class="fcard" href="${href}"><div class="fwho">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b><span class="small">@${esc(p.username||"")} · ${esc(ago(r.updated_at))}</span></div>
 <div class="fbody">${cover(a,250)}<div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div><div>${roStars(+r.rating)}${r.fav?' <span class="fheart">♥</span>':""}</div>
 ${r.review?`<p class="fexc">${esc(r.review.length>220?r.review.slice(0,220)+"…":r.review)}</p>`:""}<div class="row" style="gap:12px">${likeBtn(r.user_id,r.album_id)}<span class="small">💬 ${r.nc}</span></div></div></div></a>`};

// Vistas
const authHTML=()=>`<section class="panel"><div class="seg" style="margin-top:0">${["signup","login"].map(k=>`<button data-act="amode" data-k="${k}" aria-pressed="${authMode==k}">${esc(t(k))}</button>`).join("")}</div>
 <p class="small">${esc(t("authSub"))}</p><p class="small">${esc(t("legalPre"))} <a href="#terminos">${esc(t("terms"))}</a> · <a href="#privacidad">${esc(t("privacy"))}</a></p>${authMsg?`<div class="note">${esc(authMsg)}</div>`:""}
 <form id="aform">${authMode=="signup"?`<label class="f" for="au">${esc(t("username"))}</label><input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" required value="${esc(S.profile?.user||"")}" placeholder="manu">`:""}
 <label class="f" for="ae">${esc(t("email"))}</label><input id="ae" type="email" autocomplete="email" required>
 <label class="f" for="ap">${esc(t("password"))}</label><input id="ap" type="password" autocomplete="${authMode=="signup"?"new-password":"current-password"}" minlength="8" required>
 <p class="row" style="margin-top:14px"><button class="btn solid">${esc(t(authMode))}</button>${authMode=="login"?`<button type="button" class="linkbtn" data-act="forgot">${esc(t("forgot"))}</button>`:""}</p></form></section>`;
V.amigos=()=>{if(authHash)return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("loading"))}</p>`;
 if(!SB)return `<h1>${esc(t("friends"))}</h1><div class="empty">${esc(t("friendsOff"))}</div>`;
 if(!ME)return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("friendsSub"))}</p>${authHTML()}`;
 if(!FOL)loadFollows();const nC=unseenC();const tab=amTab||(FOL&&!FOL.size?"comm":"friends");
 const inbox=INBOX&&INBOX.length?`<h2>${esc(t("newComments"))}${nC?` <span class="chip t">${nC}</span>`:""}</h2><div class="list">${INBOX.slice(0,5).map(c=>{const p=PC[c.user_id]||{};
  return `<a class="item" style="grid-template-columns:44px minmax(0,1fr)" href="#resena-${ME.id}-${encodeURIComponent(c.album_id)}">${av(p)}<div><div class="small"><b>@${esc(p.username||"")}</b> ${esc(t(c.like?"likedYour":"commentedOn"))} <b>${esc(c.title)}</b> · ${esc(ago(c.created_at))}</div>${c.body?`<div class="fexc">${esc(c.body.slice(0,140))}</div>`:""}</div></a>`}).join("")}</div>`:"";
 if(nC){SY().seenC=INBOX[0].created_at;persist();setTimeout(()=>renderTabs("amigos"),0)}
 return `<h1>${esc(t("friends"))}</h1><p class="sub">${esc(t("friendsSub"))}</p>
 <form id="uform" role="search"><input id="uq" type="search" autocomplete="off" autocapitalize="none" placeholder="${esc(t("findPh"))}" aria-label="${esc(t("findFriends"))}" value="${esc(UQ)}"></form><div id="ures">${usersHTML()}</div><p class="row" style="margin-top:10px"><button class="btn sm" data-act="invite">✉ ${esc(t("invite"))}</button></p>
 ${inbox}<div class="seg" style="margin-top:18px">${["friends","comm"].map(k=>`<button data-act="amtab" data-k="${k}" aria-pressed="${tab==k}">${esc(t(k=="friends"?"friends":"community"))}</button>`).join("")}</div>
 ${tab=="comm"?commHTML():FEED==null?`<p class="sub">${esc(t("loading"))}</p>`:FEED=="err"?`<div class="empty">${esc(t("netErr"))}</div>`:!FOL?.size?`<div class="empty">${esc(t("noFollows"))}</div>${suggHTML()}`:!FEED.length?`<div class="empty">${esc(t("noActivity"))}</div>`:`<div class="feed">${FEED.map(feedCard).join("")}</div>${feedEnd?"":`<p style="text-align:center"><button class="btn sm" data-act="feedMore">${esc(t("loadMore"))}</button></p>`}`}`};

const UV={};
V.usuario=u=>{u=decodeURIComponent(u);if(!SB||!ME)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noAccountShort"))}</div>`;
 const d=UV[u];if(!d){UV[u]="busy";(async()=>{const {data:p}=await SB.from("profiles").select("*").eq("username",u).maybeSingle();if(!p){UV[u]={none:1};route();return}PC[p.id]=p;
  const [l,f1,f2]=await Promise.all([SB.from("logs").select("album_id,title,artist,mbid,img,rating,review,listened,fav,logged,backlog,updated_at").eq("user_id",p.id).order("updated_at",{ascending:false}).limit(500),
   SB.from("follows").select("follower",{count:"exact",head:true}).eq("followee",p.id),SB.from("follows").select("followee",{count:"exact",head:true}).eq("follower",p.id)]);
  UV[u]={p,logs:l.data||[],fr:f1.count||0,fg:f2.count||0};if(cur()=="usuario")route()})()}
 if(!d||d=="busy")return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><p class="sub">${esc(t("loading"))}</p>`;
 if(d.none)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noUsers"))}</div>`;
 const {p,logs}=d;const L=logs.filter(r=>r.logged||+r.rating>0).sort((a,b)=>(b.listened||"").localeCompare(a.listened||"")||b.updated_at.localeCompare(a.updated_at));
 const byId={};logs.forEach(r=>byId[r.album_id]=r);const top=(p.top5||[]).map(id=>byId[id]).filter(Boolean);const rated=L.filter(r=>+r.rating);const avg=rated.length?rated.reduce((s,r)=>s+ +r.rating,0)/rated.length:0;
 const cell=r=>`<a href="#resena-${p.id}-${encodeURIComponent(r.album_id)}" class="dcell">${cover({title:r.title,artist:r.artist,img:r.img,mbid:r.mbid})}${+r.rating?`<div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(+r.rating)}</div>`:""}</a>`;
 const me=p.id==ME.id;
 return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><section class="phead"><span class="pav" style="cursor:default">${p.photo?`<img alt="" src="${esc(p.photo)}">`:`<span>${esc((p.name||p.username).charAt(0))}</span>`}</span>
 <div><h1>${esc(p.name||p.username)}</h1><div class="handle">@${esc(p.username)}</div></div>${me?"":folBtn(p.id)}</section>${p.bio?`<p class="pbio">${esc(p.bio)}</p>`:""}
 <div class="stats four"><div><b>${L.length}</b><span>${esc(t("listened").toLowerCase())}</span></div><div><b>${avg?fmtNum(Math.round(avg*10)/10):"–"}</b><span>${esc(t("avgLbl"))}</span></div>
 <div><b>${d.fr}</b><span>${esc(t("followers"))}</span></div><div><b>${d.fg}</b><span>${esc(t("followingN"))}</span></div></div>
 ${top.length?`<h2>${esc(t(me?"top5":"top5o"))}</h2><div class="shelf">${top.map(cell).join("")}</div>`:""}
 <h2>${esc(t("recent"))}</h2>${L.length?`<div class="shelf wrap">${L.slice(0,40).map(cell).join("")}</div>`:`<div class="empty">${esc(t("noActivity"))}</div>`}
 ${d.lists===undefined?(d.lists=null,SB.from("lists").select("id,title,description,items,public,user_id").eq("user_id",p.id).order("updated_at",{ascending:false}).then(({data})=>{d.lists=(data||[]).map(r=>({id:r.id,title:r.title,desc:r.description,items:r.items||[],pub:r.public,uid:r.user_id}));d.lists.forEach(l=>LV[l.id]=l);if(cur()=="usuario")route()}),""):d.lists?.length?`<h2>${esc(t("lists"))}</h2><div class="lgrid">${d.lists.map(l=>listCard(l,"#lista-"+l.id)).join("")}</div>`:""}
 ${me?"":`<p class="row small modrow"><button class="linkbtn small" data-act="report" data-k="${esc(p.id+"||")}">${esc(t("reportUser"))}</button><button class="linkbtn small" data-act="block" data-k="${esc(p.id)}">${esc(t(BLK?.has(p.id)?"unblock":"block"))}</button></p>`}`};

const RV={};
V.resena=k=>{const uidR=k.slice(0,36),alb=decodeURIComponent(k.slice(37));const key=uidR+"|"+alb;
 if(!SB||!ME)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("noAccountShort"))}</div>`;
 const d=RV[key];if(!d||d.stale){if(d!="busy"){RV[key]=d&&d.stale?{...d,stale:0}:"busy";loadReview(uidR,alb,key)}}
 const x=RV[key];if(x=="busy")return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><p class="sub">${esc(t("loading"))}</p>`;
 if(x.none)return `<p><a class="bklink" href="#amigos">‹ ${esc(t("friends"))}</a></p><div class="empty">${esc(t("reviewGone"))}</div>`;
 const {r,cs}=x;const p=PC[uidR]||{};const a={title:r.title,artist:r.artist,img:r.img,mbid:r.mbid};const mine=uidR==ME.id;const tr=(r.data?.tracks||[]).filter(q=>q.r||q.note);
 return `<p><a class="bklink" href="${mine?"#disco-"+esc(alb):"#amigos"}">‹ ${esc(mine?r.title:t("friends"))}</a></p>
 <section class="rhead">${cover(a,500)}<div><div class="small">${esc(t("reviewBy"))}</div><a class="fwho" href="#usuario-${esc(p.username||"")}">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b></a>
 <h1>${esc(r.title)}</h1><div class="a">${esc(r.artist)}${r.year?" · "+esc(r.year):""}</div><div style="margin-top:6px">${roStars(+r.rating)} ${r.fav?'<span class="fheart">♥</span>':""}</div>
 ${r.listened?`<div class="small">${esc(t("listenedOnShort"))} ${esc(fmtDate(r.listened))}</div>`:""}</div></section>
 ${r.review?`<div class="rtext">${esc(r.review).replace(/\n/g,"<br>")}</div>`:`<p class="small">${esc(t("noReview"))}</p>`}
 ${tr.length?`<details class="panel"><summary><b>${esc(t("tracks"))}</b> · ${tr.length}</summary>${tr.map(x=>`<div class="track"><span class="n">${esc(x.n||"")}</span><span>${esc(x.title)}</span>${roStars(x.r)}${x.note?`<div class="tmeta">${esc(x.note)}</div>`:""}</div>`).join("")}</details>`:""}
 <p class="row">${mine?"":`<button class="btn sm" data-act="rsave" data-k="${esc(key)}">${S.albums[alb]?.backlog?esc(t("saved")):esc(t("saveToo"))}</button>`}${r.mbid||r.data?.spid?`<a class="btn sm" href="${esc(listenURL(r.artist,r.title,r.data?.spid))}" target="_blank" rel="noopener">${esc(t("listen"))} ↗</a>`:""}</p>
 <div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(t("comments"))} · ${cs.length}</h2>${likeBtn(r.user_id,r.album_id)}</div>
 ${cs.length?`<div class="list">${cs.map(c=>{const q=PC[c.user_id]||{};return `<div class="cmt">${av(q,"sm")}<div><div class="small"><a href="#usuario-${esc(q.username||"")}"><b>@${esc(q.username||"")}</b></a> · ${esc(ago(c.created_at))}</div><div>${esc(c.body).replace(/\n/g,"<br>")}</div></div>
  ${c.user_id==ME.id||mine?`<button class="linkbtn small" data-act="delC" data-k="${esc(key+"|"+c.id)}">${esc(t("delComment"))}</button>`:""}${c.user_id!=ME.id?`<button class="linkbtn small" data-act="report" data-k="${esc(c.user_id+"|"+alb+"|"+c.id)}">${esc(t("report"))}</button>`:""}</div>`}).join("")}</div>`:`<p class="small">${esc(t("noComments"))}</p>`}
 ${mine?"":`<p class="small modrow"><button class="linkbtn small" data-act="report" data-k="${esc(uidR+"|"+alb+"|")}">${esc(t("reportReview"))}</button></p>`}
 <form id="cform" data-k="${esc(key)}"><textarea id="cbody" maxlength="2000" required placeholder="${esc(t("commentPh"))}" style="min-height:70px"></textarea><p><button class="btn solid sm">${esc(t("send"))}</button></p></form>`};
const loadReview=async(u,alb,key)=>{try{const [{data:r},{data:cs}]=await Promise.all([SB.from("logs").select("*").eq("user_id",u).eq("album_id",alb).maybeSingle(),
 SB.from("comments").select("*").eq("owner",u).eq("album_id",alb).order("created_at")]);
 if(!r){RV[key]={none:1}}else{const cc=(cs||[]).filter(c=>okU(c.user_id));await getProfiles([u,...cc.map(c=>c.user_id)]);await loadLikes([r]);RV[key]={r,cs:cc}}}catch(e){RV[key]={none:1}}if(cur()=="resena")route()};
const TABOF=c=>c=="disco"||c=="artista"||c=="top"||c=="artistas"||c=="anio"||c=="shows"||c=="terminos"||c=="privacidad"||c=="lista"||c=="bienvenida"?"perfil":c=="genero"?"buscar":c=="usuario"||c=="resena"?"amigos":c;

const accountHTML=()=>!SB?"":ME?`<section class="panel"><h3>${esc(t("account"))}</h3><p class="small">${esc(t("accountOn"))}</p><p><b>@${esc(MYP?.username||S.profile?.user||"")}</b> · ${esc(ME.email||"")}</p>
 <p class="row"><a class="btn sm" href="#usuario-${esc(MYP?.username||"")}">${esc(t("profile"))} ›</a><button class="btn sm" data-act="logout">${esc(t("logout"))}</button></p><p class="row" style="gap:14px"><button class="linkbtn small" data-act="delAcc">${esc(t("delAcc"))}</button><a class="small" href="#terminos">${esc(t("terms"))}</a><a class="small" href="#privacidad">${esc(t("privacy"))}</a></p></section>`
 :`<section class="panel"><h3>${esc(t("account"))}</h3><p class="small">${esc(t("authSub"))}</p><p><a class="btn sm dark" href="#amigos">${esc(t("signup"))} ›</a></p></section>`;

Object.assign(A,{
 amode(k){authMode=k;authMsg="";route()},
 async forgot(){const e=$("ae")?.value.trim();if(!e){$("ae")?.focus();return}const {error}=await SB.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});authMsg=error?errMsg(error):t("resetSent");route()},
 async logout(){await flush();if(SY().dirty.length||SY().dels.length){confirmDlg(t("unsyncedQ"),"logoutYes","");return}A.logoutYes()},
 async logoutYes(){closeDlg();try{await SB.auth.signOut()}catch(e){}wipeLocal()},
 delAcc(){confirmDlg(t("delAccQ"),"delAccYes","")},
 async delAccYes(){closeDlg();const {error}=await SB.rpc("delete_my_account");if(error){toast(errMsg(error));return}try{await SB.auth.signOut({scope:"local"})}catch(e){}wipeLocal(t("accDeleted"))},
 async ufollow(k){if(!ME)return;const on=FOL?.has(k);if(on){FOL.delete(k);await SB.from("follows").delete().eq("follower",ME.id).eq("followee",k)}else{FOL.add(k);await SB.from("follows").insert({follower:ME.id,followee:k});const p=PC[k];if(p)toast(`${t("followedT")} @${p.username}`)}
  Object.keys(UV).forEach(u=>{if(UV[u]?.p?.id==k)UV[u].fr+=on?-1:1});if($("ures"))$("ures").innerHTML=usersHTML();FEED=null;loadFeed();route()},
 rsave(k){const x=RV[k];if(!x?.r)return;const r=x.r;const id=r.album_id;const a=S.albums[id]||{id,title:r.title,artist:r.artist,artistId:r.artist_id,mbid:r.mbid,img:r.img,year:r.year,type:r.data?.type,spid:r.data?.spid};
  a.backlog=!a.backlog;commit(a);if(a.backlog)toast(t("addedBacklog"));route()},
 async delC(k){const [u,alb,id]=k.split("|");const {error}=await SB.from("comments").delete().eq("id",+id);if(error){toast(errMsg(error));return}const x=RV[u+"|"+alb];if(x?.cs)x.cs=x.cs.filter(c=>c.id!=+id);route()}});

document.addEventListener("submit",async e=>{const f=e.target;
 if(f.id=="aform"){e.preventDefault();const email=$("ae").value.trim(),pw=$("ap").value;authMsg="";
  if(pw.length<8){authMsg=t("passShort");route();return}
  if(authMode=="signup"){const u=$("au").value.trim().replace(/^@/,"").toLowerCase();if(!/^[a-z0-9_.]{3,24}$/.test(u)){authMsg=t("userBad");route();return}
   const {data:ex}=await SB.from("profiles").select("id").eq("username",u).maybeSingle();if(ex){authMsg=t("userTaken");route();return}
   const {data,error}=await SB.auth.signUp({email,password:pw,options:{data:{username:u,name:S.profile?.name||""},emailRedirectTo:location.origin+location.pathname}});
   if(error){authMsg=errMsg(error);route();return}S.profile={...(S.profile||{}),user:u};persist();if(data.session)return;authMsg=t("checkMail");authMode="login";route()}
  else{const {error}=await SB.auth.signInWithPassword({email,password:pw});if(error){authMsg=errMsg(error);route()}}}
 if(f.id=="uform"){e.preventDefault();$("uq").blur()}
 if(f.id=="cform"){e.preventDefault();const key=f.dataset.k;const [u,alb]=key.split("|");const body=$("cbody").value.trim();if(!body)return;
  const {data,error}=await SB.from("comments").insert({user_id:ME.id,owner:u,album_id:alb,body}).select().single();if(error){toast(errMsg(error));return}
  await getProfiles([ME.id]);RV[key].cs.push(data);route();scrollTo(0,document.body.scrollHeight)}
 if(f.id=="npform"){e.preventDefault();const pw=$("np").value;if(pw.length<8){toast(t("passShort"));return}const {error}=await SB.auth.updateUser({password:pw});if(error){toast(errMsg(error));return}closeDlg();toast(t("passChanged"))}});
document.addEventListener("input",e=>{if(e.target.id=="uq"&&ME)findUsers(e.target.value)});

if(SB){SB.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>{onLogin(session);if(ev=="PASSWORD_RECOVERY")openDlg(`<form id="npform"><h2 style="margin-top:0">${esc(t("newPass"))}</h2><input id="np" type="password" autocomplete="new-password" minlength="8" required><p class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button></p></form>`)},0)});
 setTimeout(()=>{if(!authReady){authReady=true;if(cur()=="perfil")route()}},4000);
 SB.auth.getSession().then(({data})=>{authReady=true;if(!data.session&&cur()=="perfil")route();if(authHash){const h=new URLSearchParams(location.hash.slice(1));const err=h.get("error_description");
  history.replaceState(null,"",location.pathname+location.search+"#amigos");authHash=false;if(err)authMsg=err;else if(!data.session){authMsg=t("confirmedOk");authMode="login"}lastView="";route()}})}
setInterval(()=>{if(ME&&document.visibilityState=="visible"){loadInbox();if(cur()=="amigos"&&!feedBusy){loadFeed()}}},120000);


// ---------- Comunidad: promedio del público, reseñas, me gusta, tendencias ----------
Object.assign(TX.es,{pubTitle:"El público",pubNone:"Nadie lo puntuó todavía en Audita. Podés ser el primero.",ratingsN:n=>n==1?"1 puntaje":`${n} puntajes`,
 listenersN:n=>n==1?"1 persona lo escuchó":`${n} personas lo escucharon`,commReviews:"Reseñas de la comunidad",noCommReviews:"Todavía nadie escribió una reseña de este disco.",
 loginToRead:"Entrá a tu cuenta para leer las reseñas de otros.",like:"Me gusta",community:"Comunidad",trendingT:"Lo más escuchado esta semana",trendingM:"Lo más escuchado del mes",
 popularT:"Reseñas populares",noTrending:"Todavía no hay actividad suficiente. Cuando más gente puntúe discos, acá vas a ver lo que se está escuchando.",friendTag:"amigo",yourAvg:"Vos"});
Object.assign(TX.en,{pubTitle:"Everyone",pubNone:"Nobody on Audita has rated it yet. Be the first.",ratingsN:n=>n==1?"1 rating":`${n} ratings`,
 listenersN:n=>n==1?"1 person listened":`${n} people listened`,commReviews:"Community reviews",noCommReviews:"Nobody has reviewed this record yet.",
 loginToRead:"Log in to read other people's reviews.",like:"Like",community:"Community",trendingT:"Most listened this week",trendingM:"Most listened this month",
 popularT:"Popular reviews",noTrending:"Not enough activity yet. As more people rate records, you'll see what's being played here.",friendTag:"friend",yourAvg:"You"});
const tkeyOf=a=>{const k=norm(mainArtist(a.artist||""))+"|"+norm(cleanTitle(a.title||""));return k.length>2?k:""};
const STATS={},CREV={},LIKES={};
const skey=a=>(a.mbid||"")+"#"+tkeyOf(a);
const loadStats=async a=>{const k=skey(a);if(STATS[k])return;STATS[k]="busy";
 try{const {data,error}=await SB.rpc("album_stats",{mb:a.mbid||"",tk:tkeyOf(a)});if(error)throw error;STATS[k]=data||{n:0}}catch(e){STATS[k]={err:1}}
 if(ME&&!CREV[k])await loadCRev(a);paintPub(a)};
const loadCRev=async a=>{const k=skey(a);CREV[k]="busy";try{const tk=tkeyOf(a);const ors=[a.mbid?`mbid.eq.${a.mbid}`:"",tk?`tkey.eq."${tk}"`:""].filter(Boolean).join(",");
 const {data,error}=await SB.from("logs").select("user_id,album_id,rating,review,updated_at,fav").or(ors).neq("review","").neq("user_id",ME.id).order("updated_at",{ascending:false}).limit(30);if(error)throw error;
 const ok=data.filter(r=>okU(r.user_id));await getProfiles(ok.map(r=>r.user_id));await loadLikes(ok);CREV[k]=ok}catch(e){CREV[k]=[]}};
const loadLikes=async rows=>{if(!rows.length||!ME)return;const owners=[...new Set(rows.map(r=>r.user_id))],ids=[...new Set(rows.map(r=>r.album_id))];
 const {data}=await SB.from("likes").select("user_id,owner,album_id").in("owner",owners).in("album_id",ids).limit(5000);
 rows.forEach(r=>LIKES[r.user_id+"|"+r.album_id]={n:0,mine:false});(data||[]).forEach(l=>{const x=LIKES[l.owner+"|"+l.album_id];if(x){x.n++;if(l.user_id==ME.id)x.mine=true}})};
const likeBtn=(owner,alb)=>{const k=owner+"|"+alb;const x=LIKES[k]||{n:0};const mine=owner==ME?.id;
 return `<button class="likeb" data-act="${mine?"":"like"}" data-k="${esc(k)}" aria-pressed="${!!x.mine}" ${mine?"disabled":""} aria-label="${esc(t("like"))}"><span aria-hidden="true">${x.mine?"♥":"♡"}</span> ${x.n||0}</button>`};
const pubBars=d=>{const mx=Math.max(1,...d);return `<div class="pbars" aria-hidden="true">${d.map(c=>`<i style="height:${Math.max(3,c/mx*100)}%"></i>`).join("")}</div>`};
const pubInner=a=>{if(!SB)return "";const k=skey(a);const st=STATS[k];
 if(!st||st=="busy")return `<p class="small">${esc(t("loading"))}</p>`;if(st.err)return `<p class="small">${esc(t("netErr"))}</p>`;
 const head=st.n?`<div class="pubhead"><div><b class="pubavg">${fmtNum(+st.avg)}</b>${roStars(Math.round(+st.avg*2)/2)}<div class="small">${esc(t("ratingsN")(st.n))}${st.listeners?` · ${esc(t("listenersN")(st.listeners))}`:""}</div></div>${pubBars((st.dist||[]).map(Number))}</div>`
  :`<p class="small">${esc(t("pubNone"))}</p>`;
 let rv="";if(!ME)rv=st.reviews?`<p class="small"><a class="linkbtn" href="#amigos">${esc(t("loginToRead"))}</a></p>`:"";
 else{const L=CREV[k];if(!L||L=="busy")rv=`<p class="small">${esc(t("loading"))}</p>`;
  else{const sorted=[...L].sort((x,y)=>(FOL?.has(y.user_id)?1:0)-(FOL?.has(x.user_id)?1:0)||(LIKES[y.user_id+"|"+y.album_id]?.n||0)-(LIKES[x.user_id+"|"+x.album_id]?.n||0));
   rv=`<h3 class="mini-h">${esc(t("commReviews"))}${L.length?` · ${L.length}`:""}</h3>`+(sorted.length?sorted.slice(0,8).map(r=>{const p=PC[r.user_id]||{};
    return `<div class="crev"><a class="fwho" href="#usuario-${esc(p.username||"")}">${av(p,"sm")}<b>${esc(p.name||p.username||"")}</b>${FOL?.has(r.user_id)?`<span class="chip2" style="padding:1px 8px;min-height:0">${esc(t("friendTag"))}</span>`:""}<span class="small">${roStars(+r.rating)}</span></a>
     <a class="crevt" href="#resena-${esc(r.user_id)}-${encodeURIComponent(r.album_id)}">${esc(r.review.length>260?r.review.slice(0,260)+"…":r.review)}</a><div class="row" style="gap:12px">${likeBtn(r.user_id,r.album_id)}<a class="linkbtn small" href="#resena-${esc(r.user_id)}-${encodeURIComponent(r.album_id)}">💬 ${esc(t("comments"))}</a><span class="small">${esc(ago(r.updated_at))}</span></div></div>`}).join(""):`<p class="small">${esc(t("noCommReviews"))}</p>`)}}
 return head+rv};
const communityHTML=a=>{if(!SB||!a.title)return "";const k=skey(a);if(!STATS[k])setTimeout(()=>loadStats(a),0);else if(ME&&!CREV[k]&&STATS[k]!="busy")setTimeout(async()=>{await loadCRev(a);paintPub(a)},0);
 return `<section class="panel pub"><h3>${esc(t("pubTitle"))}</h3><div id="pub">${pubInner(a)}</div></section>`};
const pubMini=a=>{if(!SB)return "";const st=STATS[skey(a)];if(!st||st=="busy"||st.err||!st.n)return "";
 return `<button class="pubmini" data-act="toPub">${roStars(Math.round(+st.avg*2)/2)} <b>${fmtNum(+st.avg)}</b> · ${esc(t("ratingsN")(st.n))}</button>`};
const paintPub=a=>{if(!(cur()=="disco"&&location.hash.slice(7)==a.id))return;const el=$("pub");if(el)el.innerHTML=pubInner(a);const m=$("pubmini");if(m)m.innerHTML=pubMini(a)};
const exploreHTML=()=>`<h2>${esc(t("explore"))}</h2><div class="row" style="gap:8px">${FEATURED.slice(0,14).map(gchip).join("")}</div>
 <p class="row" style="margin-top:14px"><a class="btn sm dark" href="#top">${esc(t("exploreTop"))} ›</a></p>${nrHTML()}`;
Object.assign(A,{toPub(){$("pub")?.closest("section")?.scrollIntoView({behavior:"smooth",block:"start"})}});
Object.assign(TX.es,{explore:"Explorar"});Object.assign(TX.en,{explore:"Explore"});

// Amigos → pestaña Comunidad
let amTab=null,COMM=null,commBusy=false;
const loadComm=async()=>{if(commBusy)return;commBusy=true;try{let {data:tr}=await SB.rpc("trending",{days:7,lim:20});let month=false;
  if(!tr||tr.length<4){const r2=await SB.rpc("trending",{days:30,lim:20});tr=r2.data||tr||[];month=true}
  const {data:pr}=await SB.rpc("popular_reviews",{days:30,lim:20});await getProfiles((pr||[]).map(r=>r.user_id));
  (pr||[]).forEach(r=>{LIKES[r.user_id+"|"+r.album_id]=LIKES[r.user_id+"|"+r.album_id]||{n:+r.likes,mine:false}});await loadLikes(pr||[]);
  COMM={tr:tr||[],pr:(pr||[]).filter(r=>okU(r.user_id)),month}}catch(e){COMM={err:1}}commBusy=false;if(cur()=="amigos")softRoute()};
const trAlbum=x=>{const id=x.mbid||("c"+hash(x.tkey).toString(36));if(!S.albums[id]&&!tmp[id])tmp[id]={id,mbid:x.mbid||"",title:x.title,artist:x.artist,img:x.img||"",year:x.year||"",type:"Album",tracks:null};return S.albums[id]||tmp[id]};
const commHTML=()=>{if(!COMM){loadComm();return `<p class="sub">${esc(t("loading"))}</p>`}if(COMM.err)return `<div class="empty">${esc(t("netErr"))}</div>`;
 const tr=COMM.tr.map(trAlbum);
 return `${nrHTML()}<h2>${esc(t(COMM.month?"trendingM":"trendingT"))}</h2>${tr.length?`<div class="hscroll">${tr.map((a,i)=>{const x=COMM.tr[i];return `<a class="dcell" href="#disco-${esc(a.id)}">${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small">${esc(a.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">${x.avg?"★ "+fmtNum(+x.avg)+" · ":""}${x.n} ${esc(t("listensN"))}</div></a>`}).join("")}</div>`:`<div class="empty">${esc(t("noTrending"))}</div>`}
 <h2>${esc(t("popularT"))}</h2>${COMM.pr.length?`<div class="feed">${COMM.pr.map(r=>feedCard({...r,nc:+r.comments})).join("")}</div>`:`<div class="empty">${esc(t("noTrending"))}</div>`}`};
Object.assign(A,{
 amtab(k){amTab=k;route()},
 async like(k){if(!ME)return;const [o,alb]=k.split("|");const x=LIKES[k]=LIKES[k]||{n:0,mine:false};x.mine=!x.mine;x.n+=x.mine?1:-1;
  document.querySelectorAll(`.likeb[data-k="${CSS.escape(k)}"]`).forEach(b=>b.outerHTML=likeBtn(o,alb));
  const {error}=x.mine?await SB.from("likes").insert({user_id:ME.id,owner:o,album_id:alb}):await SB.from("likes").delete().eq("user_id",ME.id).eq("owner",o).eq("album_id",alb);
  if(error&&!/duplicate|23505/.test(error.message+error.code)){x.mine=!x.mine;x.n+=x.mine?1:-1;toast(errMsg(error));document.querySelectorAll(`.likeb[data-k="${CSS.escape(k)}"]`).forEach(b=>b.outerHTML=likeBtn(o,alb))}}});

// Lanzamientos recientes (Wikidata: discos con artículo en Wikipedia salidos en los últimos 60 días)
Object.assign(TX.es,{newRel:"Salió hace poco",newRelSub:"Discos recientes con repercusión. Abrilos, puntualos y fijate qué opina el resto.",listensN:"escuchas"});
Object.assign(TX.en,{newRel:"Out recently",newRelSub:"Recent records people are talking about. Open, rate and see what everyone thinks.",listensN:"listens"});
let NR=null;try{NR=JSON.parse(localStorage.getItem("audita.newrel")||"null")}catch(e){}let nrBusy=false;
const loadNR=async(maxAge=3*36e5)=>{if(nrBusy||(NR&&Date.now()-NR.t<maxAge&&(NR.items.length||NR.fails>2)))return;nrBusy=true;
 if(SB){try{const {data,error}=await SB.rpc("new_releases",{days:75,lim:120});
  if(!error&&data?.length>=5){NR={t:Date.now(),src:"db",items:data.map(r=>({...r,charts:r.charts||{},genres:r.genres||[],friends:r.friends||[]})),fails:0};
   try{localStorage.setItem("audita.newrel",JSON.stringify(NR))}catch(e){}nrBusy=false;
   if(ME){const ids=[...new Set(NR.items.flatMap(x=>[...x.friends,x.top_user].filter(Boolean)))];if(ids.length)await getProfiles(ids)}
   renderTabs(TABOF(cur()));if(onHoy()||cur()=="amigos"||cur()=="nuevos"||(cur()=="buscar"&&document.activeElement?.id!="q"))softRoute();return}}catch(e){}}
 const d=new Date();d.setDate(d.getDate()-60);const from=dstr(d);const L=S.lang=="en"?"en":"es";
 const q=`SELECT ?album ?albumLabel ?artistLabel ?date ?sl WHERE { ?album wdt:P31 wd:Q482994; wdt:P577 ?date; wikibase:sitelinks ?sl. FILTER(?sl > 2)
 FILTER(?date >= "${from}T00:00:00Z"^^xsd:dateTime && ?date <= NOW()) ?album wdt:P175 ?artist.
 SERVICE wikibase:label { bd:serviceParam wikibase:language "${L},es,en". } } ORDER BY DESC(?sl) LIMIT 60`;
 try{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),25000);
  const r=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"},signal:ac.signal});clearTimeout(tm);
  const j=await r.json();const seen=new Set(),items=[];
  for(const b of j.results?.bindings||[]){const title=b.albumLabel?.value,artist=b.artistLabel?.value,date=(b.date?.value||"").slice(0,10);
   if(!title||!artist||/^Q\d+$/.test(title)||seen.has(norm(artist+title)))continue;seen.add(norm(artist+title));items.push({title,artist,date,sl:+b.sl?.value||0})}
  items.sort((a,b)=>b.date.localeCompare(a.date));NR={t:Date.now(),items:items.slice(0,40),fails:0}}
 catch(e){NR={t:Date.now(),items:NR?.items||[],fails:(NR?.fails||0)+1}}
 try{localStorage.setItem("audita.newrel",JSON.stringify(NR))}catch(e){}nrBusy=false;
 if(onHoy()||cur()=="amigos"||cur()=="nuevos"||(cur()=="buscar"&&document.activeElement?.id!="q"))softRoute()};
const nrAlbum=x=>{if(x.itid){const id="i"+x.itid;const mine=myT()[x.key||tkeyOf(x)];if(mine)return mine;if(S.albums[id])return S.albums[id];
  return tmp[id]=tmp[id]||{id,itid:x.itid,title:x.title,artist:x.artist,year:(x.date||"").slice(0,4),date:x.date,type:x.type||"Album",img:x.img||"",tracks:null,itGenre:(x.genres||[])[0]||"",mbid:""}}
 const id="w"+hash(x.artist+"|"+x.title).toString(36);if(S.albums[id])return S.albums[id];
 const rmb=(S.recoMB||{})[id];return tmp[id]=tmp[id]||{id,title:x.title,artist:x.artist,year:x.date.slice(0,4),date:x.date,type:"Album",tracks:null,mbid:rmb||""}};
const nrHTML=()=>{loadNR();if(!NR?.items?.length)return "";
 return `<div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(t("newRel"))}</h2>${cur()=="nuevos"?"":`<a class="linkbtn small" href="#nuevos">${esc(t("seeAll"))} ›</a>`}</div><p class="small" style="margin-top:-6px">${esc(t("newRelSub"))}</p><div class="hscroll">${NR.items.slice(0,16).map(x=>{const a=nrAlbum(x);
  return `<a class="dcell" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}" data-nr="1">${cover(a)}<div class="dt">${esc(x.title)}</div><div class="small">${esc(x.artist)}</div><div class="small">${esc(fmtDate(x.date,{day:"numeric",month:"short"}))}</div></a>`}).join("")}</div>`};
Object.assign(A,{nrOpen(k){const a=getA(k);if(!a)return;if(!S.albums[k])tmp[k]=a;if(a.itid||S.albums[k]){location.hash="disco-"+k;return}if(!a.mbid||!a.artistId)a.resolving=1;location.hash="disco-"+k;
 resolveReco(a).then(()=>{if(a.mbid){S.recoMB=S.recoMB||{};S.recoMB[k]=a.mbid;persist()}})}});

// Catálogo de Apple Music (iTunes Search API, gratis y sin clave) como segunda fuente de discos
// Catálogo de Apple vía nuestra función de Supabase: sin scripts de terceros en la página
const itGet=async(op,qs,ms=9000)=>{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),ms);
 try{const r=await fetch(`${SB_URL}/functions/v1/itunes?op=${op}&${qs}`,{signal:ac.signal});if(!r.ok)throw new Error("it "+r.status);return await r.json()}finally{clearTimeout(tm)}};
const itCountry=()=>S.lang=="en"?"US":"AR";
const fromIT=c=>{const nm=c.collectionName||"";const type=/ - EP$/.test(nm)?"EP":/ - Single$/.test(nm)?"Single":"Album";
 return {id:"i"+c.collectionId,itid:String(c.collectionId),title:nm.replace(/ - (EP|Single)$/,""),artist:c.artistName||"",year:(c.releaseDate||"").slice(0,4),date:(c.releaseDate||"").slice(0,10),
  type,img:(c.artworkUrl100||"").replace(/\/\d+x\d+bb\./,"/600x600bb."),tracks:null,itGenre:c.primaryGenreName||"",mbid:""}};
const itSearch=async q=>{const j=await itGet("search",`media=music&entity=album&limit=20&country=${itCountry()}&term=${encodeURIComponent(q)}`);return (j.results||[]).filter(c=>c.collectionId).map(fromIT)};
const itDetails=async a=>{if(a.itBusy)return;a.itBusy=1;a.resolving=1;
 try{const rg=await findRG(cleanTitle(a.title),mainArtist(a.artist));if(rg&&norm(rg.title)==norm(cleanTitle(a.title))){const m=fromRG(rg);a.mbid=m.mbid;a.artistId=m.artistId}}catch(e){}
 if(!a.mbid){try{const j=await itGet("lookup",`id=${encodeURIComponent(a.itid)}&entity=song&country=${itCountry()}`);
  const tr=(j.results||[]).filter(x=>x.wrapperType=="track").sort((x,y)=>(x.discNumber-y.discNumber)||(x.trackNumber-y.trackNumber));
  if(tr.length&&!a.tracks?.length)a.tracks=tr.map((x,i)=>({n:i+1,title:x.trackName,r:0,len:x.trackTimeMillis}));a.info=a.info||{genres:a.itGenre?[a.itGenre]:[]}}catch(e){a.tracksErr=1}}
 a.itDone=1;a.resolving=0;a.itBusy=0;if(S.albums[a.id])commit(a);if(location.hash=="#disco-"+a.id)route()};

// ---------- Tema y "Tu año en discos" ----------
Object.assign(TX.es,{theme:"Apariencia",themeAuto:"Automática",themeLight:"Clara",themeDark:"Oscura",yearTitle:y=>`Tu ${y} en discos`,yearOpen:y=>`Tu ${y} en discos ›`,
 yearSub:"Un resumen de todo lo que escuchaste, para guardar o compartir.",yRecords:"discos escuchados",yAvg:"puntaje promedio",yReviews:"reseñas",yShows:"shows",
 yTop:"Lo mejor del año",yArtist:"Tu artista del año",yGenre:"Tu género",yMonth:"Tu mes más musical",yDecade:"Tu década favorita",yFirst:"El primero del año",
 share:"Compartir imagen",yEmpty:"Todavía no anotaste discos escuchados este año.",makingImg:"Armando la imagen…",yearOf:"Año"});
Object.assign(TX.en,{theme:"Appearance",themeAuto:"Automatic",themeLight:"Light",themeDark:"Dark",yearTitle:y=>`Your ${y} in records`,yearOpen:y=>`Your ${y} in records ›`,
 yearSub:"A recap of everything you listened to, to keep or share.",yRecords:"records listened",yAvg:"average rating",yReviews:"reviews",yShows:"shows",
 yTop:"Best of the year",yArtist:"Your artist of the year",yGenre:"Your genre",yMonth:"Your most musical month",yDecade:"Your favorite decade",yFirst:"First of the year",
 share:"Share image",yEmpty:"You haven't logged any records this year yet.",makingImg:"Making the image…",yearOf:"Year"});
const applyTheme=()=>{const th=S.theme||"auto";if(th=="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=th;
 const dark=th=="dark"||(th=="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=dark?"#141216":"#F3ECDF")};
applyTheme();
let yearSel=null;
const yearData=y=>{const L=Object.values(S.albums).filter(a=>(a.logged||a.rating)&&(a.listened||"").startsWith(y)).sort((a,b)=>(a.listened||"").localeCompare(b.listened||""));
 const rated=L.filter(a=>a.rating);const avg=rated.length?rated.reduce((s,a)=>s+a.rating,0)/rated.length:0;
 const top=[...rated].sort((a,b)=>b.rating-a.rating||(b.fav?1:0)-(a.fav?1:0)||(b.listened||"").localeCompare(a.listened||"")).slice(0,5);
 const cnt=(arr)=>{const c={};arr.forEach(k=>{if(k)c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]||null};
 const artist=cnt(L.map(a=>mainArtist(a.artist)));const genre=cnt(L.flatMap(a=>(a.info?.genres||[]).slice(0,2)));
 const month=cnt(L.map(a=>a.listened.slice(5,7)));const dec=cnt(L.map(a=>{const yy=parseInt(a.year||(a.date||"").slice(0,4));return yy?Math.floor(yy/10)*10+"s":""}));
 return {y,L,avg,top,artist,genre,month,dec,reviews:L.filter(a=>(a.review||"").trim()).length,shows:S.shows.filter(s=>(s.date||"").startsWith(y)&&s.date<=todayStr()).length,first:L[0]}};
const monthName=m=>new Intl.DateTimeFormat(S.lang=="en"?"en-US":"es-AR",{month:"long"}).format(new Date(2001,+m-1,1));
V.anio=()=>{const years=[...new Set(Object.values(S.albums).map(a=>(a.listened||"").slice(0,4)).filter(Boolean))].sort().reverse();const cy=String(new Date().getFullYear());
 if(!years.includes(cy))years.unshift(cy);const y=yearSel&&years.includes(yearSel)?yearSel:years[0];const d=yearData(y);
 const big=(n,l)=>`<div><b>${n}</b><span>${esc(l)}</span></div>`;
 return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p><section class="yhero"><div class="small">${esc(t("yearOf"))} ${years.length>1?`<select id="ysel" aria-label="${esc(t("yearOf"))}">${years.map(x=>`<option ${x==y?"selected":""}>${x}</option>`).join("")}</select>`:y}</div>
 <h1>${esc(t("yearTitle")(y))}</h1><p>${esc(t("yearSub"))}</p></section>
 ${!d.L.length?`<div class="empty">${esc(t("yEmpty"))}</div>`:`<div class="stats four ystats">${big(d.L.length,t("yRecords"))}${big(d.avg?fmtNum(Math.round(d.avg*10)/10):"–",t("yAvg"))}${big(d.reviews,t("yReviews"))}${big(d.shows,t("yShows"))}</div>
 ${d.top.length?`<h2>${esc(t("yTop"))}</h2><div class="ytop">${d.top.map((a,i)=>`<a href="#disco-${esc(a.id)}" class="dcell"><span class="yrk">${i+1}</span>${cover(a)}<div class="dt">${esc(a.title)}</div><div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(a.rating)}</div></a>`).join("")}</div>`:""}
 <div class="yfacts">${d.artist?`<div><span>${esc(t("yArtist"))}</span><b>${esc(d.artist[0])}</b><i>${d.artist[1]} ${esc(d.artist[1]==1?t("rec1"):t("recN"))}</i></div>`:""}
 ${d.genre?`<div><span>${esc(t("yGenre"))}</span><b>${esc(d.genre[0])}</b></div>`:""}${d.month?`<div><span>${esc(t("yMonth"))}</span><b>${esc(monthName(d.month[0]))}</b><i>${d.month[1]} ${esc(d.month[1]==1?t("rec1"):t("recN"))}</i></div>`:""}
 ${d.dec?`<div><span>${esc(t("yDecade"))}</span><b>${esc(d.dec[0])}</b></div>`:""}${d.first?`<div><span>${esc(t("yFirst"))}</span><b>${esc(d.first.title)}</b><i>${esc(d.first.artist)}</i></div>`:""}</div>
 <p class="row" style="margin-top:18px"><button class="btn solid" data-act="shareYear" data-k="${esc(y)}">↗ ${esc(t("share"))}</button></p>`}`};
const loadImg=src=>new Promise(res=>{if(!src)return res(null);const i=new Image();i.crossOrigin="anonymous";i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src;setTimeout(()=>res(null),6000)});
const coverSrc=a=>a.img||(a.mbid?`https://coverartarchive.org/release-group/${a.mbid}/front-500`:"");
const yearImage=async y=>{const d=yearData(y);const W=1080,H=1920;const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
 try{await document.fonts.load('italic 120px "Instrument Serif"');await document.fonts.load('700 40px Inter')}catch(e){}
 const CR="#F3ECDF",TOM="#FF4A1C",INK="#17161A";g.fillStyle=CR;g.fillRect(0,0,W,H);
 g.fillStyle=TOM;g.beginPath();g.roundRect(60,60,W-120,520,48);g.fill();
 g.fillStyle=INK;g.font='italic 120px "Instrument Serif", Georgia, serif';g.fillText(S.lang=="en"?"Your "+y:"Tu "+y,110,250);g.fillText(S.lang=="en"?"in records":"en discos",110,370);
 g.font='600 38px Inter, sans-serif';const who=S.profile?.user?"@"+S.profile.user:"";g.fillText(who,110,520);
 const stats=[[d.L.length,t("yRecords")],[d.avg?fmtNum(Math.round(d.avg*10)/10):"–",t("yAvg")],[d.reviews,t("yReviews")],[d.shows,t("yShows")]];
 stats.forEach(([n,l],i)=>{const x=60+i*((W-120)/4);g.fillStyle=INK;g.font='italic 110px "Instrument Serif", Georgia, serif';g.fillText(String(n),x+10,760);g.font='500 30px Inter, sans-serif';g.fillStyle="#5E5A55";const ws=String(l).split(" ");const l1=ws.length>1?ws.slice(0,Math.ceil(ws.length/2)).join(" "):l,l2=ws.length>1?ws.slice(Math.ceil(ws.length/2)).join(" "):"";g.fillText(l1,x+12,810);if(l2)g.fillText(l2,x+12,848)});
 g.fillStyle=INK;g.font='italic 72px "Instrument Serif", Georgia, serif';g.fillText(t("yTop"),60,960);
 const imgs=await Promise.all(d.top.map(a=>loadImg(coverSrc(a))));const cw=(W-120-4*24)/5;
 d.top.forEach((a,i)=>{const x=60+i*(cw+24),yy=1000;const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];g.fillStyle=bg;g.fillRect(x,yy,cw,cw);
  if(imgs[i])g.drawImage(imgs[i],x,yy,cw,cw);else{g.fillStyle=fg;g.font=`italic ${cw*.6}px "Instrument Serif", Georgia, serif`;g.fillText((a.title||"?").charAt(0),x+14,yy+cw*.62)}
  g.fillStyle=TOM;g.font='700 30px Inter, sans-serif';g.fillText("★ "+fmtNum(a.rating),x,yy+cw+46)});
 const facts=[[t("yArtist"),d.artist?.[0]],[t("yGenre"),d.genre?.[0]],[t("yMonth"),d.month?monthName(d.month[0]):""],[t("yDecade"),d.dec?.[0]]].filter(f=>f[1]);
 let fy=1320;facts.forEach(([l,v])=>{g.fillStyle="#5E5A55";g.font='500 32px Inter, sans-serif';g.fillText(l,60,fy);g.fillStyle=INK;g.font='italic 70px "Instrument Serif", Georgia, serif';
  let s=String(v);while(g.measureText(s).width>W-120&&s.length>3)s=s.slice(0,-2);if(s!=String(v))s=s.trim()+"…";g.fillText(s,60,fy+68);fy+=122});
 g.fillStyle=INK;g.fillRect(0,H-110,W,110);g.fillStyle=CR;g.font='italic 64px "Instrument Serif", Georgia, serif';g.fillText("audita",60,H-36);g.font='500 28px Inter, sans-serif';g.fillStyle="#CFD3DC";g.fillText("manuninn.github.io/audita",W-430,H-46);
 return new Promise(r=>c.toBlob(r,"image/png"))};
Object.assign(A,{async shareYear(k){toast(t("makingImg"));try{const blob=await yearImage(k);const f=new File([blob],`audita-${k}.png`,{type:"image/png"});
 if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:t("yearTitle")(k)});else{const u=URL.createObjectURL(blob);const l=document.createElement("a");l.href=u;l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}}catch(e){if(e?.name!="AbortError")toast(t("netErr"))}}});
document.addEventListener("change",e=>{const el=e.target;if(el.id=="ysel"){yearSel=el.value;route()}if(el.id=="stheme"){S.theme=el.value;persist();applyTheme()}});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",applyTheme);

// ---------- Avisos al celular (Web Push) ----------
Object.assign(TX.es,{pushT:"Avisos",pushSub:"Recibí un aviso en el celular cuando alguien comenta o le da me gusta a tus reseñas, y los viernes un resumen con los discos nuevos de la semana.",pushOn:"Activar avisos",pushOff:"Desactivar avisos",
 pushActive:"Avisos activados en este dispositivo.",pushInstall:"En iPhone los avisos funcionan solo con Audita instalada en la pantalla de inicio (Compartir → «Agregar a inicio»). Abrila desde ahí y activalos.",
 pushDenied:"Los avisos están bloqueados. Activalos en Ajustes del iPhone → Notificaciones → Audita.",pushNo:"Este navegador no permite avisos."});
Object.assign(TX.en,{pushT:"Notifications",pushSub:"Get a notification when someone comments on or likes your reviews, and a recap of the week's new records every Friday.",pushOn:"Turn on notifications",pushOff:"Turn off notifications",
 pushActive:"Notifications are on for this device.",pushInstall:"On iPhone, notifications only work with Audita installed on the Home Screen (Share → “Add to Home Screen”). Open it from there and turn them on.",
 pushDenied:"Notifications are blocked. Turn them on in iPhone Settings → Notifications → Audita.",pushNo:"This browser doesn't support notifications."});
const VAPID="BDn6NQvNuBIcGY1Q1IkZTXWlfC9HQ8Nr_M476Hm9vPM2MqhJEKYQ9P0V8MSv92YLia4GGcAevOfmn3E_LwYOtWU";
let pushState=null;
const b64k=s=>{const p="=".repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,c=>c.charCodeAt(0))};
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const pushCheck=async()=>{if(!("serviceWorker" in navigator)||!("PushManager" in window)){pushState=/iPhone|iPad/.test(navigator.userAgent)&&!standalone()?"install":"no";return}
 if(Notification.permission=="denied"){pushState="denied";return}try{const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j(0),4000))]);const s=await reg.pushManager.getSubscription();pushState=s?"on":"off"}catch(e){pushState="off"}};
const PUSH_READY=true;
const pushHTML=()=>{if(!PUSH_READY||!SB||!ME)return "";if(pushState==null){pushCheck().then(()=>{if(cur()=="ajustes")route()});return ""}
 const msg={install:"pushInstall",denied:"pushDenied",no:"pushNo",on:"pushActive",off:"pushSub"}[pushState];
 return `<section class="panel" style="margin-top:12px"><h3>${esc(t("pushT"))}</h3><p class="small">${esc(t(msg))}</p>${pushState=="on"?`<p><button class="btn sm" data-act="pushOff">${esc(t("pushOff"))}</button></p>`:pushState=="off"?`<p><button class="btn sm dark" data-act="pushOn">🔔 ${esc(t("pushOn"))}</button></p>`:""}</section>`};
Object.assign(A,{
 async pushOn(){try{const perm=await Notification.requestPermission();if(perm!="granted"){pushState=perm=="denied"?"denied":"off";route();return}
  const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64k(VAPID)});const j=sub.toJSON();
  const {error}=await SB.from("push_subs").upsert({endpoint:j.endpoint,user_id:ME.id,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:S.lang},{onConflict:"endpoint"});if(error)throw error;pushState="on";route()}
  catch(e){toast(errMsg(e))}},
 async pushOff(){try{const reg=await navigator.serviceWorker.ready;const s=await reg.pushManager.getSubscription();if(s){await SB.from("push_subs").delete().eq("endpoint",s.endpoint);await s.unsubscribe()}pushState="off";route()}catch(e){toast(errMsg(e))}}});

// ---------- P0 (auditoría): cuentas, moderación, legales, Nuevos ----------
Object.assign(TX.es,{quotaErr:"No se pudo guardar: el almacenamiento del navegador está lleno. Creá una cuenta para no perder tu diario.",
 unsyncedQ:"Hay cambios que todavía no se subieron a la nube. Si cerrás sesión ahora, se pierden. ¿Cerrar igual?",
 delAcc:"Borrar mi cuenta",delAccQ:"Se borra tu cuenta con tu diario, reseñas, comentarios y me gusta. No se puede deshacer. ¿Borrar?",accDeleted:"Tu cuenta fue borrada.",
 report:"Denunciar",reportReview:"Denunciar esta reseña",reportUser:"Denunciar usuario",block:"Bloquear",unblock:"Desbloquear",
 reportT:"Denunciar",reportSub:"Contanos qué pasa. Lo revisamos a mano.",reportPh:"Spam, insultos, contenido inapropiado…",reportSent:"Gracias, recibimos la denuncia.",
 blockQ:"Si lo bloqueás, no vas a ver su actividad y no va a poder comentar ni dar me gusta a tus reseñas. ¿Bloquear?",blocked:"Usuario bloqueado.",unblocked:"Usuario desbloqueado.",
 legalPre:"Al crear una cuenta aceptás los",terms:"Términos",privacy:"Privacidad",legalT:"Legales",
 keepT:"Tu diario vive solo en este navegador.",keepSub:"En iPhone, Safari puede borrarlo si no abrís Audita durante una semana. Instalala en la pantalla de inicio o creá una cuenta para guardarlo en la nube.",
 keepAcc:"Crear cuenta",keepHow:"Cómo instalar",keepHide:"Ahora no",installT:"Instalar Audita",
 installSteps:["Abrí Audita en Safari.","Tocá el botón Compartir (el cuadrado con la flecha).","Elegí «Agregar a inicio» y confirmá.","Abrila desde el ícono: así no se borran tus datos y podés recibir avisos."],
 newTab:"Nuevos",newTitle:"Lo nuevo",newSub:"Discos salidos en los últimos dos meses. Abrilos, puntualos y mirá qué opina el resto.",seeAll:"Ver todo",
 wkThis:"Esta semana",wkMonth:"Este mes",wkOlder:"Antes",myShows:"Mis shows",noNew:"No pudimos traer los lanzamientos ahora. Probá en un rato."});
Object.assign(TX.en,{quotaErr:"Couldn't save: browser storage is full. Create an account so you don't lose your diary.",
 unsyncedQ:"Some changes haven't been uploaded yet. If you log out now, they'll be lost. Log out anyway?",
 delAcc:"Delete my account",delAccQ:"This deletes your account with your diary, reviews, comments and likes. It can't be undone. Delete?",accDeleted:"Your account was deleted.",
 report:"Report",reportReview:"Report this review",reportUser:"Report user",block:"Block",unblock:"Unblock",
 reportT:"Report",reportSub:"Tell us what's going on. We review it by hand.",reportPh:"Spam, insults, inappropriate content…",reportSent:"Thanks, we got your report.",
 blockQ:"If you block them, you won't see their activity and they won't be able to comment on or like your reviews. Block?",blocked:"User blocked.",unblocked:"User unblocked.",
 legalPre:"By creating an account you accept the",terms:"Terms",privacy:"Privacy",legalT:"Legal",
 keepT:"Your diary lives only in this browser.",keepSub:"On iPhone, Safari may erase it if you don't open Audita for a week. Install it on your Home Screen or create an account to back it up.",
 keepAcc:"Sign up",keepHow:"How to install",keepHide:"Not now",installT:"Install Audita",
 installSteps:["Open Audita in Safari.","Tap the Share button (the square with the arrow).","Choose “Add to Home Screen” and confirm.","Open it from the icon: your data stays safe and you can get notifications."],
 newTab:"New",newTitle:"New releases",newSub:"Records released in the last two months. Open them, rate them and see what everyone thinks.",seeAll:"See all",
 wkThis:"This week",wkMonth:"This month",wkOlder:"Earlier",myShows:"My shows",noNew:"We couldn't load new releases right now. Try again in a bit."});

// Redibuja sin pisar lo que el usuario está escribiendo: si hay texto en un campo, espera a que salga de él.
let deferR=false;
const typing=()=>{const ae=document.activeElement;return !!(ae&&ae.matches?.("#app input,#app textarea")&&ae.value)};
const softRoute=()=>{if(typing()){deferR=true;return}route()};
document.addEventListener("focusout",()=>{if(deferR)setTimeout(()=>{if(deferR&&!typing()){deferR=false;route()}},0)});
document.addEventListener("error",e=>{const el=e.target;if(el?.tagName=="IMG"&&el.hasAttribute("data-rm"))el.remove()},true);

// Borra el diario y la sesión de este dispositivo (los datos siguen en la nube) y recarga limpio.
const wipeLocal=msg=>{S.albums={};S.profile=undefined;S.owner=null;S.sync={dirty:[],dels:[],seenC:""};persist();
 try{localStorage.removeItem("audita.auth")}catch(e){}if(msg)sessionStorage.setItem("audita.msg",msg);location.hash="hoy";location.reload()};
try{const m=sessionStorage.getItem("audita.msg");if(m){sessionStorage.removeItem("audita.msg");setTimeout(()=>toast(m),300)}}catch(e){}

// Bloqueos
let BLK=null;const okU=id=>!BLK||!BLK.has(id);
const loadBlocks=async()=>{if(!SB||!ME)return;const {data}=await SB.from("blocks").select("blocked").eq("blocker",ME.id);BLK=new Set((data||[]).map(r=>r.blocked))};

// "No pierdas tu diario"
const keepHTML=dismiss=>`<section class="note keep"><b>${esc(t("keepT"))}</b> ${esc(t("keepSub"))}<div class="row" style="margin-top:10px;gap:8px">
 <a class="btn sm dark" href="#amigos">${esc(t("keepAcc"))}</a>${standalone()?"":`<button class="btn sm" data-act="howInstall">${esc(t("keepHow"))}</button>`}${dismiss?`<button class="linkbtn small" data-act="keepHide">${esc(t("keepHide"))}</button>`:""}</div></section>`;

// Legales
const LEGAL={es:{terminos:[["Qué es Audita","Audita es un diario de discos gratuito y un prototipo en desarrollo. Puede cambiar, fallar o dejar de funcionar sin aviso."],
 ["Tu cuenta","Sos responsable de lo que publicás. Tenés que tener al menos 13 años. Podés borrar tu cuenta cuando quieras desde Ajustes."],
 ["Lo que publicás","Tus reseñas y puntajes son tuyos. Al publicarlos nos permitís mostrarlos dentro de Audita a otros usuarios. No publiques insultos, acoso, spam, datos personales de otros ni contenido ilegal."],
 ["Moderación","Podemos ocultar contenido o cerrar cuentas que no respeten estas reglas. Podés denunciar reseñas, comentarios y usuarios desde la app."],
 ["Datos de terceros","La información de discos viene de MusicBrainz, Cover Art Archive, Wikidata, Wikipedia, Apple y otras fuentes públicas. Las marcas y tapas pertenecen a sus dueños."]],
 privacidad:[["Qué guardamos","Sin cuenta, todo queda en tu dispositivo. Con cuenta guardamos en Supabase tu mail, usuario, nombre, foto, bio, tu diario (discos, puntajes, reseñas, fechas), a quién seguís, comentarios, me gusta, bloqueos, denuncias y, si los activás, los datos técnicos para mandarte avisos."],
 ["Quién lo ve","Tu perfil, tu diario y tus reseñas los pueden ver los demás usuarios con cuenta. Tu mail no se muestra."],
 ["Para qué","Solo para que la app funcione: sincronizar tu diario, mostrar la actividad social y mandarte avisos. No vendemos datos ni mostramos publicidad."],
 ["Servicios externos","Las búsquedas consultan a MusicBrainz, Wikidata, Wikipedia y Apple. Si conectás Spotify, se usa tu sesión de Spotify solo en tu dispositivo."],
 ["Tus derechos","Podés ver y editar tus datos en la app y borrar tu cuenta con todo su contenido desde Ajustes. Según la Ley 25.326 podés pedir acceso, rectificación o supresión escribiendo al responsable de Audita."]]}};
LEGAL.en=LEGAL.es;
const legalV=k=>()=>`<p><a class="bklink" href="#ajustes">‹ ${esc(t("settings"))}</a></p><h1>${esc(t(k=="terminos"?"terms":"privacy"))}</h1>
 ${LEGAL[S.lang=="en"?"en":"es"][k].map(([h,b])=>`<h3>${esc(h)}</h3><p>${esc(b)}</p>`).join("")}<p class="small">Última actualización: 17/12/2026</p>`;
V.terminos=legalV("terminos");V.privacidad=legalV("privacidad");

// Pestaña Nuevos: lanzamientos recientes con lo que opina la comunidad
Object.assign(TX.es,{nvWeek:"Tu semana",nvWeekTxt:(a,b)=>`Escuchaste ${a} de los ${b} lanzamientos de esta semana.`,nvWeekDone:"¡Escuchaste todo lo nuevo de la semana!",
 nvAll:"Todo",nvAR:"Argentina",nvMine:"Mis artistas",nvFriends:"Mis amigos",nvBuzz:"Lo que más se está puntuando",nvSoon:"Próximamente de tus artistas",
 nvEmpty:"No hay lanzamientos con este filtro todavía.",nvWant:"Quiero escucharlo",nvInList:"En tu lista",nvRate:"Puntuar",nvYou:"Tu puntaje",
 nvChart:(n,c)=>`#${n} en ${c}`,nvReviews:n=>n==1?"1 reseña":`${n} reseñas`,nvFriendsLn:n=>n==1?"lo escuchó":"lo escucharon",nvNoRatings:"Sin puntajes todavía",
 nvSrc:"Según los rankings de Apple Music (Argentina, EE. UU., México y España) y Wikipedia. Se actualiza 3 veces por día.",nvFollowHint:"Seguí artistas desde su ficha para ver acá sus lanzamientos.",
 ccN:{ar:"Argentina",us:"EE. UU.",mx:"México",es:"España"}});
Object.assign(TX.en,{nvWeek:"Your week",nvWeekTxt:(a,b)=>`You've listened to ${a} of this week's ${b} new records.`,nvWeekDone:"You've heard everything new this week!",
 nvAll:"All",nvAR:"Argentina",nvMine:"My artists",nvFriends:"My friends",nvBuzz:"Most rated right now",nvSoon:"Coming soon from your artists",
 nvEmpty:"No releases with this filter yet.",nvWant:"Want to listen",nvInList:"On your list",nvRate:"Rate",nvYou:"Your rating",
 nvChart:(n,c)=>`#${n} in ${c}`,nvReviews:n=>n==1?"1 review":`${n} reviews`,nvFriendsLn:n=>n==1?"listened":"listened",nvNoRatings:"No ratings yet",
 nvSrc:"Based on Apple Music charts (Argentina, US, Mexico and Spain) and Wikipedia. Updated 3 times a day.",nvFollowHint:"Follow artists from their page to see their releases here.",
 ccN:{ar:"Argentina",us:"the US",mx:"Mexico",es:"Spain"}});
let nvF="all",nvPB=0;let NST=null,nstBusy=false;
const myT=()=>{if(typeof MT!="undefined"&&MT&&Date.now()-MTt<400&&MT.n==Object.keys(S.albums).length)return MT.m;const m={};Object.values(S.albums).forEach(a=>{const k=tkeyOf(a);if(k&&(!m[k]||a.rating||a.logged))m[k]=a});if(typeof MT!="undefined"){MT={m,n:Object.keys(S.albums).length};MTt=Date.now()}return m};
const nvKey=x=>x.key||tkeyOf(x);
const dAgo=d=>(new Date(todayStr())-new Date(d))/864e5;
const nvUnseen=()=>{if(!NR?.items?.length)return 0;const seen=new Set(S.nvSeen||[]);return NR.items.filter(x=>dAgo(x.date)<=7&&!seen.has(nvKey(x))).length};
const nvMarkSeen=()=>{if(!NR?.items?.length)return;const seen=new Set(S.nvSeen||[]);let ch=0;NR.items.forEach(x=>{const k=nvKey(x);if(!seen.has(k)){seen.add(k);ch=1}});if(ch){S.nvSeen=[...seen].slice(-400);persist()}};
const loadNST=async list=>{if(nstBusy||!SB)return;nstBusy=true;try{const tks=[...new Set(list.map(tkeyOf).filter(Boolean))];const {data}=await SB.rpc("album_stats_many",{tks});
 NST={};(data||[]).forEach(r=>NST[r.tkey]=r)}catch(e){NST={}}nstBusy=false;if(cur()=="nuevos")softRoute()};
const statOf=x=>x.n!=null?{avg:+x.avg||0,n:+x.n||0,reviews:+x.reviews||0}:(NST?.[nvKey(x)]?{avg:+NST[nvKey(x)].avg,n:+NST[nvKey(x)].n,reviews:0}:{avg:0,n:0,reviews:0});
const followedNames=()=>new Set(Object.values(S.artists).map(a=>norm(mainArtist(a.name||""))));
const nvFilter=(x,f,fol)=>f=="all"?true:f=="ar"?!!x.charts?.ar:f=="mine"?fol.has(norm(mainArtist(x.artist))):f=="friends"?!!(x.friends||[]).length:(x.genres||[]).includes(f);
const nvCard=x=>{const a=nrAlbum(x);const st=statOf(x);const mine=myT()[nvKey(x)];const ch=Object.entries(x.charts||{}).sort((p,q)=>(p[0]=="ar"?-1:0)-(q[0]=="ar"?-1:0)||p[1]-q[1])[0];
 const fr=(x.friends||[]).filter(okU).map(id=>PC[id]).filter(Boolean);const tp=x.top_review&&okU(x.top_user)?PC[x.top_user]:null;
 return `<article class="nvc"><a class="nvh" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}">${cover(a,250)}<div><div class="t">${esc(x.title)}</div><div class="a">${esc(x.artist)}</div>
  <div class="small">${esc(fmtDate(x.date,{day:"numeric",month:"short"}))}${x.type&&x.type!="Album"?" · "+esc(x.type):""}${ch?` · <span class="nvchart">${esc(t("nvChart")(ch[1],t("ccN")[ch[0]]||ch[0].toUpperCase()))}</span>`:""}</div>
  <div class="small nvst">${st.n?`${roStars(Math.round(st.avg*2)/2)} <b>${fmtNum(st.avg)}</b> · ${esc(t("ratingsN")(st.n))}${st.reviews?` · ${esc(t("nvReviews")(st.reviews))}`:""}`:esc(t("nvNoRatings"))}</div></div></a>
  ${fr.length?`<div class="nvfr">${fr.slice(0,4).map(p=>av(p,"sm")).join("")}<span class="small">${esc(fr.slice(0,2).map(p=>p.name||"@"+p.username).join(", "))}${fr.length>2?` +${fr.length-2}`:""} ${esc(t("nvFriendsLn")(fr.length))}</span></div>`:""}
  ${tp?`<a class="nvrev" href="#resena-${esc(x.top_user)}-${encodeURIComponent(x.top_album)}"><span>“${esc(x.top_review.length>160?x.top_review.slice(0,160)+"…":x.top_review)}”</span><span class="small">@${esc(tp.username||"")} ${roStars(+x.top_rating)}${+x.top_likes?` · ♥ ${x.top_likes}`:""}</span></a>`:""}
  <div class="row nvact">${mine?.rating?`<a class="btn sm" href="#disco-${esc(mine.id)}">${esc(t("nvYou"))} ★ ${fmtNum(mine.rating)}</a>`:`<button class="btn sm solid" data-act="nrOpen" data-k="${esc(a.id)}">★ ${esc(t("nvRate"))}</button>`}
  ${mine?.rating||mine?.logged?"":`<button class="btn sm" data-act="nvWant" data-k="${esc(a.id)}" aria-pressed="${!!mine?.backlog}">${esc(t(mine?.backlog?"nvInList":"nvWant"))}</button>`}</div></article>`};
V.nuevos=()=>{loadNR(10*60e3);if(!NR)return `<h1>${esc(t("newTitle"))}</h1><p class="sub">${esc(t("loading"))}</p>`;
 if(!NR.items.length)return `<h1>${esc(t("newTitle"))}</h1><div class="empty">${nrBusy?esc(t("loading")):esc(t("noNew"))}</div>`;
 const all=NR.items.filter(x=>dAgo(x.date)>=-1);if(NR.src!="db"&&!NST)loadNST(all.map(nrAlbum));setTimeout(()=>{nvMarkSeen();renderTabs("nuevos")},0);
 if(ME&&!nvPB){const need=[...new Set(all.flatMap(x=>[...(x.friends||[]),x.top_user]).filter(id=>id&&!PC[id]))];if(need.length){nvPB=1;getProfiles(need).then(()=>{softRoute()})}}
 const fol=followedNames();const mt=myT();
 // progreso de la semana
 const wk=all.filter(x=>dAgo(x.date)<=7);const heard=wk.filter(x=>{const m=mt[nvKey(x)];return m&&(m.logged||m.rating)}).length;
 const prog=wk.length>=3?`<section class="panel nvweek"><div class="row" style="justify-content:space-between;align-items:baseline"><b>${esc(t("nvWeek"))}</b><span class="small"><b>${heard}</b>/${wk.length}</span></div>
  <div class="nvbar"><i style="width:${Math.round(heard/wk.length*100)}%"></i></div><p class="small" style="margin:6px 0 0">${esc(heard>=wk.length?t("nvWeekDone"):t("nvWeekTxt")(heard,wk.length))}</p></section>`:"";
 // filtros
 const gc={};all.forEach(x=>(x.genres||[]).forEach(g=>gc[g]=(gc[g]||0)+1));const gens=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,6).map(g=>g[0]);
 const chips=[["all",t("nvAll")],...(all.some(x=>x.charts?.ar)?[["ar",t("nvAR")]]:[]),["mine",t("nvMine")],...(ME&&all.some(x=>(x.friends||[]).length)?[["friends",t("nvFriends")]]:[]),...gens.map(g=>[g,g])];
 if(!chips.some(c=>c[0]==nvF))nvF="all";
 const L=all.filter(x=>nvFilter(x,nvF,fol));
 // lo más puntuado
 const buzz=nvF=="all"?all.filter(x=>statOf(x).n>0).sort((a,b)=>statOf(b).n-statOf(a).n||statOf(b).avg-statOf(a).avg).slice(0,12):[];
 const buzzH=buzz.length>=2?`<h2>${esc(t("nvBuzz"))}</h2><div class="hscroll">${buzz.map(x=>{const a=nrAlbum(x);const st=statOf(x);return `<a class="dcell" href="#disco-${esc(a.id)}" data-act="nrOpen" data-k="${esc(a.id)}">${cover(a)}<div class="dt">${esc(x.title)}</div><div class="small">${esc(x.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">★ ${fmtNum(st.avg)} · ${st.n}</div></a>`}).join("")}</div>`:"";
 // próximamente (artistas seguidos)
 const soon=(nvF=="all"||nvF=="mine")?S.news.filter(n=>n.date>todayStr()).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,10):[];
 soon.forEach(n=>{tmp[n.id]=tmp[n.id]||S.albums[n.id]||{id:n.id,mbid:n.id,title:n.title,artist:n.artist,artistId:n.artistId,year:(n.date||"").slice(0,4),type:n.type,tracks:null}});
 const soonH=soon.length?`<h2>${esc(t("nvSoon"))}</h2><div class="list">${soon.map(n=>`<a class="item" href="#disco-${esc(n.id)}">${cover({id:n.id,mbid:n.id,title:n.title,artist:n.artist},250)}<div><div class="t">${esc(n.title)}</div><div class="a">${esc(n.artist)}</div><div class="small" style="color:var(--tomInk);font-weight:700">${esc(fmtDate(n.date,{day:"numeric",month:"long"}))}</div></div><span class="chev">›</span></a>`).join("")}</div>`:"";
 const groups=[["wkThis",x=>dAgo(x.date)<=7],["wkMonth",x=>dAgo(x.date)>7&&dAgo(x.date)<=31],["wkOlder",x=>dAgo(x.date)>31]];
 const body=groups.map(([k,f])=>{const xs=L.filter(f).sort((a,b)=>(b.score||0)-(a.score||0)||b.date.localeCompare(a.date));return xs.length?`<h2>${esc(t(k))} <span class="small">${xs.length}</span></h2><div class="nvlist">${xs.slice(0,k=="wkOlder"?20:40).map(nvCard).join("")}</div>`:""}).join("");
 return `<h1>${esc(t("newTitle"))}</h1><p class="sub">${esc(t("newSub"))}</p>${prog}
  <div class="chips nvchips" role="group">${chips.map(([k,l])=>`<button class="chip2" data-act="nvF" data-k="${esc(k)}" aria-pressed="${nvF==k}">${esc(l)}</button>`).join("")}</div>
  ${buzzH}${soonH}${body||`<div class="empty">${esc(t(nvF=="mine"&&!Object.keys(S.artists).length?"nvFollowHint":"nvEmpty"))}</div>`}
  <p class="small" style="margin-top:24px;opacity:.75">${esc(t("nvSrc"))}</p>`};

Object.assign(A,{
 nvF(k){nvF=k;route()},
 nvWant(k){const a=getA(k);if(!a)return;const m=myT()[tkeyOf(a)]||a;m.backlog=!m.backlog;commit(m);if(m.backlog)toast(t("addedBacklog"));route()},
 keepHide(){S.keepHide=Date.now()+7*864e5;persist();route()},
 howInstall(){openDlg(`<h2 style="margin-top:0">${esc(t("installT"))}</h2><ol class="steps">${t("installSteps").map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p><button class="btn solid" data-act="closeDlg">OK</button></p>`)},
 report(k){if(!ME)return;const [u,alb,cid]=k.split("|");openDlg(`<form id="rform" data-u="${esc(u)}" data-a="${esc(alb)}" data-c="${esc(cid)}"><h2 style="margin-top:0">${esc(t("reportT"))}</h2><p class="small">${esc(t("reportSub"))}</p>
  <textarea id="rreason" maxlength="500" placeholder="${esc(t("reportPh"))}" style="min-height:90px"></textarea><div class="row" style="margin-top:12px"><button class="btn solid">${esc(t("send"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div></form>`)},
 block(k){if(!ME)return;if(BLK?.has(k)){A.blockYes(k);return}confirmDlg(t("blockQ"),"blockYes",k)},
 async blockYes(k){closeDlg();BLK=BLK||new Set();const on=BLK.has(k);
  const {error}=on?await SB.from("blocks").delete().eq("blocker",ME.id).eq("blocked",k):await SB.from("blocks").insert({blocker:ME.id,blocked:k});
  if(error){toast(errMsg(error));return}
  if(on)BLK.delete(k);else{BLK.add(k);if(FOL?.has(k)){FOL.delete(k);await SB.from("follows").delete().eq("follower",ME.id).eq("followee",k)}}
  FEED=null;COMM=null;INBOX&&(INBOX=INBOX.filter(c=>okU(c.user_id)));Object.keys(CREV).forEach(x=>delete CREV[x]);Object.keys(RV).forEach(x=>delete RV[x]);loadFeed();
  toast(t(on?"unblocked":"blocked"));route()}});
document.addEventListener("submit",async e=>{if(e.target.id!="rform")return;e.preventDefault();const f=e.target;
 const {error}=await SB.from("reports").insert({reporter:ME.id,target_user:f.dataset.u||null,album_id:f.dataset.a||"",comment_id:f.dataset.c?+f.dataset.c:null,reason:$("rreason").value.trim().slice(0,500)});
 if(error){toast(errMsg(error));return}closeDlg();toast(t("reportSent"))});

// ---------- P1 (auditoría): estados, duplicados, listas, compartir, invitar, bienvenida, importar, radar ----------
Object.assign(TX.es,{searchingMore:"Buscando en más catálogos…",retry:"Reintentar",loadMore:"Cargar más",
 privTitle:"Perfil privado",privSub:"Tu diario y tus reseñas solo los ven las personas que seguís y te siguen.",
 addToList:"Lista",shareRev:"Compartir",lists:"Listas",newList:"Nueva lista",listTitlePh:"Ej.: Mis 10 discos de rock nacional",listDescPh:"De qué se trata (opcional)",
 listEmpty:"Todavía no tenés listas. Armá una con tus discos favoritos, un ranking o lo que quieras recomendar.",listNoItems:"Esta lista está vacía. Agregá discos desde la ficha de cada uno con el botón «＋ Lista».",
 listsOf:"Listas",listAdd:"Agregar a una lista",listCreate:"Crear",listPublic:"Pública",listDel:"Borrar lista",listDelQ:"¿Borrar esta lista? No se puede deshacer.",
 listEdit:"Editar",listAdded:"Agregado a",listRemoved:"Sacado de",nItems:n=>n==1?"1 disco":`${n} discos`,listShare:"Compartir lista",linkCopied:"Link copiado",
 invite:"Invitar amigos",inviteTxt:"Sumate a Audita, el diario de discos donde puntuamos y reseñamos lo que escuchamos.",nowFollow:"Ahora seguís a",
 whoFollow:"Gente para seguir",
 obHi:"Bienvenido a Audita",obHiSub:"Tu diario de discos. En un minuto lo dejamos listo.",obG:"¿Qué escuchás?",obGSub:"Elegí algunos géneros (los podés cambiar después).",
 obR:"Puntuá discos que conozcas",obRSub:"Tocá las estrellas. Así tu perfil arranca con vida.",obRated:n=>n==1?"1 disco puntuado":`${n} discos puntuados`,
 obF:"Casi listo",obFSub:"Seguí a otras personas para ver qué escuchan, o creá tu cuenta para no perder tu diario.",obNext:"Siguiente",obSkip:"Saltear",obStart:"Empezar",obAcc:"Crear cuenta",
 impT:"Importar tu historial",impSub:"Traé lo que ya escuchaste desde Spotify, Last.fm o Rate Your Music.",impHow:"Spotify: en spotify.com/account/privacy pedí el «Historial de reproducción extendido» y subí los .json. Last.fm: exportá tus scrobbles a CSV (por ejemplo en lastfm.ghan.nl/export). RYM: exportá tu colección en CSV.",
 impPick:"Elegir archivos",impFound:(n,r)=>`Encontramos ${n} discos${r?` (${r} con puntaje)`:""}.`,impMin:"Importar los que escuchaste al menos",impTimes:"veces",impGo:n=>`Importar ${n} discos`,impDone:n=>`Listo: ${n} discos agregados a tu diario.`,impNone:"No encontramos discos en esos archivos. Si es el historial común de Spotify (sin álbumes), pedí el extendido.",
 dupMerged:n=>n==1?"Se unió 1 disco repetido en tu diario.":`Se unieron ${n} discos repetidos en tu diario.`,errGeneric:"No se pudo cargar."});
Object.assign(TX.en,{searchingMore:"Searching more catalogs…",retry:"Retry",loadMore:"Load more",
 privTitle:"Private profile",privSub:"Only people you follow who follow you back can see your diary and reviews.",
 addToList:"List",shareRev:"Share",lists:"Lists",newList:"New list",listTitlePh:"E.g.: My top 10 Argentine rock records",listDescPh:"What it's about (optional)",
 listEmpty:"You don't have lists yet. Make one with your favorites, a ranking or anything you want to recommend.",listNoItems:"This list is empty. Add records from each record page with “＋ List”.",
 listsOf:"Lists",listAdd:"Add to a list",listCreate:"Create",listPublic:"Public",listDel:"Delete list",listDelQ:"Delete this list? This can't be undone.",
 listEdit:"Edit",listAdded:"Added to",listRemoved:"Removed from",nItems:n=>n==1?"1 record":`${n} records`,listShare:"Share list",linkCopied:"Link copied",
 invite:"Invite friends",inviteTxt:"Join me on Audita, the record diary where we rate and review what we listen to.",nowFollow:"You now follow",
 whoFollow:"People to follow",
 obHi:"Welcome to Audita",obHiSub:"Your record diary. Let's set it up in a minute.",obG:"What do you listen to?",obGSub:"Pick a few genres (you can change them later).",
 obR:"Rate records you know",obRSub:"Tap the stars. Your profile starts with some life.",obRated:n=>n==1?"1 record rated":`${n} records rated`,
 obF:"Almost there",obFSub:"Follow people to see what they listen to, or sign up so you don't lose your diary.",obNext:"Next",obSkip:"Skip",obStart:"Start",obAcc:"Sign up",
 impT:"Import your history",impSub:"Bring what you've already listened to from Spotify, Last.fm or Rate Your Music.",impHow:"Spotify: at spotify.com/account/privacy request your “Extended streaming history” and upload the .json files. Last.fm: export your scrobbles to CSV (e.g. at lastfm.ghan.nl/export). RYM: export your collection as CSV.",
 impPick:"Choose files",impFound:(n,r)=>`We found ${n} records${r?` (${r} with ratings)`:""}.`,impMin:"Import the ones you played at least",impTimes:"times",impGo:n=>`Import ${n} records`,impDone:n=>`Done: ${n} records added to your diary.`,impNone:"We didn't find records in those files. If it's Spotify's basic history (no albums), request the extended one.",
 dupMerged:n=>n==1?"1 duplicate record was merged in your diary.":`${n} duplicate records were merged in your diary.`,errGeneric:"Couldn't load."});

// Estados
const errBox=(msg,act,k="")=>`<div class="note errbox"><span>${esc(msg)}</span>${act?` <button class="btn sm" data-act="${act}" data-k="${esc(k)}">${esc(t("retry"))}</button>`:""}</div>`;
const skelHTML=n=>`<div class="list" aria-busy="true">${Array(n).fill('<div class="item skel"><div class="cover"></div><div><i></i><i></i></div></div>').join("")}</div>`;
let searchPartial=false;

// Un mismo disco aunque venga de MusicBrainz, Apple, Spotify o una reco
let MT=null,MTt=0;
const canonOf=a=>{if(!a||S.albums[a.id])return S.albums[a?.id]||a;const k=tkeyOf(a);return (k&&myT()[k])||a};
const dedupeList=L=>{const seen=new Set();return L.filter(a=>{const k=tkeyOf(a)||a.id;if(seen.has(k))return false;seen.add(k);return true})};
const dedupeDiary=()=>{const g={};Object.values(S.albums).forEach(a=>{const k=tkeyOf(a);if(k)(g[k]=g[k]||[]).push(a)});let n=0;
 for(const L of Object.values(g)){if(L.length<2)continue;L.sort((x,y)=>(y.mbid?1:0)-(x.mbid?1:0)||(y.rating?1:0)-(x.rating?1:0)||(y.updated||0)-(x.updated||0));const keep=L[0];
  for(const o of L.slice(1)){["rating","review","listened","fav","backlog","tracks","manual","img","year","info","spid","itid"].forEach(f=>{if(!keep[f]&&o[f])keep[f]=o[f]});if(o.logged)keep.logged=true;if(keep.logged)keep.backlog=false;
   delete S.albums[o.id];if(ME){SY().dels.push(o.id)}n++}
  keep.updated=Date.now();if(ME&&!SY().dirty.includes(keep.id))SY().dirty.push(keep.id)}
 if(n){MT=null;persist();if(ME)flush();toast(t("dupMerged")(n))}return n};

// Efemérides compartidas: el primero del día las guarda para todos
const sharePicks=key=>{if(!SB||!ME)return;const W=WDC[key];if(!W?.items?.length)return;SB.from("daily_picks").upsert({day:key,lang:S.lang=="en"?"en":"es",items:W.items}).then(()=>{},()=>{})};

// Artistas seguidos en la nube (para el radar de lanzamientos)
const syncArtist=(k,ar)=>{if(!SB||!ME)return;(ar?SB.from("artist_follows").upsert({user_id:ME.id,mbid:k,name:ar.name}):SB.from("artist_follows").delete().eq("user_id",ME.id).eq("mbid",k)).then(()=>{},()=>{})};
const pushArtists=async()=>{if(!SB||!ME)return;const rows=Object.values(S.artists).filter(a=>a.mbid&&a.name).map(a=>({user_id:ME.id,mbid:a.mbid,name:a.name}));
 try{const {data}=await SB.from("artist_follows").select("mbid,name").eq("user_id",ME.id);(data||[]).forEach(r=>{if(!S.artists[r.mbid])S.artists[r.mbid]={id:r.mbid,mbid:r.mbid,name:r.name,since:todayStr()}});persist();
  if(rows.length)await SB.from("artist_follows").upsert(rows)}catch(e){}};

// Invitaciones
const useRef=async()=>{if(!S.ref||!ME||!SB)return;const u=S.ref;S.ref=null;persist();try{const {data:p}=await SB.from("profiles").select("id,username").eq("username",u).maybeSingle();
 if(p&&p.id!=ME.id){await SB.from("follows").insert({follower:ME.id,followee:p.id});FOL?.add(p.id);toast(`${t("nowFollow")} @${p.username}`)}}catch(e){}};
try{const rp=new URLSearchParams(location.search).get("ref");if(rp&&/^[a-z0-9_.]{3,24}$/.test(rp)){S.ref=rp;persist();history.replaceState(null,"",location.pathname+location.hash)}}catch(e){}
const shareLink=async(url,title,text)=>{try{if(navigator.share){await navigator.share({title,text,url});return}}catch(e){if(e?.name=="AbortError")return}
 try{await navigator.clipboard.writeText(url);toast(t("linkCopied"))}catch(e){prompt("",url)}};

// Gente para seguir
let SUGG=null;
const loadSugg=async()=>{if(!SB||!ME||SUGG)return;SUGG=[];try{let {data,error}=await SB.rpc("suggest_users",{lim:8});
 if(error){const r=await SB.from("profiles").select("id,username,name,photo").neq("id",ME.id).order("updated_at",{ascending:false}).limit(8);data=r.data}
 SUGG=(data||[]).filter(p=>okU(p.id)&&!FOL?.has(p.id));SUGG.forEach(p=>PC[p.id]={...PC[p.id],...p})}catch(e){}softRoute()};
const suggHTML=()=>{if(!ME)return "";if(!SUGG){loadSugg();return ""}if(!SUGG.length)return "";
 return `<h2>${esc(t("whoFollow"))}</h2><div class="list">${SUGG.map(p=>`<div class="item" style="grid-template-columns:44px minmax(0,1fr) auto"><a href="#usuario-${esc(p.username)}">${av(p)}</a><a href="#usuario-${esc(p.username)}" style="color:inherit;text-decoration:none"><div class="t">${esc(p.name||p.username)}</div><div class="a">@${esc(p.username)}${p.n?` · ${esc(t("nItems")(+p.n))}`:""}</div></a>${folBtn(p.id)}</div>`).join("")}</div>`};

// ---------- Listas ----------
const LV={};
const newId=()=>crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g,()=>(Math.random()*16|0).toString(16));
const listItem=a=>({id:a.id,title:a.title||"",artist:a.artist||"",img:a.img||"",mbid:a.mbid||"",year:a.year||""});
const saveList=L=>{L.updated=Date.now();S.lists=S.lists||{};S.lists[L.id]=L;persist();pushList(L)};
const pushList=async L=>{if(!SB||!ME)return;const {error}=await SB.from("lists").upsert({id:L.id,user_id:ME.id,title:L.title,description:L.desc||"",items:L.items,public:L.pub!==false,updated_at:new Date(L.updated).toISOString()});if(!error){L.synced=true;persist()}};
const pullLists=async()=>{if(!SB||!ME)return;try{const {data,error}=await SB.from("lists").select("*").eq("user_id",ME.id);if(error)return;S.lists=S.lists||{};const remote=new Set();
 for(const r of data||[]){remote.add(r.id);const l=S.lists[r.id];const ru=+new Date(r.updated_at);if(!l||ru>(l.updated||0))S.lists[r.id]={id:r.id,title:r.title,desc:r.description,items:r.items||[],pub:r.public,updated:ru,synced:true}}
 for(const id in S.lists){const l=S.lists[id];if(!remote.has(id)){if(l.synced)delete S.lists[id];else pushList(l)}}
 for(const id of S.listDels||[])SB.from("lists").delete().eq("id",id).then(()=>{},()=>{});S.listDels=[];persist();if(cur()=="perfil"||cur()=="lista")softRoute()}catch(e){}};
const stackHTML=items=>`<div class="lstack">${items.slice(0,4).map((x,i)=>`<span style="--i:${i}">${cover(x,250)}</span>`).join("")||`<span>${cover({title:"+",artist:""},250)}</span>`}</div>`;
const listCard=(L,href)=>`<a class="lcard" href="${href}">${stackHTML(L.items||[])}<div><div class="t">${esc(L.title)}</div><div class="small">${esc(t("nItems")((L.items||[]).length))}${L.pub===false?" · 🔒":""}</div>${L.desc?`<div class="small lcd">${esc(L.desc)}</div>`:""}</div></a>`;
const myListsHTML=()=>{const L=Object.values(S.lists||{}).sort((a,b)=>(b.updated||0)-(a.updated||0));
 return `<p><button class="btn sm dark" data-act="newList">＋ ${esc(t("newList"))}</button></p>${L.length?`<div class="lgrid">${L.map(l=>listCard(l,"#lista-"+l.id)).join("")}</div>`:`<div class="empty">${esc(t("listEmpty"))}</div>`}`};
V.lista=id=>{const mine=S.lists?.[id];let L=mine;let owner=null;
 if(!L){const d=LV[id];if(!d&&SB&&ME){LV[id]="busy";SB.from("lists").select("*").eq("id",id).maybeSingle().then(async({data})=>{if(data){await getProfiles([data.user_id]);LV[id]={id,title:data.title,desc:data.description,items:data.items||[],pub:data.public,uid:data.user_id}}else LV[id]={none:1};if(cur()=="lista")route()})}
  if(!d||d=="busy")return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p>${SB&&ME?skelHTML(4):`<div class="empty">${esc(t("noAccountShort"))}</div>`}`;
  if(d.none)return `<p><a class="bklink" href="#perfil">‹ ${esc(t("profile"))}</a></p><div class="empty">${esc(t("errGeneric"))}</div>`;L=d;owner=PC[d.uid]}
 const items=L.items||[];items.forEach(x=>{if(!S.albums[x.id]&&!tmp[x.id])tmp[x.id]={...x,type:"Album",tracks:null}});
 return `<p><a class="bklink" href="${owner?"#usuario-"+esc(owner.username):"#perfil"}">‹ ${esc(owner?(owner.name||"@"+owner.username):t("profile"))}</a></p>
 <section class="lhead">${stackHTML(items)}<div><div class="small">${esc(t("listsOf"))}${owner?` · @${esc(owner.username)}`:""}${L.pub===false?" · 🔒":""}</div><h1>${esc(L.title)}</h1>${L.desc?`<p class="sub">${esc(L.desc)}</p>`:""}<div class="small">${esc(t("nItems")(items.length))}</div></div></section>
 <p class="row" style="gap:8px">${mine?`<button class="btn sm" data-act="listEdit" data-k="${esc(id)}">${esc(t("listEdit"))}</button>`:""}${L.pub!==false&&(ME||mine)?`<button class="btn sm" data-act="listShare" data-k="${esc(id)}">↗ ${esc(t("listShare"))}</button>`:""}</p>
 ${items.length?`<ol class="list lol">${items.map((x,i)=>`<li class="item" style="grid-template-columns:28px 56px minmax(0,1fr) auto"><span class="lnum">${i+1}</span><a href="#disco-${esc(x.id)}" aria-hidden="true" tabindex="-1">${cover(x)}</a><a href="#disco-${esc(x.id)}" style="color:inherit;text-decoration:none"><div class="t">${esc(x.title)}</div><div class="a">${esc(x.artist)}${x.year?" · "+esc(x.year):""}</div></a>
  ${mine?`<span class="lctl"><button class="iconbtn" data-act="listMove" data-k="${esc(id+"|"+i+"|-1")}" aria-label="↑" ${i?"":"disabled"}>↑</button><button class="iconbtn" data-act="listMove" data-k="${esc(id+"|"+i+"|1")}" aria-label="↓" ${i<items.length-1?"":"disabled"}>↓</button><button class="iconbtn" data-act="listRm" data-k="${esc(id+"|"+i)}" aria-label="✕">✕</button></span>`:"<span></span>"}</li>`).join("")}</ol>`:`<div class="empty">${esc(t("listNoItems"))}</div>`}`};
const listForm=(L,albumId)=>openDlg(`<form id="lform" data-k="${esc(L?.id||"")}" data-a="${esc(albumId||"")}"><h2 style="margin-top:0">${esc(L?t("listEdit"):t("newList"))}</h2>
 <input id="ltitle" maxlength="80" required placeholder="${esc(t("listTitlePh"))}" value="${esc(L?.title||"")}"><textarea id="ldesc" maxlength="400" placeholder="${esc(t("listDescPh"))}" style="min-height:70px;margin-top:10px">${esc(L?.desc||"")}</textarea>
 <label class="check"><input type="checkbox" id="lpub" ${L?.pub===false?"":"checked"}> ${esc(t("listPublic"))}</label>
 <div class="row" style="margin-top:12px"><button class="btn solid">${esc(L?t("saveBtn"):t("listCreate"))}</button><button type="button" class="btn" data-act="closeDlg">${esc(t("cancel"))}</button>${L?`<button type="button" class="btn" data-act="listDel" data-k="${esc(L.id)}">${esc(t("listDel"))}</button>`:""}</div></form>`);
document.addEventListener("submit",e=>{if(e.target.id!="lform")return;e.preventDefault();const f=e.target;const old=S.lists?.[f.dataset.k];
 const L=old?{...old}:{id:newId(),items:[]};L.title=$("ltitle").value.trim()||"…";L.desc=$("ldesc").value.trim();L.pub=$("lpub").checked;
 const a=f.dataset.a&&getA(f.dataset.a);if(a&&!L.items.some(x=>x.id==a.id))L.items.push(listItem(canonOf(a)));saveList(L);closeDlg();if(a)toast(`${t("listAdded")} «${L.title}»`);
 if(!a){location.hash="lista-"+L.id}route()});

// ---------- Tarjeta para compartir una reseña ----------
const wrapLines=(g,text,maxW,maxL)=>{const words=String(text).split(/\s+/);const lines=[];let cur="";for(const w of words){const tt=cur?cur+" "+w:w;if(g.measureText(tt).width>maxW&&cur){lines.push(cur);cur=w;if(lines.length>=maxL)break}else cur=tt}
 if(lines.length<maxL&&cur)lines.push(cur);if(lines.length>=maxL&&words.join(" ").length>lines.join(" ").length)lines[maxL-1]=lines[maxL-1].replace(/\s*\S*$/,"")+"…";return lines.slice(0,maxL)};
const reviewImage=async a=>{const W=1080,H=1920;const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
 try{await document.fonts.load('italic 120px "Instrument Serif"');await document.fonts.load('700 40px Inter')}catch(e){}
 const CR="#F3ECDF",TOM="#FF4A1C",INK="#17161A";g.fillStyle=CR;g.fillRect(0,0,W,H);
 const img=await loadImg(coverSrc(a));const cs=760,cx=(W-cs)/2,cy=150;
 g.fillStyle="rgba(23,22,26,.18)";g.fillRect(cx+18,cy+22,cs,cs);
 const [bg,fg]=PAL[hash((a.title||"")+(a.artist||""))%PAL.length];g.fillStyle=bg;g.fillRect(cx,cy,cs,cs);
 if(img)g.drawImage(img,cx,cy,cs,cs);else{g.fillStyle=fg;g.font='italic 480px "Instrument Serif", Georgia, serif';g.fillText((a.title||"?").charAt(0),cx+60,cy+560)}
 g.fillStyle=INK;g.fillRect(cx,cy,22,cs);
 let y=cy+cs+120;g.fillStyle=INK;g.font='italic 84px "Instrument Serif", Georgia, serif';wrapLines(g,a.title,W-160,2).forEach(l=>{g.fillText(l,80,y);y+=86});
 g.font='500 40px Inter, sans-serif';g.fillStyle="#5E5A55";g.fillText(`${a.artist||""}${a.year?" · "+a.year:""}`.slice(0,48),80,y+6);y+=90;
 if(a.rating){g.fillStyle=TOM;g.font='700 72px Inter, sans-serif';g.fillText("★".repeat(Math.floor(a.rating))+(a.rating%1?"½":""),80,y);y+=40}
 if(a.review){y+=50;g.fillStyle=INK;g.font='400 40px Inter, sans-serif';wrapLines(g,"“"+a.review.replace(/\s+/g," ")+"”",W-160,Math.max(2,Math.floor((H-200-y)/54))).forEach(l=>{g.fillText(l,80,y);y+=54})}
 g.fillStyle=INK;g.fillRect(0,H-120,W,120);g.fillStyle=CR;g.font='italic 64px "Instrument Serif", Georgia, serif';g.fillText("audita",60,H-40);
 g.font='600 32px Inter, sans-serif';g.fillStyle="#CFD3DC";const who=S.profile?.user?"@"+S.profile.user:"manuninn.github.io/audita";g.textAlign="right";g.fillText(who,W-60,H-50);g.textAlign="left";
 return new Promise(r=>c.toBlob(r,"image/png"))};

// ---------- Bienvenida ----------
let obStep=1;
const obPool=()=>{const out=[];const seen=new Set();const add=a=>{const k=tkeyOf(a);if(!k||seen.has(k))return;seen.add(k);out.push(a)};
 (NR?.items||[]).filter(x=>x.img).slice(0,9).forEach(x=>add(nrAlbum(x)));
 (window.AUDITA_RECOS||[]).filter(r=>r[0]=="r").sort((a,b)=>hash(a[3])-hash(b[3])).slice(0,15).forEach(r=>{const a=recoAlbum(r);tmp[a.id]=tmp[a.id]||a;add(S.albums[a.id]||tmp[a.id])});return out.slice(0,18)};
V.bienvenida=()=>{loadNR();const dots=`<div class="obdots">${[1,2,3].map(i=>`<i class="${i<=obStep?"on":""}"></i>`).join("")}</div>`;
 if(obStep==1)return `${dots}<section class="obhero"><h1>${esc(t("obHi"))}</h1><p class="sub">${esc(t("obHiSub"))}</p></section><h2>${esc(t("obG"))}</h2><p class="small">${esc(t("obGSub"))}</p>
  <div class="row" style="gap:8px">${FEATURED.slice(0,20).map(g=>`<button class="chip2" data-act="obGenre" data-k="${esc(g)}" aria-pressed="${(S.prefG||[]).includes(g)}">${esc(g)}</button>`).join("")}</div>
  <p class="row obnav"><button class="btn solid" data-act="obNext">${esc(t("obNext"))}</button><button class="linkbtn" data-act="obDone">${esc(t("obSkip"))}</button></p>`;
 if(obStep==2){const P=obPool();const n=Object.values(S.albums).filter(a=>a.rating).length;
  return `${dots}<h1>${esc(t("obR"))}</h1><p class="sub">${esc(t("obRSub"))}</p><p class="small"><b>${esc(t("obRated")(n))}</b></p>
  <div class="obgrid">${P.map(a=>{const s=S.albums[a.id];return `<div class="obc">${cover(a,250)}<div class="t">${esc(a.title)}</div><div class="small">${esc(a.artist)}</div>${stars(s?.rating||0,"obRate",a.id,"mini")}</div>`}).join("")}</div>
  <p class="row obnav"><button class="btn solid" data-act="obNext">${esc(t("obNext"))}</button><button class="linkbtn" data-act="obNext">${esc(t("obSkip"))}</button></p>`}
 return `${dots}<h1>${esc(t("obF"))}</h1><p class="sub">${esc(t("obFSub"))}</p>${ME?suggHTML():`<p class="row"><a class="btn solid" href="#amigos" data-act="obAcc">${esc(t("obAcc"))}</a></p>`}
  <p class="row obnav"><button class="btn ${ME?"solid":""}" data-act="obDone">${esc(t("obStart"))}</button></p>`};

// ---------- Importar historial ----------
let IMP=null;
const parseCSV=txt=>{const rows=[];let row=[],f="",q=false;for(let i=0;i<txt.length;i++){const c=txt[i];
 if(q){if(c=='"'){if(txt[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){row.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&txt[i+1]=="\n")i++;row.push(f);rows.push(row);row=[];f=""}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows.filter(r=>r.some(x=>x.trim()))};
const isoDate=s=>{if(!s)return "";if(/^\d{10}$/.test(s))return new Date(+s*1000).toISOString().slice(0,10);const d=new Date(s);return isNaN(d)?"":d.toISOString().slice(0,10)};
const parseImport=async files=>{const agg={};const add=(artist,title,date,rating,plays=1)=>{artist=(artist||"").trim();title=(title||"").trim();if(!artist||!title)return;const k=tkeyOf({artist,title});if(!k)return;
  const x=agg[k]=agg[k]||{artist,title,plays:0,last:"",rating:0};x.plays+=plays;if(date&&date>x.last)x.last=date;if(rating)x.rating=rating};
 for(const f of files){const txt=await f.text();
  if(/\.json$/i.test(f.name)||/^\s*[\[{]/.test(txt)){let j;try{j=JSON.parse(txt)}catch(e){continue}
   if(Array.isArray(j))j.forEach(r=>{if(r.master_metadata_album_album_name&&(r.ms_played||0)>=30000)add(r.master_metadata_album_artist_name,r.master_metadata_album_album_name,isoDate(r.ts),0)});
   else if(Array.isArray(j.albums))j.albums.forEach(r=>add(r.artist,r.album,"",0,99))}
  else{const rows=parseCSV(txt);if(!rows.length)continue;const h=rows[0].map(x=>x.trim().toLowerCase());
   if(h.includes("rym album")||h.includes("title")&&h.includes("rating")){const ix=n=>h.indexOf(n);const fn=ix("first name"),ln=ix("last name"),ti=ix("title"),ra=ix("rating");
    rows.slice(1).forEach(r=>{const art=[r[fn],r[ln]].filter(Boolean).join(" ")||r[ix("first name localized")]||"";const rt=Math.round((+r[ra]||0))/2;add(art,r[ti],"",rt>0?Math.min(5,rt):0,rt>0?99:1)})}
   else if(h.includes("artist")&&h.includes("album")){const a=h.indexOf("artist"),b=h.indexOf("album"),d=Math.max(h.indexOf("date"),h.indexOf("uts"));rows.slice(1).forEach(r=>add(r[a],r[b],isoDate(r[d]),0))}
   else rows.forEach(r=>add(r[0],r[1],isoDate(r[3]),0))}}
 return Object.values(agg)};
const importHTML=()=>`<section class="panel" style="margin-top:12px"><h3>${esc(t("impT"))}</h3><p class="small">${esc(t("impSub"))}</p><p class="small">${esc(t("impHow"))}</p>
 <label class="btn sm" for="impf">${esc(t("impPick"))}</label><input type="file" id="impf" accept=".json,.csv,application/json,text/csv" multiple hidden></section>`;
const impCount=min=>IMP.filter(x=>x.rating||x.plays>=min).filter(x=>!myT()[tkeyOf(x)]).length;
const impDlg=()=>{const r=IMP.filter(x=>x.rating).length;const min=IMP.min||3;openDlg(`<h2 style="margin-top:0">${esc(t("impT"))}</h2><p>${esc(t("impFound")(IMP.length,r))}</p>
 <label class="f" for="impmin">${esc(t("impMin"))}</label><select id="impmin">${[1,3,5,10,20].map(n=>`<option value="${n}" ${n==min?"selected":""}>${n} ${esc(t("impTimes"))}</option>`).join("")}</select>
 <div class="row" style="margin-top:14px"><button class="btn solid" data-act="impGo">${esc(t("impGo")(impCount(min)))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`)};
document.addEventListener("change",async e=>{const el=e.target;
 if(el.id=="impf"&&el.files?.length){IMP=await parseImport([...el.files]);el.value="";if(!IMP.length){toast(t("impNone"));IMP=null;return}IMP.min=3;impDlg()}
 if(el.id=="impmin"&&IMP){IMP.min=+el.value;impDlg()}});

Object.assign(A,{
 retrySearch(){doSearch()},
 feedMore(){loadFeed(true)},
 newList(){listForm(null,"")},
 toList(k){const a=getA(k);if(!a)return;const L=Object.values(S.lists||{}).sort((x,y)=>(y.updated||0)-(x.updated||0));const c=canonOf(a);
  openDlg(`<h2 style="margin-top:0">${esc(t("listAdd"))}</h2>${L.length?`<div class="list">${L.map(l=>{const on=l.items.some(x=>x.id==c.id||tkeyOf(x)==tkeyOf(c));return `<button class="item lpick" data-act="listToggle" data-k="${esc(l.id+"|"+k)}" aria-pressed="${on}" style="grid-template-columns:56px minmax(0,1fr) auto">${stackHTML(l.items)}<div style="text-align:left"><div class="t">${esc(l.title)}</div><div class="small">${esc(t("nItems")(l.items.length))}</div></div><span class="chip ${on?"t":""}">${on?"✓":"＋"}</span></button>`}).join("")}</div>`:""}
  <div class="row" style="margin-top:14px"><button class="btn solid" data-act="newListWith" data-k="${esc(k)}">＋ ${esc(t("newList"))}</button><button class="btn" data-act="closeDlg">${esc(t("cancel"))}</button></div>`)},
 newListWith(k){closeDlg();listForm(null,k)},
 listToggle(k){const [lid,aid]=k.split("|");const L=S.lists?.[lid];const a=getA(aid);if(!L||!a)return;const c=canonOf(a);const i=L.items.findIndex(x=>x.id==c.id||tkeyOf(x)==tkeyOf(c));
  if(i>=0){L.items.splice(i,1);toast(`${t("listRemoved")} «${L.title}»`)}else{L.items.push(listItem(c));toast(`${t("listAdded")} «${L.title}»`)}saveList(L);closeDlg()},
 listMove(k){const [lid,i,d]=k.split("|");const L=S.lists?.[lid];if(!L)return;const a=+i,b=a+ +d;if(b<0||b>=L.items.length)return;[L.items[a],L.items[b]]=[L.items[b],L.items[a]];saveList(L);route()},
 listRm(k){const [lid,i]=k.split("|");const L=S.lists?.[lid];if(!L)return;L.items.splice(+i,1);saveList(L);route()},
 listEdit(k){listForm(S.lists?.[k],"")},
 listDel(k){confirmDlg(t("listDelQ"),"listDelYes",k)},
 listDelYes(k){const L=S.lists?.[k];if(!L)return;delete S.lists[k];if(ME&&SB)SB.from("lists").delete().eq("id",k).then(()=>{},()=>{});else if(L.synced)(S.listDels=S.listDels||[]).push(k);persist();closeDlg();towerMode="lists";location.hash="perfil"},
 listShare(k){const L=S.lists?.[k]||LV[k];shareLink(location.origin+location.pathname+"#lista-"+k,L?.title||"Audita",L?.title||"")},
 async shareRev(k){const a=S.albums[k];if(!a)return;toast(t("makingImg"));try{const blob=await reviewImage(a);const f=new File([blob],`audita-${norm(a.title).slice(0,24)||"resena"}.png`,{type:"image/png"});
  if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:a.title});else{const u=URL.createObjectURL(blob);const l=document.createElement("a");l.href=u;l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}}catch(e){if(e?.name!="AbortError")toast(t("netErr"))}},
 invite(){const u=MYP?.username||S.profile?.user||"";shareLink(location.origin+location.pathname+(u?"?ref="+encodeURIComponent(u):"")+"#amigos","Audita",t("inviteTxt"))},
 obGenre(k){S.prefG=S.prefG||[];const i=S.prefG.indexOf(k);if(i>=0)S.prefG.splice(i,1);else S.prefG.push(k);persist();route()},
 obNext(){obStep=Math.min(3,obStep+1);route();scrollTo(0,0)},
 obRate(k,v){const a=getA(k);if(!a)return;setRating(a,+v);route()},
 obAcc(){S.onb=1;persist()},
 obDone(){S.onb=1;persist();obStep=1;location.hash="hoy"},
 impGo(){const min=IMP.min||3;const mt=myT();let n=0;const now=Date.now();
  for(const x of IMP){if(!(x.rating||x.plays>=min))continue;const k=tkeyOf(x);if(mt[k])continue;const id="x"+hash(k).toString(36);
   S.albums[id]={id,title:x.title,artist:x.artist,year:"",type:"Album",tracks:null,mbid:"",logged:true,listened:x.last||"",rating:x.rating||0,manual:!!x.rating,imported:1,added:now,updated:now};
   if(ME)SY().dirty.push(id);n++;if(n>=3000)break}
  MT=null;persist();if(ME)flush();closeDlg();IMP=null;toast(t("impDone")(n));location.hash="perfil"}});

// Al abrir un disco importado, buscar su ficha en MusicBrainz
addEventListener("hashchange",()=>{if(cur()!="disco")return;const a=S.albums[location.hash.slice(7)];if(a&&a.imported&&!a.mbid&&!a.resolving&&!a.tried){a.tried=1;resolveReco(a)}});
if(!S.onb&&Object.keys(S.albums).length){S.onb=1;persist()}
setTimeout(dedupeDiary,1500);

route();spCallback();
if(Object.keys(S.artists).length&&Date.now()-S.lastCheck>12*36e5)setTimeout(()=>checkNews(true),1500);
if("serviceWorker" in navigator&&location.protocol=="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.endsWith("claudeusercontent.com"))navigator.serviceWorker.register("sw.js").catch(()=>{});
}
