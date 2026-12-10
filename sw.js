// GoldTracker PWA service worker.
// Purpose: enable Web Notifications via registration.showNotification() — the
// ONLY notification API iOS Safari (16.4+) supports; also works on Android
// Chrome + desktop browsers. No aggressive caching: the app fetches live
// prices fresh on every refresh, so we keep the SW minimal.
self.addEventListener("install", e=>{ self.skipWaiting(); });
self.addEventListener("activate", e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const cs=await self.clients.matchAll({type:"window", includeUncontrolled:true});
    for(const c of cs){ if("focus" in c){ c.focus(); return; } }
    if(self.clients.openWindow){ await self.clients.openWindow("./"); }
  })());
});
