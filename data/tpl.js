// Şablon motoru. Bir "kalıp" (pattern) kısa bir nesneyle tanımlanır, sayılar ve konular rastgele değişir.
//
// T({
//   s:'m-lin1', d:1,                      // beceri ve zorluk (1 kolay, 2 orta, 3 zor)
//   q:'If {*a}x{+b} = {c}, what is x?',   // soru metni
//   v:{a:'2..9', x:'-6..12', b:'-9..9!0', c:'a*x+b'},   // değişkenler (aşağıya bak)
//   ok:'a!=b',                            // isteğe bağlı: şart (yanlışsa yeniden dener)
//   a:'x',                                // doğru cevap (ifade)
//   w:[['x+1','Neden yanlış (Türkçe)'], ['(c+b)/a','...'], ...],  // çeldiriciler [ifade, neden]
//   e:'Açıklama. {=c-b} ÷ {a} = {x}',     // açıklama
// });
//
// Değişken tanımları:  'lo..hi' tam sayı | 'lo..hi!0' sıfır hariç | [liste] → listeden BİRİ seçilir | '$havuz' (POOL'dan) | 'ifade' (önceki değişkenlerden)
//   Sabit bir liste/dizi gerekiyorsa ifade olarak yaz: tn:"['a','b','c']" (düz dizi yazarsan motor ondan rastgele bir öğe seçer)
// Metinde:  {a} değer | {=ifade} hesap | {+b} " + 5" ya da " − 5" | {&b} aynısı ama katsayı 1 ise " + x" (1 yazılmaz) | {*a} katsayı (1 → boş, -1 → −) | {@b} negatifse (−3)
// İfadelerde: abs sqrt floor ceil round max min pow PI gcd lcm fr(n,d) r1 r2 pick(liste) rnd(a,b) isInt
// Cevap sayı ya da metin olabilir. Sayılar otomatik biçimlenir (tam sayı, en çok 3 ondalık).
(function(){
const {R,P,mc}=window.GU;
window.TPL={};window.TPL_ALL=[];
const POOL_PUBLIC={};window.TPOOL=POOL_PUBLIC;
const LEG={};

/* ---------- tohumlu rastgele (aynı tohum = aynı soru) ---------- */
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function withSeed(seed,fn){const old=Math.random;Math.random=mulberry(seed);try{return fn()}finally{Math.random=old}}
window.GUS={withSeed,mulberry};

/* ---------- havuzlar ve yardımcılar ---------- */
const POOL=window.TPOOL;Object.assign(POOL,{
  name:['Maya','Leo','Priya','Omar','Elena','Jamal','Mei','Diego'],
  name2:['Sam','Noah','Ana','Zara','Kenji','Lucia','Amir','Nora'],
  shop:['bookstore','bakery','hardware store','garden center','music shop','sporting goods store'],
  thing:['notebooks','pens','markers','folders','stickers','calculators'],
  food:['muffins','sandwiches','cookies','bagels','smoothies','salads'],
  vehicle:['car','bus','train','bike','boat','truck'],
  place:['museum','library','aquarium','stadium','science center','art gallery'],
  unit:['feet','meters','inches','centimeters'],
  fruit:['apples','oranges','pears','peaches','plums','mangoes'],
  job:['tutor','lifeguard','gardener','barista','mechanic','photographer'],
  sub:['biology','chemistry','history','physics','geography','economics']
});
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const H={
  abs:Math.abs,sqrt:Math.sqrt,floor:Math.floor,ceil:Math.ceil,round:Math.round,max:Math.max,min:Math.min,pow:Math.pow,PI:Math.PI,
  gcd,lcm:(a,b)=>Math.abs(a*b)/gcd(a,b),
  fr:(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d},
  r1:x=>Math.round(x*10)/10,r2:x=>Math.round(x*100)/100,isInt:Number.isInteger,
  pick:a=>P(a),rnd:(a,b)=>R(a,b),
  // lin(2,-3) → "2x − 3", lin(1,0) → "x", lin(-1,5) → "−x + 5"
  lin:(a,b,v)=>{v=v||'x';const m='−';let t=a===0?'':(a===1?v:a===-1?m+v:(a<0?m+Math.abs(a):a)+v);
    if(b===0||b==null)return t||'0';
    return t?(t+(b<0?' '+m+' ':' + ')+Math.abs(b)):(b<0?m+Math.abs(b):String(b))},
  sp:n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).replace('-','⁻'),
  nm:x=>String(x).replace('-','−'),
  sgn:v=>v<0?'− '+(-v):'+ '+v,
  qd:(b,c)=>{const m='−';return 'x²'+(b===0?'':(b<0?' '+m+' ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x')+(c===0?'':(c<0?' '+m+' ':' + ')+Math.abs(c))+' = 0'},
  rad:d=>{const g=gcd(d,180),n=d/g,m=180/g;return (n===1?'':n)+'π'+(m===1?'':'/'+m)},
  pt:(x,y)=>'('+String(x).replace('-','−')+', '+String(y).replace('-','−')+')'
};
const HN=Object.keys(H),HV=HN.map(k=>H[k]);
const cache=new Map();
function ev(expr,sc){
  const names=Object.keys(sc),key=names.join(',')+'|'+expr;
  let f=cache.get(key);
  if(!f){f=new Function(...HN,...names,'return ('+expr+')');cache.set(key,f)}
  return f(...HV,...names.map(n=>sc[n]));
}
const MIN='−';
function fmt(x){
  if(typeof x==='string')return x.replace(/^-(?=\d)/,MIN);
  if(typeof x!=='number'||!isFinite(x))throw new Error('değer geçersiz');
  if(Number.isInteger(x))return String(x).replace('-',MIN);
  const r=Math.round(x*1000)/1000;if(Math.abs(r-x)>1e-9)throw new Error('çok ondalık');
  return String(r).replace('-',MIN);
}
function fill(str,sc){
  return str.replace(/\{([^{}]+)\}/g,(m,e)=>{
    e=e.trim();const c=e[0];
    if(c==='=')return fmt(ev(e.slice(1),sc));
    if(c==='+'){const v=ev(e.slice(1),sc);return v<0?' '+MIN+' '+fmt(-v):' + '+fmt(v)}
    if(c==='&'){const v=ev(e.slice(1),sc),a=Math.abs(v);return (v<0?' '+MIN+' ':' + ')+(a===1?'':fmt(a))}
    if(c==='*'){const v=ev(e.slice(1),sc);return v===1?'':v===-1?MIN:fmt(v)}
    if(c==='@'){const v=ev(e.slice(1),sc);return v<0?'('+fmt(v)+')':fmt(v)}
    return fmt(ev(e,sc));
  });
}
function roll(v){
  const sc={};
  for(const k of Object.keys(v)){
    const s=v[k];
    if(Array.isArray(s))sc[k]=P(s);
    else if(typeof s==='number')sc[k]=s;
    else if(s[0]==='$'){sc[k]=P(POOL[s.slice(1)])}
    else{
      const m=s.match(/^(-?\d+)\.\.(-?\d+)(!0)?$/);
      if(m){let x,g=0;do{x=R(+m[1],+m[2])}while(m[3]&&x===0&&g++<30);sc[k]=x}
      else sc[k]=ev(s,sc);
    }
  }
  return sc;
}
function runT(o){
  for(let tries=0;tries<60;tries++){
    try{
      const sc=roll(o.v||{});
      if(o.ok&&!ev(o.ok,sc))continue;
      const right=fmt(ev(o.a,sc)),ws=[],seen=new Set([right]);
      for(const [e,why] of (o.w||[])){
        let s;try{s=fmt(ev(e,sc))}catch(_){continue}
        if(seen.has(s)||s==='−0')continue;
        seen.add(s);ws.push([s,fill((window.trC||(x=>x))(why),sc)]);
      }
      if(ws.length<3)continue;
      const q=mc(fill(o.q,sc),right,ws,fill((window.trC||(x=>x))(o.e||''),sc));
      if(o.p)q.p=fill(o.p,sc);
      q.tp=o.id;return q;
    }catch(err){}
  }
  throw new Error('şablon üretilemedi: '+o.id);
}
function makeCombined(skill){
  return d=>{
    const all=window.TPL[skill]||[];
    let pool=all.filter(t=>t.d===d);
    if(!pool.length)pool=all.filter(t=>Math.abs(t.d-d)<=1);
    const legacy=LEG[skill]?[{leg:true}]:[];
    // eski üreteç 2 şablon ağırlığında; şablon sayısı arttıkça payı kendiliğinden düşer
    const bag=pool.concat(legacy,legacy);
    for(let i=0;i<24;i++){
      const pick=P(bag);
      try{
        let q;
        if(pick&&pick.leg){q=LEG[skill](d)}
        else{q=runT(pick)}
        q.skill=skill;q.d=d;q.id='g'+Math.random().toString(36).slice(2,9);
        return q;
      }catch(e){}
    }
    throw new Error('üretilemedi '+skill);
  };
}
window.T=function(o){
  if(!o.s||!o.q||o.a==null)throw new Error('şablon eksik: '+JSON.stringify(o).slice(0,80));
  o.d=o.d||1;
  const list=window.TPL[o.s]=window.TPL[o.s]||[];
  o.id=o.s+'#'+(list.length+1);
  list.push(o);window.TPL_ALL.push(o);
  if(!(o.s in LEG)){LEG[o.s]=window.GEN[o.s]||null;window.GEN[o.s]=makeCombined(o.s)}
};
window.TPL_RUN=runT;

/* ---------- sabit kimlikli üretim: aynı kimlik her zaman aynı soruyu verir ---------- */
// kimlik: g:<beceri>:<zorluk>:<tohum>
window.genSeeded=function(id,d,seed){
  const g=window.GEN[id];if(!g)return null;
  seed=seed==null?Math.floor(Math.random()*1e9):seed;
  try{
    const q=withSeed(seed,()=>g(d));
    q.skill=id;q.d=d;q.id='g:'+id+':'+d+':'+seed;
    if(!q.c&&window.SK&&window.SK[id])q.c=window.SK[id].sec;
    return q;
  }catch(e){return null}
};
// belirli bir kalıptan üretim (özel derste “aynı kalıptan yeni sayılarla”): kimlik g:@<kalıp>:<tohum>
window.genTplSeeded=function(tid,seed){
  const o=window.TPL_ALL.find(x=>x.id===tid);if(!o)return null;
  seed=seed==null?Math.floor(Math.random()*1e9):seed;
  try{
    const q=withSeed(seed,()=>runT(o));
    q.skill=o.s;q.d=o.d;q.id='g:@'+tid+':'+seed;
    if(!q.c&&window.SK&&window.SK[o.s])q.c=window.SK[o.s].sec;
    return q;
  }catch(e){return null}
};
window.regenById=function(qid){
  let m=/^g:([^:]+):(\d):(\d+)$/.exec(qid||'');
  if(m)return window.genSeeded(m[1],+m[2],+m[3]);
  m=/^g:@([^:]+):(\d+)$/.exec(qid||'');
  return m?window.genTplSeeded(m[1],+m[2]):null;
};
})();
