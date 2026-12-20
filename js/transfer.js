// İlerlemeyi başka cihaza aktar: bilgisayardan telefona ya da tersi. QR kodu okut, "Gönder"e bas, diğer cihaz onaylasın.
// Bağlantı ve gizlilik remote.js ile aynı (cihazlar arası doğrudan bağlantı; PeerJS sunucusu sadece tanıştırır, veriyi görmez).
// Güvenlik: tek kullanımlık rastgele kod, ilk bağlanan cihaz kilitlenir, veri sadece sen "Gönder"e basınca gider,
// alan cihaz özetini görüp onaylamadan hiçbir şey değişmez, eski veri localStorage'da "_prev" anahtarına yedeklenir.
const XF_KEEP=['lang','theme','noAuto','otaAt','updAt','apkSeen','mockSize'];   // aktarımda alan cihazın kendi ayarı kalır
const xfLink=c=>rxBase()+'#t='+c;
let XS=null,XR=null;
function xfClose(which){   // 's' gönderen, 'r' alan, boş: ikisi
  const kill=h=>{if(!h)return;h.closed=true;clearTimeout(h.tm);rxClose(h.conn);try{h.peer&&h.peer.destroy()}catch(e){}};
  if(which!=='r'){kill(XS);XS=null}
  if(which!=='s'){kill(XR);XR=null}
}
/* ---- gönderen ---- */
function xfSend(){
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  xfClose('s');XS={code:rxCode(),st:'open',peer:null,conn:null,tries:0,sid:null};xfSendPeer(XS);go('xfsend');
}
function xfSendPeer(h){
  let p;try{p=rxPeer(RX_CFG.prefix+'x'+h.code)}catch(e){h.st='err';h.err='net';return}
  h.peer=p;
  p.on('open',()=>{if(XS===h){h.ready=true;render()}});
  p.on('connection',c=>{if(XS!==h)return;c.on('data',m=>xfSendMsg(h,c,m));c.on('close',()=>{if(XS===h&&h.conn===c&&h.st==='linked'){h.conn=null;h.st='open';render()}});c.on('error',()=>{})});
  p.on('error',e=>{
    if(XS!==h)return;
    if(e.type==='unavailable-id'&&h.tries++<3){h.code=rxCode();try{p.destroy()}catch(x){}xfSendPeer(h);return}
    if(e.type==='peer-unavailable')return;
    h.err=e.type||'net';if(!h.ready)h.st='err';render();
  });
}
function xfSendMsg(h,c,m){
  if(XS!==h||!m||typeof m!=='object')return;
  if(m.t==='hello'){
    if((h.sid&&h.sid!==m.sid)||h.st==='sent'){try{c.send({t:'busy'})}catch(e){}setTimeout(()=>rxClose(c),300);return}
    if(h.conn&&h.conn!==c)rxClose(h.conn);
    h.sid=m.sid;h.conn=c;h.rv=m.v;if(h.st==='open')h.st='linked';render();return;
  }
  if(h.conn!==c)return;
  if(m.t==='done'){h.st='sent';render();setTimeout(()=>{if(XS===h)xfClose('s')},4000)}
  else if(m.t==='no'){h.st='declined';render()}
}
function xfDo(){
  const h=XS;if(!h||h.st!=='linked'||!h.conn||!h.conn.open)return;
  try{h.conn.send({t:'state',state:S,v:APP_V});h.st='sending'}catch(e){h.st='err';h.err='net'}render();
}
function xfCancel(){xfClose();go('settings')}
function xfSendView(){
  const h=XS;if(!h)return `<div class="top"><h1>Aktar</h1></div><button class="btn" onclick="go('settings')">Geri</button>`;
  const link=xfLink(h.code),head=`<div class="top"><h1>Başka cihaza aktar</h1></div>`,back=`<button class="btn sec" onclick="xfCancel()">Vazgeç</button>`;
  if(h.st==='err')return head+`<div class="card"><div class="gap">${bear('worried',64)}<div class="bubble">Bağlantı kurulamadı. İnternetin açık mı? Bazı okul ve iş ağları bu bağlantıyı engeller.</div></div></div><button class="btn" onclick="xfSend()">Tekrar dene</button>${back}`;
  if(h.st==='sent')return head+`<div class="card center">${bear('cheer',110)}<h2 class="mt">Aktarıldı</h2><p class="mut mt">Diğer cihaz yeniden açılıp ilerlemeni gösterecek.</p></div><button class="btn" onclick="xfCancel()">Tamam</button>`;
  if(h.st==='declined')return head+`<div class="card center">${bear('normal',96)}<p class="mut mt">Diğer cihaz aktarımı kabul etmedi. Hiçbir şey değişmedi.</p></div><button class="btn" onclick="xfSend()">Yeniden başla</button>${back}`;
  if(h.st==='sending')return head+`<div class="card center">${bear('reading',110)}<h2 class="mt">Gönderiliyor…</h2><p class="mut mt">Diğer cihazda onay vermesini bekle.</p></div>`;
  if(h.st==='linked')return head+`<div class="card center"><div class="gap" style="justify-content:center">${bear('proud',64)}<b>Diğer cihaz bağlandı</b></div><p class="mut mt">Gönderirsen ilerlemen (${S.xp} XP, ${(S.mocks||[]).length} deneme) diğer cihazdaki ilerlemenin yerine geçer. Karar orada onaylanır.</p></div><button class="btn" onclick="xfDo()">Gönder</button>${back}`;
  return head+`<div class="card center"><div class="qrbox">${rxQR(link)}</div><div class="code">${h.code}</div>
    <p class="sm mt">${h.ready?'Diğer cihazın kamerasıyla QR kodu okut.':'Bağlantı hazırlanıyor…'}</p>
    <p class="sm mt">QR çalışmazsa diğer cihazda Misha SAT’ı aç: Ayarlar’da “Başka cihazdan al” kutusuna yukarıdaki kodu yaz.</p>
    <button class="btn sec" onclick="rxCopy('${link}')">Bağlantıyı kopyala</button></div>${back}`;
}
/* ---- alan ---- */
function xfJoin(code){
  code=rxClean(code);
  if(code.length!==6){toast('Kod 6 karakter olmalı');return}
  if(!rxOk()){alert('Bu özellik için gereken bileşen yüklenemedi. Sayfayı yenile.');return}
  xfClose('r');
  const h=XR={code,sid:Math.random().toString(36).slice(2,10)+Date.now().toString(36),st:'conn',peer:null,conn:null,inc:null};
  go('xfrecv');
  let p;try{p=rxPeer()}catch(e){return xfFail(h,'net')}
  h.peer=p;
  p.on('open',()=>{
    if(XR!==h)return;
    const c=p.connect(RX_CFG.prefix+'x'+code,{reliable:true,serialization:'json'});h.conn=c;
    h.tm=setTimeout(()=>{if(XR===h&&h.st==='conn')xfFail(h,'nohost')},15000);
    c.on('open',()=>{if(XR!==h)return;clearTimeout(h.tm);h.st='wait';try{c.send({t:'hello',sid:h.sid,v:APP_V})}catch(e){}render()});
    c.on('data',m=>{
      if(XR!==h||!m||typeof m!=='object')return;
      if(m.t==='state'&&m.state&&typeof m.state==='object'&&'skills' in m.state&&'xp' in m.state){h.inc=m.state;h.st='review';render()}
      else if(m.t==='busy')xfFail(h,'busy');
    });
    c.on('close',()=>{if(XR===h&&(h.st==='wait'||h.st==='conn'))xfFail(h,'lost')});
    c.on('error',()=>{});
  });
  p.on('error',e=>{if(XR===h&&h.st!=='review')xfFail(h,e.type==='peer-unavailable'?'nohost':'net')});
}
function xfFail(h,why){if(XR!==h)return;clearTimeout(h.tm);h.st='err';h.err=why;render()}
function xfApply(){
  const h=XR;if(!h||h.st!=='review'||!h.inc)return;
  const inc=Object.assign({},h.inc);XF_KEEP.forEach(k=>{if(S[k]!==undefined)inc[k]=S[k]});
  try{
    localStorage.setItem(KEY+'_prev',localStorage.getItem(KEY)||'');
    localStorage.setItem(KEY,JSON.stringify(inc));
  }catch(e){alert('Kaydedilemedi. Tarayıcı depolaması dolu ya da kapalı olabilir.');return}
  try{h.conn.send({t:'done'})}catch(e){}
  h.st='done';render();setTimeout(()=>location.reload(),900);
}
function xfDecline(){const h=XR;if(!h)return;try{h.conn&&h.conn.send({t:'no'})}catch(e){}xfClose('r');go(S.placed?'settings':'onboard')}
const XF_ERR={nohost:'Bu kodlu bir aktarım bulunamadı. Kodu kontrol et ve diğer cihazdaki ekranın açık olduğundan emin ol.',net:'Bağlantı kurulamadı. İki cihazda da internet açık olmalı. Bazı okul ve iş ağları bu bağlantıyı engeller.',busy:'Bu aktarıma başka bir cihaz zaten bağlı.',lost:'Bağlantı koptu. Gönderen ekranı açık kalsın ve tekrar dene.'};
function xfSummary(o){
  const mk=(o.mocks||[]).length,ls=Object.keys(o.skills||{}).length;
  return `<div class="row"><span>Ad</span><b>${esc(o.name||'—')}</b></div><div class="row mt"><span>XP</span><b>${o.xp||0}</b></div><div class="row mt"><span>En uzun seri</span><b>${o.best||0}</b></div><div class="row mt"><span>Konu</span><b>${ls}</b></div><div class="row mt"><span>Deneme</span><b>${mk}</b></div>`;
}
function xfRecvView(){
  const h=XR,head=`<div class="top"><h1>Başka cihazdan al</h1></div>`;
  if(!h)return head+`<div class="card"><div class="gap">${bear('focus',64)}<div class="bubble">Diğer cihazda Ayarlar, “Başka cihaza aktar” bölümünü aç ve oradaki 6 karakterlik kodu yaz.</div></div>${xfJoinBox()}</div><button class="btn sec" onclick="go(S.placed?'settings':'onboard')">Geri</button>`;
  if(h.st==='err')return head+`<div class="card"><div class="gap">${bear('worried',64)}<div class="bubble">${XF_ERR[h.err]||XF_ERR.net}</div></div>${xfJoinBox()}</div><button class="btn sec" onclick="xfClose();go(S.placed?'settings':'onboard')">Geri</button>`;
  if(h.st==='done')return head+`<div class="card center">${bear('cheer',110)}<h2 class="mt">Aktarıldı</h2><p class="mut mt">Uygulama yeniden açılıyor…</p></div>`;
  if(h.st==='review')return head+`<div class="card"><div class="gap">${bear('reading',64)}<div class="bubble">Diğer cihazdan ilerleme geldi. Onaylarsan bu cihazdaki ilerlemenin yerine geçer.</div></div></div>
    <div class="card"><h3>Gelen</h3>${xfSummary(h.inc)}</div><div class="card"><h3>Bu cihazda şu an</h3>${xfSummary(S)}</div>
    <button class="btn" onclick="xfApply()">Gelen ilerlemeyi kullan</button><button class="btn sec" onclick="xfDecline()">Vazgeç</button><p class="sm">Eski ilerleme bu cihazda “yedek” olarak saklanır, dilersen Ayarlar’dan geri alınabilir.</p>`;
  return head+`<div class="card center">${bear('focus',96)}<h2 class="mt">${h.st==='wait'?'Bağlandı, veri bekleniyor…':'Diğer cihaza bağlanıyor…'}</h2><div class="code mt">${h.code}</div></div><button class="btn sec" onclick="xfDecline()">Vazgeç</button>`;
}
function xfJoinBox(){
  return `<input id="xjc" type="text" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Kod (örn. 7K3F9Q)" style="text-transform:uppercase;letter-spacing:.2em;text-align:center" onkeydown="if(event.key==='Enter')xfJoin(this.value)"><button class="btn" onclick="xfJoin($('#xjc').value)">Bağlan</button>`;
}
// Ayarlar'daki kart
function transferCard(){
  return `<div class="card"><h3>Başka cihaza aktar</h3><p class="sm mt">İlerlemeni bilgisayardan telefona ya da tersine taşı. Bir cihazda “QR kodu göster”e bas, diğerinde kodu okut. Dosya indirmene gerek yok.</p>
  <button class="btn" onclick="xfSend()">QR kodu göster</button><p class="sm mt">Başka cihazdan almak için gönderen ekrandaki kodu yaz:</p>${xfJoinBox()}${localStorage.getItem(KEY+'_prev')?`<button class="btn sec" onclick="xfUndo()">Son aktarımı geri al</button>`:''}</div>`;
}
function xfUndo(){
  const p=localStorage.getItem(KEY+'_prev');if(!p)return;
  if(!confirm('Son aktarımdan önceki ilerleme geri yüklensin mi?'))return;
  localStorage.setItem(KEY,p);localStorage.removeItem(KEY+'_prev');location.reload();
}
