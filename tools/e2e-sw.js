// Mobil uzaktan güncelleme mantığının (sw.js) testi: sahte önbellek ve ağ ile.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const errs=[],chk=(n,c)=>{if(!c)errs.push(n)};
// 0) çevrimdışı önbellek listesi index.html ile uyumlu mu?
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw0=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const listed=[...sw0.matchAll(/'((?:data|js|vendor)\/[^']+)'/g)].map(m=>m[1]);
[...html.matchAll(/src="((?:data|js|vendor)\/[^"]+)"/g)].map(m=>m[1]).forEach(f=>{if(!listed.includes(f))errs.push('sw.js FILES içinde yok: '+f)});
// 1) sahte ortam
const BASE='https://bartuarica57.github.io/MishaSAT/',SCOPE='https://localhost/';
const stores={};let remote,local,net,msgs=[],handlers={};
const k=r=>(typeof r==='string'?r:r.url).split('?')[0];
const mk=n=>({async match(r){return stores[n]&&stores[n][k(r)]?stores[n][k(r)].clone():undefined},async put(r,res){stores[n][k(r)]=res}});
global.caches={async open(n){stores[n]=stores[n]||{};return mk(n)},async keys(){return Object.keys(stores)},async delete(n){const h=n in stores;delete stores[n];return h}};
global.fetch=async(u)=>{u=String(u&&u.url||u);
  if(u.startsWith('build.json'))return new Response(JSON.stringify(local));
  if(u.startsWith(BASE+'build.json')){if(!net)throw new Error('offline');return new Response(JSON.stringify(remote))}
  if(u.startsWith(BASE)){if(!net)throw new Error('offline');const f=k(u).slice(BASE.length);if(remote.broken===f)return new Response('x',{status:500});return new Response('REMOTE:'+f)}
  return new Response('BUNDLED:'+u)};
global.self={location:{href:SCOPE+'sw.js?native=1',origin:'https://localhost'},registration:{scope:SCOPE},clients:{matchAll:async()=>[{postMessage:m=>msgs.push(m)}],claim:async()=>{}},
  addEventListener:(t,f)=>{handlers[t]=f},skipWaiting(){}};
const src=sw0.replace("const NATIVE_SW=new URL(self.location.href).searchParams.get('native')==='1';","const NATIVE_SW=true;");
const m={exports:{}};new Function('module','self','caches','fetch','Response',src)(m,global.self,global.caches,global.fetch,Response);
const {otaCheck}=m.exports;
const route=async u=>{let out;handlers.fetch({request:{method:'GET',url:u},respondWith:p=>out=p});return out?await (await out).text():null};
(async()=>{
  net=true;local={b:100,v:'0.9.1',native:'aaa',files:[]};remote={b:200,v:'0.9.2',native:'aaa',files:['index.html','js/a.js','data/b.js']};
  chk('başlangıçta APK dosyası',await route(SCOPE+'js/a.js')==='BUNDLED:'+SCOPE+'js/a.js');
  chk('yeni sürüm indirildi',await otaCheck()==='updated');
  chk('istemciye haber verildi',msgs.some(x=>x.t==='ota'&&x.v==='0.9.2'));
  chk('güncel dosya sunuluyor',await route(SCOPE+'js/a.js?x=1')==='REMOTE:js/a.js');
  chk('kök adres index.html',await route(SCOPE)==='REMOTE:index.html');
  chk('listede olmayan dosya APK\'dan',(await route(SCOPE+'img/z.png')).startsWith('BUNDLED:'));
  chk('aynı sürüm tekrar indirilmedi',await otaCheck()==='have');
  // çevrimdışı: eski güncelleme çalışmaya devam eder
  net=false;chk('çevrimdışı kontrol sessiz',await otaCheck()==='offline');chk('çevrimdışı güncel dosya',await route(SCOPE+'data/b.js')==='REMOTE:data/b.js');
  // yarım iniş: hiçbir şey değişmez
  net=true;remote={b:300,v:'0.9.3',native:'aaa',files:['index.html','js/a.js'],broken:'js/a.js'};
  chk('yarım iniş reddedildi',await otaCheck()==='partial');chk('yarım inişte eski sürüm kaldı',await route(SCOPE+'js/a.js')==='REMOTE:js/a.js'&&!stores['ota-300']);
  // eklentiler değişti: APK gerekir
  msgs=[];remote={b:400,v:'1.0.0',native:'bbb',files:['index.html']};
  chk('eklenti uyumsuzluğu',await otaCheck()==='apk'&&msgs.some(x=>x.t==='apk-needed'));chk('uyumsuz sürüm uygulanmadı',await route(SCOPE+'js/a.js')==='REMOTE:js/a.js');
  // yeni APK kuruldu (içindeki sürüm daha yeni): eski güncelleme silinir
  local={b:500,v:'1.0.0',native:'bbb',files:[]};remote={b:400,v:'1.0.0',native:'bbb',files:['index.html']};
  chk('APK daha yeni',await otaCheck()==='current');chk('eski güncelleme silindi',!Object.keys(stores).some(n=>n.startsWith('ota-')&&n!=='ota-meta'));
  chk('APK dosyasına dönüldü',await route(SCOPE+'js/a.js')==='BUNDLED:'+SCOPE+'js/a.js');
  // bozuk uzak dosya
  remote={b:'x'};chk('bozuk build.json',await otaCheck()==='bad');
  console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.join('\n'):'HATA YOK (uzaktan güncelleme)');process.exit(errs.length?1:0);
})().catch(e=>{console.log('ÇÖKTÜ',e.stack);process.exit(1)});
