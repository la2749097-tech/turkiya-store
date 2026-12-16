const CACHE='turkiya-store-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
self.addEventListener('push',e=>{
  let d={title:'تركيا ستور | Turkiya Store',body:'🔥 عروض وتشكيلة جديدة وصلت الآن!',icon:'./turkey_store_icon_512.png',badge:'./turkey_store_icon_512.png',url:'./'};
  try{if(e.data)d=Object.assign(d,e.data.json());}catch(err){if(e.data)d.body=e.data.text();}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:d.icon,image:d.image||undefined,badge:d.badge,dir:'rtl',lang:'ar',data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{
    for(const w of ws){if('focus'in w)return w.focus();}
    if(clients.openWindow)return clients.openWindow(u);
  }));
});
