// Keeps the page of this release on the phone, so that it opens without
// internet. NAME changes with every byte of the page; the pictures are named
// by what is in them and never change.
const NAME='lids-walk-2.5.0-5ffa72f584',PICS='lids-pics',HERE=['./','lids.wasm','font.ttf','font.kern']
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(HERE.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(n=>n!==NAME&&n.startsWith(NAME.slice(0,NAME.lastIndexOf('-')+1))).map(n=>caches.delete(n)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{
  const q=e.request
  if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return
  const pic=/\/pics\/[0-9a-f]+\.webp$/.test(new URL(q.url).pathname)
  e.respondWith(caches.open(pic?PICS:NAME).then(c=>c.match(q,{ignoreSearch:true}).then(hit=>hit||fetch(q).then(r=>{
    if(pic&&r.ok){const copy=r.clone();c.put(q,copy).catch(()=>{})}
    return r
  }))))
})
