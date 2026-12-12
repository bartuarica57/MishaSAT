// Kullanım: node tools/audit.js [beceri-id] [--samples]
// Her şablonu 300 kez çalıştırır: çökme oranı, şık tutarlılığı, kalıp sayıları. Hedefe ilerlemeyi gösterir.
const load=require('./load.js');load();
const only=process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:null,show=process.argv.includes('--samples');
let bad=0;const N=300;let uniqTotal=0;const uniqByD={1:0,2:0,3:0};
const per={};
TPL_ALL.forEach(t=>{
  if(only&&t.s!==only)return;
  // statik denetim: metin şablonlarında geçersiz yer tutucu ve Türkçe ek hatası
  const raw=[t.q,t.e||'',...(t.w||[]).map(x=>x[1])].join(' ');
  const lint=[];
  if(/\{[+*@&]=/.test(raw))lint.push('geçersiz {+=...} yazımı');
  if(/\}’(?!s\b)[a-zışüöçğ]/i.test(raw))lint.push('yer tutucudan sonra Türkçe ek (ör. {a}’nın) kullanma');
  if(lint.length){bad++;console.log('✗',t.id,lint.join(' ; '));return}
  let fail=0,uniq=new Set(),issues=[];
  for(let i=0;i<N;i++){
    try{
      const q=TPL_RUN(t);uniq.add(q.q);
      if(q.o.length!==4||new Set(q.o).size!==4)issues.push('şık tekrarı');
      if(q.a!==0)issues.push('a!=0');
      if(/undefined|NaN|\{|\}|Infinity/.test(q.q+q.o.join('|')+q.e+q.w.join('|')))issues.push('metin bozuk: '+q.q.slice(0,60)+' | '+q.o.join(' / '));
      if(q.w.length!==4||q.w.slice(1).some(x=>!x))issues.push('neden eksik');
      if(/(^|[^0-9.,])1[xy]\b/.test(q.q+' '+q.e))issues.push('1x gösterimi: '+q.q.slice(0,60));
      if(/\+ 0(?![.\d])|[−-] 0(?![.\d])/.test(q.q))issues.push('+ 0 gösterimi: '+q.q.slice(0,60));
    }catch(e){fail++}
  }
  if(fail>N*0.01)issues.push('çökme %'+(fail/N*100).toFixed(1));
  // benzersiz soru potansiyeli (1500 örnekte görülen farklı soru metni; üst sınır tahmini)
  {const u2=new Set();for(let i=0;i<1500;i++){try{const q=TPL_RUN(t);u2.add(q.q+'|'+(q.p||''))}catch(e){}}uniqTotal+=u2.size;uniqByD[t.d]+=u2.size}
  per[t.s]=per[t.s]||{1:0,2:0,3:0,u:0};per[t.s][t.d]++;per[t.s].u+=uniq.size;
  if(issues.length){bad++;console.log('✗',t.id,'d'+t.d,[...new Set(issues)].slice(0,3).join(' ; '))}
  else if(show){let q;try{q=TPL_RUN(t)}catch(e){console.log('✗ örnek üretilemedi',t.id);return}console.log('•',t.id,'d'+t.d,'|',q.q.replace(/\n/g,' ⏎ '),'\n    doğru:',q.o[0],'| yanlış:',q.o.slice(1).join(', '),'\n    ',q.e)}
});
let tp=0,e=0,m=0;Object.entries(per).forEach(([k,v])=>{tp+=v[1]+v[2]+v[3]});
const cnt=TPL_ALL.filter(t=>!only||t.s===only);
const d1=cnt.filter(t=>t.d===1).length,rest=cnt.length-d1;
console.log(`\nşablon (kalıp): ${cnt.length}  | kolay (d1): ${d1}  | orta/zor (d2-3): ${rest}  | hatalı şablon: ${bad}`);
console.log(`şablonlardan benzersiz soru potansiyeli (1500 örnek/şablon): ${uniqTotal}  [kolay ${uniqByD[1]} | orta ${uniqByD[2]} | zor ${uniqByD[3]}]`);
if(!only){
  const secOf=t=>SK[t.s].sec,cm=cnt.filter(t=>secOf(t)==='M').length,cr=cnt.filter(t=>secOf(t)==='RW').length;
  console.log(`bölüm bazında kalıp: Math ${cm} / 200  |  R&W ${cr} / 200`);
  console.log('HEDEF: ~500 nitelikli (d2-3) + ~500 kolay (d1) kalıp');
  console.log('  nitelikli: '+rest+' / 500   kolay: '+d1+' / 500');
  const sk={};cnt.forEach(t=>{sk[t.s]=sk[t.s]||[0,0];sk[t.s][t.d===1?0:1]++});
  console.log('\nbeceri başına [kolay, orta/zor]:');
  console.log(SKILLS.map(s=>s.id+':'+(sk[s.id]?sk[s.id].join('/'):'0/0')).join('  '));
}
process.exit(bad?1:0);
