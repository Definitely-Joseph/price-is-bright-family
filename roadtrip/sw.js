// Keeps the road trip map working with weak or no signal.
// Page: network first, so updates show up right away. Libraries: cache first.
// Map tiles: saved as you look at them (about 900 kept). Map styles: network first.
// Photos from Wikimedia: saved the first time they show (about 160 kept), so they work offline too.
const V='rt-v4',TILES='rt-tiles',PICS='rt-photos';
const LIB=['https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled([c.add('./'),...LIB.map(u=>c.add(u))])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n!==TILES&&n!==PICS).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
let trimT=0,trimP=0;
async function trim(n=TILES,max=900){const c=await caches.open(n),k=await c.keys();for(let i=0;i<k.length-max;i++)await c.delete(k[i])}
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r.mode==='navigate'?'./':r,cp))}return res}).catch(()=>caches.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));return}
 if(u.hostname==='unpkg.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
 if(u.hostname==='upload.wikimedia.org'||u.hostname==='thumb.wikimedia.org'){
  e.respondWith(caches.open(PICS).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){c.put(r,res.clone());clearTimeout(trimP);trimP=setTimeout(()=>trim(PICS,160),4000)}return res}))));return}
 if(u.hostname==='tiles.openfreemap.org'||u.hostname==='server.arcgisonline.com'){
  const tile=/\.(pbf|png|jpe?g|webp)$/.test(u.pathname)||u.pathname.includes('/tile/');
  e.respondWith(caches.open(TILES).then(c=>{
   const save=res=>{if(res.ok){c.put(r,res.clone());clearTimeout(trimT);trimT=setTimeout(trim,4000)}return res};
   // tiles never change at a given URL: use the saved copy. Styles can change: ask the network first.
   return tile?c.match(r).then(m=>m||fetch(r).then(save)):fetch(r).then(save).catch(()=>c.match(r).then(m=>m||Response.error()))}));return}
});
