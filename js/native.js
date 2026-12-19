// Mobil (Capacitor) katmanı: kapalıyken yerel bildirim, Android geri tuşu, durum çubuğu. Web'de hiçbir şey yapmaz.
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const NP=n=>NATIVE?(Capacitor.Plugins||{})[n]:null;
async function nativeNotifPerm(){const L=NP('LocalNotifications');if(!L)return false;try{let p=await L.checkPermissions();if(p.display!=='granted')p=await L.requestPermissions();return p.display==='granted'}catch(e){return false}}
async function nativeNotify(title,body){const L=NP('LocalNotifications');if(!L)return;try{await L.schedule({notifications:[{id:9999,title,body,schedule:{at:new Date(Date.now()+1500)}}]})}catch(e){}}
// Önümüzdeki 5 gün için 09:30-22:30 arası, sıklık ayarına göre bildirim planlar (en fazla 60: iOS sınırı 64). Uygulama her açıldığında ve ders bitince yenilenir.
async function scheduleNags(){
  const L=NP('LocalNotifications');if(!L||!S.notif)return;
  try{
    const p=await L.getPending();if(p.notifications.length)await L.cancel({notifications:p.notifications});
    const out=[],step=Math.max(30,S.nagMin||90)*6e4,now=Date.now();let id=1;
    for(let d=0;d<5&&out.length<60;d++){
      if(d===0&&doneToday())continue;
      const a=new Date();a.setDate(a.getDate()+d);const w=winOf();a.setHours(w[0],w[1],0,0);const end=new Date(a).setHours(w[2],w[3],0,0);
      for(let t=a.getTime();t<end&&out.length<60;t+=step)if(t>now+6e4)out.push({id:id++,title:'Misha SAT',body:say('nag'),schedule:{at:new Date(t),allowWhileIdle:true}});
    }
    if(out.length)await L.schedule({notifications:out});
  }catch(e){}
}
function nativeTheme(){
  const B=NP('StatusBar');if(!B)return;
  const dark=S.theme==='dark'||((S.theme||'auto')==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);
  try{B.setStyle({style:dark?'DARK':'LIGHT'});B.setBackgroundColor({color:dark?'#000000':'#ffffff'})}catch(e){}
}
if(NATIVE){const A=NP('App');A&&A.addListener('backButton',()=>{
  if(view==='quiz')return quitLesson();
  if(view==='dlesson')return go('tactics');
  if(view!=='home'&&view!=='onboard'){HM=null;return go('home')}
  A.exitApp();
})}

// Otomatik güncelleme (sadece uygulama): sw.js GitHub Pages'teki yeni web sürümünü arka planda indirir (APK kurmadan),
// bu dosya kullanıcıya haber verir. Yeni APK gerekiyorsa (eklenti değişti) indirme bağlantısını gösterir.
function updBar(text,btn,fn){
  const old=document.querySelector('.updbar');if(old)old.remove();
  const d=document.createElement('div');d.className='updbar';
  const s=document.createElement('span');s.textContent=trStr(text);
  const b=document.createElement('button');b.className='btn sm2';b.textContent=trStr(btn);b.onclick=()=>{d.remove();fn()};
  const x=document.createElement('button');x.className='x';x.textContent='×';x.setAttribute('aria-label',trStr('Kapat'));x.onclick=()=>d.remove();
  d.appendChild(s);d.appendChild(b);d.appendChild(x);document.body.appendChild(d);
}
function otaBoot(){
  if(!NATIVE||typeof navigator==='undefined'||!navigator.serviceWorker)return;
  navigator.serviceWorker.addEventListener('message',e=>{
    const d=e.data||{};
    if(d.t==='ota')updBar('Yeni sürüm indirildi.','Yenile',()=>location.reload());
    else if(d.t==='apk-needed'&&S.apkSeen!==d.v){S.apkSeen=d.v;save();updBar('Yeni uygulama sürümü var.','İndir',()=>window.open(APK_URL,'_blank'))}
  });
  navigator.serviceWorker.ready.then(r=>{
    if(S.noAuto)return;
    if(Date.now()-(S.otaAt||0)>6*36e5){S.otaAt=Date.now();save();r.active&&r.active.postMessage({t:'ota-check'})}
    checkUpdate(true);
  }).catch(()=>{});
}
