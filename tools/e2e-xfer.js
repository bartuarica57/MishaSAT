// "Başka cihaza aktar" testi: sahte PeerJS ile gönderen ve alan aynı süreçte konuşur.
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
const safe=(n,fn)=>{try{const h=fn();if(typeof h==='string'&&(h.includes('undefined')||h.includes('NaN')))errs.push(n+': undefined/NaN');return h}catch(e){errs.push(n+': '+e.stack.split('\n').slice(0,3).join(' | '))}};
let reloaded=0;location.reload=()=>{reloaded++};
S.name='Ali';S.xp=777;S.best=12;S.placed=true;S.lang='tr';
xfSend();await wait(20);
chk('kod',/^[2-9A-HJ-NP-Z]{6}$/.test(XS.code));safe('gönderen açık',()=>xfSendView());chk('qr',rxQR(xfLink(XS.code)).startsWith('<svg'));
const code=XS.code;
xfJoin(code.toLowerCase());await wait(20);
chk('gönderen bağlandı',XS&&XS.st==='linked');chk('alıcı bekliyor',XR&&XR.st==='wait');
safe('gönderen bağlı',()=>xfSendView());safe('alıcı bekliyor',()=>xfRecvView());
chk('veri kullanıcı basmadan gitmedi',XR.inc===null);
const keepXR=XR;XR=null;xfJoin(code);await wait(20);chk('ikinci cihaz reddedildi',XR&&XR.st==='err'&&XR.err==='busy');safe('hata',()=>xfRecvView());try{XR.peer.destroy()}catch(e){}XR=keepXR;
xfDo();await wait(20);
chk('veri alıcıya geldi',XR.st==='review'&&XR.inc&&XR.inc.xp===777);safe('inceleme',()=>xfRecvView());
S.lang='ru';S.theme='dark';S.xp=1;   // alan cihazın kendi durumu
xfApply();await wait(20);
const st=JSON.parse(localStorage.getItem(KEY));
chk('veri yazıldı',st.xp===777&&st.name==='Ali');chk('kendi dil ve tema ayarı korundu',st.lang==='ru'&&st.theme==='dark');
chk('eski veri yedeklendi',localStorage.getItem(KEY+'_prev')!==null);
await new Promise(r=>setTimeout(r,1300));chk('yeniden yükleme çağrıldı',reloaded===1);
chk('gönderen tamamlandı',XS&&XS.st==='sent');safe('gönderildi',()=>xfSendView());
safe('kart',()=>transferCard());
xfClose();xfSend();await wait(20);xfJoin(XS.code);await wait(20);xfDo();await wait(20);const w=localStorage.getItem(KEY);xfDecline();await wait(20);
chk('vazgeçince veri değişmedi',localStorage.getItem(KEY)===w);
xfJoin('ZZZZZZ');await wait(30);chk('olmayan kod',XR.st==='err'&&XR.err==='nohost');
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK (aktarım)');
process.exit(errs.length?1:0);
})().catch(e=>{console.log('ÇÖKTÜ',e.stack);process.exit(1)});
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
