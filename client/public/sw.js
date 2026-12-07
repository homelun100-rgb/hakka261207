self.addEventListener('install',event=>{event.waitUntil(caches.open('hakkasprint-v1').then(cache=>cache.addAll(['/','/manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).pathname.startsWith('/api/'))return;event.respondWith(fetch(event.request).then(response=>{const copy=response.clone();caches.open('hakkasprint-v1').then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match(event.request)))});
