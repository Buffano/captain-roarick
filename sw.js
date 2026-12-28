// Keeps the whole game on the device. The page itself is fetched fresh when there is a connection; everything else only changes with VERSION.
const VERSION='roarick-76b675ac45',FILES=["./", "fonts/alegreya-latin-500-normal.woff2", "fonts/alegreya-latin-700-normal.woff2", "fonts/almendra-latin-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "lib/three.core.js", "lib/three.module.js", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('roarick-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){const kept=()=>caches.match('./',{ignoreSearch:true}),fresh=fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});
    const slow=new Promise(r=>setTimeout(r,4000)).then(kept).then(r=>r||fresh);e.respondWith(Promise.race([fresh,slow]).catch(()=>kept().then(r=>r||fresh)));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
