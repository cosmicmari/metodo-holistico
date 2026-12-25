(()=>{
const URL_AV="https://script.google.com/macros/s/AKfycbyRmOtIMnR0uycVZSTSm3ol31oldZ9byqWVxOCw2rjskGMb0AEV7MOkdhMiTuRS7O13Hg/exec",CLAVE="BCVSkhwVbf2akL_5cjs6cRHSNp9zb6-phROs3u1elmQomtmRbvYXRhaQcALHBh8DEJfJw3iUPJVtJk2Quq6xok0";
const base=new URL(".",document.currentScript.src),lang=(document.documentElement.lang||"es").slice(0,2);
const T={es:{t:"Tené tu escuela en el celu",i:"Instalar la app",ios:"En Safari: tocá <b>Compartir</b> (el cuadradito con la flecha) y después <b>Agregar a inicio</b>.",and:"Abrí el menú <b>⋮</b> del navegador y tocá <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.",in:"Para instalarla, abrí esta página en <b>Safari</b> o <b>Chrome</b> (menú ⋯ → Abrir en el navegador).",a:"Enterate primero de cada clase nueva",b:"🔔 Activar avisos",ok:"¡Listo! Los avisos quedaron activados.",no:"Los avisos están bloqueados. Activalos desde los ajustes del celu.",x:"Ahora no",tit:"Avisos del aula",pr:"Probar mis avisos",cer:"Cerrar",ver:"Te mandé un aviso de prueba. Si no lo ves ahora, activá las notificaciones del navegador o de la app en los ajustes del celu."},
ru:{t:"Ваша школа — прямо в телефоне",i:"Установить приложение",ios:"В Safari нажмите <b>Поделиться</b> (квадрат со стрелкой), затем <b>На экран «Домой»</b>.",and:"Откройте меню <b>⋮</b> браузера и нажмите <b>Установить приложение</b> или <b>Добавить на главный экран</b>.",in:"Чтобы установить, откройте эту страницу в <b>Safari</b> или <b>Chrome</b> (меню ⋯ → Открыть в браузере).",a:"Узнавайте о новых уроках первыми",b:"🔔 Включить уведомления",ok:"Готово! Уведомления включены.",no:"Уведомления заблокированы. Включите их в настройках телефона.",x:"Не сейчас",tit:"Уведомления",pr:"Проверить уведомления",cer:"Закрыть",ver:"Мы отправили пробное уведомление. Если вы его не видите, разрешите уведомления для браузера или приложения в настройках телефона."},
en:{t:"Keep your school on your phone",i:"Install the app",ios:"In Safari, tap <b>Share</b> (the square with the arrow), then <b>Add to Home Screen</b>.",and:"Open your browser menu <b>⋮</b> and tap <b>Install app</b> or <b>Add to Home screen</b>.",in:"To install it, open this page in <b>Safari</b> or <b>Chrome</b> (⋯ menu → Open in browser).",a:"Be the first to hear about new classes",b:"🔔 Turn on notifications",ok:"You're all set! Notifications are on.",no:"Notifications are blocked. You can turn them on in your phone settings.",x:"Not now",tit:"Notifications",pr:"Test my notifications",cer:"Close",ver:"We sent you a test notification. If you can't see it, allow notifications for your browser or the app in your phone settings."},
he:{t:"בית הספר שלך בטלפון",i:"התקנת האפליקציה",ios:"ב-Safari לוחצים על <b>שיתוף</b> (הריבוע עם החץ) ואז על <b>הוספה למסך הבית</b>.",and:"פותחים את תפריט הדפדפן <b>⋮</b> ולוחצים על <b>התקנת אפליקציה</b> או <b>הוספה למסך הבית</b>.",in:"כדי להתקין, פותחים את העמוד ב-<b>Safari</b> או ב-<b>Chrome</b> (תפריט ⋯ ← פתיחה בדפדפן).",a:"לשמוע ראשונים על כל שיעור חדש",b:"🔔 הפעלת התראות",ok:"מעולה! ההתראות הופעלו.",no:"ההתראות חסומות. אפשר להפעיל אותן בהגדרות הטלפון.",x:"לא עכשיו",tit:"התראות",pr:"בדיקת ההתראות",cer:"סגירה",ver:"שלחנו התראת בדיקה. אם היא לא מופיעה, צריך לאשר התראות לדפדפן או לאפליקציה בהגדרות הטלפון."}}[lang];
if(!T)return;
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),movil=ios||/Android/.test(ua);
const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const puede="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let pedido=null,caja=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();pedido=e});
const clave=()=>Uint8Array.from(atob(CLAVE.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
async function registro(){const r=await navigator.serviceWorker.register(new URL("sw.js",base),{scope:new URL(lang+"/",base).pathname});
  if(!r.active)await new Promise(ok=>{const w=r.installing||r.waiting;w.addEventListener("statechange",()=>{if(w.state==="activated")ok()})});return r}
async function suscribir(){const r=await registro();
  const s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:clave()});
  await fetch(URL_AV,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({lang,sub:s.toJSON()})})}
function cartel(titulo,boton,accion){
  if(caja)caja.remove();
  caja=document.createElement("div");caja.dir=lang==="he"?"rtl":"ltr";
  caja.style.cssText="position:fixed;left:10px;right:10px;bottom:calc(76px + env(safe-area-inset-bottom));max-width:520px;margin:auto;z-index:99999;background:linear-gradient(135deg,#130e29,#2b1d5c);color:#fff;border:1.5px solid #d8b46a;border-radius:16px;padding:14px;box-shadow:0 8px 30px #0006;font:14px/1.45 Montserrat,sans-serif";
  caja.innerHTML='<div style="display:flex;gap:12px;align-items:center"><img src="'+new URL("icono-192.png",base)+'" width="44" height="44" style="border-radius:10px"><b style="flex:1;color:#f3dfa8;font-size:15px">'+titulo+'</b></div><p style="margin:10px 0 0;display:none"></p><button style="width:100%;margin-top:10px;padding:12px;border:0;border-radius:10px;background:#d8b46a;color:#130e29;font:700 15px Montserrat,sans-serif">'+boton+'</button><button style="width:100%;margin-top:4px;padding:6px;border:0;background:none;color:#fff9;font:13px Montserrat,sans-serif">'+T.x+'</button>';
  const [a,x]=caja.querySelectorAll("button"),p=caja.querySelector("p");
  const decir=h=>{p.innerHTML=h;p.style.display="block";a.style.display="none"};
  a.onclick=()=>accion(decir);x.onclick=()=>{put("esc_no",Date.now());caja.remove()};
  document.body.appendChild(caja)}
async function probar(decir){
  try{if(await Notification.requestPermission()!=="granted")return decir(T.no);await suscribir();
    const r=await registro();await r.showNotification(T.tit+" ✓",{body:T.ok,icon:new URL("icono-512.png",base).href,data:{url:location.href}});decir(T.ver)}catch(e){decir(T.no)}}
function campana(){
  if(!puede&&!(ios&&!app))return;
  const b=document.createElement("button");b.id="campana";b.textContent="🔔";b.setAttribute("aria-label",T.tit);
  b.style.cssText="position:fixed;right:12px;bottom:calc(86px + env(safe-area-inset-bottom));width:46px;height:46px;border-radius:50%;border:1.5px solid #d8b46a;background:#130e29;font-size:21px;z-index:99998;box-shadow:0 4px 14px #0006";
  b.onclick=()=>{if(!puede)return instalar();cartel(T.tit,T.pr,probar);caja.querySelectorAll("button")[1].textContent=T.cer;caja.querySelectorAll("button")[1].onclick=()=>caja.remove()};
  document.body.appendChild(b)}
function mostrar(){
  const lejos=Date.now()-(+get("esc_no")||0)>3*864e5;
  if(puede&&Notification.permission==="granted"){suscribir().catch(()=>{});if(app||!movil)return}
  if(!lejos)return;
  if(puede&&Notification.permission==="default"&&(app||!ios))return void(app||!movil?cartel(T.a,T.b,activar):instalar());
  if(movil&&!app)instalar()}
async function activar(decir){
  try{if(await Notification.requestPermission()!=="granted")return decir(T.no);await suscribir();decir(T.ok);setTimeout(()=>caja.remove(),4000)}catch(e){decir(T.no)}}
function instalar(){
  cartel(T.t,T.i,async decir=>{
    if(pedido){pedido.prompt();const r=await pedido.userChoice;pedido=null;
      if(r.outcome==="accepted"&&puede&&Notification.permission==="default")return cartel(T.a,T.b,activar);return caja.remove()}
    decir(/FBAN|FBAV|Instagram|WhatsApp|; wv\)/.test(ua)?T.in:ios?T.ios:T.and)})}
addEventListener("load",()=>{campana();setTimeout(mostrar,6000)});
})();