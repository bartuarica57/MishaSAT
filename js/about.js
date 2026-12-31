// Hakkında kartı, paylaşım, GitHub bağlantıları ve tek seferlik (en fazla iki) yıldız hatırlatması
const APP_V='0.9.5',REPO='https://github.com/bartuarica57/MishaSAT',SITE='https://bartuarica57.github.io/MishaSAT/';
const APK_URL=REPO+'/releases/download/apk-latest/Misha-SAT.apk';
const isAndroidWeb=()=>!NATIVE&&typeof navigator!=='undefined'&&/Android/i.test(navigator.userAgent||'');
const SHARE_TXT={tr:'SAT için ücretsiz, açık kaynak bir çalışma uygulaması: Rus ayısı Misha ve Türk kedisi Pamuk seni hedef üniversiteye hazırlıyor.',en:'A free, open source SAT study app with a Russian bear and a Turkish cat as your coaches.',ru:'Бесплатное приложение с открытым кодом для подготовки к SAT: тренеры — русский медведь и турецкая кошка.'};
function shareApp(){
  const d={title:'Misha SAT',text:SHARE_TXT[lang()]||SHARE_TXT.en,url:SITE},N=NP('Share');
  if(N){N.share(d).then(thx).catch(()=>{});return}
  if(navigator.share){navigator.share(d).then(thx).catch(()=>{});return}
  try{navigator.clipboard.writeText(SITE);toast('Bağlantı kopyalandı')}catch(e){prompt('Bağlantı:',SITE)}
}
function reportGithub(){   // biriken hatalı soru bildirimlerini hazır doldurulmuş bir GitHub issue formuna taşır
  const r=(S.reports||[]).slice(-4),t=JSON.stringify(r,null,1).slice(0,3500);
  window.open(REPO+'/issues/new?template=wrong-question.yml&title='+encodeURIComponent('Hatalı soru ('+r.length+')')+'&question='+encodeURIComponent(t),'_blank','noopener');
}
const extLink=(u,t,cls,on)=>`<a class="btn ${cls||'sec'}" href="${u}" target="_blank" rel="noopener"${on?` onclick="${on}"`:''}>${t}</a>`;
function aboutCard(){
  return `<div class="card"><h3>Misha SAT hakkında</h3><p class="sm mt">Açık kaynak ve ücretsiz. İlerlemen sadece cihazında durur. Sürüm ${APP_V}</p>
  ${extLink(REPO,"GitHub'da yıldız ver",'','S.starAsk=9;save();thx()')}<button class="btn sec" onclick="shareApp()">Arkadaşına gönder</button>${NATIVE?'':extLink(APK_URL,'Android uygulamasını indir (APK)')}${extLink(REPO+'/issues/new/choose','Hata ya da öneri bildir')}${extLink(REPO+'/blob/main/CONTRIBUTING.md','Çeviriye yardım et')}<p class="sm mt">${extLinkT(REPO+'/blob/main/docs/PRIVACY.md','Gizlilik')} · ${extLinkT(REPO+'/blob/main/LICENSE','Lisans (MIT)')}</p>${NATIVE?`<button class="btn sec" onclick="checkUpdate()">Güncellemeleri denetle</button><button class="btn sec" onclick="S.noAuto=!S.noAuto;save();render()">${S.noAuto?'Otomatik güncelleme kapalı':'Otomatik güncelleme açık'}</button><p class="sm mt">Açıkken uygulama, yeni sürümü arka planda indirir ve sana haber verir. Günde birkaç kez GitHub'a sürüm numarası sorulur.</p>`:''}${statsToggle()}</div>`;
}
function starPrompt(){
  const a=S.starAsk||0;if(a>=9||S.fb!=='up'||S.lessons<(a?30:7))return '';
  return `<div class="card mt"><div class="gap">${cat('happy',54)}<div class="bubble">Misha SAT işine yaradıysa GitHub'da yıldız vermen çok yardımcı olur. Açık kaynak projeler yıldızlarla görünür oluyor.</div></div>
  ${extLink(REPO,'Yıldız ver','','S.starAsk=9;save();thx()')}<button class="btn sec" onclick="S.starAsk=${a?9:1};save();render()">Sonra</button></div>`;
}
function apkBanner(){   // sadece Android tarayıcısında ve uygulama içinde değilken görünür
  if(!isAndroidWeb()||S.apkHide)return '';   // Android tarayıcısında ilk açılıştan itibaren görünür
  return `<div class="card mt"><div class="gap">${cat('wink',54)}<div class="bubble">Android'de misin? Uygulamayı indir: bildirimler uygulama kapalıyken de gelir ve internetsiz de açılır.</div></div>
  ${extLink(APK_URL,"APK'yı indir",'')}<p class="sm mt">Kurarken Android “bilinmeyen kaynaklardan yükleme” izni isteyebilir. Bu normal.</p><button class="btn sec" onclick="S.apkHide=1;save();render()">Kapat</button></div>`;
}
const extLinkT=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const isIOS=()=>typeof navigator!=='undefined'&&/iPhone|iPad|iPod/i.test(navigator.userAgent||'');
const isStandalone=()=>typeof navigator!=='undefined'&&!!(navigator.standalone||(typeof matchMedia!=='undefined'&&matchMedia('(display-mode: standalone)').matches));
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=trStr(m);document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),1800);setTimeout(()=>d.remove(),2300)}
const thx=()=>toast('Teşekkürler!');
function iosBanner(){   // iPhone'da APK yok: ana ekrana eklemeyi öğret
  if(!isIOS()||isStandalone()||S.iosHide||(S.lessons||0)<1)return '';
  return `<div class="card mt"><div class="gap">${cat('wink',54)}<div class="bubble">iPhone'da mısın? Safari'de Paylaş düğmesine bas, “Ana Ekrana Ekle” de. Uygulama gibi açılır ve internetsiz de çalışır.</div></div><button class="btn sec" onclick="S.iosHide=1;save();render()">Kapat</button></div>`;
}
function qrBanner(){   // masaüstünde: telefona geçmek için QR
  if(NATIVE||isAndroidWeb()||isIOS()||S.qrHide||(S.lessons||0)<1||typeof innerWidth==='undefined'||innerWidth<720)return '';
  return `<div class="card mt"><div class="gap"><img src="icons/qr-site.svg" alt="QR" width="132" height="132" style="background:#fff;border-radius:12px;padding:6px"><div class="bubble">Telefonunda da kullan: QR kodu okut. Android'deysen APK'yı indirebilirsin, iPhone'daysan ana ekrana ekleyebilirsin.</div></div><button class="btn sec" onclick="S.qrHide=1;save();render()">Kapat</button></div>`;
}
function homeFooter(){   // web sürümünde her zaman görünen küçük bağlantılar
  if(NATIVE)return '';
  return `<p class="sm center" style="margin:18px 0 96px">${extLinkT(APK_URL,'Android uygulaması (APK)')} · ${extLinkT(REPO,'GitHub')} · ${extLinkT(REPO+'/blob/main/docs/PRIVACY.md','Gizlilik')}</p>`;
}
function feedbackCard(){   // 3. dersten sonra bir kez: iki cevap da aynı ciddiyetle karşılanır
  if(S.fbDone||(S.lessons||0)<3)return '';
  const f=S.fb;
  if(!f)return `<div class="card mt"><div class="gap">${cat('happy',54)}<div class="bubble">Misha SAT nasıl gidiyor? Dürüst cevap ver, ikisi de işime yarar.</div></div><div class="goals" style="grid-template-columns:1fr 1fr"><button onclick="S.fb='up';save();render()"><b>Çok iyi</b></button><button onclick="S.fb='down';save();render()"><b>Geliştirilmeli</b></button></div></div>`;
  if(f==='up')return `<div class="card mt"><div class="gap">${cat('happy',54)}<div class="bubble">Teşekkürler, bunu duymak çok iyi geldi! Sence işe yarıyorsa arkadaşlarına da söyle, bir de yorum bırakırsan çok sevinirim.</div></div>${extLink(REPO,'Yıldız ver','','S.starAsk=9;save();thx()')}<button class="btn sec" onclick="shareApp()">Arkadaşına gönder</button>${extLink(REPO+'/discussions','Yorum yaz')}<button class="btn sec" onclick="S.fbDone=1;save();render()">Tamam</button></div>`;
  return `<div class="card mt"><div class="gap">${cat('sad',54)}<div class="bubble">Üzgünüm, daha iyisini yapabiliriz. Neyi geliştirelim? Yazdıklarını okuyorum.</div></div>${extLink(REPO+'/issues/new/choose','Geri bildirim yaz')}<button class="btn sec" onclick="S.fbDone=1;save();render()">Tamam</button></div>`;
}
const WHATSNEW={'0.9.5':['Misha ve Pamuk yeni: Noel temalı pixel art','Arayüz piksel tarzına geçti','Dokununca ekranın kararıp gelmesi düzeltildi'],'0.9.4':['Kış teması: yılbaşı ve Noel süslemeleri, ayarlardan kapatılabilir','Matematik artık gerçek gösterimle: alt alta kesir, üs, karekök','Daha büyük soru bankası, yeni üniversiteler ve A-D klavye kısayolları'],'0.9.3':['Maskotlar yeniden çizildi: yeni ifadeler, göz kırpma, rütbeyle açılan aksesuarlar','İlerlemeni QR ile başka cihaza taşı','Deneme bilgisayarda çözülür: işaretleme, şık eleme, gözden geçirme; telefon eş cihaz olur','Deneme sonrası yanlış incelemesi ve puan eğrisi','Sınav günü hazırlık listesi','Replikler: şakalar gitti, gönderme ve iğneleme geldi','Yazı boyutu ve okumayı kolaylaştıran ayarlar'],'0.9.2':['Denemeyi bilgisayarda başlat, QR kodla telefonda çöz; sonuçlar iki cihaza akar','Android uygulaması artık yeni sürümü kendi indirir (Ayarlar’dan kapatılır)','İngilizce çeviri tamamlandı: tüm ders ve açıklamalar'],'0.9.1':['Android uygulaması: web sürümünden tek tıkla indir','Kişisel plan: şu anki puanın, çalışma saatin ve seni motive eden cümle','İngilizce çeviri sürüyor: soru açıklamaları adım adım geliyor']};
function whatsNewCard(){   // sürüm değişince bir kez
  const w=WHATSNEW[APP_V];if(!S.grade||S.seenV===APP_V||!w)return '';
  return `<div class="card mt"><h3>Yenilikler · ${APP_V}</h3><ul class="pl mt">${w.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn sec" onclick="S.seenV='${APP_V}';save();render()">Tamam</button></div>`;
}
