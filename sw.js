/* Macht die App offline nutzbar. Bei Änderungen an der App die Zahl hinter "hefte-" erhöhen. */
const C='hefte-1',F=['./','index.html','app.js','manifest.json','icon-180.png','icon-512.png','fonts/gloock.woff2','fonts/figtree.woff2','lib/freehand.js','lib/pdf.min.js','lib/pdf.worker.min.js','lib/pdf-lib.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* nur eigene alte Speicher löschen, der Planer liegt auf derselben Adresse */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hefte-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode=='navigate'?c.match('index.html'):Response.error()))))});
