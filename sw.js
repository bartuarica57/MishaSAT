const CACHE='misha-v23';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','css/style.css',
 'data/dict.js','data/dict2.js','data/unis.js','data/skills.js','data/gen_a.js','data/gen_b.js','data/gen_c.js','data/tpl.js','data/tpl_m1.js','data/tpl_m2.js','data/tpl_m3.js','data/tpl_m4.js','data/tpl_m5.js','data/tpl_r1.js','data/tpl_r2.js','data/tpl_r3.js','data/tpl_r4.js','data/tpl_r5.js','data/q_legacy.js','data/q_rw.js','data/q_rw2.js','data/q_rw3.js','data/lines.js','data/tactics.js','data/desmos_tips.js','data/i18n.js','data/i18n_content.en.js','data/i18n_content.ru.js','js/i18n.js','js/native.js','js/tactics.js','js/about.js','js/personal.js','js/daily.js','js/stats.js','js/social.js','js/calc.js','js/remote.js','js/transfer.js','vendor/qrcode.js','vendor/peerjs.min.js',
 'js/icons.js','js/mascot.js','js/engine.js','js/helpers.js','js/views.js','js/tutor.js','js/flow.js'];

// --- Mobil uygulama (Capacitor) için uzaktan güncelleme ---------------------------------------------
// APK içindeki web dosyaları yerine, GitHub Pages'teki daha yeni bir sürüm varsa onu indirip önbellekten sunar.
// Yeni APK kurmadan içerik, soru ve ekran güncellemeleri gelir. Güvenlik/uyumluluk kuralları:
//  - sadece APK'dakinden DAHA YENİ bir build.json varsa uygulanır (yeni APK kurulunca eski güncelleme silinir)
//  - build.json içindeki "native" değeri APK ile aynı olmalı (eklentiler değiştiyse APK güncellemesi gerekir)
//  - tüm dosyalar eksiksiz inmeden hiçbir şey değişmez; internet yoksa APK'daki sürüm çalışır
// Normal web sürümü bu bölümü kullanmaz (sw.js?native=1 sadece uygulamada kaydedilir).
const NATIVE_SW=new URL(self.location.href).searchParams.get('native')==='1';
const OTA_BASE='https://bartuarica57.github.io/MishaSAT/',OTA_META='ota-meta';
let otaName;   // undefined: henüz okunmadı, null: güncelleme yok
async function otaLoad(){
  if(otaName!==undefined)return otaName;
  try{const r=await (await caches.open(OTA_META)).match('meta');otaName=r?(await r.json()).name:null}catch(e){otaName=null}
  return otaName;
}
async function otaClear(){
  otaName=null;
  try{for(const k of await caches.keys())if(k.startsWith('ota-'))await caches.delete(k)}catch(e){}
}
async function otaTell(msg){try{for(const c of await self.clients.matchAll())c.postMessage(msg)}catch(e){}}
async function otaCheck(){
  let local;
  try{local=await (await fetch('build.json?l='+Date.now(),{cache:'no-store'})).json()}catch(e){return 'nolocal'}
  let remote;
  try{const r=await fetch(OTA_BASE+'build.json?r='+Date.now(),{cache:'no-store'});if(!r.ok)return 'offline';remote=await r.json()}catch(e){return 'offline'}
  if(!remote||!(remote.b>0)||!Array.isArray(remote.files))return 'bad';
  if(remote.b<=local.b){await otaClear();return 'current'}        // APK aynı ya da daha yeni
  if(remote.native!==local.native){otaTell({t:'apk-needed',v:remote.v});return 'apk'}
  const cur=await otaLoad();
  if(cur==='ota-'+remote.b)return 'have';
  const name='ota-'+remote.b,c=await caches.open(name);
  try{
    await Promise.all(remote.files.map(async f=>{
      const r=await fetch(OTA_BASE+f+'?b='+remote.b,{cache:'reload'});
      if(!r.ok)throw new Error(f);
      const clone=r.clone();
      await c.put(new URL(f,self.registration.scope).href,r);
      if(f==='index.html')await c.put(self.registration.scope,clone);
    }));
  }catch(e){await caches.delete(name);return 'partial'}
  await (await caches.open(OTA_META)).put('meta',new Response(JSON.stringify({b:remote.b,v:remote.v,name})));
  for(const k of await caches.keys())if(k.startsWith('ota-')&&k!==name&&k!==OTA_META)await caches.delete(k);
  otaName=name;otaTell({t:'ota',v:remote.v});return 'updated';
}
self.addEventListener('message',e=>{if(NATIVE_SW&&e.data&&e.data.t==='ota-check')e.waitUntil(otaCheck())});

self.addEventListener('install',e=>{
  if(NATIVE_SW){self.skipWaiting();return}
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();
});
self.addEventListener('activate',e=>{
  if(NATIVE_SW){e.waitUntil(self.clients.claim());return}
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(new URL(e.request.url).origin!==self.location.origin)return; // çeviri API'si gibi dış istekler karışmasın
  if(NATIVE_SW){
    e.respondWith((async()=>{
      const n=await otaLoad();
      if(n){const r=await (await caches.open(n)).match(e.request,{ignoreSearch:true});if(r)return r}
      return fetch(e.request);   // APK içindeki dosya
    })());
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')));
});
if(typeof module!=='undefined')module.exports={otaCheck,FILES};
