// Arranque: si la app no termina de cargar, muestra un aviso con "Reintentar" en vez de quedarse en blanco.
(function(){var ok=false,lang="es";try{lang=(JSON.parse(localStorage.getItem("audita.v1")||"{}").lang)||"es"}catch(e){}
 var T=lang=="en"?{slow:"This is taking longer than usual…",fail:"Audita couldn't load.",off:"You're offline. If you've opened Audita on this phone before, it will load from here.",net:"Check your connection and try again.",retry:"Retry"}
  :{slow:"Está tardando más de lo normal…",fail:"No se pudo cargar Audita.",off:"Estás sin conexión. Si ya abriste Audita en este teléfono, carga desde acá.",net:"Revisá la conexión y probá de nuevo.",retry:"Reintentar"};
 window.AUDITA_BOOTED=function(){ok=true};
 function show(title,sub){if(ok)return;var m=document.getElementById("bootmsg");if(!m)return;m.textContent="";
  var b=document.createElement("b");b.textContent=title;m.appendChild(b);
  if(sub){var p=document.createElement("span");p.textContent=sub;m.appendChild(p)}
  var r=document.createElement("button");r.className="btn solid sm";r.textContent=T.retry;r.addEventListener("click",function(){location.reload()});m.appendChild(r);m.classList.add("on")}
 function fail(){show(T.fail,navigator.onLine===false?T.off:T.net)}
 window.addEventListener("error",function(e){var el=e.target;if(el&&el.tagName=="SCRIPT")fail();else if(!ok&&!el.tagName)fail()},true);
 setTimeout(function(){if(!ok)show(T.slow,navigator.onLine===false?T.off:"")},4000);
 setTimeout(function(){if(!ok)fail()},15000)})();
