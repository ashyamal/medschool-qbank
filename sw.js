/* Light offline support: keeps the app itself (pages, questions, scripts) so the site opens without signal.
   Audio is NOT stored here, to save space. Images are kept only after you've seen them. */
const V='qb-shell-v2';
const SHELL=['./','index.html','features.html','banks.json','assets/cloud.js','assets/firebase-config.js',
  'banks/block3/','banks/block3/index.html','banks/block3/data.json','banks/block3/drugviz.js','banks/block3/memo.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,u.startsWith('http')?{mode:'no-cors'}:{})).catch(()=>{}))) ).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('qb-shell-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const same=u.origin===location.origin,sdk=u.host==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
  if(!same&&!sdk)return;                         // Firebase sync, sign-in, fonts etc. go straight to the network
  if(same&&/\/audio\//.test(u.pathname))return;  // audio: never stored by the offline cache
  if(sdk||(same&&/\/img\//.test(u.pathname))){   // cache-first: SDK and images you've viewed
    e.respondWith(caches.match(r,{ignoreVary:true}).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})));return}
  // network-first for everything else, so updates show up right away when online
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true,ignoreVary:true}).then(m=>m||(r.mode==='navigate'?caches.match(new URL('banks/block3/index.html',self.registration.scope).href):undefined))))});
