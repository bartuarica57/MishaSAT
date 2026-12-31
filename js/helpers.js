// Sözlük, kelime defteri, konfeti, bildirim ve Misha'nın yorumları
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function norm(w){
  w=w.toLowerCase().replace(/’s$/,'').replace(/’/g,'');
  if(DICT[w])return w;
  const c=[w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/ies$/,'y'),w.replace(/ed$/,''),w.replace(/d$/,''),w.replace(/ied$/,'y'),w.replace(/ing$/,''),w.replace(/ing$/,'e'),w.replace(/ly$/,''),w.replace(/er$/,''),w.replace(/est$/,''),w.replace(/est$/,'e'),w.replace(/er$/,'e')];
  for(const x of c)if(x!==w&&DICT[x])return x;
  return w;
}
/* ---- matematik gösterimi ----
   Kesirler pay/payda alt alta, üsler gerçek üst simge, kökler çizgili, × ÷ − ≤ ≥ ≠ π gerçek semboller.
   Metin kodda "3/4", "x^2", "sqrt(5)", "4 * 7" gibi yazılır; ekranda gerçek matematik gibi görünür.
   Düz Türkçe/İngilizce metinde (ör. "and/or", "km/h", "w/o") bir şey değişmez. */
const _SUPM={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','ⁿ':'n','ˣ':'x'};
const _SUPR=/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣ]+/g;
const _sup=t=>`<sup>${t}</sup>`;
function _inl(x){   // kesrin pay/paydası ve benzeri küçük parçalar: üst simge ve kök
  return x.replace(_SUPR,m=>_sup([...m].map(c=>_SUPM[c]).join('')))
    .replace(/\^\(([^()]+)\)|\^(−?[0-9a-z]+)/g,(m,a,b)=>_sup(a||b))
    .replace(/√(\d+(?:\.\d+)?|\([^()]+\)|[a-zπ])/g,(m,a)=>`<span class="rad">√<span class="rb">${a.replace(/^\(([^()]+)\)$/,'$1')}</span></span>`);
}
const _fr=(n,d)=>`<span class="fr"><span class="n">${_inl(n)}</span><span class="d">${_inl(d)}</span></span>`;
function mathTok(t,P){   // t: kaçışlı metin, P: yer tutucu HTML listesi
  const put=h=>{P.push(h);return '\uE000'+(P.length-1)+'\uE001'};
  const mathy=/[=+−×÷≤≥]/.test(t);
  t=t.replace(/&lt;=/g,'≤').replace(/&gt;=/g,'≥').replace(/!=/g,'≠').replace(/sqrt\(/g,'√(').replace(/(^|[^A-Za-z])pi(?![A-Za-z])/g,'$1π');
  // çarpma: 4 * 7 ve 4 · 7 → 4 × 7 (sadece sayı, parantez ya da tek harf arasında)
  t=t.replace(/([0-9)]|(?:^|[^A-Za-z])[a-z])\s?[*·]\s?(?=[0-9(]|[a-z](?![A-Za-z]))/g,'$1 × ');
  // boşluklu bölme: 12 / 4 → 12 ÷ 4
  t=t.replace(/([0-9)])\s\/\s(?=[0-9(])/g,'$1 ÷ ');
  // kesirler (boşluksuz): (x+1)/(x−3), 3/4, 2x/5, x/y
  t=t.replace(/\(([^()]+)\)\/(\([^()]+\)|\d+(?:\.\d+)?[a-zπ]?|[a-zπ])(?![A-Za-z0-9])/g,(m,a,b)=>put(_fr(a,b.replace(/^\(([^()]+)\)$/,'$1'))));
  t=t.replace(/(^|[^A-Za-z0-9./)])(\d+(?:\.\d+)?[a-zπ]?|[a-zπ])\/(\([^()]+\)|\d+(?:\.\d+)?[a-zπ]?|[a-zπ])(?![A-Za-z0-9/(])/g,(m,pre,a,b)=>{
    if(!/\d|\(/.test(a+b)&&!mathy)return m;               // x/y gibi harf-harf: sadece = ya da işlem işareti olan metinde
    return pre+put(_fr(a,b.replace(/^\(([^()]+)\)$/,'$1')));
  });
  // üsler ve kökler
  t=t.replace(_SUPR,m=>put(_sup([...m].map(c=>_SUPM[c]).join(''))));
  t=t.replace(/\^\(([^()]+)\)|\^(−?[0-9a-z]+)/g,(m,a,b)=>put(_sup(a||b)));
  t=t.replace(/√(\d+(?:\.\d+)?|\([^()]+\)|[a-zπ])/g,(m,a)=>put(`<span class="rad">√<span class="rb">${a.replace(/^\(([^()]+)\)$/,'$1')}</span></span>`));
  return t;
}
const _unP=(t,P)=>{for(let k=0;k<4&&/\uE000/.test(t);k++)t=t.replace(/\uE000(\d+)\uE001/g,(_,i)=>P[i]);return t};   // iç içe yer tutucular (kök içinde üs) için tekrarlı
const mth=s=>{const P=[];return _unP(mathTok(esc(s),P),P)};
const wrap=s=>{const P=[];const t=mathTok(esc(s),P).replace(/[A-Za-z]+(?:’[a-z]+)?/g,m=>m.length<3?m:`<span class="w" data-w="${m}">${m}</span>`);return _unP(t,P)};
let DC=null;
function addVocab(k,raw,tr){const v=S.vocab[k]=S.vocab[k]||{w:k,tr,n:0,ok:0};v.n++;v.tr=tr;v.l=dictLang();save();return v.n}
function showDict(raw,tr,note){
  DC=raw;const b=$('#dict');
  b.innerHTML=`<div class="row"><b style="font-size:20px">${esc(raw)}</b><span><button class="x" onclick="speak()" aria-label="Dinle">${ico('speaker',20)}</button><button class="x" onclick="hideDict()" aria-label="Kapat">${ico('x',20)}</button></span></div><div style="font-size:17px;margin:4px 0">${esc(tr)}</div><div class="sm">${note}</div>`;
  b.classList.add('show');i18nApply(b);
}
function hideDict(){const b=$('#dict');if(b)b.classList.remove('show')}
function speak(){if(!DC||!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(DC);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}
function lookup(raw){
  const k=norm(raw);
  if(dictLang()==='tr'&&DICT[k]){const n=addVocab(k,raw,DICT[k]);showDict(raw,DICT[k],n===1?'Kelime defterine eklendi':`Defterinde (${n}. bakış)`);return}
  if(S.vocab[k]&&(S.vocab[k].l||'tr')===dictLang()){const n=addVocab(k,raw,S.vocab[k].tr);showDict(raw,S.vocab[k].tr,`Defterinde (${n}. bakış)`);return}
  showDict(raw,'Sözlükte bulunamadı',`<a href="https://translate.google.com/?sl=en&tl=${dictLang()}&text=${encodeURIComponent(raw)}" target="_blank" rel="noopener">Google Translate'te aç</a>`);
}
document.addEventListener('click',e=>{
  const w=e.target.closest&&e.target.closest('.w');
  if(w){e.stopPropagation();e.preventDefault();lookup(w.dataset.w);return}
  if(!(e.target.closest&&e.target.closest('#dict')))hideDict();
},true);
function vocabQs(){
  const ks=Object.keys(S.vocab);if(ks.length<4)return[];
  return shuf(ks).slice(0,6).map(k=>{
    const v=S.vocab[k];
    const others=shuf(ks.filter(x=>x!==k&&S.vocab[x].tr!==v.tr)).slice(0,3).map(x=>S.vocab[x].tr);
    const opts=shuf([v.tr].concat(others));const a=opts.indexOf(v.tr);
    return {id:'v'+Math.random().toString(36).slice(2,8),c:'RW',d:1,tr:true,vk:k,q:`What does “${v.w}” mean?`,o:opts,a,e:`“${v.w}” = ${v.tr}`,w:opts.map((o,j)=>j===a?'':`“${o}” başka bir kelimenin anlamı.`),r:'Bilmediğin kelimeye dokununca defterine eklenir. Tekrar ettikçe kalıcı olur.'};
  });
}
const noMotion=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n){
  if(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(noMotion())return;
  const c=document.createElement('div');c.className='cf';
  const cols=['#7c3aed','#a78bfa','#c026d3','#18181b','#ffffff','#ddd6fe'];
  for(let i=0;i<n;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;background:${pick(cols)};animation-delay:${Math.random()*.7}s;animation-duration:${1.8+Math.random()*1.6}s;width:${6+Math.random()*6}px;height:${8+Math.random()*10}px`;c.appendChild(s)}
  document.body.appendChild(c);setTimeout(()=>c.remove(),4500);
}
/* ---- bildirimler ---- */
/* ---- Misha'nın sertlik seviyesi ---- */
const softOn=()=>{const r=(S.recent||[]).slice(-3);return r.length>=3&&r.reduce((a,b)=>a+b,0)/3<.4};
const etone=()=>{const t=S.tone==null?1:S.tone;return t>0&&softOn()?t-1:t};
function joke(){
  const U=uni(),b=JOKES.by[S.uni],r=Math.random();
  const alt=(S.alts||[]).filter(k=>UNI[k]);
  const name=alt.length&&Math.random()<.25?pick(alt):S.uni&&S.uni!=='Genel'?U.n:'hayalindeki okul';
  const t=b&&r<.25?b:pick(r<.65?JOKES.rus:JOKES.uni);
  return t.replace(/\{uni\}/g,name).replace(/\{n\}/g,S.name||'Şampiyon').replace(/\{target\}/g,U.target);
}
function jk(who,key,v,p){
  if(p!=null&&Math.random()>=p)return null;
  const o=(window.JK_L||{})[lang()];let a=(o&&o[who]&&o[who][key])||(JK[who]||{})[key];if(a)a=a.filter(x=>S.dream||!/\{dream\}/.test(x));if(!a||!a.length)return null;
  if(who==='M'&&key==='idle'&&Math.random()<.25){const bl=lang()==='tr'?JOKES.by[S.uni]:((window.JOKES_BY_L||{})[lang()]||{})[S.uni];if(bl)a=[bl]}
  const alt=(S.alts||[]).filter(k=>UNI[k]),un=alt.length&&Math.random()<.2?pick(alt):S.uni&&S.uni!=='Genel'?uni().n:'hayalindeki okul';
  v=Object.assign({n:S.name||'Şampiyon',uni:un,target:uni().target,dream:esc(S.dream||'')},v||{});
  let s=pick(a);if(lang()!=='tr'){const c=trC(s);if(c===s&&/[çğıöşüÇĞİÖŞÜ]/.test(s))return null;s=c}
  return s.replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:'');
}
const face=(who,mood,size)=>who==='P'?cat(mood,size):bear(mood,size);
function say(key,v){
  const P=LINES[key]||{},t=etone(),arr=((window.LINES_L||{})[lang()]||{})[key]||P[t]||P[0]||[''];
  v=Object.assign({n:S.name||'Şampiyon',uni:uni().n,target:uni().target},v||{});
  return trC(pick(arr)).replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:'');
}
const mp=(a,b,c)=>pick([a,b,c][etone()]);
async function notify(title,body){
  if(NATIVE)return nativeNotify(title,body);
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  try{const reg=await navigator.serviceWorker.getRegistration();if(reg){reg.showNotification(title,{body,icon:'icon.svg',badge:'icon.svg',tag:'misha',renotify:true});return}}catch(e){}
  new Notification(title,{body,icon:'icon.svg'});
}
async function enableNotif(){
  if(NATIVE){S.notif=await nativeNotifPerm();save();if(S.notif)scheduleNags();render();return}
  if(!('Notification' in window)){alert('Bu tarayıcı bildirimi desteklemiyor.');return}
  const p=await Notification.requestPermission();S.notif=p==='granted';save();
  if(S.notif)notify('Misha SAT','Bildirimler açık. Seni rahatsız etmeye başlıyorum.');
  render();
}
setInterval(()=>{
  if(NATIVE||!S.notif||!S.grade)return;
  const h=new Date().getHours();
  if(h>=23||h<9||doneToday()||Date.now()-S.lastNag<S.nagMin*60000)return;
  S.lastNag=Date.now();save();
  const live=liveStreak(),w=S.rem.length?SK[S.rem[0].id]:null;
  if(w&&Math.random()<.5)notify('Misha',say('nagRem',{skill:w.name}));
  else if(h>=20&&live>0)notify('Serin bitmek üzere',say('nagRisk',{streak:live}));
  else notify('Misha SAT',say('nag'));
},60000);
/* ---- Misha'nın yorumları ---- */
function mishaHome(){
  const h=new Date().getHours(),live=liveStreak(),t=etone();
  if(h>=23||h<6)return['sleepy',jk('M','late',{h},.5)||say('late',{h})];
  if((S.tone||0)>0&&softOn()&&Math.random()<.6)return['worried',say('soft')];
  if(S.rem.length)return['worried',jk('M','rem',{skill:SK[S.rem[0].id].name},.4)||say('rem',{skill:SK[S.rem[0].id].name})];
  if(doneToday()){
    if((S.tone||0)>0&&live>=7&&Math.random()<.5)return['proud',say('respect',{streak:live})];
    return[pick(['proud','cool','happy','smug']),jk('M','done',{xp:S.todayXp},.5)||say('done',{xp:S.todayXp})];
  }
  if(live>0&&h>=18)return[pick(['angry','smug']),jk('M','risk',{h,streak:live},.5)||say('risk',{h,streak:live})];
  const due=dueSkills().length;
  if(due&&Math.random()<.6)return['thinking',jk('M','due',{due},.5)||say('due',{due})];
  if(live===0&&S.lessons>0){
    const days=S.last?dayDiff(S.last,dk()):0;
    return days>=3?['sad',jk('M','comeback',{days},.5)||say('comeback',{days})]:['sad',jk('M','lost',{days},.5)||say('lost',{days})];
  }
  if(inWin()&&!doneToday()){const p=jk('M','prime',{},.5);if(p)return['wink',p]}
  return[t===0?pick(['happy','wink','normal','reading']):pick(['focus','angry','normal','cool','smug']),jk('M','idle',{},.55)||(t===0?trOr(pick(uni().lines),say('idle')):say('idle'))];
}
function reaction(Z,good,rep){
  const q=Z.list[Z.i]||{},who=Z.kind==='tutor'||noFb()?'M':(Z.pw||[])[Z.i]||'M';
  const k=good?(Z.combo>=3?'combo':'good'):(rep?'badrep':'bad'),v={combo:Z.combo,skill:SK[q.skill]?SK[q.skill].name:''};
  if(who==='P'){const t=jk('P',k,v);if(t)return[good?pick(['happy','wink','proud']):pick(['sad','worried','normal']),t,'P']}
  let r;
  if(good){
    r=Z.combo>=3?['cool',say('combo',{combo:Z.combo})]:[mp(pick(['happy','proud','wink']),pick(['cool','happy','normal']),pick(['normal','focus','cool'])),say('good')];
  }else if(rep&&etone()>0)r=[pick(['angry','worried']),say('badrep')];
  else r=[mp(pick(['sad','surprised','worried']),pick(['angry','surprised','worried']),pick(['angry','angry','focus'])),say('bad')];
  const j=jk('M',k,v,.3);if(j)r[1]=j;
  return r.concat('M');
}

/* ---- tema, ses, titreşim ---- */
/* ---- kış teması: 1 Aralık - 14 Ocak ---- */
function seasonGreet(d){
  const m=d.getMonth(),n=d.getDate(),l=lang(),g=(tr,en,ru)=>({tr,en,ru})[l]||en;
  if(!(m===11||(m===0&&n<=14)))return null;
  if((m===11&&n>=25)||(m===0&&n<=5))return g('Mutlu yıllar!','Happy New Year!','С Новым годом!');
  if(m===0&&n<=8)return g('Mutlu Noeller!','Merry Christmas!','С Рождеством!');
  return g('İyi kışlar!','Happy winter!','Тёплой зимы!');
}
function applySeason(){try{const e=document.documentElement,t=S.season===false?null:seasonGreet(new Date());if(t){e.dataset.season='winter';e.dataset.greet=t;const a=document.getElementById('app');if(a)a.dataset.greet=t}else{delete e.dataset.season;delete e.dataset.greet}}catch(x){}}
function applyTheme(){applySeason();applyReading();setTimeout(()=>nativeTheme(),0);const t=S.theme||'auto';if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
function applyReading(){try{const d=document.documentElement;d.style.setProperty('--fz',[1,1.12,1.25][S.fs||0]||1);d.classList.toggle('easy',!!S.easy)}catch(e){}}
  const m=document.querySelector('meta[name="theme-color"]');if(m&&m.setAttribute)m.setAttribute('content',t==='dark'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches)?'#000000':'#ffffff')}
let AC=null;
function sfx(k){
  try{
    if(S.sound!==false){
      AC=AC||new (window.AudioContext||window.webkitAudioContext)();
      const t=AC.currentTime,seq={ok:[[660,0],[880,.09]],no:[[220,0],[165,.12]],win:[[523,0],[659,.1],[784,.2],[1046,.3]]}[k]||[];
      seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=k==='no'?'triangle':'sine';o.frequency.value=f;
        g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.12,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+.14);
        o.connect(g);g.connect(AC.destination);o.start(t+d);o.stop(t+d+.16)});
    }
    if(S.vibe!==false&&navigator.vibrate)navigator.vibrate(k==='no'?[40,40,40]:k==='ok'?15:[20,30,20,30,60]);
  }catch(e){}
}
