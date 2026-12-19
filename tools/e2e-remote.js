// "Telefonda çöz" özelliğinin protokol testi: sahte PeerJS ile ev sahibi ve telefon aynı süreçte konuşur.
// Kapsam: eşleşme, 4 modül, yanlış/doğru puanlama, bağlantı kopması ve yeniden bağlanma, sonuç, ikinci cihaz reddi.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/src="((?:data|js|vendor)\/[^"]+)"/g)].map(m=>m[1]).filter(f=>f!=='vendor/peerjs.min.js');
const head=`global.window=global;
const el=()=>({innerHTML:'',classList:{add(){},remove(){},toggle(){}},offsetWidth:0,style:{},dataset:{},addEventListener(){},appendChild(){},remove(){},value:'x',textContent:'',disabled:false,setAttribute(){}});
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
const safe=(n,fn)=>{try{const h=fn();if(typeof h==='string'&&(h.includes('undefined')||h.includes('NaN')))errs.push(n+': undefined/NaN');return h}catch(e){errs.push(n+': '+e.stack.split('\n').slice(0,3).join(' | '));return ''}};
S.grade=11;S.name='Ali';S.uni=Object.keys(UNI)[0];S.goal=50;S.placed=true;S.queue=SKILLS.map(s=>s.id);S.mockSize='mini';
const mocks0=S.mocks.length;
rxHostOpen();await wait(20);
chk('host kodu',/^[2-9A-HJ-NP-Z]{6}$/.test(RH.code));
safe('rhost açık',()=>rhost());chk('qr üretildi',rxQR(rxLink(RH.code)).startsWith('<svg'));
rxJoin(RH.code.toLowerCase());await wait(20);
chk('telefon lobide',RC.st==='lobby');chk('host hazır',RH.st==='ready'&&RH.linked);
safe('rexam lobi',()=>rexamView());safe('rhost hazır',()=>rhost());
// ikinci cihaz reddedilmeli
const saveRC=RC;RC=null;rxJoin(RH.code);await wait(20);chk('ikinci cihaz reddedildi',RC.st==='err'&&RC.err==='busy');safe('rjoin hata',()=>rjoinView());RC.peer.destroy();RC=saveRC;
rxHostStart();await wait(20);
chk('modül 1 telefona geldi',RC.st==='ready'&&RC.next.mi===0&&RC.next.qs.length>0);
chk('soru anahtarı sızmadı',RC.next.qs.every(q=>q.a===undefined&&q.e===undefined&&q.ans===undefined));
safe('rexam hazır',()=>rexamView());safe('rhost bekliyor',()=>rhost());
const sizes=MOCK_PLANS.mini.length;
for(let mi=0;mi<sizes;mi++){
  chk('modül '+mi+' hazır',RC.st==='ready'&&RC.next.mi===mi);
  rxClientStart();await wait(10);
  chk('modül '+mi+' çalışıyor',RC.st==='run'&&RH.prog&&RH.prog.mi===mi);
  const L=MK.mods[mi].list;
  for(let i=0;i<L.length;i++){
    const q=L[i],e=RC.ex;
    safe('soru '+mi+'.'+i,()=>rexamView());
    const good=!(mi===0&&i<3);   // ilk modülde 3 yanlış
    if(q.t==='fill'){e.val=good?String(q.ans[0]):'99999'}
    else e.pick=e.opts[e.i].findIndex(o=>good?o.i===q.a:o.i!==q.a);
    if(e.pick===undefined)e.pick=null;
    if(q.t!=='fill'&&e.opts[e.i]==null)errs.push('seçenekler yok');
    rxNext();
    if(mi===1&&i===2){   // bağlantı kopması: sınav telefonda sürmeli, yeniden bağlanınca devam
      RC.conn.close();await wait(30);
      chk('kopma algılandı',RC.lost===true&&RH.linked===false);
      safe('rhost kopuk',()=>rhost());safe('rexam kopuk',()=>rexamView());
      await wait(3800);
      chk('yeniden bağlandı',RC.lost===false&&RH.linked===true);
    }
  }
  await wait(30);
  if(mi<sizes-1)chk('host sonraki modülü gönderdi',RC.st==='ready'&&RC.next.mi===mi+1);
}
await wait(30);
chk('telefonda sonuç',RC.st==='res'&&RC.res&&RC.res.mods.length===sizes);
chk('host bitti',RH.st==='done'&&view==='mockres');
chk('host kaydı',S.mocks.length===mocks0+1);
chk('ilk modül 3 yanlış',RC.res.mods[0].ok===RC.res.mods[0].n-3);
chk('sonraki modüller hepsi doğru',RC.res.mods.slice(1).every(m=>m.ok===m.n));
chk('zor mod seçildi',RC.res.mods.some(m=>m.mode==='hard'||m.mode==='easy'));
chk('yanlışlar telefona geldi',RC.res.miss.length===3);
chk('toplam iki cihazda aynı',JSON.stringify(RC.res.tot)===JSON.stringify(S.mocks[S.mocks.length-1].total));
safe('rres',()=>rexamView());safe('mockres',()=>mockres());
const nm=S.mocks.length;rxImport();chk('telefona içe aktarma',S.mocks.length===nm+1&&RC.imported);
// iptal
rxEnd();chk('telefon kapandı',RC===null);rxHostClose();
rxHostOpen();await wait(10);rxJoin(RH.code);await wait(20);rxHostStart();await wait(20);rxHostCancel();await wait(20);
chk('iptal telefona ulaştı',RC.st==='cancel');safe('iptal ekranı',()=>rexamView());rxEnd();
// geçersiz kod
rxJoin('ABC');chk('kısa kod reddedildi',RC===null);rxJoin('ZZZZZZ');await wait(30);chk('olmayan kod',RC.st==='err'&&RC.err==='nohost');
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK (uzaktan deneme)');
process.exit(errs.length?1:0);
})().catch(e=>{console.log('ÇÖKTÜ',e.stack);process.exit(1)});
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
