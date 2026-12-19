// Uzaktan deneme: sınavı bir cihazda (ör. bilgisayar) başlat, QR ile bağlanan telefonda çöz.
// Bilgisayar "ev sahibi": soruları üretir, cevapları puanlar, ilerlemeni kaydeder. Telefon sadece soruları gösterir.
// Sınav bitince sonuç telefona akar. Bağlantı cihazlar arasında doğrudan (WebRTC); PeerJS sunucusu sadece iki cihazı tanıştırır,
// soru ve cevaplar ondan geçmez. Ayrıntı: docs/PRIVACY.md
const RX_CFG={prefix:'mishasat-',peer:{},ice:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},
  {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}]}   // TURN: doğrudan bağlantı kurulamazsa (okul/iş ağı) trafik şifreli olarak buradan geçer;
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

/* =============== EV SAHİBİ (bilgisayar) =============== */
let RH=null;
function rxHostOpen(){
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  rxHostClose();
  RH={code:rxCode(),st:'open',linked:false,conn:null,peer:null,prog:null,tries:0,sid:null};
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
    h.sid=m.sid;h.conn=c;h.linked=true;h.left=false;if(h.st==='open')h.st='ready';
    rxSendH({t:'welcome',v:APP_V,size:S.mockSize});
    if(h.st==='run'&&MK&&!MK.mods[MK.mi].done&&m.run!==MK.mi)rxSendMod(MK.mi);
    else if(h.st==='done'&&h.res)rxSendH({t:'res',res:h.res});
    render();return;
  }
  if(h.conn!==c)return;
  if(m.t==='prog'&&h.st==='run'&&MK&&m.mi===MK.mi){h.prog={mi:m.mi,i:m.i,n:m.n,tleft:m.tleft};if(view==='rhost')render()}
  else if(m.t==='modDone')rxHostDone(m);
  else if(m.t==='bye'){h.left=true;h.linked=false;render()}
}
function rxHostStart(){
  const h=RH;if(!h||!h.linked||h.st!=='ready')return;
  const size=MOCK_PLANS[S.mockSize]?S.mockSize:'mini';
  MK={size,mods:MOCK_PLANS[size].map(p=>Object.assign({},p,{done:false,ok:[],list:null,mode:null})),mi:0,touched:{},active:true,remote:true};
  h.st='run';rxHostMod(0);
}
function rxHostMod(mi){
  const m=MK.mods[mi];MK.mi=mi;m.mode=modMode(mi);m.list=mockQs(m.sec,m.n,m.mode);
  RH.prog={mi,i:-1,n:m.list.length,tleft:m.min*60};rxSendMod(mi);render();
}
function rxSendMod(mi){
  const m=MK.mods[mi];
  rxSendH({t:'mod',mi,of:MK.mods.length,sec:m.sec,min:m.min,mode:m.mode,qs:m.list.map(q=>({id:q.id,skill:q.skill,c:q.c,d:q.d,t:q.t,q:q.q,o:q.o,p:q.p,tr:q.tr}))});
}
function rxHostDone(m){
  const h=RH;if(!h||h.st!=='run'||!MK||m.mi!==MK.mi)return;
  const mod=MK.mods[m.mi];if(mod.done)return;
  const Zp={kind:'mock',skillsTouched:{}},ans=Array.isArray(m.ans)?m.ans:[];
  mod.ok=mod.list.map((q,i)=>{
    const v=ans[i];let g=false;
    if(v!=null)g=q.t==='fill'?fillOk(q,String(v)):v===q.a;
    recordAnswer(Zp,q,g,false);MK.touched[q.skill]=1;return g;
  });
  mod.done=true;
  if(m.mi+1<MK.mods.length)rxHostMod(m.mi+1);else{finishMock();rxHostFinish()}
}
function rxHostFinish(){
  const h=RH;if(!h||!MK||!MK.res)return;h.st='done';
  const sc=MK.res.sc,pk=x=>x?{lo:x.lo,hi:x.hi,mid:x.mid}:null,miss=[];
  MK.mods.forEach(m=>m.list.forEach((q,i)=>{if(!m.ok[i]&&miss.length<40)miss.push({id:q.id,skill:q.skill,c:q.c,d:q.d,q:q.q,o:q.o,a:q.a,e:q.e,w:q.w,r:q.r,p:q.p,t:q.t,ans:q.ans,tr:q.tr})}));
  h.res={date:dk(),size:MK.size,tot:MK.res.tot,sc:{RW:pk(sc.RW),M:pk(sc.M)},
    mods:MK.mods.map(m=>({sec:m.sec,mode:m.mode,ok:m.ok.filter(Boolean).length,n:m.list.length})),
    worst:(MK.worst||[]).map(w=>({id:w.id,name:SK[w.id].name,p:w.p})),miss,rank:MK.rankUp||null};
  rxSendH({t:'res',res:h.res});
}
function rxHostCancel(){
  if(RH&&RH.st==='run'&&!confirm('Sınav iptal edilsin mi? Bu denemenin ilerlemesi kaybolur.'))return;
  rxSendH({t:'cancel'});rxHostClose();MK=null;HM=null;go('mock');
}
function rxCopy(t){try{navigator.clipboard.writeText(t);toast('Bağlantı kopyalandı')}catch(e){prompt('Bağlantı:',t)}}
function rhost(){
  const h=RH;
  if(!h)return `<div class="top"><h1>Deneme</h1></div><button class="btn" onclick="go('mock')">Geri</button>`;
  const link=rxLink(h.code),info=MOCK_INFO[MOCK_PLANS[S.mockSize]?S.mockSize:'mini'];
  const head=`<div class="top"><h1>Telefonda çöz</h1></div>`;
  const cancel=`<button class="btn sec" onclick="rxHostCancel()">Vazgeç</button>`;
  if(h.st==='err')return head+`<div class="card"><div class="gap">${bear('worried',64)}<div class="bubble">Bağlantı kurulamadı. İnternetin açık mı? Bazı okul ve iş ağları bu bağlantıyı engeller.</div></div></div><button class="btn" onclick="rxHostOpen()">Tekrar dene</button>${cancel}`;
  if(h.st==='open'||h.st==='ready'){
    const ready=h.st==='ready'&&h.linked;
    return head+`<div class="card center">
      ${ready?`<div class="gap" style="justify-content:center">${bear('proud',64)}<b>Telefon bağlandı</b></div><p class="mut mt">${info[0]} deneme: ${info[1]} · ${info[2]}</p><p class="sm mt">Hazır olunca başlat. Soruları telefonda göreceksin.</p>`
      :`<div class="qrbox">${rxQR(link)}</div><div class="code">${h.code}</div>
      <p class="sm mt">${h.ready?'Telefonunun kamerasıyla QR kodu okut.':'Bağlantı hazırlanıyor…'}</p>
      <ol class="pl mt" style="text-align:left"><li>Telefonda kamerayı aç ve QR kodu okut</li><li>Açılan sayfada bağlanmasını bekle</li><li>Burada “Başlat”a bas</li></ol>
      <p class="sm mt">QR çalışmazsa telefonda Misha SAT’ı aç: Deneme sekmesinde yukarıdaki kodu yaz.</p>
      <button class="btn sec" onclick="rxCopy('${link}')">Bağlantıyı kopyala</button>`}
    </div>${ready?`<button class="btn" onclick="rxHostStart()">Denemeyi başlat</button>`:''}${cancel}`;
  }
  if(h.st==='run'){
    const p=h.prog||{mi:MK.mi,i:-1,n:1,tleft:0},m=MK.mods[MK.mi],pct=p.i<0?0:Math.round(p.i/p.n*100);
    return head+`<div class="card"><div class="gap">${bear('focus',64)}<div><span class="tag">Telefonda çözülüyor</span><h2>Modül ${MK.mi+1} / ${MK.mods.length}</h2><span class="sm">${secName(m.sec)}</span></div></div>
      <div class="bar mt"><i style="width:${pct}%"></i></div>
      <div class="row mt"><span>Soru</span><b>${p.i<0?'—':(p.i+1)+' / '+p.n}</b></div>
      <div class="row mt"><span>Kalan süre</span><b class="timer">${fmt(p.tleft)}</b></div>
      ${p.i<0?`<p class="sm mt">Modül telefonda hazır, başlaması bekleniyor.</p>`:''}
      ${h.linked?'':`<p class="sm mt" style="color:var(--warn)">${h.left?'Telefon sınavdan ayrıldı.':'Bağlantı koptu. Telefon yeniden bağlanmayı deniyor, sınav telefonda sürüyor.'}</p>`}</div>
      <p class="sm">Sonuçlar sınav bitince burada ve telefonda açılır. Bu ekranı kapatma.</p>${cancel}`;
  }
  return head+`<button class="btn" onclick="go('mock')">Geri</button>`;
}

/* =============== TELEFON (katılan cihaz) =============== */
let RC=null;
function rxClientClose(){
  const c=RC;RC=null;if(!c)return;clearInterval(c.tick);clearTimeout(c.tm);clearTimeout(c.rt);rxWake(false);
  rxClose(c.conn);try{c.peer&&c.peer.destroy()}catch(e){}
}
function rxJoin(code){
  code=rxClean(code);
  if(code.length!==6){toast('Kod 6 karakter olmalı');return}
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  rxClientClose();
  RC={code,sid:Math.random().toString(36).slice(2,10)+Date.now().toString(36),st:'conn',tries:0,out:[],ex:null,next:null,lost:false,info:null,res:null};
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
  rxClientLost(c0);   // sınav sürerken kopma: pes etme, yeniden dene
}
function rxClientConnect(c0){
  rxClose(c0.conn);
  const c=c0.peer.connect(RX_CFG.prefix+c0.code,{reliable:true,serialization:'json'});
  c0.conn=c;clearTimeout(c0.tm);
  c0.tm=setTimeout(()=>{if(RC===c0&&c0.conn===c&&!c.open)rxClientFail(c0,'nohost')},15000);
  c.on('open',()=>{
    if(RC!==c0||c0.conn!==c)return;
    clearTimeout(c0.tm);c0.lost=false;c0.tries=0;c0.gaveUp=false;
    c.send({t:'hello',sid:c0.sid,v:APP_V,run:c0.ex&&!c0.ex.done?c0.ex.mi:-1});
    c0.out.splice(0).forEach(m=>c.send(m));render();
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
function rxSendC(m,queue){const c=RC;if(!c)return;if(c.conn&&c.conn.open){try{c.conn.send(m);return}catch(e){}}if(queue)c.out.push(m)}
const rxValidMod=m=>Array.isArray(m.qs)&&m.qs.length&&m.qs.every(q=>q&&typeof q.q==='string'&&(q.t==='fill'||(Array.isArray(q.o)&&q.o.length)));
function rxClientMsg(c0,m){
  if(RC!==c0||!m||typeof m!=='object')return;
  if(m.t==='welcome'){if(c0.st==='conn')c0.st='lobby';c0.info=m;render()}
  else if(m.t==='mod'){
    if(!rxValidMod(m)||(c0.ex&&c0.ex.mi>=m.mi)||(c0.next&&c0.next.mi===m.mi))return;
    c0.next=m;if(c0.st!=='run')c0.st='ready';render();
  }
  else if(m.t==='res'){clearInterval(c0.tick);rxWake(false);c0.res=m.res;c0.st='res';c0.ex=null;c0.next=null;render()}
  else if(m.t==='cancel'){clearInterval(c0.tick);rxWake(false);c0.st='cancel';c0.ex=null;render()}
  else if(m.t==='busy'){c0.st='err';c0.err='busy';render()}
}
const rxLeft=e=>Math.max(0,Math.ceil((e.end-Date.now())/1000));
function rxProg(c0){const e=c0.ex;if(e)rxSendC({t:'prog',mi:e.mi,i:e.i,n:e.n,tleft:rxLeft(e)})}
function rxClientStart(){
  const c0=RC;if(!c0||!c0.next||c0.st!=='ready')return;
  const m=c0.next;c0.next=null;
  c0.ex={mi:m.mi,of:m.of,sec:m.sec,qs:m.qs,n:m.qs.length,min:m.min,mode:m.mode,i:0,ans:m.qs.map(()=>null),opts:[],pick:null,val:'',end:Date.now()+m.min*60000,done:false};
  c0.st='run';clearInterval(c0.tick);rxWake(true);
  let k=0;
  c0.tick=setInterval(()=>{
    const e=c0.ex;if(RC!==c0||!e||e.done){clearInterval(c0.tick);return}
    const t=rxLeft(e),el=$('#tm');if(el){el.textContent=fmt(t);el.classList.toggle('low',t<=60)}
    if(++k%10===0)rxProg(c0);
    if(t<=0)rxClientSubmit(c0,true);
  },1000);
  rxProg(c0);go('rexam');
}
function rxPickOpt(k){const e=RC&&RC.ex;if(!e||e.done)return;e.pick=k;render()}
function rxFill(el){const e=RC&&RC.ex;if(!e)return;e.val=el.value;const b=document.getElementById('chk');if(b)b.disabled=!el.value.trim()}
function rxCur(e){const q=e.qs[e.i];if(q.t==='fill')return(e.val||'').trim()||null;return e.pick===null?null:e.opts[e.i][e.pick].i}
function rxNext(){
  const c0=RC,e=c0&&c0.ex;if(!e||e.done)return;
  const v=rxCur(e);if(v===null)return;
  e.ans[e.i]=v;e.i++;e.pick=null;e.val='';
  if(e.i>=e.n){rxClientSubmit(c0);return}
  ANIM=true;rxProg(c0);render();window.scrollTo(0,0);
}
function rxClientSubmit(c0,timeout){
  const e=c0&&c0.ex;if(!e||e.done)return;
  if(timeout&&e.i<e.n){const v=rxCur(e);if(v!==null)e.ans[e.i]=v}
  e.done=true;clearInterval(c0.tick);
  rxSendC({t:'modDone',mi:e.mi,ans:e.ans},true);
  c0.st='wait';render();
}
function rxQuit(){
  if(!confirm('Çıkılsın mı? Bilgisayardaki deneme de durur.'))return;
  rxSendC({t:'bye'});rxClientClose();HM=null;go('mock');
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
  if(!c||c.st==='err')return `<div class="top"><h1>Sınava katıl</h1></div><div class="card"><div class="gap">${bear(c?'worried':'focus',64)}<div class="bubble">${c?RX_ERR[c.err]||RX_ERR.net:'Bilgisayardaki sınav ekranında görünen 6 karakterlik kodu yaz.'}</div></div>${rxJoinBox()}</div><button class="btn sec" onclick="rxClientClose();go(S.placed?'mock':'onboard')">Geri</button>`;
  return `<div class="top"><h1>Sınava katıl</h1></div><div class="card center">${bear('focus',96)}<h2 class="mt">Bilgisayara bağlanıyor…</h2><div class="code mt">${c.code}</div></div><button class="btn sec" onclick="rxClientClose();go(S.placed?'mock':'onboard')">Vazgeç</button>`;
}
function rexamView(){
  const c=RC;if(!c)return rjoinView();
  if(c.st==='conn'||c.st==='err')return rjoinView();
  const banner=c.lost?`<div class="card flat" style="border-left:4px solid var(--warn)"><b>Bağlantı koptu.</b> <span class="sm">${c.gaveUp?'Yeniden bağlanılamadı.':'Yeniden bağlanılıyor, sınav sürüyor.'}</span>${c.gaveUp?`<button class="btn sec sm2" onclick="rxRetry()">Tekrar dene</button>`:''}</div>`:'';
  if(c.st==='lobby')return `<div class="top"><h1>Bağlandın</h1></div>${banner}<div class="card center">${bear('proud',110)}<h2 class="mt">Bilgisayara bağlandın</h2><p class="mut mt">Bilgisayarda “Denemeyi başlat”a bas. Sorular burada açılacak.</p></div><button class="btn sec" onclick="rxQuit()">Ayrıl</button>`;
  if(c.st==='ready'){
    const m=c.next;
    return `<div class="top"><h1>Modül ${m.mi+1} / ${m.of}</h1></div>${banner}<div class="card center">${bear('focus',110)}<h2 class="mt">${secName(m.sec)}</h2><p class="mut mt">${m.qs.length} soru · ${m.min} dakika</p><p class="sm mt">Hazır olunca “Başla”ya dokun, süre o an başlar. Telefonu sessize al.</p></div><button class="btn" onclick="rxClientStart()">Başla</button>`;
  }
  if(c.st==='wait')return `<div class="top"><h1>Cevapların gönderildi</h1></div>${banner}<div class="card center">${bear('thinking',110)}<p class="mut mt">Bilgisayar bir sonraki adımı hazırlıyor…</p></div>`;
  if(c.st==='cancel')return `<div class="top"><h1>Deneme iptal edildi</h1></div><div class="card center">${bear('worried',96)}<p class="mut mt">Bilgisayar sınavı iptal etti.</p></div><button class="btn" onclick="rxEnd()">Tamam</button>`;
  if(c.st==='res')return rxResView(banner);
  return rxQView(banner);
}
function rxQView(banner){
  const e=RC.ex,q=e.qs[e.i],isFill=q.t==='fill';
  if(!isFill&&!e.opts[e.i])e.opts[e.i]=shuf(q.o.map((t,i)=>({t,i})));
  const opts=isFill?'':e.opts[e.i].map((o,k)=>`<div class="opt ${k===e.pick?'pick':''}" role="button" tabindex="0" onclick="rxPickOpt(${k})"><span class="key">${k+1}</span><span>${q.tr?esc(o.t):wrap(o.t)}</span></div>`).join('');
  const fill=isFill?`<div class="fillbox"><input id="fi" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz (örn. 12, −3, 5/4, 0.75)" value="${esc(e.val||'')}" oninput="rxFill(this)" onkeydown="if(event.key==='Enter'){event.preventDefault();rxNext()}"></div><p class="sm">Kesir ya da ondalık yazabilirsin. 1/2 ile 0.5 aynı sayılır.</p>`:'';
  const ready=isFill?!!(e.val||'').trim():e.pick!==null,pct=Math.round(e.i/e.n*100);
  return `<div style="padding-bottom:100px"><div class="top"><button class="x" onclick="rxQuit()" aria-label="Çık">${ico('x',24)}</button><div class="bar" style="flex:1"><i style="width:${pct}%"></i></div><span class="timer" id="tm">${fmt(rxLeft(e))}</span></div>${banner}
  <span class="tag">${secName(q.c)} · Modül ${e.mi+1}/${e.of} · Soru ${e.i+1}/${e.n}</span>${q.c==='M'?calcBtn():''}
  ${q.p?`<div class="passage">${wrap(q.p)}</div>`:''}<div class="qrow"><div>${bear('focus',68)}</div><div class="qb">${wrap(q.q)}</div></div>${isFill?fill:opts}</div>
  <div class="bottom"><div class="in"><button class="btn" id="chk" style="margin:0" ${ready?'':'disabled'} onclick="rxNext()">${e.i===e.n-1?'Bitir':'Sonraki'}</button></div></div>`;
}
function rxResView(banner){
  const r=RC.res,row=(l,x)=>x?`<div class="row mt"><span>${l}</span><b>${x.lo}–${x.hi}</b></div>`:'';
  const miss=(r.miss||[]).slice(0,10).map(q=>`<div class="card flat"><p>${wrap(q.q)}</p><p class="sm mt"><b>Doğru cevap:</b> ${esc(q.t==='fill'?(q.ans||[''])[0]:q.o[q.a])}</p><p class="sm mt">${esc(q.e||'')}</p></div>`).join('');
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear('proud',130)}</div><h1 class="mt">Deneme bitti</h1></div>${banner}
  <div class="card center mt"><span class="tag">Tahmini toplam</span><div class="score">${r.tot?r.tot[0]+'–'+r.tot[1]:'—'}</div><p class="sm">Bu, kaba bir tahmindir. Gerçek SAT puanı değildir.</p></div>
  <div class="card"><h3>Bölümler</h3>${row('Reading &amp; Writing',r.sc.RW)}${row('Math',r.sc.M)}${r.mods.map((m,i)=>`<div class="row mt"><span class="sm">Modül ${i+1} · ${secName(m.sec)} · ${m.mode==='mix'?'karışık':m.mode==='hard'?'zor':'kolay'}</span><b>${m.ok}/${m.n}</b></div>`).join('')}</div>
  ${r.worst.length?`<div class="card"><h3>Çalışılacak konular</h3>${r.worst.map(w=>`<div class="row mt"><span>${esc(w.name)}</span><span class="sm">%${Math.round(w.p*100)} doğru</span></div>`).join('')}</div>`:''}
  ${miss?`<h3 class="mt">Yanlış yaptıkların</h3>${miss}`:''}
  ${S.placed?(RC.imported?`<p class="sm">Sonuç bu cihazdaki ilerlemene kaydedildi.</p>`:`<button class="btn sec" onclick="rxImport()">Sonucu bu cihazda da kaydet</button>`):''}
  <button class="btn" onclick="rxEnd()">Bitti</button>`;
}
// Deneme sekmesindeki kart
function remoteCard(){
  return `<div class="card"><h3>Telefonda çöz</h3><p class="sm mt">Denemeyi bilgisayarda başlat, QR kodu telefonunla okut ve soruları telefonda çöz. Bitince sonuçlar iki cihazda da açılır, ilerlemen bilgisayarında kayıtlı kalır.</p>
  <button class="btn" onclick="rxHostOpen()">QR kodu göster</button>
  <p class="sm mt">Başka bir cihazdaki sınava katılmak için kodu yaz:</p>${rxJoinBox()}</div>`;
}
