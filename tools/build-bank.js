// Sabit kimlikli soru bankası üretir: bank/<beceri>.json, bank/stats.json ve bank/README.md
// Kullanım:  node tools/build-bank.js [--per 40]   (beceri ve zorluk başına en çok 40 benzersiz soru)
// Her sorunun kimliği (g:<beceri>:<zorluk>:<tohum>) uygulamada aynı soruyu yeniden üretir (regenById).
const fs=require('fs'),path=require('path');
require('./load.js')();
const arg=process.argv.indexOf('--per'),PER=arg>0?+process.argv[arg+1]:40;
const out=path.join(__dirname,'..','bank');fs.mkdirSync(out,{recursive:true});
const stats={per:PER,skills:{},total:0,byD:{1:0,2:0,3:0},mismatch:0};
const norm=q=>q.q+'|'+(q.p||'')+'|'+q.o[q.a];
SKILLS.forEach(s=>{
  const list=[],seen=new Set();
  [1,2,3].forEach(d=>{
    let got=0,tries=0;
    while(got<PER&&tries<PER*12){
      tries++;const seed=1000+tries*7919+d;
      const q=genSeeded(s.id,d,seed);if(!q)continue;
      const k=norm(q);if(seen.has(k))continue;seen.add(k);
      // belirlilik denetimi: kimlikten yeniden üretince aynı soru çıkmalı
      const r=regenById(q.id);if(!r||norm(r)!==k){stats.mismatch++;continue}
      list.push({id:q.id,skill:s.id,sec:s.sec,d,p:q.p||undefined,q:q.q,o:q.o,a:q.a,e:q.e,w:q.w});
      got++;
    }
    stats.byD[d]+=got;
  });
  stats.skills[s.id]={name:s.name,sec:s.sec,count:list.length,d1:list.filter(x=>x.d===1).length,d2:list.filter(x=>x.d===2).length,d3:list.filter(x=>x.d===3).length,templates:(TPL[s.id]||[]).length};
  stats.total+=list.length;
  fs.writeFileSync(path.join(out,s.id+'.json'),JSON.stringify(list,null,1));
});
fs.writeFileSync(path.join(out,'stats.json'),JSON.stringify(stats,null,1));
let md='# Soru bankası\n\nBu klasör `node tools/build-bank.js` ile üretilir. Uygulama bankayı okumaz: sorular çalışma anında aynı şablonlardan üretilir. Banka; soru sayısını doğrulamak, gözden geçirmek ve hatalı soru bildirimlerini bulmak içindir.\n\nHer sorunun `id` alanı kalıcıdır: `g:<beceri>:<zorluk>:<tohum>`. Uygulama içinde `regenById(id)` aynı soruyu birebir geri üretir.\n\n';
md+=`**Toplam: ${stats.total} soru** (kolay ${stats.byD[1]}, orta ${stats.byD[2]}, zor ${stats.byD[3]}). Beceri ve zorluk başına en çok ${PER} benzersiz soru tutulur.\n\n| Beceri | Bölüm | Şablon | Kolay | Orta | Zor | Toplam |\n|---|---|---|---|---|---|---|\n`;
Object.entries(stats.skills).forEach(([id,v])=>{md+=`| ${id} (${v.name}) | ${v.sec} | ${v.templates} | ${v.d1} | ${v.d2} | ${v.d3} | ${v.count} |\n`});
fs.writeFileSync(path.join(out,'README.md'),md);
console.log('toplam soru:',stats.total,'| kolay',stats.byD[1],'orta',stats.byD[2],'zor',stats.byD[3],'| yeniden-üretim uyuşmazlığı:',stats.mismatch);
const low=Object.entries(stats.skills).filter(([,v])=>v.count<PER*2).map(([k,v])=>k+':'+v.count);
if(low.length)console.log('az soru çıkan beceriler (şablon ekle):',low.join('  '));
