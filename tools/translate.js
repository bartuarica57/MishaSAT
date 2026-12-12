// Türkçe metinleri Claude API ile EN ve RU'ya çevirir ve data/i18n_content.js dosyasını üretir.
// Kullanım:  ANTHROPIC_API_KEY=... node tools/translate.js [--lang en,ru] [--mock] [--limit 100]
// Önbellek tools/i18n-cache/<dil>.json içinde tutulur: yeniden çalıştırınca sadece yeni metinler çevrilir.
const fs=require('fs'),path=require('path'),{extract}=require('./i18n-extract.js');
const A=process.argv.slice(2),flag=k=>A.includes('--'+k),opt=(k,d)=>{const i=A.indexOf('--'+k);return i>=0?A[i+1]:d};
const LANGS=opt('lang','en,ru').split(','),MOCK=flag('mock'),LIMIT=+opt('limit',1e9),BATCH=25,CONC=4;
const MODEL=process.env.MODEL||'claude-sonnet-5-5',KEY=process.env.ANTHROPIC_API_KEY;
const NAME={en:'English',ru:'Russian'};
const SYS=l=>`You translate Turkish strings of "Misha SAT", a gamified SAT prep app for teenagers, into ${NAME[l]}.
Characters: Misha is a strict but funny Russian bear coach (keeps his ushanka, samovar, matryoshka jokes); Pamuk is a warm Turkish Van cat (tea, simit, baklava jokes). Keep jokes funny: adapt them, don't translate word by word.
Rules: keep every placeholder EXACTLY as written ({0}, {n}, {uni}, {=c-b}, {*a}, {+b} ...), keep numbers, math, HTML-free text, English words/quotes, "SAT", "XP", "Desmos", "Math", "Reading & Writing" unchanged. Never address the user with gendered forms where avoidable. Glossary: seri=streak, rütbe=rank, beceri=skill, hata defteri=mistake book, tanı sınavı=diagnostic test, deneme=mock test, tekrar ünitesi=repair unit. ${l==='ru'?'Russian glossary: серия, ранг, навык, журнал ошибок, диагностический тест, пробник.':''}
Reply with ONLY a JSON array of strings, same length and order as the input.`;
const ph=s=>(s.match(/\{[^{}]*\}/g)||[]).sort().join('|');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(l,items,n=0){
  if(MOCK)return items.map(s=>`[${l}] ${s}`);
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},
    body:JSON.stringify({model:MODEL,max_tokens:8000,system:SYS(l),messages:[{role:'user',content:JSON.stringify(items)}]})});
  if(!r.ok){if((r.status===429||r.status>=500)&&n<5){await sleep(2000*(n+1));return call(l,items,n+1)}throw new Error(r.status+' '+(await r.text()).slice(0,200))}
  const t=(await r.json()).content.map(c=>c.text||'').join('');
  return JSON.parse(t.slice(t.indexOf('['),t.lastIndexOf(']')+1));
}
async function batch(l,items,cache){
  let res;try{res=await call(l,items);if(res.length!==items.length)throw 0}catch(e){res=null}
  for(let i=0;i<items.length;i++){
    let t=res&&res[i];
    if(typeof t!=='string'||ph(t)!==ph(items[i])){try{t=(await call(l,[items[i]]))[0]}catch(e){t=null}}
    if(typeof t==='string'&&ph(t)===ph(items[i]))cache[items[i]]=t;else console.log('  atlandı:',items[i].slice(0,60));
  }
}
(async()=>{
  if(!MOCK&&!KEY){console.log('ANTHROPIC_API_KEY yok. Deneme için --mock kullan.');process.exit(1)}
  const src=extract(),dir=path.join(__dirname,'i18n-cache');fs.mkdirSync(dir,{recursive:true});const all={};
  for(const l of LANGS){
    const f=path.join(dir,l+'.json'),cache=MOCK?{}:fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{};
    const todo=src.filter(s=>cache[s]==null).slice(0,LIMIT),jobs=[];
    for(let i=0;i<todo.length;i+=BATCH)jobs.push(todo.slice(i,i+BATCH));
    console.log(l+': '+todo.length+' yeni metin, '+jobs.length+' istek');let k=0;
    await Promise.all(Array.from({length:CONC},async()=>{while(k<jobs.length){const j=jobs[k++];await batch(l,j,cache);if(!MOCK)fs.writeFileSync(f,JSON.stringify(cache,null,1));process.stdout.write('.')}}));
    console.log();all[l]=Object.fromEntries(src.filter(s=>cache[s]!=null).map(s=>[s,cache[s]]));
  }
  const body=LANGS.map(l=>JSON.stringify(l)+':{\n'+Object.entries(all[l]).map(([a,b])=>JSON.stringify(a)+':'+JSON.stringify(b)).join(',\n')+'\n}').join(',\n');
  fs.writeFileSync(path.join(__dirname,MOCK?'i18n-mock.js':'../data/i18n_content.js'),'// tools/translate.js tarafından üretildi. Elle düzenleme: tools/i18n-cache/*.json\nwindow.I18N_C={\n'+body+'\n};\n');
  console.log('yazıldı:',MOCK?'tools/i18n-mock.js':'data/i18n_content.js');
})();
