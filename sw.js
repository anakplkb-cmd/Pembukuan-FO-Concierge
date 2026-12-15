// Naikkan versi (fo-v5, fo-v6, ...) setiap kali file aplikasi diperbarui
const V='fo-v19',ASSETS=['./','index.html','manifest.webmanifest','config.js','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network-first untuk file aplikasi; permintaan ke Google (GAS/Fonts) tidak pernah di-cache.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});

// Klik notifikasi: fokus ke aplikasi dan buka halaman terkait
self.addEventListener('notificationclick',e=>{e.notification.close();const v=(e.notification.data||{}).view||'dash';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.postMessage({go:v});return c.focus()}}return self.clients.openWindow('./index.html#'+v)}))});
