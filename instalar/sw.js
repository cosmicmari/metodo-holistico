self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){}
  const l=new URL(self.registration.scope).pathname.split("/").filter(Boolean).pop();
  const url=new URL("../../"+({es:"aula",ru:"kabinet",en:"portal",he:"kita"}[l]||"aula")+"/",self.registration.scope).href;
  e.waitUntil(self.registration.showNotification(d.titulo||"Método Holístico",{body:d.texto||"",icon:"../icono-512.png",data:{url}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.url))});
