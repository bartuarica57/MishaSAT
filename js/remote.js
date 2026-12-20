// Deneme sınavı bilgisayarda çözülür (gerçek dijital SAT'a en yakın deneyim). Telefon eş cihazdır:
// QR/kodla bağlanır, sınav sürerken canlı durumu (modül, soru, kalan süre) gösterir, bitince sonuç telefona akar
// ve istersen telefondaki ilerlemene de kaydedilir. Telefonda deneme çözülmez.
// Bağlantı cihazlar arasında doğrudan (WebRTC); PeerJS sunucusu sadece iki cihazı tanıştırır. Ayrıntı: docs/PRIVACY.md
const RX_CFG={prefix:'mishasat-',peer:{},ice:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},
  {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}]};   // TURN: doğrudan bağlantı kurulamazsa trafik şifreli olarak buradan geçer
const RX_AL='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const rxCode=()=>{const a=new Uint8Array(6);crypto.getRandomValues(a);return Array.from(a,x=>RX_AL[x%32]).join('')};
const rxClean=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const rxOk=()=>typeof Peer!=='undefined';
function rxBase(){
  if(typeof location==='undefined'||NATIVE||!/^https?:$/.test(location.protocol)||/^(localhost|127\.|\[::1\])/.test(location.hostname))return SITE;
  return location.origin+location.pathname;
}
const rxLink=c=>rxBase()+'#j='+c;
function rxPeer(id){const o=Object.assign({config:{iceServers:RX_CFG.ice},debug:0},RX_CFG.peer);return id?new Peer(id,o):new Peer(o)}
function rxQR(t){try{const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:5,margin:1,scalable:true})}catch(e){return ''}}
let RX_WL=null;
async function rxWake(on){try{if(on&&navigator.wakeLock){RX_WL=await navigator.wakeLock.request('screen')}else if(RX_WL){RX_WL.release();RX_WL=null}}catch(e){}}
const rxClose=c=>{try{c&&c.close()}catch(e){}};
// Telefon mu? (dokunmatik ve dar ekran). Denemeler telefonda çözülmez, bilgisayara yönlendirilir.
function isPhone(){
  try{if(typeof NATIVE!=='undefined'&&NATIVE)return true;return !!(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<700)}catch(e){return false}
}
function rxCopy(t){try{navigator.clipboard.writeText(t);toast('Bağlantı kopyalandı')}catch(e){prompt('Bağlantı:',t)}}
// Telefondan: denemeyi bilgisayarda açacak bağlantıyı paylaş
function rxSendLink(){
  const u=rxBase()+'#m',t='Misha SAT: denemeyi bilgisayarda çöz';
  try{if(navigator.share){navigator.share({title:t,text:t,url:u}).catch(()=>{});return}}catch(e){}
  rxCopy(u);
}

/* =============== SINAV MOTORU (bu cihazda) =============== */
// Gerçek dijital SAT gibi: modül başına süre, önceki/sonraki, soruyu işaretle, şık ele, gözden geçirme ekranı.
// Cevaplar modül bitince puanlanır (ilk modül sonucu ikinci modülün zorluğunu belirler).
let EX=null,EX_TICK=null;
const exLeft=e=>Math.max(0,Math.ceil((e.end-Date.now())/1000));
function exReady(mi){
  const m=MK.mods[mi];clearInterval(EX_TICK);
  EX={mi,of:MK.mods.length,sec:m.sec,min:m.min,mode:m.mode,qs:m.list,n:m.list.length,st:'ready',i:0,ans:m.list.map(()=>null),opts:[],flag:{},strike:{},review:false};
  rxNote();go('exam');
}
function exStart(){
  const e=EX;if(!e||e.st!=='ready')return;
  e.st='run';e.end=Date.now()+e.min*60000;rxWake(true);let k=0;
  EX_TICK=setInterval(()=>{
    if(EX!==e||e.st!=='run'){clearInterval(EX_TICK);return}
    const t=exLeft(e),el=$('#tm');if(el){el.textContent=fmt(t);el.classList.toggle('low',t<=60)}
    if(++k%10===0)rxNote();
    if(t<=0)exSubmit();
  },1000);
  rxNote();go('exam');
}
const exE=()=>EX&&EX.st==='run'?EX:null;
function exSel(k){const e=exE();if(!e)return;e.ans[e.i]=e.opts[e.i][k].i;rxNote();render()}
function exFill(el){const e=exE();if(!e)return;const v=(el.value||'').trim();e.ans[e.i]=v||null;rxNote()}
function exFlag(){const e=exE();if(!e)return;e.flag[e.i]=!e.flag[e.i];render()}
function exStrike(k){const e=exE();if(!e)return;const o=e.opts[e.i][k].i,s=e.strike[e.i]=e.strike[e.i]||{};s[o]=!s[o];if(s[o]&&e.ans[e.i]===o)e.ans[e.i]=null;render()}
function exGo(i){const e=exE();if(!e||i<0||i>=e.n)return;e.i=i;e.review=false;rxNote();window.scrollTo(0,0);render()}
function exNext(){const e=exE();if(!e)return;if(e.i<e.n-1){e.i++;ANIM=true;window.scrollTo(0,0)}else e.review=true;rxNote();render()}
function exPrev(){const e=exE();if(!e||e.i<=0)return;e.i--;window.scrollTo(0,0);rxNote();render()}
function exReview(){const e=exE();if(!e)return;e.review=true;window.scrollTo(0,0);render()}
function exFinish(){
  const e=exE();if(!e)return;
  const left=e.ans.filter(v=>v===null).length;
  if(left&&!confirm('Boş bıraktığın '+left+' soru var. Modül bitirilsin mi?'))return;
  exSubmit();
}
function exSubmit(){
  const e=EX;if(!e||e.st!=='run')return;
  e.st='done';clearInterval(EX_TICK);rxWake(false);mockModuleDone(e.mi,e.ans);
}
// Modülü puanla, ilerlemeye işle, sonraki modüle ya da sonuca geç
function mockModuleDone(mi,ans){
  const mod=MK.mods[mi],Zp={kind:'mock',skillsTouched:{}};
  mod.ok=mod.list.map((q,i)=>{
    const v=ans[i];let g=false;
    if(v!=null)g=q.t==='fill'?fillOk(q,String(v)):v===q.a;
    recordAnswer(Zp,q,g,false);MK.touched[q.skill]=1;return g;
  });
  mod.done=true;mod.given=ans.slice();
  if(mi+1<MK.mods.length)runModule(mi+1);else{EX=null;finishMock()}
}
function exQuit(){
  if(!confirm('Çıkılsın mı? Bu modüldeki cevapların kaydedilmez, deneme sona erer.'))return;
  clearInterval(EX_TICK);rxWake(false);EX=null;MK=null;HM=null;rxSendH({t:'cancel'});go('mock');
}
function examView(){
  const e=EX;if(!e)return `<div class="top"><h1>Deneme</h1></div><button class="btn" onclick="go('mock')">Geri</button>`;
  if(e.st==='ready'){
    const first=e.mi===0;
    return `<div class="top"><h1>Modül ${e.mi+1} / ${e.of}</h1></div><div class="card center">${bear('focus',110)}<h2 class="mt">${secName(e.sec)}</h2><p class="mut mt">${e.n} soru · ${e.min} dakika</p>
    <p class="sm mt">Hazır olunca “Başla”ya bas, süre o an başlar. Süre dolunca modül kendiliğinden biter. Soruyu işaretleyip sonra dönebilir, şıkları eleyebilir ve bitirmeden önce gözden geçirme ekranına bakabilirsin.</p>
    ${first?'':`<p class="sm mt">Gerçek SAT’ta bu modülün zorluğu önceki modüldeki performansına göre ayarlanır. Burada da öyle.</p>`}</div>
    <button class="btn" onclick="exStart()">Başla</button><button class="btn sec" onclick="exQuit()">Vazgeç</button>`;
  }
  if(e.st!=='run')return `<div class="top"><h1>Deneme</h1></div><div class="card center">${bear('thinking',110)}<p class="mut mt">Sonraki adım hazırlanıyor…</p></div>`;
  return e.review?exReviewView():exQView();
}
function exQView(){
  const e=EX,q=e.qs[e.i],isFill=q.t==='fill',cur=e.ans[e.i],st=e.strike[e.i]||{};
  if(!isFill&&!e.opts[e.i])e.opts[e.i]=shuf(q.o.map((t,i)=>({t,i})));
  const opts=isFill?'':e.opts[e.i].map((o,k)=>`<div class="opt ${o.i===cur?'pick':''} ${st[o.i]?'struck':''}" role="button" tabindex="0" onclick="exSel(${k})"><span class="key">${k+1}</span><span class="otx">${q.tr?mth(o.t):wrap(o.t)}</span><button class="elim" aria-label="Şıkkı ele" title="Şıkkı ele" onclick="event.stopPropagation();exStrike(${k})">${st[o.i]?'↺':'✕'}</button></div>`).join('');
  const fill=isFill?`<div class="fillbox"><input id="fi" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz (örn. 12, −3, 5/4, 0.75)" value="${esc(cur==null?'':String(cur))}" oninput="exFill(this)" onkeydown="if(event.key==='Enter'){event.preventDefault();exNext()}"></div><p class="sm">Kesir ya da ondalık yazabilirsin. 1/2 ile 0.5 aynı sayılır.</p>`:'';
  const pct=Math.round(e.ans.filter(v=>v!==null).length/e.n*100),last=e.i===e.n-1;
  return `<div style="padding-bottom:100px"><div class="top"><button class="x" onclick="exQuit()" aria-label="Çık">${ico('x',24)}</button><div class="bar" style="flex:1"><i style="width:${pct}%"></i></div><span class="timer" id="tm">${fmt(exLeft(e))}</span></div>
  <div class="qtools"><span class="tag">${secName(q.c)} · Modül ${e.mi+1}/${e.of} · Soru ${e.i+1}/${e.n}</span><span style="flex:1"></span><button class="chip ${e.flag[e.i]?'on':''}" onclick="exFlag()" aria-pressed="${!!e.flag[e.i]}">${e.flag[e.i]?'🚩 İşaretli':'⚑ İşaretle'}</button><button class="chip" onclick="exReview()">Gözden geçir</button></div>${q.c==='M'?calcBtn():''}
  ${q.p?`<div class="passage">${wrap(q.p)}</div>`:''}<div class="qrow"><div>${bear('focus',68)}</div><div class="qb">${wrap(q.q)}</div></div>${isFill?fill:opts}</div>
  <div class="bottom"><div class="in" style="display:flex;gap:10px"><button class="btn sec" style="margin:0;flex:1" ${e.i===0?'disabled':''} onclick="exPrev()">Önceki</button><button class="btn" id="chk" style="margin:0;flex:2" onclick="exNext()">${last?'Gözden geçir':'Sonraki'}</button></div></div>`;
}
function exReviewView(){
  const e=EX,left=e.ans.filter(v=>v===null).length,fl=Object.keys(e.flag).filter(k=>e.flag[k]).length;
  const cells=e.qs.map((q,i)=>`<button class="qcell ${e.ans[i]!==null?'ans':''} ${e.flag[i]?'flg':''}" onclick="exGo(${i})" aria-label="Soru ${i+1}">${i+1}${e.flag[i]?'<i>⚑</i>':''}</button>`).join('');
  return `<div class="top"><button class="x" onclick="exGo(${e.i})" aria-label="Geri">${ico('x',24)}</button><h1 style="flex:1">Gözden geçir</h1><span class="timer" id="tm">${fmt(exLeft(e))}</span></div>
  <div class="card"><div class="qgrid">${cells}</div><div class="row mt"><span class="sm">Cevaplanmış: ${e.n-left} / ${e.n}</span><span class="sm">İşaretli: ${fl}</span></div><p class="sm mt">Bir numaraya dokunarak o soruya dön. Dolu kutu cevaplanmış, boş kutu cevapsız demek.</p></div>
  <button class="btn" onclick="exFinish()">Modülü bitir ve gönder</button><button class="btn sec" onclick="exGo(${e.i})">Sorulara dön</button>`;
}

/* =============== EŞ CİHAZ BAĞLANTISI: BİLGİSAYAR TARAFI =============== */
// Bilgisayar kod ve QR gösterir, telefon bağlanır. Telefon canlı durumu görür, sınav bitince sonucu alır.
let RH=null;
function rxHostOpen(){
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  rxHostClose();
  RH={code:rxCode(),st:'open',linked:false,conn:null,peer:null,tries:0,sid:null,last:null,res:null};
  rxHostPeer(RH);go('rhost');
}
function rxHostPeer(h){
  let p;try{p=rxPeer(RX_CFG.prefix+h.code)}catch(e){h.st='err';h.err='net';return}
  h.peer=p;
  p.on('open',()=>{if(RH===h){h.ready=true;render()}});
  p.on('connection',c=>{if(RH!==h)return;c.on('data',m=>rxHostMsg(h,c,m));c.on('close',()=>{if(RH===h&&h.conn===c){h.linked=false;render()}});c.on('error',()=>{})});
  p.on('error',e=>{
    if(RH!==h)return;
    if(e.type==='unavailable-id'&&h.tries++<3){h.code=rxCode();try{p.destroy()}catch(x){}rxHostPeer(h);return}
    if(e.type==='peer-unavailable')return;
    h.err=e.type||'net';if(!h.ready)h.st='err';render();
  });
  p.on('disconnected',()=>{if(RH===h&&!h.closed){try{p.reconnect()}catch(e){}}});
}
function rxHostClose(){
  const h=RH;RH=null;if(!h)return;h.closed=true;
  setTimeout(()=>{rxClose(h.conn);try{h.peer&&h.peer.destroy()}catch(e){}},3000);   // son mesajlar gitsin
}
const rxSendH=m=>{if(RH&&RH.conn&&RH.conn.open)try{RH.conn.send(m)}catch(e){}};
function rxHostMsg(h,c,m){
  if(RH!==h||!m||typeof m!=='object')return;
  if(m.t==='hello'){
    if(h.sid&&m.sid!==h.sid){try{c.send({t:'busy'})}catch(e){}setTimeout(()=>rxClose(c),400);return}
    if(h.conn&&h.conn!==c)rxClose(h.conn);
    h.sid=m.sid;h.conn=c;h.linked=true;if(h.st==='open')h.st='ready';
    rxSendH({t:'welcome',v:APP_V});
    if(h.res)rxSendH({t:'res',res:h.res});else if(h.last)rxSendH(h.last);
    render();return;
  }
  if(h.conn!==c)return;
  if(m.t==='bye'){h.linked=false;render()}
}
// Sınavın durumunu telefona bildir (hazır, çözülüyor, modül ilerlemesi, kalan süre)
function rxNote(){
  const h=RH;if(!h||!EX)return;
  const m={t:'st',ph:EX.st,mi:EX.mi,of:EX.of,sec:EX.sec,n:EX.n,min:EX.min,i:EX.i,done:EX.ans.filter(v=>v!==null).length,tleft:EX.st==='run'?exLeft(EX):EX.min*60};
  h.last=m;rxSendH(m);
}
function rxHostFinish(){
  const h=RH;if(!h||!MK||!MK.res)return;h.st='done';
  const sc=MK.res.sc,pk=x=>x?{lo:x.lo,hi:x.hi,mid:x.mid}:null,miss=[];
  MK.mods.forEach(m=>m.list.forEach((q,i)=>{if(!m.ok[i]&&miss.length<40)miss.push({id:q.id,skill:q.skill,c:q.c,d:q.d,q:q.q,o:q.o,a:q.a,e:q.e,w:q.w,r:q.r,p:q.p,t:q.t,ans:q.ans,tr:q.tr})}));
  h.res={date:dk(),size:MK.size,tot:MK.res.tot,sc:{RW:pk(sc.RW),M:pk(sc.M)},
    mods:MK.mods.map(m=>({sec:m.sec,mode:m.mode,ok:m.ok.filter(Boolean).length,n:m.list.length})),
    worst:(MK.worst||[]).map(w=>({id:w.id,name:SK[w.id].name,p:w.p})),miss,rank:MK.rankUp||null};
  h.last=null;rxSendH({t:'res',res:h.res});
}
function rxHostCancel(){rxSendH({t:'cancel'});rxHostClose();go('mock')}
function rxHostStart(){   // eşleşme ekranından denemeyi başlat
  if(isPhone()){toast('Denemeler bilgisayarda çözülür');return}
  startMock();
}
function rhost(){
  const h=RH;
  if(!h)return `<div class="top"><h1>Deneme</h1></div><button class="btn" onclick="go('mock')">Geri</button>`;
  const link=rxLink(h.code),info=MOCK_INFO[MOCK_PLANS[S.mockSize]?S.mockSize:'mini'];
  const head=`<div class="top"><h1>Telefonunu bağla</h1></div>`;
  const cancel=`<button class="btn sec" onclick="rxHostCancel()">Vazgeç</button>`;
  if(h.st==='err')return head+`<div class="card"><div class="gap">${bear('worried',64)}<div class="bubble">Bağlantı kurulamadı. İnternetin açık mı? Bazı okul ve iş ağları bu bağlantıyı engeller.</div></div></div><button class="btn" onclick="rxHostOpen()">Tekrar dene</button>${cancel}`;
  const ready=h.st==='ready'&&h.linked;
  return head+`<div class="card center">
    ${ready?`<div class="gap" style="justify-content:center">${bear('proud',64)}<b>Telefon bağlandı</b></div><p class="mut mt">${info[0]} deneme: ${info[1]} · ${info[2]}</p><p class="sm mt">Denemeyi bu bilgisayarda çözeceksin. Telefonda canlı durumu göreceksin, sonuç bitince oraya da gelecek.</p>`
    :`<div class="qrbox">${rxQR(link)}</div><div class="code">${h.code}</div>
    <p class="sm mt">${h.ready?'Telefonunun kamerasıyla QR kodu okut.':'Bağlantı hazırlanıyor…'}</p>
    <ol class="pl mt" style="text-align:left"><li>Telefonda kamerayı aç ve QR kodu okut</li><li>Açılan sayfada bağlanmasını bekle</li><li>Burada “Denemeyi başlat”a bas</li></ol>
    <p class="sm mt">QR çalışmazsa telefonda Misha SAT’ı aç: Deneme sekmesinde yukarıdaki kodu yaz.</p>
    <button class="btn sec" onclick="rxCopy('${link}')">Bağlantıyı kopyala</button>`}
  </div><button class="btn" onclick="rxHostStart()">Denemeyi başlat</button>${cancel}`;
}

/* =============== EŞ CİHAZ BAĞLANTISI: TELEFON TARAFI =============== */
// Telefon sadece izler: canlı durum, sonuç, isteğe bağlı kaydetme. Telefonda deneme çözülmez.
let RC=null;
function rxClientClose(){
  const c=RC;RC=null;if(!c)return;clearInterval(c.tick);clearTimeout(c.tm);clearTimeout(c.rt);
  rxClose(c.conn);try{c.peer&&c.peer.destroy()}catch(e){}
}
function rxJoin(code){
  code=rxClean(code);
  if(code.length!==6){toast('Kod 6 karakter olmalı');return}
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  rxClientClose();
  RC={code,sid:Math.random().toString(36).slice(2,10)+Date.now().toString(36),st:'conn',tries:0,lost:false,live:null,res:null,imported:false};
  go('rjoin');rxClientPeer(RC);
}
function rxClientPeer(c0){
  let p;try{p=rxPeer()}catch(e){c0.st='err';c0.err='net';render();return}
  c0.peer=p;
  p.on('open',()=>{if(RC===c0)rxClientConnect(c0)});
  p.on('error',e=>{if(RC===c0&&!(c0.conn&&c0.conn.open))rxClientFail(c0,e.type==='peer-unavailable'?'nohost':'net')});
}
function rxClientFail(c0,why){
  if(RC!==c0||c0.st==='res'||c0.st==='cancel')return;
  if(c0.st==='conn'){c0.st='err';c0.err=why;clearTimeout(c0.tm);render();return}
  rxClientLost(c0);   // bağlandıktan sonra kopma: pes etme, yeniden dene
}
function rxClientConnect(c0){
  rxClose(c0.conn);
  const c=c0.peer.connect(RX_CFG.prefix+c0.code,{reliable:true,serialization:'json'});
  c0.conn=c;clearTimeout(c0.tm);
  c0.tm=setTimeout(()=>{if(RC===c0&&c0.conn===c&&!c.open)rxClientFail(c0,'nohost')},15000);
  c.on('open',()=>{
    if(RC!==c0||c0.conn!==c)return;
    clearTimeout(c0.tm);c0.lost=false;c0.tries=0;c0.gaveUp=false;
    c.send({t:'hello',sid:c0.sid,v:APP_V});render();
  });
  c.on('data',m=>rxClientMsg(c0,m));
  c.on('close',()=>{if(RC===c0&&c0.conn===c)rxClientLost(c0)});
  c.on('error',()=>{});
}
function rxClientLost(c0){
  if(RC!==c0||c0.st==='res'||c0.st==='cancel'||c0.st==='err')return;
  if(c0.st==='conn'){rxClientFail(c0,'nohost');return}
  c0.lost=true;clearTimeout(c0.rt);render();
  if(c0.tries++>=30){c0.gaveUp=true;render();return}   // yaklaşık 90 sn
  c0.rt=setTimeout(()=>{
    if(RC!==c0)return;
    if(c0.peer.destroyed)rxClientPeer(c0);
    else if(c0.peer.disconnected){try{c0.peer.reconnect()}catch(e){}setTimeout(()=>{if(RC===c0)rxClientConnect(c0)},800)}
    else rxClientConnect(c0);
  },3000);
}
function rxRetry(){if(RC){RC.tries=0;RC.gaveUp=false;rxClientLost(RC)}}
function rxClientMsg(c0,m){
  if(RC!==c0||!m||typeof m!=='object')return;
  if(m.t==='welcome'){if(c0.st==='conn')c0.st='lobby';render()}
  else if(m.t==='st'&&typeof m.mi==='number'){
    c0.live=Object.assign({at:Date.now()},m);if(c0.st!=='res')c0.st='live';
    clearInterval(c0.tick);
    if(m.ph==='run')c0.tick=setInterval(()=>{const el=$('#lt');if(RC!==c0||!el||!c0.live){clearInterval(c0.tick);return}el.textContent=fmt(Math.max(0,c0.live.tleft-Math.floor((Date.now()-c0.live.at)/1000)))},1000);
    render();
  }
  else if(m.t==='res'){clearInterval(c0.tick);c0.res=m.res;c0.st='res';render()}
  else if(m.t==='cancel'){clearInterval(c0.tick);c0.st='cancel';render()}
  else if(m.t==='busy'){c0.st='err';c0.err='busy';render()}
}
function rxImport(){
  const c0=RC;if(!c0||!c0.res||c0.imported||!S.placed)return;
  const r=c0.res;
  S.mocks.push({date:r.date,total:r.tot,RW:r.sc.RW&&r.sc.RW.mid,M:r.sc.M&&r.sc.M.mid,size:r.size});
  (r.miss||[]).forEach(q=>{if(!S.mistakes.some(x=>x.q===q.q))S.mistakes.unshift(q)});
  if(S.mistakes.length>60)S.mistakes.length=60;
  c0.imported=true;save();toast('Sonuç kaydedildi');render();
}
function rxEnd(){rxClientClose();HM=null;go(S.placed?'mock':'onboard')}
function rxJoinBox(){
  return `<input id="rjc" type="text" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Kod (örn. 7K3F9Q)" style="text-transform:uppercase;letter-spacing:.2em;text-align:center" onkeydown="if(event.key==='Enter')rxJoin(this.value)"><button class="btn" onclick="rxJoin($('#rjc').value)">Bağlan</button>`;
}
const RX_ERR={nohost:'Bu kodlu bir sınav bulunamadı. Kodu kontrol et ve bilgisayardaki ekranın açık olduğundan emin ol.',net:'Bağlantı kurulamadı. İki cihazda da internet açık olmalı. Bazı okul ve iş ağları bu bağlantıyı engeller.',busy:'Bu sınava başka bir cihaz zaten bağlı.',lost:'Bağlantı koptu.'};
function rjoinView(){
  const c=RC;
  if(!c||c.st==='err')return `<div class="top"><h1>Bilgisayara bağlan</h1></div><div class="card"><div class="gap">${bear(c?'worried':'focus',64)}<div class="bubble">${c?RX_ERR[c.err]||RX_ERR.net:'Bilgisayardaki ekranda görünen 6 karakterlik kodu yaz.'}</div></div>${rxJoinBox()}</div><button class="btn sec" onclick="rxClientClose();go(S.placed?'mock':'onboard')">Geri</button>`;
  return `<div class="top"><h1>Bilgisayara bağlan</h1></div><div class="card center">${bear('focus',96)}<h2 class="mt">Bilgisayara bağlanıyor…</h2><div class="code mt">${c.code}</div></div><button class="btn sec" onclick="rxClientClose();go(S.placed?'mock':'onboard')">Vazgeç</button>`;
}
function rexamView(){
  const c=RC;if(!c||c.st==='conn'||c.st==='err')return rjoinView();
  const banner=c.lost?`<div class="card flat" style="border-left:4px solid var(--warn)"><b>Bağlantı koptu.</b> <span class="sm">${c.gaveUp?'Yeniden bağlanılamadı.':'Yeniden bağlanılıyor.'}</span>${c.gaveUp?`<button class="btn sec sm2" onclick="rxRetry()">Tekrar dene</button>`:''}</div>`:'';
  const leave=`<button class="btn sec" onclick="rxClientClose();go(S.placed?'mock':'onboard')">Ayrıl</button>`;
  if(c.st==='lobby')return `<div class="top"><h1>Bağlandın</h1></div>${banner}<div class="card center">${bear('proud',110)}<h2 class="mt">Bilgisayara bağlandın</h2><p class="mut mt">Denemeyi bilgisayarda çözeceksin. Burada canlı durumu göreceksin, bitince sonuç da buraya gelecek.</p></div>${leave}`;
  if(c.st==='live'){
    const l=c.live,t=l.ph==='run'?Math.max(0,l.tleft-Math.floor((Date.now()-l.at)/1000)):l.tleft;
    return `<div class="top"><h1>Deneme sürüyor</h1></div>${banner}<div class="card"><div class="gap">${bear(l.ph==='run'?'focus':'reading',64)}<div><span class="tag">${l.ph==='run'?'Bilgisayarda çözülüyor':'Bilgisayarda hazırlanıyor'}</span><h2>Modül ${l.mi+1} / ${l.of}</h2><span class="sm">${secName(l.sec)}</span></div></div>
      <div class="bar mt"><i style="width:${l.ph==='run'?Math.round(l.done/l.n*100):0}%"></i></div>
      <div class="row mt"><span>Soru</span><b>${l.ph==='run'?(l.i+1)+' / '+l.n:'—'}</b></div>
      <div class="row mt"><span>Cevaplanan</span><b>${l.ph==='run'?l.done+' / '+l.n:'—'}</b></div>
      <div class="row mt"><span>Kalan süre</span><b class="timer" id="lt">${fmt(t)}</b></div></div>
      <p class="sm">Sonuçlar deneme bitince burada açılır. Telefonla ilgilenme, bilgisayara odaklan.</p>${leave}`;
  }
  if(c.st==='cancel')return `<div class="top"><h1>Deneme sona erdi</h1></div><div class="card center">${bear('worried',96)}<p class="mut mt">Bilgisayarda deneme iptal edildi ya da bırakıldı.</p></div><button class="btn" onclick="rxEnd()">Tamam</button>`;
  if(c.st==='res')return rxResView(banner);
  return rjoinView();
}
function rxResView(banner){
  const r=RC.res,row=(l,x)=>x?`<div class="row mt"><span>${l}</span><b>${x.lo}–${x.hi}</b></div>`:'';
  const miss=(r.miss||[]).slice(0,10).map(q=>`<div class="card flat"><p>${wrap(q.q)}</p><p class="sm mt"><b>Doğru cevap:</b> ${(q.t==='fill'?esc((q.ans||[''])[0]):mth(q.o[q.a]))}</p><p class="sm mt">${mth(q.e||'')}</p></div>`).join('');
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear('proud',130)}</div><h1 class="mt">Deneme bitti</h1></div>${banner}
  <div class="card center mt"><span class="tag">Tahmini toplam</span><div class="score">${r.tot?r.tot[0]+'–'+r.tot[1]:'—'}</div><p class="sm">Bu, kaba bir tahmindir. Gerçek SAT puanı değildir.</p></div>
  <div class="card"><h3>Bölümler</h3>${row('Reading &amp; Writing',r.sc.RW)}${row('Math',r.sc.M)}${r.mods.map((m,i)=>`<div class="row mt"><span class="sm">Modül ${i+1} · ${secName(m.sec)} · ${m.mode==='mix'?'karışık':m.mode==='hard'?'zor':'kolay'}</span><b>${m.ok}/${m.n}</b></div>`).join('')}</div>
  ${r.worst.length?`<div class="card"><h3>Çalışılacak konular</h3>${r.worst.map(w=>`<div class="row mt"><span>${esc(w.name)}</span><span class="sm">%${Math.round(w.p*100)} doğru</span></div>`).join('')}</div>`:''}
  ${miss?`<h3 class="mt">Yanlış yaptıkların</h3>${miss}`:''}
  ${S.placed?(RC.imported?`<p class="sm">Sonuç bu cihazdaki ilerlemene kaydedildi.</p>`:`<button class="btn sec" onclick="rxImport()">Sonucu bu cihazda da kaydet</button>`):''}
  <button class="btn" onclick="rxEnd()">Bitti</button>`;
}
/* =============== MENÜ KARTLARI =============== */
// Bilgisayarda: telefonu bağlama kartı
function remoteCard(){
  return `<div class="card"><h3>Telefonunu bağla</h3><p class="sm mt">Denemeyi bilgisayarda çöz, telefonun eş cihaz olsun. QR kodu okut: telefonda canlı durumu (modül, soru, kalan süre) görürsün ve sonuç bitince oraya da gelir. Telefondaki ilerlemeyi bilgisayara almak için Ayarlar’daki “Başka cihazdan al” bölümünü kullan.</p>
  <button class="btn" onclick="rxHostOpen()">QR kodu göster</button>
  <p class="sm mt">Telefondaysan ve bilgisayardaki kodu biliyorsan buraya yaz:</p>${rxJoinBox()}</div>`;
}
// Telefonda: denemelerin neden bilgisayarda çözüldüğünü anlat ve bağlantıyı paylaştır
function phoneMockCard(){
  return `<div class="card"><div class="gap">${bear('smug',72)}<div class="bubble">Denemeleri bilgisayarda çözüyoruz. Gerçek SAT bilgisayarda, uzun ve kesintisiz bir sınav. Telefonda çözersen gerçek sınavı çalışmış olmazsın.</div></div>
  <button class="btn" onclick="rxSendLink()">Bağlantıyı bilgisayarına gönder</button>
  <p class="sm mt">Bağlantıyı kendine gönder ve bilgisayarda aç. Orada telefonunu bağlarsan sonuçlar telefona da gelir.</p></div>
  <div class="card"><h3>Bilgisayardaki sınava bağlan</h3><p class="sm mt">Bilgisayarda “QR kodu göster”e bastıysan telefonunla kodu okut ya da buraya yaz:</p>${rxJoinBox()}</div>`;
}
