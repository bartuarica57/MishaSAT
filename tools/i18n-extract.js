// Koddaki tüm Türkçe metinleri bulur: düz dizeler + şablon dizelerin HTML etiketler arasındaki metin parçaları (${x} → {0}, {1}).
// Elle yazılmış sözlükte (data/i18n.js) olanlar çıkarılır. Kullanım: node tools/i18n-extract.js
const fs=require('fs'),path=require('path'),vm=require('vm'),acorn=require('acorn'),walk=require('acorn-walk');
const ROOT=path.join(__dirname,'..'),SKIP=new Set(['dict.js','dict2.js','i18n.js','i18n_content.js','icons.js','mascot.js']);
const TR=/[çğıöşüÇĞİÖŞÜ]|\b(ve|bir|bu|için|ile|olur|değil|gibi|kadar|yani|ama|çünkü|hadi|ders|konu)\b/i;
const SPLIT=new Set(['ico','bear','cat','face','wrap']);               // bu çağrılar HTML öğesi üretir: metni böler
const TAG=/<(?:[^>"']|"[^"]*"|'[^']*')*>|<>/g;
function extract(){
  const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(ROOT,'data/i18n.js'),'utf8'),c);
  const hand=new Set(c.window.I18N.map(r=>r[0])),out=new Set();
  const add=s=>{s=s.trim();if(s.length>2&&!hand.has(s)&&TR.test(s)&&/[A-Za-zÇĞİÖŞÜçğıöşü]{2}/.test(s.replace(/\{[^}]*\}/g,'')))out.add(s)};
  for(const d of ['data','js'])for(const f of fs.readdirSync(path.join(ROOT,d))){
    if(!f.endsWith('.js')||SKIP.has(f))continue;
    walk.full(acorn.parse(fs.readFileSync(path.join(ROOT,d,f),'utf8'),{ecmaVersion:2022}),n=>{
      if(n.type==='Literal'&&typeof n.value==='string')add(n.value);
      else if(n.type==='TemplateLiteral'){
        let s='',i=0;
        n.quasis.forEach((q,k)=>{s+=q.value.cooked;const e=n.expressions[k];if(e)s+=e.type==='CallExpression'&&e.callee.type==='Identifier'&&SPLIT.has(e.callee.name)?'<>':'{'+(i++)+'}'});
        s.split(TAG).forEach(add);
      }
    });
  }
  return [...out].sort();
}
module.exports={extract};
if(require.main===module){const a=extract();console.log('çevrilecek Türkçe metin:',a.length,'| karakter:',a.join('').length)}
