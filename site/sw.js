// Offline copy of the hub and Glint. Only the files listed here are touched;
// every other request on froobaloo.com goes to the network as if this were not here.
const CACHE='froobaloo-offline-v1';
const PAGES={'/':'/','/index.html':'/','/glint':'/glint/','/glint/':'/glint/','/glint/index.html':'/glint/'};
const FILES=['/kit/froobaloo.js','/favicon.svg','/apple-touch-icon.png','/icon-192.png','/site.webmanifest',
  '/froobaloo-logo-1280.webp','/froobaloo-logo-2560.webp','/friends/wordspine.png'];
const FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
const FONT_CSS=[
  'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Press+Start+2P&display=swap',
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;800&display=swap'];

async function keep(cache,url){
  const r=await fetch(url,{cache:'no-cache'});
  if(r.ok&&!r.redirected)await cache.put(url,r.clone());
  return r;
}
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.allSettled(['/','/glint/','/kit/froobaloo.js?v=10',...FILES.slice(1)].map(u=>keep(c,u)));
    await Promise.allSettled(FONT_CSS.map(async u=>{
      const css=await (await keep(c,u)).text();
      await Promise.allSettled([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>keep(c,m[1])));
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith('froobaloo-offline-')&&k!==CACHE)await caches.delete(k);
    await self.clients.claim();
  })());
});
// fonts never change, so the saved copy comes first
async function saved(req){
  const c=await caches.open(CACHE);
  const hit=await c.match(req.url,{ignoreVary:true});
  if(hit)return hit;
  const r=await fetch(req);
  if(r.ok)c.put(req.url,r.clone()).catch(()=>{});
  return r;
}
// everything else is fetched fresh, and the saved copy is used when the network is gone or stalls
async function fresh(req,key){
  const c=await caches.open(CACHE);
  const old=()=>c.match(key,{ignoreSearch:true,ignoreVary:true});
  const live=fetch(req).then(r=>{if(r.ok&&!r.redirected)c.put(key,r.clone()).catch(()=>{});return r});
  const slow=new Promise(done=>setTimeout(async()=>done(await old()),3500));
  try{return await Promise.race([live,slow.then(hit=>hit||live)])}
  catch(e){const hit=await old();if(hit)return hit;throw e}
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(FONT_HOSTS.includes(url.hostname)){e.respondWith(saved(req));return}
  if(url.origin!==self.location.origin)return;
  const page=PAGES[url.pathname];
  if(page)e.respondWith(fresh(req,page));
  else if(FILES.includes(url.pathname))e.respondWith(fresh(req,url.pathname));
});
