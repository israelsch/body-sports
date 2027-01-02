// Guarda o jogo no aparelho para abrir sem internet.
// Ao publicar uma versão nova, mude o número abaixo.
const V='body-sports-38',F=['./','index.html','treino.html','libras.html','alvo.html','chuva.html','manifest.webmanifest','mediapipe/vision_bundle_cjs.js','mediapipe/vision_bundle.mjs','mediapipe/vision_wasm_internal.js','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('desce-neve-')||n.startsWith('body-sports-'))&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
