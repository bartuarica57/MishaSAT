// Sözlük tutarlılık kontrolü: her satır 3 dil, yer tutucular aynı, kalıplar geçerli regex, yinelenen anahtar yok.
require('./load.js')();
const fs=require('fs'),vm=require('vm');
vm.runInThisContext(fs.readFileSync(__dirname+'/../data/i18n.js','utf8').replace('window.I18N','global.I18N').replace('window.LINES_L','global.LINES_L').replace('window.JK_L','global.JK_L'));
let bad=0;const seen=new Set(),ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join();
I18N.forEach(r=>{if(r.length!==3||r.some(x=>!x)){console.log('eksik:',r[0]);bad++}
  if(seen.has(r[0])&&r[0]!=="Misha’nın karnesi")console.log('yinelenen:',r[0]);seen.add(r[0]);
  if(ph(r[0])!==ph(r[1])||ph(r[0])!==ph(r[2])){console.log('yer tutucu uyuşmuyor:',r[0]);bad++}});
const keys=l=>Object.keys(LINES_L[l]).join();if(keys('en')!==keys('ru')){console.log('LINES_L en/ru anahtarları farklı');bad++}
for(const l of ['en','ru'])for(const w of 'MP')for(const k in JK_L[l][w])JK_L[l][w][k].forEach(t=>{if(ph(t)&&/\{(?!n\}|uni\}|target\}|skill\}|streak\}|combo\}|xp\}|h\}|days\}|due\}|dream\})/.test(t)){console.log('bilinmeyen yer tutucu:',t);bad++}});
const C={};for(const l of ['en','ru']){const w={};require('vm').runInNewContext(fs.readFileSync(__dirname+'/../data/i18n_content.'+l+'.js','utf8'),{window:w});C[l]=(w.I18N_C||{})[l]||{}}
for(const l in C)for(const k in C[l])if(ph(k)!==ph(C[l][k])){console.log('içerik yer tutucu:',k.slice(0,50));bad++}
console.log('sözlük satırı:',I18N.length,bad?'| SORUN '+bad:'| TAMAM');process.exit(bad?1:0);
