// Çok dilli arayüz (tr / en / ru). Türkçe metin anahtardır: çevirisi yoksa Türkçe görünür.
// Sözlük: data/i18n.js içinde I18N = [[tr, en, ru], ...]. {0} {1} yer tutucuları kalıp eşleştirir.
const lang=()=>S.lang||'tr';
const dictLang=()=>'tr';   // kelime sözlüğü çevrimdışı ve Türkçe (data/dict.js)
const CL=()=>(window.I18N_C||{})[lang()]||{};
const trC=s=>{if(lang()==='tr'||typeof s!=='string')return s;const v=CL()[s];return v==null?s:v};   // şablon/replik ham metni için
const trOr=(s,fb)=>lang()==='tr'?s:(CL()[s]!=null?CL()[s]:fb);
let TRM=null;
function trBuild(){
  const l=lang(),c=l==='en'?1:2;TRM={l,ex:new Map(),pt:[]};
  const add=(k,v)=>{if(v==null)return;if(/\{\d+\}/.test(k)){const map={};let g=0;k.replace(/\{(\d+)\}/g,(_,d)=>{g++;if(map[d]==null)map[d]=g});TRM.pt.push([new RegExp('^'+k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\d+\}/g,'(.+?)')+'$'),v,map]);}else TRM.ex.set(k,v)};
  I18N.forEach(r=>add(r[0],r[c]));const C=CL();for(const k in C)if(!TRM.ex.has(k))add(k,C[k]);
}
function trStr(s){
  if(lang()==='tr'||typeof s!=='string')return s;
  if(!TRM||TRM.l!==lang())trBuild();
  const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=m[2];if(!t)return s;
  let r=TRM.ex.get(t);
  if(r==null)for(const [re,v,mp] of TRM.pt){const x=t.match(re);if(x){r=v.replace(/\{(\d+)\}/g,(_,d)=>mp[d]!=null?trStr(x[mp[d]]):'');break}}
  return r==null?s:m[1]+r+m[3];
}
// çizilen ekrandaki metin düğümlerini ve placeholder/aria-label'ları çevirir
function i18nApply(el){
  if(lang()==='tr'||!el||!document.createTreeWalker)return;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),L=[];let n;
  while(n=w.nextNode())L.push(n);
  L.forEach(n=>{const v=trStr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
  el.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e=>['placeholder','aria-label','title'].forEach(a=>{const v=e.getAttribute(a);if(v){const t=trStr(v);if(t!==v)e.setAttribute(a,t)}}));
}
{const A=window.alert,C=window.confirm;window.alert=m=>A.call(window,trStr(m));window.confirm=m=>C.call(window,trStr(m))}
function loadLang(l,cb){   // çeviri paketi sadece seçilen dil için yüklenir
  if(l==='tr'||(window.I18N_C||{})[l]||typeof document==='undefined'||!document.head){cb&&cb();return}
  const s=document.createElement('script');s.src='data/i18n_content.'+l+'.js';
  s.onload=s.onerror=()=>{TRM=null;cb&&cb()};document.head.appendChild(s);
}
function setLang(k){S.lang=k;TRM=null;save();scheduleNags();loadLang(k,()=>{TRM=null;HM=null;PM=null;document.documentElement.lang=k;render()})}
const langBtns=()=>`<div class="goals" style="grid-template-columns:repeat(3,1fr)">${[['tr','Türkçe'],['en','English'],['ru','Русский']].map(([k,l])=>`<button class="${lang()===k?'on':''}" onclick="setLang('${k}')"><b>${l}</b></button>`).join('')}</div>`;
