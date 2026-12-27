// Lets the app show notifications, including on Android
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
// Fetch the latest version when online, and fall back to the saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open('garden').then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r},()=>c.match(e.request,{ignoreSearch:true}))))});
