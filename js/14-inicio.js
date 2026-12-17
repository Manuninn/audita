// Arranque: corre cuando ya cargaron todos los módulos.
if(SB){SB.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>{onLogin(session);if(ev=="PASSWORD_RECOVERY")openDlg(`<form id="npform"><h2 style="margin-top:0">${esc(t("newPass"))}</h2><input id="np" type="password" autocomplete="new-password" minlength="8" required><p class="row" style="margin-top:14px"><button class="btn solid">${esc(t("saveBtn"))}</button></p></form>`)},0)});
 setTimeout(()=>{if(!authReady){authReady=true;if(cur()=="perfil")route()}},4000);
 SB.auth.getSession().then(({data})=>{authReady=true;if(!data.session&&cur()=="perfil")route();if(authHash){const h=new URLSearchParams(location.hash.slice(1));const err=h.get("error_description");
  history.replaceState(null,"",location.pathname+location.search+"#amigos");authHash=false;if(err)authMsg=err;else if(!data.session){authMsg=t("confirmedOk");authMode="login"}lastView="";route()}})}
route();spCallback();
if(Object.keys(S.artists).length&&Date.now()-S.lastCheck>12*36e5)setTimeout(()=>checkNews(true),1500);
if("serviceWorker" in navigator&&location.protocol=="https:"&&!location.hostname.endsWith("claude.ai")&&!location.hostname.endsWith("claudeusercontent.com"))navigator.serviceWorker.register("sw.js").catch(()=>{});
if(window.AUDITA_BOOTED)AUDITA_BOOTED();
