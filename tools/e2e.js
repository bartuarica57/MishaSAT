// Tarayıcı olmadan uygulamayı baştan sona dener (sahte DOM). Kullanım: node tools/e2e.js
// Kapsam: 39 becerinin dersleri, tanı sınavı, tam deneme, özel ders (öğretme sayfaları + seviye ayarlı alıştırma), ekranlar.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/src="((?:data|js)\/[^"]+)"/g)].map(m=>m[1]);
const head=`global.window=global;
const el=()=>({innerHTML:'',classList:{add(){},remove(){},toggle(){}},offsetWidth:0,style:{},dataset:{},addEventListener(){},appendChild(){},remove(){},value:'x',textContent:'',disabled:false,setAttribute(){}});
const APP=el();
global.document={querySelector:s=>s==='#app'?APP:el(),getElementById:()=>el(),addEventListener(){},createElement:el,body:el(),documentElement:el()};
global.navigator={};global.location={protocol:'file:'};global.scrollTo=()=>{};global.requestAnimationFrame=()=>{};
const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.alert=()=>{};global.confirm=()=>true;
`;
const body=String.raw`
const errs=[];
function chk(name,fn){try{const h=fn();if(typeof h==='string'&&(h.includes('undefined')||h.includes('NaN')))errs.push(name+': undefined/NaN içeriyor');return h}catch(e){errs.push(name+': '+e.stack.split('\n').slice(0,3).join(' | '));return''}}
S.grade=11;S.name='Ali';S.uni=Object.keys(UNI)[0];S.goal=50;S.placed=true;S.queue=SKILLS.map(s=>s.id);
console.log('şablon:',TPL_ALL.length);
function answer(q,good){if(q.t==='fill'){Z.val=good?q.ans[0]:'999';fillIn({value:Z.val})}else Z.pick=Z.opts.findIndex(o=>good?o.i===q.a:o.i!==q.a)}
// 1) her becerinin dersi
let total=0,badId=0;
SKILLS.forEach(s=>[0,1,2].forEach(st=>{try{startLesson('free',s.id,st);let n=0;while(view==='quiz'&&n<60){n++;const q=Z.list[Z.i];total++;
  if(q.id&&q.id[0]==='g'){const r=regenById(q.id);if(!r||r.q!==q.q)badId++}
  chk('quiz '+s.id,()=>quiz());answer(q,true);check();if(view==='quiz'){chk('quiz2 '+s.id,()=>quiz());next()}}}catch(e){errs.push('ders '+s.id+': '+e.message)}}));
console.log('ders sorusu:',total,'| kimlik uyuşmazlığı:',badId);
// 2) tanı sınavı
startLesson('placement');let n=0;while(view==='quiz'&&n<60){n++;chk('dg',()=>quiz());if(n%6===0)dgIdk();else{answer(Z.list[Z.i],true);check()}}
console.log('tanı sınavı:',n,'soru ->',view);chk('placeres',()=>placeres());
// 3) tam deneme
S.mockSize='full';startMock();
for(let m=0;m<4;m++){chk('modül hazır',()=>examView());exStart();const L=EX.qs;for(let i=0;i<L.length;i++){chk('mockq',()=>examView());const q=L[i];if(q.t==='fill')exFill({value:String(q.ans[0])});else exSel(EX.opts[EX.i].findIndex(o=>o.i===q.a));if(i<L.length-1)exNext()}exNext();chk('gözden geçir',()=>examView());exFinish()}
console.log('deneme:',view);chk('mockres',()=>mockres());
// 4) özel ders
chk('tutorMenu',()=>{openTutor();return tutorMenu()});
const sg=tutorSuggest();console.log('Misha’nın önerisi:',sg.slice(0,3).map(x=>x.id+'('+x.why+')').join(', ')||'-');
let tsess=0,levels=new Set(),redo=0,mastered=0,ended=0;
SKILLS.forEach(s=>{
  try{
    startTutor(s.id);for(let p=0;p<3;p++){TS.page=p;if(p===1)TS.step=SK[s.id].learn.ex.steps.length;if(p===2)TS.rev=true;chk('teach '+s.id+' p'+p,()=>tutorTeach())}
    startTutorPractice();tsess++;
    // senaryo: ilk 2 doğru, 1 yanlış, sonra hepsi doğru (seviye yükselir, aynı kalıp tekrar gelir, ustalık)
    const plan=[1,1,0,1,1,1,1,1];let k=0;
    while(view==='quiz'&&Z&&Z.kind==='tutor'&&k<12){const q=Z.list[Z.i];levels.add(q.d);if(q.redo)redo++;
      chk('tq '+s.id,()=>quiz());answer(q,plan[k++%plan.length]===1);check();
      if(view==='quiz'){chk('tq2 '+s.id,()=>quiz());if(Z.tutor.redo)redo++;next()}}
    if(view==='tutorres'){ended++;if(Z.tutor.mastered)mastered++;chk('tutorres '+s.id,()=>tutorres())}
  }catch(e){errs.push('özel ders '+s.id+': '+e.stack.split('\n').slice(0,2).join(' | '))}
});
console.log('özel ders oturumu:',tsess,'| bitti:',ended,'| ustalık:',mastered,'| görülen seviyeler:',[...levels].sort().join(','),'| “aynı kalıp” tekrarı:',redo);
console.log('özel ders rozeti:',!!(S.badges&&S.badges.ders1),'| XP',S.xp,'| rütbe',rankOf().name);
// ustalık: hepsi doğru → 2 doğru (orta), 2 doğru (zor), 3 doğru (ustalık) = 7 soruda biter
startTutor('m-lin1');startTutorPractice();let qn=0;
while(view==='quiz'&&Z&&Z.kind==='tutor'&&qn<12){qn++;const q=Z.list[Z.i];answer(q,true);check();if(process.env.DBG)console.log('  soru',qn,'d'+q.d,'sonra seviye',Z.tutor.level,'seri',Z.tutor.streakOk,'ustalık',!!Z.tutor.mastered);if(view==='quiz')next()}
console.log('ustalık testi:',view==='tutorres'&&Z.tutor.mastered?'tamam ('+qn+' soruda)':'BAŞARISIZ view='+view+' soru='+qn);
if(!(view==='tutorres'&&Z.tutor.mastered&&qn===7))errs.push('ustalık akışı beklenen 7 soruda bitmedi');
else chk('tutorres ustalık',()=>tutorres());
// 5) ekranlar
reportQ(null,{q:'x',skill:'m-lin1',id:'g:m-lin1:1:123',o:['a','b','c','d'],a:0});
['home','settings','profile','mockMenu','skillMap','tacticsView'].forEach(f=>chk(f,()=>eval(f)()));TX='t';chk('taktik',()=>tacticsView());DESMOS.forEach(d=>{DL=d.id;chk('desmos '+d.id,()=>dlesson());if(!SK[d.skill])errs.push('desmos beceri yok '+d.skill)});
startLesson('free','m-quad',0);Z.correct=0;Z.list.forEach((_,i)=>Z.okMap[i]=false);Z.xp=0;finishLesson(Z);chk('result düşük',()=>result());
['en','ru'].forEach(l=>{S.lang=l;['home','settings','profile','tacticsView'].forEach(f=>chk(f+' '+l,()=>eval(f)()));['good','bad','combo','done','idle','late','risk','lost','comeback','due','nag'].forEach(k=>{const t=say(k,{streak:3,days:4,due:2,h:23,combo:3,xp:50});if(!t||/undefined/.test(t))errs.push('say '+k+' '+l)});['good','bad','combo','idle'].forEach(k=>{if(!jk('M',k,{combo:3,h:23,streak:3})||!jk('P',k,{combo:3}))errs.push('jk '+k+' '+l)})});S.lang='tr';
{const a=dailyQ(),b=dailyQ();if(!a||a.q!==b.q||a.o.join()!==b.o.join())errs.push('günün sorusu deterministik değil')}
startLesson('daily');if(view!=='quiz')errs.push('daily start');Z.pick=0;check();next();if(view!=='dailyres')errs.push('daily end '+view);chk('dailyres',()=>dailyres());chk('dailyCard',()=>dailyCard());chk('weekCard',()=>weekCard());S.daily=null;
{const q=dailyQ();CH=window.regenById(q.id);if(!CH||CH.q!==q.q)errs.push('regenById günün sorusunu üretmedi');startChallenge(CH);if(view!=='quiz')errs.push('challenge start');Z.pick=0;check();next();if(view!=='challengeres')errs.push('challenge end '+view);chk('challengeres',()=>challengeres());CH=null;
 const pl=b64d(planLink().split('#p=')[1]);if(pl.u!==S.uni)errs.push('plan bağlantısı');const cp=cleanPlan(pl);if(!cp||cp.uni!==S.uni)errs.push('cleanPlan');if(cleanPlan({u:'<x>',t:1})!==null)errs.push('cleanPlan doğrulama');
 chk('shareCard',()=>shareCard());if(!reportText().includes('Misha SAT'))errs.push('reportText')}
{const ck=(s,v,x)=>{let g;try{g=calcParse(s).f(x||0)}catch(e){g='HATA '+e.message}if(!(Math.abs(g-v)<1e-9))errs.push('calc '+s+' = '+g+', beklenen '+v)};
 ck('2+3*4',14);ck('(2+3)*4',20);ck('2^3^2',512);ck('-2^2',-4);ck('2x+1',7,3);ck('3(x+1)',12,3);ck('(x+1)(x-1)',8,3);ck('|x-5|',2,3);ck('sqrt(16)+abs(-3)',7);ck('1234*5678',7006652);ck('2pi',2*Math.PI);ck('x^2-4',5,3);ck('1/2x',1/6,3);ck('2^-1',0.5);ck('1/2*x',1.5,3);ck('sin(0)+cos(0)',1);ck('6/2(1+2)',1);
 const kinds=[['y=x^2-4','fn'],['x=3','vl'],['(2,5)','pt'],['1234*5678','val'],['2+','err'],['y=','err'],['x^2+y^2=25','imp'],['3x+y=13','fn'],['y=2x+3','fn'],['','empty'],['abc','err']];
 kinds.forEach(([s,k])=>{if(calcRow(s).k!==k)errs.push('calcRow '+s+' -> '+calcRow(s).k+', beklenen '+k)});
 const P=calcPoints([calcRow('y=x^2-4'),calcRow('y=2x+3'),calcRow('y=-x+6')],-10,10),has=(x,y)=>P.some(p=>Math.abs(p.x-x)<1e-3&&Math.abs(p.y-y)<1e-3);
 if(!has(2,0)||!has(-2,0)||!has(0,-4)||!has(1,5))errs.push('calcPoints eksik: '+JSON.stringify(P.map(p=>[+p.x.toFixed(2),+p.y.toFixed(2)])));
 if(calcFmt(1/3)!=='0.3333333333'||calcFmt(7006652)!=='7006652')errs.push('calcFmt');
 Object.keys(DTIPS).forEach(k=>{if(!SK[k])errs.push('DTIPS beceri yok '+k);DTIPS[k].x.forEach(r=>{if(calcRow(r).k==='err')errs.push('DTIPS satırı hatalı: '+r)})});
 if(DESMOS.filter(d=>d.type.every(r=>calcRow(r).k!=='err')).length<7)errs.push('hesap makinesi çok az Desmos dersini destekliyor');
 if(Math.abs(calcRow('3x+y=13').f(3)-4)>1e-9)errs.push('3x+y=13 çözümü');
 {const r=calcRow('x^2+y^2=25');if(Math.abs(r.g(3,4))>1e-9||r.g(0,0)>=0)errs.push('çember g')}
 chk('desmosHint',()=>desmosHint({c:'M',skill:'m-sys',q:'x 1234',o:[]},false));chk('skillDesmos',()=>skillDesmos('m-quad'))}
console.log(errs.length?'HATALAR ('+errs.length+'):\n'+errs.slice(0,15).join('\n'):'HATA YOK');
process.exit(errs.length?1:0);
`;
let src=head;files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n');
(0,eval)(src+body);
