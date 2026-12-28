// Offline copy of the hub, Glint, Caseboard, Cryptadoodle, Sourceword and Wordsummit.
// Everything is fetched fresh when there is a connection; the saved copy is the fallback.
// The hub page asks for the games to be saved ('save-games') each time it loads.
// Movie League and The GOAT need their servers, so offline they get a short note instead.
// Caseboard's push worker (caseboard/OneSignalSDKWorker.js) imports this file too, because
// it takes over /caseboard/ for players who turned on reminders.
const CACHE='froobaloo-offline-v2';
const PAGES={'/':'/','/index.html':'/','/glint':'/glint/','/glint/':'/glint/','/glint/index.html':'/glint/'};
const FILES=['/kit/froobaloo.js','/favicon.svg','/apple-touch-icon.png','/icon-192.png','/site.webmanifest',
  '/froobaloo-logo-1280.webp','/froobaloo-logo-2560.webp','/friends/wordspine.png'];
const FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
// The daily puzzles, as each game asks for them. If a game changes its sheet, change it here.
const SHEET='https://docs.google.com/spreadsheets/d/1x6s2B4He9OoMUQgSuK1Rm3Ag7QWJ_ZuvaygkUGn_POo/gviz/tq?tqx=out:csv&sheet=';
const GAME_DIRS=['/caseboard/','/cryptadoodle/','/sourceword/','/wordsummit/'];
const GAME_FILES=[
  '/caseboard/',SHEET+'Puzzles',
  '/cryptadoodle/','/cryptadoodle/favicon.svg',SHEET+'Cryptadoodle',
  ...['','style.css','app.js','words.json','common.json','blocked.json','puzzles.json','favicon.svg','froobaloo-mark.svg'].map(f=>'/sourceword/'+f),SHEET+'Sourceword',
  ...['words.txt','mainstream-words.txt','favicon.svg'].map(f=>'/wordsummit/'+f)];
const ONLINE_ONLY=/^\/(movieleague|goat)(\/|$)/;
const FONT_CSS=[ // the first two are Glint's and the hub's
  'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Press+Start+2P&display=swap',
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Baloo+2:wght@600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;700&display=swap'];

async function keep(cache,url){
  const r=await fetch(url,{cache:'no-cache'});
  if(r.ok&&!r.redirected)await cache.put(url,r.clone());
  return r;
}
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.allSettled([...['/','/glint/',...FILES].map(u=>keep(c,u)),...FONT_CSS.slice(0,2).map(u=>saveFont(c,u))]);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith('froobaloo-offline-')&&k!==CACHE)await caches.delete(k);
    await self.clients.claim();
  })());
});
// Save every game, at most once an hour. The hour is only noted when all of it worked.
async function saveGames(){
  if(navigator.connection&&navigator.connection.saveData)return;
  const c=await caches.open(CACHE),hour=new Date().toISOString().slice(0,13);
  const last=await c.match('/offline-saved-at');
  if(last&&await last.text()===hour)return;
  const get=async u=>{const r=await keep(c,u);if(!r.ok)throw new Error(u+' '+r.status);return r};
  const done=await Promise.allSettled([...GAME_FILES.map(get),saveWordsummit(c,get),...FONT_CSS.map(u=>saveFont(c,u))]);
  if(done.every(d=>d.status==='fulfilled'))await c.put('/offline-saved-at',new Response(hour));
}
// Wordsummit is a build: its file names change, so they are read from the page and its main
// script. The page is saved last, so a saved page always has its files. A week of boards too.
async function saveWordsummit(c,get){
  const dir='/wordsummit/',page=await fetch(dir,{cache:'no-cache'});
  if(!page.ok)throw new Error(dir+' '+page.status);
  const names=t=>[...t.matchAll(/(?:assets|\.)\/([\w.-]+-[\w-]{8}\.(?:js|css))/g)].map(m=>dir+'assets/'+m[1]).filter(u=>!u.includes('rrweb'));
  const files=new Set(names(await page.clone().text()));
  const have=async u=>await c.match(u)||await get(u).then(()=>c.match(u));
  for(const u of [...files].filter(u=>u.endsWith('.js')))for(const n of names(await (await have(u)).text()))files.add(n);
  await Promise.all([...files].map(have));
  await c.put(dir,page);
  const day=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date());
  for(let i=0;i<7;i++)files.add(dir+'boards/'+new Date(Date.parse(day)+i*864e5).toISOString().slice(0,10)+'.json');
  // a missing board is fine: the game works the day's board out itself
  await Promise.all([...files].filter(u=>u.includes('/boards/')).map(u=>keep(c,u)));
  for(const k of await c.keys()){
    const p=new URL(k.url).pathname;
    if(/^\/wordsummit\/(assets|boards)\//.test(p)&&!files.has(p))await c.delete(k);
  }
}
// fonts never change, so one saved copy is enough; only the basic Latin letters are needed
async function saveFont(c,u){
  if(await c.match(u))return;
  const r=await fetch(u);
  if(!r.ok)throw new Error(u+' '+r.status);
  const css=await r.clone().text();
  await Promise.all([...new Set([...css.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m=>m[1]))].map(f=>keep(c,f)));
  await c.put(u,r);
}
self.addEventListener('message',e=>{if(e.data==='save-games')e.waitUntil(saveGames().catch(()=>{}))});
// fonts and built files never change, so the saved copy comes first
async function saved(req){
  const c=await caches.open(CACHE);
  const hit=await c.match(req.url,{ignoreVary:true});
  if(hit)return hit;
  const r=await fetch(req);
  if(r.ok)c.put(req.url,r.clone()).catch(()=>{});
  return r;
}
// everything else is fetched fresh, and the saved copy is used when the network is gone or stalls
async function fresh(req,key,wait=3500){
  const c=await caches.open(CACHE);
  const old=()=>c.match(key,{ignoreSearch:key[0]==='/',ignoreVary:true});
  const live=fetch(req).then(r=>{if(r.ok&&!r.redirected)c.put(key,r.clone()).catch(()=>{});return r});
  const slow=new Promise(done=>setTimeout(async()=>done(await old()),wait));
  try{return await Promise.race([live,slow.then(hit=>hit||live)])}
  catch(e){const hit=await old();if(hit)return hit;throw e}
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(FONT_HOSTS.includes(url.hostname)){e.respondWith(saved(req));return}
  if(url.href.startsWith(SHEET)){e.respondWith(fresh(req,url.href,6000));return}
  if(url.origin!==self.location.origin)return;
  const p=url.pathname,page=PAGES[p];
  if(page)e.respondWith(fresh(req,page));
  else if(FILES.includes(p))e.respondWith(fresh(req,p));
  else if(p.startsWith('/wordsummit/assets/'))e.respondWith(saved(req));
  else if(GAME_DIRS.some(d=>p.startsWith(d))&&!p.includes('/admin37'))e.respondWith(gameFile(req,p));
  else if(ONLINE_ONLY.test(p)&&req.mode==='navigate')e.respondWith(fetch(req).catch(needsConnection));
});
// Wordsummit has addresses like /wordsummit/game/2026-12-25 that all open the same page
async function gameFile(req,p){
  try{return await fresh(req,p)}
  catch(e){
    const hit=req.mode==='navigate'&&await (await caches.open(CACHE)).match(GAME_DIRS.find(d=>p.startsWith(d)));
    if(hit)return hit;
    throw e;
  }
}
function needsConnection(){
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>No connection</title>
<body style="margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;box-sizing:border-box;background:#fff;color:#221D3D;font:18px/1.5 'Atkinson Hyperlegible',system-ui,sans-serif">
<h1 style="font-size:26px;margin:0 0 8px">This game needs a connection</h1><p style="margin:0 0 20px">Most of the other games work offline.</p><p style="margin:0"><a href="/" style="color:inherit;font-weight:700">Back to Froobaloo</a></p></body></html>`,
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
}
