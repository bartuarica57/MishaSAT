// Deneme bilgisayarda çözülür, telefon eş cihazdır: sahte PeerJS ile ikisi aynı süreçte konuşur (eşleşme, sınav araçları, kopma, sonuç, iptal, telefon kapısı).
// Kapsam: eşleşme, 4 modül, yanlış/doğru puanlama, bağlantı kopması ve yeniden bağlanma, sonuç, ikinci cihaz reddi.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/src="((?:data|js|vendor)\/[^"]+)"/g)].map(m=>m[1]).filter(f=>f!=='vendor/peerjs.min.js');
const head=`global.window=global;
const el=()=>({innerHTML:'',classList:{add(){},remove(){},toggle(){}},offsetWidth:0,style:{},dataset:{},addEventListener(){},appendChild(){},remove(){},value:'x',textContent:'',disabled:false,setAttribute(){},focus(){},select(){}});
const APP=el();
global.document={querySelector:s=>s==='#app'?APP:el(),getElementById:()=>el(),addEventListener(){},createElement:el,body:el(),documentElement:el()};
global.navigator={};global.location={protocol:'file:'};global.scrollTo=()=>{};global.requestAnimationFrame=()=>{};
const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.alert=()=>{};global.confirm=()=>true;
const reg={};
class FC{constructor(){this.h={};this.open=false}on(e,f){(this.h[e]=this.h[e]||[]).push(f)}emit(e,...a){(this.h[e]||[]).forEach(f=>f(...a))}
 send(m){const o=this.o,s=JSON.stringify(m);setTimeout(()=>o.open&&o.emit('data',JSON.parse(s)),0)}
 close(){if(!this.open)return;this.open=false;this.o.open=false;setTimeout(()=>{this.emit('close');this.o.emit('close')},0)}}
class Peer{constructor(id){this.id=id||'anon'+Math.random();this.h={};reg[this.id]=this;setTimeout(()=>this.emit('open',this.id),0)}
 on(e,f){(this.h[e]=this.h[e]||[]).push(f)}emit(e,...a){(this.h[e]||[]).forEach(f=>f(...a))}
 connect(id){const t=reg[id],a=new FC(),b=new FC();a.o=b;b.o=a;
  setTimeout(()=>{if(!t||t.destroyed){this.emit('error',{type:'peer-unavailable'});return}t.emit('connection',b);a.open=b.open=true;a.emit('open');b.emit('open')},0);return a}
 destroy(){this.destroyed=true;delete reg[this.id]}reconnect(){}}
global.Peer=Peer;
`;
const body=String.raw`
(async()=>{
const errs=[],wait=ms=>new Promise(r=>setTimeout(r,Math.max(ms,300)));
const chk=(n,c)=>{if(!c)errs.push(n)};
const safe=(n,fn)=>{try{const h=fn();if(typeof h==='string'&&(h.includes('undefined')||h.includes('NaN')))errs.push(n+': undefined/NaN');return h}catch(e){errs.push(n+': '+e.stack.split('\n').slice(0,3).join(' | '))}};
S.grade=11;S.name='Ali';S.uni=Object.keys(UNI)[0];S.goal=50;S.placed=true;S.queue=SKILLS.map(s=>s.id);S.mockSize='mini';
const mocks0=S.mocks.length;
// --- eşleşme (PC = sınav cihazı, telefon = eş cihaz)
rxHostOpen();await wait(20);
chk('host kodu',/^[2-9A-HJ-NP-Z]{6}$/.test(RH.code));safe('rhost açık',()=>rhost());chk('qr üretildi',rxQR(rxLink(RH.code)).startsWith('<svg'));
const phone=RC;rxJoin(RH.code.toLowerCase());await wait(20);
chk('telefon lobide',RC.st==='lobby');chk('host hazır',RH.st==='ready'&&RH.linked);
safe('telefon lobi',()=>rexamView());safe('rhost bağlı',()=>rhost());
const saveRC=RC;RC=null;rxJoin(RH.code);await wait(20);chk('ikinci cihaz reddedildi',RC.st==='err'&&RC.err==='busy');safe('rjoin hata',()=>rjoinView());RC.peer.destroy();RC=saveRC;
// --- deneme bilgisayarda çözülür
rxHostStart();await wait(20);
chk('sınav bu cihazda hazır',EX&&EX.st==='ready'&&view==='exam');safe('modül hazır',()=>examView());
chk('telefon hazır durumunu gördü',RC.st==='live'&&RC.live.ph==='ready'&&RC.live.mi===0);safe('telefon canlı',()=>rexamView());
const sizes=MOCK_PLANS.mini.length;
for(let mi=0;mi<sizes;mi++){
  chk('modül '+mi+' hazır',EX&&EX.st==='ready'&&EX.mi===mi);
  exStart();await wait(20);
  chk('modül '+mi+' çalışıyor',EX.st==='run'&&RC.live.ph==='run'&&RC.live.mi===mi);
  const L=EX.qs;
  for(let i=0;i<L.length;i++){
    const q=L[i],e=EX;
    safe('soru '+mi+'.'+i,()=>examView());
    const good=!(mi===0&&i<3);
    if(q.t==='fill')exFill({value:good?String(q.ans[0]):'99999'});
    else exSel(e.opts[e.i].findIndex(o=>good?o.i===q.a:o.i!==q.a));
    if(mi===0&&i===0){
      exFlag();chk('işaretlendi',e.flag[0]===true);safe('işaretli soru',()=>examView());
      if(q.t!=='fill'){const k=e.opts[0].findIndex(o=>o.i!==e.ans[0]);exStrike(k);chk('şık elendi',e.strike[0][e.opts[0][k].i]===true);safe('elenmiş şık',()=>examView())}
      exNext();exPrev();chk('geri dönüldü',e.i===0&&e.ans[0]!==null);exReview();safe('gözden geçir',()=>examView());chk('gözden geçir açık',e.review===true);exGo(0);chk('numaraya gidildi',e.review===false&&e.i===0);
    }
    if(i<L.length-1)exNext();
    if(mi===1&&i===2){   // bağlantı kopması: sınav bilgisayarda sürer, telefon yeniden bağlanıp durumu alır
      RC.conn.close();await wait(30);
      chk('kopma algılandı',RC.lost===true&&RH.linked===false);safe('rhost kopuk',()=>rhost());safe('telefon kopuk',()=>rexamView());
      await wait(3800);
      chk('yeniden bağlandı',RC.lost===false&&RH.linked===true);
      chk('telefon güncel durumu aldı',RC.live&&RC.live.mi===1&&RC.live.i>=2);
    }
  }
  await wait(10);
  exNext();chk('son soruda gözden geçir açıldı',EX.review===true);safe('son gözden geçir',()=>examView());
  if(mi===1){   // eksik bırakınca onay istenir
    confirm=()=>false;EX.ans[0]=null;exFinish();chk('boş cevapta onay reddedilince bitmedi',EX&&EX.st==='run');confirm=()=>true;EX.ans[0]=EX.qs[0].t==='fill'?String(EX.qs[0].ans[0]):EX.qs[0].a;
  }
  exFinish();await wait(30);
  if(mi<sizes-1)chk('sonraki modül hazır',EX&&EX.st==='ready'&&EX.mi===mi+1&&RC.live.ph==='ready');
}
await wait(50);
chk('telefonda sonuç',RC.st==='res'&&RC.res&&RC.res.mods.length===sizes);
chk('PC sonucu açtı',view==='mockres'&&RH.st==='done');
chk('PC kaydı',S.mocks.length===mocks0+1);
chk('ilk modül 3 yanlış',RC.res.mods[0].ok===RC.res.mods[0].n-3);
chk('zor mod seçildi',RC.res.mods.some(m=>m.mode==='hard'||m.mode==='easy'));
chk('yanlışlar telefona geldi',RC.res.miss.length===3);
chk('toplam iki cihazda aynı',JSON.stringify(RC.res.tot)===JSON.stringify(S.mocks[S.mocks.length-1].total));
safe('telefon sonuç',()=>rexamView());safe('mockres',()=>mockres());
const nm=S.mocks.length;rxImport();chk('telefona içe aktarma',S.mocks.length===nm+1&&RC.imported);
rxEnd();chk('telefon kapandı',RC===null);rxHostClose();
// --- deneme sonrası inceleme, puan eğrisi, sınav günü kartı
const rv=safe('inceleme',()=>mockReview());chk('inceleme yanlışları gösterir',rv.includes('Senin cevabın')&&(rv.match(/<details/g)||[]).length===3);
chk('verilen cevaplar saklandı',MK.mods.every(m=>Array.isArray(m.given)));
S.mocks.push({date:'2026-01-01',total:[1100,1180],RW:560,M:570,size:'mini'},{date:'2026-01-08',total:[1200,1280],RW:600,M:640,size:'mini'});
const tr=safe('puan eğrisi',()=>scoreTrend());chk('puan eğrisi çizildi',tr.includes('<polyline')&&!tr.includes('NaN'));
safe('sınav günü kartı',()=>examCard());S.chk={bb:true};chk('liste sayacı',examCard().includes('1 / 6'));
safe('profil',()=>profile());safe('deneme menüsü PC',()=>mockMenu());

// --- iptal telefona ulaşır
rxHostOpen();await wait(10);rxJoin(RH.code);await wait(20);rxHostStart();await wait(20);exStart();await wait(20);exQuit();await wait(30);
chk('iptal telefona ulaştı',RC.st==='cancel');safe('iptal ekranı',()=>rexamView());chk('PC deneme bitti',MK===null&&EX===null);rxEnd();
// --- geçersiz kod
rxJoin('ABC');chk('kısa kod reddedildi',RC===null);rxJoin('ZZZZZZ');await wait(30);chk('olmayan kod',RC.st==='err'&&RC.err==='nohost');rxClientClose();
// --- telefon denemeyi çözemez, bilgisayara yönlendirilir
window.matchMedia=()=>({matches:true});global.screen={width:400,height:800};
chk('telefon algılandı',isPhone()===true);safe('telefon deneme menüsü',()=>mockMenu());chk('menüde başlat düğmesi yok',!mockMenu().includes('startMock()'));
go('home');startMock();chk('telefonda deneme başlamadı',MK===null&&view==='mock');
chk('bağlantı',(rxBase()+'#m').endsWith('#m'));
window.matchMedia=()=>({matches:false});global.screen={width:1400,height:900};chk('bilgisayar algılandı',isPhone()===false);safe('PC deneme menüsü',()=>mockMenu());chk('PC menüsünde başlat düğmesi var',mockMenu().includes('startMock()'));
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK (uzaktan deneme)');
process.exit(errs.length?1:0);
})().catch(e=>{console.log('ÇÖKTÜ',e.stack);process.exit(1)});
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
