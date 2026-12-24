// 外殼先拿最新，斷線用快取；加密包跟版本走，同一版只下載一次
const V='l-5ba9e8dd69',CORE=['./','index.html','vault.bin','manifest.webmanifest','icon-192.png','icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('l-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!font&&u.origin!==location.origin)return;
const get=q=>fetch(q).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x});
if(font||u.pathname.endsWith('/vault.bin'))return e.respondWith(caches.open(V).then(async c=>await c.match(r)||get(font?r:new Request(r.url,{cache:'no-cache'}))));
e.respondWith(get(new Request(r.url,{cache:'no-cache'})).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
