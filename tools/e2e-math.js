// Matematik gösterimi testi: kesir, üs, kök, × ÷ − sembolleri doğru çıkıyor mu; düz metin bozulmuyor mu; tüm üretilen sorular temiz mi.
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
(()=>{
const errs=[],chk=(n,c)=>{if(!c)errs.push(n)};
const T=(s,has,not)=>{const o=mth(s);(has||[]).forEach(h=>chk(JSON.stringify(s)+' içermeli: '+h,o.includes(h)));(not||[]).forEach(h=>chk(JSON.stringify(s)+' içermemeli: '+h,!o.includes(h)));return o};
T('What is 2/6 + 3/6?',['<span class="fr"><span class="n">2</span><span class="d">6</span></span>']);
T('If 2^(x + 3) = 64',['2<sup>x + 3</sup>'],['^']);
T('(x+1)/(x−3) = 2',['<span class="n">x+1</span><span class="d">x−3</span>']);
T('8 · 3 − 4',['8 × 3 − 4'],['·']);
T('4 * 7',['4 × 7'],['*']);
T('4² and 2⁶',['4<sup>2</sup>','2<sup>6</sup>']);
T('12 / 4 = 3',['12 ÷ 4']);
T('sqrt(25) and √16',['<span class="rad">√<span class="rb">25</span></span>','<span class="rb">16</span>'],['sqrt']);
T('x <= 3, y >= 2',['x ≤ 3','y ≥ 2'],['&lt;=','&gt;=']);
T('2 pi r',['2 π r'],['pi']);
T('and/or km/h w/o 24/7',['and/or','km/h','w/o']);
T('Dates 9/11/2001 and 10/12/13',['9/11/2001'],['class="fr"']);
T('The author uses a metaphor and the speaker’s tone shifts.',[],['class="fr"','<sup>','×','π']);
const w=wrap('What is the value of 3/4 + x^2?');chk('wrap kelime+kesir',w.includes('data-w="value"')&&w.includes('class="fr"')&&w.includes('<sup>2</sup>')&&!w.includes('\uE000'));
chk('dmShow',dmShow('y=x^2-6x+5')==='y = x<sup>2</sup> − 6x + 5');chk('dmShow alt indis',dmShow('y1~mx1+b').includes('y<sub>1</sub>'));
DESMOS.forEach(d=>d.type.forEach(t=>{const o=dmShow(t);chk('Desmos '+d.id+' '+t,!/\uE000|undefined/.test(o)&&!o.includes('^'))}));
let n=0,fr=0,rw=0;
for(const t of TPL_ALL){
  for(let i=0;i<5;i++){let q;try{q=TPL_RUN(t)}catch(e){continue}
    n++;const parts=[q.q,q.p||'',...q.o,q.e,...(q.w||[])];
    for(const p of parts){
      const o=mth(p),o2=wrap(p);
      if(/\uE000|\uE001|undefined|NaN/.test(o+o2))chk('bozuk çıktı: '+p.slice(0,60),false);
      if(/\^|sqrt|\d\s?\*\s?\d/.test(o))chk('ASCII işaret kaldı: '+p.slice(0,60)+' → '+o.slice(0,80),false);
      if(/<span class="fr">/.test(o))fr++;
    }
    if(t.c==='RW'||/^r/.test(t.s||'')){if(/<span class="fr">/.test(mth(q.q+' '+q.o.join(' '))))rw++}
  }
}
chk('çok az soru tarandı',n>1500);chk('hiç kesir üretilmedi',fr>100);chk('okuma sorularında kesir üretilmemeli',rw===0);
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK (matematik gösterimi, '+n+' soru, '+fr+' kesir)');
process.exit(errs.length?1:0);
})();
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
