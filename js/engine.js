// Motor: durum, beceri puanı, soru seçimi, yol, tekrar üniteleri, seviye tespiti, deneme
const KEY='misha2';
const rnd=GU.R,pick=GU.P,shuf=GU.sh;
const dk=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T00:00')-new Date(a+'T00:00'))/864e5);
const addDays=(k,n)=>{const d=new Date(k+'T00:00');d.setDate(d.getDate()+n);return dk(d)};
function loadState(){
  let o=null;
  try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(!o){try{const p=JSON.parse(localStorage.getItem('misha'));if(p&&p.grade)o={name:p.name,grade:p.grade,uni:p.uni,streak:p.streak,best:p.best,last:p.last,xp:p.xp,freezes:p.freezes,goal:p.goal,vocab:p.vocab,notif:p.notif,nagMin:p.nagMin}}catch(e){}}
  return Object.assign({name:'',grade:null,uni:null,goal:50,streak:0,best:0,last:null,xp:0,todayXp:0,todayKey:null,freezes:1,lessons:0,
    notif:false,nagMin:90,lastNag:0,vocab:{},seen:{},skills:{},mistakes:[],log:{},prog:{},queue:[],done:[],rem:[],placed:false,mocks:[],tone:1,recent:[],diag:null,stat:{},badges:{},reports:[],mockSize:'mini'},o||{});
}
let S=loadState();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(S.todayKey!==dk()){S.todayKey=dk();S.todayXp=0;save()}
const doneToday=()=>S.last===dk();
const liveStreak=()=>{if(!S.last)return 0;const d=dayDiff(S.last,dk());if(d<=1)return S.streak;if(d===2&&S.freezes>0)return S.streak;return 0};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function uni(){
  const b=window.UNI[S.uni]||window.UNI.Genel,t=S.target||b.target,d=Math.round((t-b.target)*.06);
  const f=S.focus==='M'?.2:S.focus==='RW'?-.2:0;
  return Object.assign({},b,{n:b===window.UNI.Genel?t+'+':b.n,target:t,mix:clamp(b.mix+f,.3,.75),accM:clamp(b.accM+d,60,98),accR:clamp(b.accR+d,60,98)});
}
const daysLeft=()=>{if(!S.exam)return null;const d=dayDiff(dk(),S.exam);return d>=0?d:null};
// kalan konuların sırasını yeni tercihlere göre diz; ilerleme korunur
function replan(){
  if(!S.placed||!S.queue.length)return;
  const keep=S.prog[S.queue[0]]?[S.queue[0]]:[];
  S.queue=keep.concat(buildQueue(1,1,uni().mix,new Set(S.done.concat(keep))).filter(id=>S.queue.includes(id)));
}
function myPlan(){
  const out=[],d=daysLeft(),left=S.queue.length;
  if(d!==null){const w=Math.max(1,Math.ceil(d/7));out.push(`Sınava ${d} gün: haftada yaklaşık ${Math.ceil(left*4/w)} ders (${left} konu kaldı)`);out.push(d<=45?'Her hafta bir deneme çöz':'İki haftada bir deneme çöz')}
  const weak=SKILLS.filter(s=>status(s.id)==='weak').map(s=>s.id).concat((S.diag&&S.diag.weak)||[]).filter(id=>!S.done.includes(id));
  const top=[...new Set(weak)].slice(0,3);
  if(top.length)out.push('Öncelikli konuların: '+top.map(id=>SK[id].name).join(', '));
  if(S.focus==='M'||S.focus==='RW')out.push((S.focus==='M'?'Math':'Reading & Writing')+' zayıf dedin, yolunda ona ağırlık verdim');
  return out;
}
const tierOf=()=>Math.min(Math.max(S.grade||9,9),12);

/* ---------- beceri hâkimiyeti ---------- */
const sk=id=>S.skills[id]||(S.skills[id]={h:[],n:0,due:null,iv:2,remN:null});
function rec(id,ok){const s=sk(id);s.h.push(ok?1:0);if(s.h.length>12)s.h.shift();s.n++}
function score(id){const s=S.skills[id];if(!s||!s.h.length)return null;let a=0,b=0,w=1;for(let i=s.h.length-1;i>=0;i--){a+=s.h[i]*w;b+=w;w*=.85}return a/b}
function status(id){const s=S.skills[id];if(!s||!s.n)return 'new';const sc=score(id);if(s.h.length>=4&&sc<.6)return 'weak';if(s.h.length>=6&&sc>=.85)return 'strong';return 'learning'}
const isLearned=id=>S.done.includes(id);
function logDay(ok,xp){const k=dk(),L=S.log[k]||(S.log[k]={n:0,ok:0,xp:0});if(ok!==null){L.n++;if(ok)L.ok++}L.xp+=xp||0}

/* ---------- soru havuzu ---------- */
const QS=window.QS;
const staticFor=id=>QS.filter(q=>q.skill===id);
function genQ(id,d){if(!GEN[id])return null;const base=Math.floor(Math.random()*1e9);for(let i=0;i<12;i++){const q=genSeeded(id,d,base+i);if(q)return q}return null}
/* ---- cevabı yazılan (grid-in) soru: sayısal cevaplı Math üreteç sorularının bir kısmı şıksız sorulur ---- */
const NUMRE=/^[−-]?\d+(\.\d+)?(\/\d+)?$/;
function toFill(q){
  const right=q.o&&q.o[q.a];
  if(!right||right.length>7||!NUMRE.test(right)||/which|one of|a solution|possible|could be|following/i.test(q.q))return q;
  return Object.assign({},q,{t:'fill',ans:[right.replace('−','-')]});
}
function numOf(s){
  s=String(s==null?'':s).trim().replace(/[−–]/g,'-').replace(/,/g,'.').replace(/\s+/g,'');
  const m=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if(m)return +m[2]===0?NaN:+m[1]/+m[2];
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:NaN;
}
function fillOk(q,v){const a=numOf(v);return !isNaN(a)&&(q.ans||[]).some(x=>{const b=numOf(x);return Math.abs(a-b)<=1e-4*Math.max(1,Math.abs(b))})}
function qFor(id,d,avoid,noFill){
  const q=qFor0(id,d,avoid);
  if(q&&!noFill&&q.id&&q.id[0]==='g'&&SK[id]&&SK[id].sec==='M'&&Math.random()<.3)return toFill(q);
  return q;
}
function qFor0(id,d,avoid){
  const st=staticFor(id),hasGen=!!GEN[id];
  const tryGen=()=>{for(let i=0;i<8;i++){const c=genQ(id,d);if(c&&!avoid.has(c.q))return c}return null};
  const tryStatic=()=>{
    const pool=st.filter(x=>!avoid.has(x.q));
    if(!pool.length)return null;
    const sc=x=>(S.seen[x.id]||0)+Math.abs(x.d-d)*.7+Math.random()*1.2;
    pool.sort((a,b)=>sc(a)-sc(b));return pool[0];
  };
  // üreteç varsa %75 üreteçten; biri tükenirse ötekine düşülür (eskiden statik havuz bitince soru dönmüyordu)
  const q=(hasGen&&(!st.length||Math.random()<.75))?(tryGen()||tryStatic()):(tryStatic()||(hasGen?tryGen():null));
  if(q)avoid.add(q.q);
  return q;
}
// bir beceriden n soru; havuz yetmezse aynı bölümdeki komşu becerilerden tamamla
function qsFor(id,n,d,avoid){
  const out=[];
  for(let i=0;i<n;i++){const q=qFor(id,d,avoid);if(q)out.push(q);else break}
  if(out.length<n){
    const s=SK[id],kin=shuf(SKILLS.filter(x=>x.sec===s.sec&&x.id!==id&&x.stage<=s.stage&&(isLearned(x.id)||x.stage===s.stage)));
    for(const k of kin){if(out.length>=n)break;const q=qFor(k.id,d,avoid);if(q)out.push(q)}
  }
  return out;
}
function reviewExtras(skip,n,avoid){
  const pool=shuf(Object.keys(S.skills).filter(id=>id!==skip&&S.skills[id].n>0&&SK[id]));
  const out=[];for(const id of pool){if(out.length>=n)break;const q=qFor(id,2,avoid);if(q)out.push(q)}return out;
}

/* ---------- ders türleri ---------- */
const NODE_NAMES=['Anlatım','Alıştırma','Pekiştirme','Beceri sınavı'];
const REM_NAMES=['Yeniden anlatım','Rehberli alıştırma','Kontrol sınavı'];
function buildLesson(kind,id,step){
  const avoid=new Set(),s=id?SK[id]:null;let list=[];
  if(kind==='cur'){
    if(step===0)list=qsFor(id,4,1,avoid);
    else if(step===1)list=qsFor(id,6,2,avoid);
    else if(step===2)list=qsFor(id,5,s.stage>=3?3:2,avoid).concat(reviewExtras(id,1,avoid));
    else list=qsFor(id,7,s.stage>=3?3:2,avoid).concat(reviewExtras(id,1,avoid));
  }else if(kind==='rem'){
    if(step===0)list=qsFor(id,4,1,avoid);
    else if(step===1)list=qsFor(id,6,Math.random()<.5?1:2,avoid);
    else list=qsFor(id,8,2,avoid);
  }else if(kind==='free'){
    const st=status(id),d=st==='weak'?1:st==='strong'?3:2;
    list=qsFor(id,8,d,avoid);
  }else if(kind==='review'){
    list=reviewQs(avoid);
  }
  return shuf(list).slice(0,9);
}
function dueSkills(){const t=dk();return Object.keys(S.skills).filter(id=>SK[id]&&S.skills[id].n>0&&((S.skills[id].due&&S.skills[id].due<=t)||status(id)==='weak'))}
function reviewQs(avoid){
  const ids=shuf(dueSkills()),out=[];
  for(const id of ids){if(out.length>=6)break;const q=qFor(id,status(id)==='weak'?1:2,avoid);if(q)out.push(q)}
  for(const m of shuf(S.mistakes)){if(out.length>=8)break;if(!avoid.has(m.q)){avoid.add(m.q);out.push(m)}}
  return out;
}

/* ---------- yol ---------- */
function buildQueue(sM,sRW,uniMix,skip){
  skip=skip||new Set();const q=[];const pat=uniMix>=.6?['M','M','RW']:uniMix<=.45?['RW','RW','M']:['M','RW'];
  for(let st=1;st<=4;st++){
    const L={M:SKILLS.filter(s=>s.stage===st&&s.sec==='M'&&st>=sM&&!skip.has(s.id)),RW:SKILLS.filter(s=>s.stage===st&&s.sec==='RW'&&st>=sRW&&!skip.has(s.id))};
    let i=0;while(L.M.length||L.RW.length){const sec=pat[i++%pat.length];const x=L[sec].shift()||L[sec==='M'?'RW':'M'].shift();if(x)q.push(x.id)}
  }
  return q;
}
function startPath(sM,sRW){
  S.queue=buildQueue(sM,sRW,uni().mix);S.done=[];S.prog={};
  SKILLS.forEach(s=>{if(s.stage<(s.sec==='M'?sM:sRW)){S.done.push(s.id);const k=sk(s.id);if(!k.n){k.h=[1,1,1,1];k.n=4}k.due=addDays(dk(),5)}});
  S.queue=S.queue.filter(id=>!S.done.includes(id));
  S.placed=true;save();
}
function activeUnits(){
  const u=[];
  S.rem.forEach(r=>u.push({kind:'rem',id:r.id,step:r.step||0,steps:3}));
  S.queue.slice(0,2).forEach(id=>u.push({kind:'cur',id,step:(S.prog[id]&&S.prog[id].step)||0,steps:4}));
  return u;
}
function nextNode(){const u=activeUnits()[0];return u||null}

/* ---------- ders sonu ---------- */
function scanWeak(touched){
  const out=[];
  touched.forEach(id=>{
    const s=S.skills[id];if(!s||!SK[id])return;
    if(status(id)!=='weak'||S.rem.some(r=>r.id===id)||S.queue[0]===id)return;
    if(!(isLearned(id)||S.prog[id]))return;
    if(s.remN!=null&&s.n-s.remN<6)return;
    S.rem.push({id,step:0,ts:Date.now()});s.remN=s.n;out.push(id);
  });
  return out;
}
function advance(Z){
  const acc=Z.correct/Z.list.length;Z.unitDone=false;Z.fixDone=false;Z.advanced=false;
  const need=(Z.kind==='cur'&&Z.step===3)||(Z.kind==='rem'&&Z.step===2)?.7:.6;
  Z.passed=acc>=need;
  if(!Z.passed)return;
  const id=Z.id;
  if(Z.kind==='cur'){
    const first=S.queue[0];if(id!==first)return;
    const p=S.prog[id]||(S.prog[id]={step:0});if(p.step!==Z.step)return;
    p.step++;Z.advanced=true;
    if(p.step>=4){S.queue.shift();S.done.push(id);const k=sk(id);k.due=addDays(dk(),3);k.iv=3;Z.unitDone=true}
  }else if(Z.kind==='rem'){
    const r=S.rem[0];if(!r||r.id!==id||(r.step||0)!==Z.step)return;
    r.step=(r.step||0)+1;Z.advanced=true;
    if(r.step>=3){S.rem.shift();const k=sk(id);k.due=addDays(dk(),2);k.iv=2;k.h=k.h.slice(-3);Z.fixDone=true}
  }
}
function finishLesson(Z){
  const t=dk(),d=S.last?dayDiff(S.last,t):null;
  const acc=Z.correct/Z.list.length;
  Z.xp=Z.correct*10+(Z.correct===Z.list.length?10:0);Z.firstToday=d!==0;
  if(d!==0){
    if(d===1)S.streak++;else if(d===2&&S.freezes>0){S.freezes--;S.streak++}else S.streak=1;
    if(S.streak%7===0&&S.freezes<2)S.freezes++;
    S.last=t;S.best=Math.max(S.best,S.streak);
  }
  S.stat=S.stat||{};if(acc===1&&Z.list.length>=5)S.stat.perfect=(S.stat.perfect||0)+1;S.stat.combo=Math.max(S.stat.combo||0,Z.bestCombo||0);
  S.recent=(S.recent||[]);S.recent.push(acc);if(S.recent.length>5)S.recent.shift();
  advance(Z);
  if(Z.kind==='review'&&acc>=.75)Object.keys(Z.skillsTouched||{}).forEach(id=>{const k=sk(id);k.iv=Math.min(30,(k.iv||2)*2);k.due=addDays(t,k.iv)});
  if(Z.kind!=='placement'&&Z.kind!=='mock')Z.newRem=scanWeak(Object.keys(Z.skillsTouched||{}));else Z.newRem=[];
  const prev=S.todayXp;S.xp+=Z.xp;S.todayXp+=Z.xp;Z.goalHit=S.todayXp>=S.goal&&prev<S.goal;S.lessons++;
  logDay(null,Z.xp);
  Z.rankUp=rankUpCheck();Z.newBadges=checkBadges();
  save();
}
function recordAnswer(Z,q,ok,hinted){
  const id=q.skill;if(id&&SK[id]){rec(id,ok&&!hinted);(Z.skillsTouched=Z.skillsTouched||{})[id]=1}
  if(q.id&&q.id[0]!=='g')S.seen[q.id]=(S.seen[q.id]||0)+1;
  logDay(ok,0);
  const i=S.mistakes.findIndex(m=>m.q===q.q);
  if(ok){if(i>=0&&(Z.kind==='review'||Z.kind==='free'||Z.kind==='mistakes'||Z.kind==='tutor'))S.mistakes.splice(i,1)}
  else if(i<0){S.mistakes.unshift({id:q.id,skill:q.skill,c:q.c,d:q.d,q:q.q,o:q.o,a:q.a,e:q.e,w:q.w,r:q.r,p:q.p,t:q.t,ans:q.ans,tr:q.tr});if(S.mistakes.length>60)S.mistakes.pop()}
  save();
}

/* ---------- tanı sınavı: beceri bazlı, uyarlamalı ---------- */
// Her beceriden 1 soru sorulur (Math 22, R&W 17, en fazla 39 soru). İki bölüm sırayla ilerler.
// Soru zorluğu o bölümdeki son iki cevaba göre ayarlanır. Bir aşamada doğruluk %40'ın altına düşerse
// o bölümde daha üst aşamalar sorulmaz (öğrenciyi boş yere yormayız).
// "Bilmiyorum" seçeneği var: tahmin gürültüsünü azaltır.
const REF_T={M:95,RW:71}; // gerçek dijital SAT: soru başına yaklaşık saniye (35dk/22, 32dk/27)
function dgInit(){
  const D={turn:'M',res:{},avoid:new Set()};
  ['M','RW'].forEach(sec=>{
    const by={};for(let st=1;st<=4;st++)by[st]=shuf(SKILLS.filter(s=>s.sec===sec&&s.stage===st)).map(s=>s.id);
    D[sec]={by,st:1,i:0,ans:[],run:[],stop:false};
  });
  return D;
}
function dgLeft(D){
  let n=0;['M','RW'].forEach(sec=>{const g=D[sec];if(g.stop)return;for(let st=g.st;st<=4;st++)n+=g.by[st].length-(st===g.st?g.i:0)});
  return n;
}
function dgDiff(g){
  const base=[1,2,2,3][g.st-1],r=g.run.slice(-2);
  if(r.length===2&&r[0]&&r[1])return Math.min(3,base+1);
  if(r.length===2&&!r[0]&&!r[1])return Math.max(1,base-1);
  return base;
}
function dgTake(D,sec){
  const g=D[sec];
  while(!g.stop){
    if(g.i>=g.by[g.st].length){
      const a=g.ans,acc=a.length?a.filter(Boolean).length/a.length:1;
      if(g.st>=4||(a.length>=3&&acc<.4)){g.stop=true;break}
      g.st++;g.i=0;g.ans=[];continue;
    }
    const id=g.by[g.st][g.i++],d=dgDiff(g),q=qFor(id,d,D.avoid,true);
    if(q){D.avoid.add(q.q);return Object.assign({},q,{skill:id,ps:g.st,dsec:sec,dd:d})}
  }
  return null;
}
function dgNextQ(D){
  for(let t=0;t<2;t++){
    const sec=D.turn;D.turn=sec==='M'?'RW':'M';
    const q=dgTake(D,sec);if(q)return q;
  }
  return null;
}
function dgRecord(Z,q,ok,idk){
  const D=Z.dg,g=D[q.dsec];
  g.ans.push(ok);g.run.push(ok);
  D.res[q.skill]={ok:!!ok,idk:!!idk,d:q.dd,st:q.ps,t:Math.max(1,Math.round((Date.now()-(Z.t0||Date.now()))/1000))};
}
function startPathDiag(ok){
  S.queue=buildQueue(1,1,uni().mix,ok);S.done=[];S.prog={};
  ok.forEach(id=>{S.done.push(id);const k=sk(id);k.iv=2;k.due=addDays(dk(),2)});
  S.queue=S.queue.filter(id=>!S.done.includes(id));
  S.placed=true;save();
}
function finishPlacement(Z){
  const D=Z.dg,res=D.res,ids=Object.keys(res),okIds=ids.filter(id=>res[id].ok);
  const weak=ids.filter(id=>!res[id].ok).sort((a,b)=>(SK[a].stage-SK[b].stage)||((res[b].idk?1:0)-(res[a].idk?1:0)));
  const sec={};
  ['M','RW'].forEach(s=>{
    const mine=ids.filter(id=>SK[id].sec===s),n=mine.length,ok=mine.filter(id=>res[id].ok).length;
    const ts=mine.filter(id=>!res[id].idk).map(id=>res[id].t);
    let lvl=4;
    for(let st=1;st<=4;st++){
      const x=mine.filter(id=>SK[id].stage===st);
      if(!x.length||x.filter(id=>res[id].ok).length/x.length<.6){lvl=st;break}
    }
    sec[s]={n,ok,lvl,idk:mine.filter(id=>res[id].idk).length,avgT:ts.length?Math.round(ts.reduce((a,b)=>a+b,0)/ts.length):null,
      untested:SKILLS.filter(k=>k.sec===s&&!(k.id in res)).length};
  });
  startPathDiag(new Set(okIds));
  const left=S.queue.length,lpd=Math.max(1,S.goal/70),weeks=Math.max(1,Math.ceil(left*4/lpd/7));
  S.diag={date:dk(),n:ids.length,pct:ids.length?okIds.length/ids.length:0,sec,ok:okIds,weak,idk:ids.filter(id=>res[id].idk),left,weeks,goal:S.goal};
  Z.placement=S.diag;save();
}
const placeLabel=s=>window.STAGES[s-1];

/* ---------- mini deneme ---------- */
const MOCK_PLANS={
  mini:[{sec:'RW',n:8,min:10},{sec:'RW',n:8,min:10},{sec:'M',n:8,min:13},{sec:'M',n:8,min:13}],
  mid:[{sec:'RW',n:14,min:17},{sec:'RW',n:14,min:17},{sec:'M',n:12,min:19},{sec:'M',n:12,min:19}],
  full:[{sec:'RW',n:27,min:32},{sec:'RW',n:27,min:32},{sec:'M',n:22,min:35},{sec:'M',n:22,min:35}]
};
const MOCK_INFO={mini:['Mini','4 modül, 8 soru','≈ 46 dk'],mid:['Orta','4 modül, 12-14 soru','≈ 72 dk'],full:['Tam','Gerçek dijital SAT: 27+27 R&W, 22+22 Math','≈ 134 dk']};
const MOCK_PLAN=MOCK_PLANS.mini;
function mockQs(sec,n,mode){
  const D={mix:[1,1,2,2,2,3,3,2],hard:[2,3,3,3,3,3,2,3],easy:[1,1,1,2,2,1,2,2]}[mode];
  const lim=mode==='hard'?[2,4]:mode==='easy'?[1,3]:[1,4];
  const ids=SKILLS.filter(s=>s.sec===sec&&s.stage>=lim[0]&&s.stage<=lim[1]).map(s=>s.id);
  const avoid=new Set(),out=[];let guard=0;
  while(out.length<n&&guard++<80){const q=qFor(pick(ids),D[out.length%D.length],avoid);if(q)out.push(Object.assign({},q))}
  return out;
}
function mockScore(mods){
  const out={};
  for(const sec of ['RW','M']){
    const ms=mods.filter(m=>m.sec===sec&&m.done);if(ms.length<2){out[sec]=null;continue}
    const wt=d=>d===1?1:d===2?1.4:2,p=m=>{let a=0,b=0;m.list.forEach((q,i)=>{b+=wt(q.d);if(m.ok[i])a+=wt(q.d)});return b?a/b:0};
    const p1=p(ms[0]),p2=p(ms[1]),hard=ms[1].mode==='hard';
    const f=.35*p1+.65*p2*(hard?1:.75);
    const mid=Math.max(200,Math.min(800,Math.round((200+600*f)/10)*10));
    out[sec]={mid,lo:Math.max(200,mid-40),hi:Math.min(800,mid+40),p1,p2,hard};
  }
  return out;
}

/* ---------- rütbe, rozet, yedek ---------- */
const RANKS=[[0,'Yavru Ayı'],[150,'Çırak Ayı'],[500,'Kamp Ayısı'],[1200,'Orman Bekçisi'],[2500,'Kıdemli Ayı'],[5000,'Alfa Ayı'],[9000,'Kutup Efsanesi']];
function rankOf(xp){xp=xp==null?S.xp:xp;let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});const nx=RANKS[i+1];return{i,name:RANKS[i][1],next:nx?nx[1]:null,from:RANKS[i][0],to:nx?nx[0]:null,pct:nx?Math.round((xp-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100}}
function rankUpCheck(){const r=rankOf(),was=S.stat&&S.stat.rank!=null?S.stat.rank:0;S.stat=S.stat||{};S.stat.rank=r.i;return r.i>was?r.name:null}
const totals=()=>{let n=0,ok=0;Object.values(S.log||{}).forEach(l=>{n+=l.n||0;ok+=l.ok||0});return{n,ok}};
const BADGES=[
  ['ilk','İlk Adım','İlk dersini bitir.','🐾',()=>S.lessons>=1],
  ['seri3','Isındı','3 gün üst üste çalış.','🔥',()=>S.best>=3],
  ['seri7','Haftalık','7 gün üst üste çalış.','📅',()=>S.best>=7],
  ['seri30','Kış Uykusuna Yok','30 gün üst üste çalış.','❄️',()=>S.best>=30],
  ['q100','Yüzlük','Toplam 100 soruyu doğru çöz.','💯',()=>totals().ok>=100],
  ['q500','Beşyüzlük','Toplam 500 soruyu doğru çöz.','🏹',()=>totals().ok>=500],
  ['q2000','İki Bin','Toplam 2000 soruyu doğru çöz.','🏔️',()=>totals().ok>=2000],
  ['perf','Hatasız','Hatasız bir ders bitir.','⭐',()=>(S.stat.perfect||0)>=1],
  ['perf10','Hata Yapmaz','10 hatasız ders bitir.','🌟',()=>(S.stat.perfect||0)>=10],
  ['combo10','Durdurulamaz','Bir derste 10 üst üste doğru yap.','⚡',()=>(S.stat.combo||0)>=10],
  ['fill','Şıksız Çözüm','Şık olmayan 20 soruyu doğru yaz.','✍️',()=>(S.stat.fillOk||0)>=20],
  ['ders1','Öğrenci','Misha’dan ilk özel dersini al.','🎓',()=>(S.stat.tutor||0)>=1],
  ['usta','Ustalaştın','Bir özel derste zor seviyede üç üst üste doğru yap.','🏅',()=>(S.stat.mastered||0)>=1],
  ['diag','Misha Seni Tanıdı','Tanı sınavını bitir.','🐻',()=>!!S.diag],
  ['mock','Sınav Havası','Bir deneme sınavını bitir.','📝',()=>(S.mocks||[]).length>=1],
  ['full','Tam Sınav','Tam uzunlukta denemeyi bitir.','🏁',()=>(S.mocks||[]).some(m=>m.size==='full')],
  ['sk10','On Konu','10 konuyu bitir.','🧩',()=>S.done.length>=10],
  ['sk25','Yarı Yol','25 konuyu bitir.','🧭',()=>S.done.length>=25],
  ['sk39','Hepsi','Tüm konuları bitir.','👑',()=>S.done.length>=SKILLS.length],
  ['clean','Defter Temiz','5+ ders yaptıktan sonra hata defterini boşalt.','🧹',()=>S.lessons>=5&&S.mistakes.length===0],
  ['xp1000','Bin XP','Toplam 1000 XP kazan.','💎',()=>S.xp>=1000],
  ['respect','Ayının Saygısı','Acımasız modda 7 gün seri yap.','🤝',()=>S.tone===2&&S.best>=7],
  ['calc','Hesap Ustası','Hesap makinesini 10 kez kullan.','🧮',()=>(S.calcUses||0)>=10]
];
function checkBadges(){S.badges=S.badges||{};S.stat=S.stat||{};const out=[];BADGES.forEach(b=>{if(!S.badges[b[0]]){let ok=false;try{ok=b[4]()}catch(e){}if(ok){S.badges[b[0]]=dk();out.push(b)}}});return out}
function exportBackup(){
  if(NATIVE&&NP('Share')){NP('Share').share({title:'Misha SAT backup',text:JSON.stringify({app:'mishaSAT',v:2,state:S})});return}
  const blob=new Blob([JSON.stringify({app:'mishaSAT',v:2,at:new Date().toISOString(),state:S})],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='misha-yedek-'+dk()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}
function importBackup(input){
  const f=input.files&&input.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    try{
      const o=JSON.parse(r.result),st=o&&o.state;
      if(!st||typeof st!=='object'||!('skills' in st)||!('xp' in st))throw new Error('bad');
      if(!confirm('Bu yedek şu anki ilerlemenin yerine geçecek. Devam edilsin mi?'))return;
      localStorage.setItem(KEY,JSON.stringify(st));location.reload();
    }catch(e){alert('Bu dosya geçerli bir Misha yedeği değil.')}
  };
  r.readAsText(f);
}
function reportQ(btn,q){
  S.reports=S.reports||[];
  if(!S.reports.some(x=>x.q===q.q))S.reports.push({date:dk(),skill:q.skill,id:q.id,q:q.q,p:q.p||null,o:q.o,a:q.a});
  if(S.reports.length>80)S.reports.shift();
  save();if(btn){btn.textContent='Not aldım, teşekkürler';btn.disabled=true}
}
