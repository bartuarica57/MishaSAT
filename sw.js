const CACHE='misha-v22';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','css/style.css',
 'data/dict.js','data/dict2.js','data/unis.js','data/skills.js','data/gen_a.js','data/gen_b.js','data/gen_c.js','data/tpl.js','data/tpl_m1.js','data/tpl_m2.js','data/tpl_m3.js','data/tpl_m4.js','data/tpl_m5.js','data/tpl_r1.js','data/tpl_r2.js','data/tpl_r3.js','data/tpl_r4.js','data/tpl_r5.js','data/q_legacy.js','data/q_rw.js','data/q_rw2.js','data/q_rw3.js','data/lines.js','data/tactics.js','data/desmos_tips.js','data/i18n.js','data/i18n_content.en.js','data/i18n_content.ru.js','js/i18n.js','js/native.js','js/tactics.js','js/about.js','js/personal.js','js/daily.js','js/stats.js','js/social.js','js/calc.js',
 'js/icons.js','js/mascot.js','js/engine.js','js/helpers.js','js/views.js','js/tutor.js','js/flow.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(new URL(e.request.url).origin!==self.location.origin)return; // çeviri API'si gibi dış istekler karışmasın
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')));
});
