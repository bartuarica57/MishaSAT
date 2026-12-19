// API'siz çeviri akışı: çevrilecek metinleri parça parça dosyaya yazar, çevrilmiş hâlini alıp data/i18n_content.js üretir.
//   node tools/translate.js              durum (dil başına kaç metin çevrildi)
//   node tools/translate.js todo en 150  sıradaki 150 çevrilmemiş metni tools/i18n-cache/en.todo.json'a yazar (değerler boş)
//   node tools/translate.js fill en dosya.json  JSON dizisindeki çevirileri todo dosyasına sırayla yerleştirir
//   node tools/translate.js build        todo dosyalarındaki dolu değerleri önbelleğe alır, yer tutucuları denetler, data/i18n_content.js yazar
// Çeviriyi insan (PR ile), ya da sohbette Claude yapabilir: todo dosyasındaki boş değerleri doldurmak yeterli.
const fs=require('fs'),path=require('path'),{extract}=require('./i18n-extract.js');
const dir=path.join(__dirname,'i18n-cache'),LANGS=['en','ru'],[cmd,lang,n]=process.argv.slice(2);
const rd=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{},wr=(f,o)=>fs.writeFileSync(f,JSON.stringify(o,null,1));
const ph=s=>(s.match(/\{[^{}]*\}/g)||[]).map(x=>x.replace(/"[^"]*"/g,'""')).sort().join('|');   // {=a?"x":"y"} içindeki metinler çevrilebilir
fs.mkdirSync(dir,{recursive:true});
const src=extract(),cache=l=>rd(path.join(dir,l+'.json'));
if(cmd==='fill'){   // fill <dil> <dosya.json>: JSON dizisindeki çevirileri todo dosyasındaki metinlere sırayla yazar
  const tf=path.join(dir,lang+'.todo.json'),t=rd(tf),arr=JSON.parse(fs.readFileSync(n,'utf8')),ks=Object.keys(t);
  if(arr.length!==ks.length)throw new Error('sayı uyuşmuyor: '+arr.length+' çeviri, '+ks.length+' metin');
  ks.forEach((k,i)=>t[k]=arr[i]);wr(tf,t);console.log(ks.length+' çeviri yerleştirildi, şimdi build çalıştır.');
}else if(cmd==='todo'){
  if(!LANGS.includes(lang))throw new Error('dil: en ya da ru');
  const c=cache(lang),todo=src.filter(s=>c[s]==null).slice(0,+n||150);
  wr(path.join(dir,lang+'.todo.json'),Object.fromEntries(todo.map(s=>[s,''])));
  console.log(lang+': '+todo.length+' metin tools/i18n-cache/'+lang+'.todo.json dosyasına yazıldı. Boş değerleri çevir, sonra: node tools/translate.js build');
}else{
  const out={};
  for(const l of LANGS){
    const c=cache(l),tf=path.join(dir,l+'.todo.json'),t=rd(tf);let add=0,bad=0;
    for(const k in t){const v=t[k];if(typeof v!=='string'||!v.trim())continue;if(ph(v)!==ph(k)){console.log(l+' yer tutucu uyuşmuyor, atlandı:',k.slice(0,60));bad++;continue}c[k]=v;delete t[k];add++}
    if(cmd==='build'){wr(path.join(dir,l+'.json'),c);if(fs.existsSync(tf))wr(tf,t)}
    out[l]=Object.fromEntries(src.filter(s=>c[s]!=null).map(s=>[s,c[s]]));
    console.log(`${l}: ${Object.keys(out[l]).length} / ${src.length} çevrildi${add?' (+'+add+' yeni)':''}${bad?', '+bad+' hatalı':''}`);
  }
  if(cmd==='build'){
    for(const l of LANGS){
      const body=Object.entries(out[l]).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n');
      fs.writeFileSync(path.join(__dirname,'../data/i18n_content.'+l+'.js'),'// tools/translate.js build tarafından üretildi. Elle düzenleme: tools/i18n-cache/'+l+'.json\nwindow.I18N_C=window.I18N_C||{};\nwindow.I18N_C.'+l+'={\n'+body+'\n};\n');
    }
    console.log('yazıldı: data/i18n_content.en.js, data/i18n_content.ru.js');
  }
}
