// Maskot repliklerinin testi: üç dilde yer tutucular, kalan Türkçe, eski şakalar ve üniversiteye özel satırlar.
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
(()=>{
const errs=[];let n=0;
const known=/Desmos|Bluebook|MIT|SAT|XP|Harvard|Yale|Stanford|Princeton|Caltech|Columbia|Cornell|Brown|Ali/g;
['tr','en','ru'].forEach(L=>{
  S.lang=L;S.name='Ali';S.uni=Object.keys(UNI)[0];S.dream='MIT';S.tone=1;
  for(const who of ['M','P'])for(const key of ['good','combo','bad','badrep','perfect','okay','poor','risk','late','done','idle','lost','comeback','due','rem','place','mock','prime']){
    for(let i=0;i<60;i++){
      const t=jk(who,key,{combo:5,skill:'X',streak:7,h:23,xp:120,days:4,due:3});
      if(t==null)continue;n++;
      if(/\{[a-z]+\}|undefined|NaN/.test(t))errs.push(L+' '+who+'.'+key+': '+t);
      if(L!=='tr'&&/[çğıöşüÇĞİÖŞÜ]/.test(t))errs.push(L+' Türkçe kaldı '+who+'.'+key+': '+t);
      if(L==='ru'&&/[A-Za-z]{4,}/.test(t.replace(known,'')))errs.push('ru Latin: '+t);
      if(/matru|uşanka|semaver|Sibirya|Moskova|babuş/i.test(t))errs.push('eski şaka: '+t);
    }
  }
  Object.keys(JOKES.by).forEach(u=>{S.uni=u;let hit=0;const want=L==='tr'?JOKES.by[u]:JOKES_BY_L[L][u];for(let i=0;i<300&&!hit;i++){if(jk('M','idle')===want)hit=1}if(!hit)errs.push(L+' by.'+u+' hiç çıkmadı')});
});
if(n<500)errs.push('çok az replik üretildi: '+n);
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK (replikler, '+n+' örnek)');
process.exit(errs.length?1:0);
})();
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
