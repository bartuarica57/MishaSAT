/* ---------- Misha'dan özel ders ----------
   Akış: kural → Misha örneği adım adım çözer → benzer soru + tuzaklar → seviye ayarlı alıştırma.
   Alıştırma: iki doğru üst üste → bir üst seviye, yanlış → bir alt seviye ve “aynı kalıptan yeni sayılarla” bir soru daha.
   Zor seviyede üç doğru üst üste → ustalık, ders biter. En fazla 8 soru. */
let TS=null,TT='M';
const LVL=['Kolay','Orta','Zor'];
const WHY={rem:'Son sorularda zorlandın',weak:'Hâkimiyetin düşük',diag:'Tanı sınavında eksik çıktı',low:'En düşük hâkimiyetli konularından biri',next:'Yolundaki sıradaki konu'};

function tutorSuggest(){
  const out=[],add=(id,why)=>{if(id&&SK[id]&&!out.some(x=>x.id===id))out.push({id,why})};
  (S.rem||[]).forEach(r=>add(r.id,'rem'));
  SKILLS.filter(s=>status(s.id)==='weak').sort((a,b)=>mastery(a.id)-mastery(b.id)).forEach(s=>add(s.id,'weak'));
  ((S.diag&&S.diag.weak)||[]).forEach(id=>add(id,'diag'));
  SKILLS.filter(s=>(sk(s.id).n||0)>0&&mastery(s.id)<75).sort((a,b)=>mastery(a.id)-mastery(b.id)).forEach(s=>add(s.id,'low'));
  if(S.queue&&S.queue[0])add(S.queue[0],'next');
  return out;
}
function openTutor(sec){if(sec)TT=sec;TS=null;go('tutor')}

/* ---- konu seçme ekranı ---- */
function tutorMenu(){
  if(!TS||!TS.menuSay)TS={menuSay:say('tutIntro')};
  const sug=tutorSuggest(),top=sug[0];
  const pickLine=top?say('tutPick',{skill:SK[top.id].name,why:WHY[top.why]}):say('tutNoWeak');
  const rows=SKILLS.filter(s=>s.sec===TT).map(s=>{
    const stt=status(s.id),m=mastery(s.id);
    return `<button class="skill ${s.sec} ${stt==='weak'?'weak':''}" onclick="startTutor('${s.id}')"><span class="ib">${ico(secIcon(s.sec),22)}</span><span style="flex:1"><b>${s.name}</b><br><span class="sm">${s.tr}</span><div class="bar mini"><i style="width:${m}%;background:${stt==='weak'?'var(--warn)':'var(--pri)'}"></i></div></span><span class="pill ${stt==='weak'?'weak':''}">${stt==='new'?'Yeni':'%'+m}</span></button>`;
  }).join('');
  return `<div class="top"><button class="x" onclick="go('home')" aria-label="Geri">${ico('back',24)}</button><h1>Özel ders</h1><span style="width:30px"></span></div>
  <div class="card gap"><div class="float">${bear('reading',92)}</div><div class="bubble">${TS.menuSay}</div></div>
  <div class="card"><h3>Misha seçsin</h3><p class="mut mt">${pickLine}</p>${top?`<button class="btn" onclick="startTutor('${top.id}')">${ico('cap',18)} ${SK[top.id].name} dersine başla</button>`:''}</div>
  <h3 class="mt2">Ya da konu seç</h3>
  <div class="goals mt"><button class="${TT==='M'?'on':''}" onclick="TT='M';render()"><b>Math</b></button><button class="${TT==='RW'?'on':''}" onclick="TT='RW';render()"><b>Reading &amp; Writing</b></button></div>
  <div class="mt">${rows}</div>`;
}

/* ---- öğretme aşaması ---- */
function startTutor(id){
  const q=qFor(id,1,new Set(),true);
  TS={id,page:0,step:0,exq:q||null,rev:false,lines:{teach:say('tutTeach'),ex:say('tutExample'),trap:say('tutTrap')}};
  go('tutorlesson');
}
function tutorTop(){
  const s=SK[TS.id];
  return `<div class="top"><button class="x" onclick="go('tutor')" aria-label="Geri">${ico('back',24)}</button><span class="tag">Özel ders · ${secName(s.sec)}</span><span class="sm">${TS.page+1}/3</span></div>`;
}
function tutorTeach(){
  if(!TS||!TS.id)return tutorMenu();
  const s=SK[TS.id],L=s.learn;let h=tutorTop();
  if(TS.page===0){
    h+=`<div class="card gap"><div class="float">${bear('reading',84)}</div><div class="bubble">${TS.lines.teach}</div></div>
    <div class="card learn"><h2>${wrap(s.name)}</h2><div class="sm">${s.tr}</div><p class="mt">${wrap(L.goal)}</p><ul>${L.body.map(b=>`<li>${wrap(b)}</li>`).join('')}</ul><div class="trbox"><b>Kısaca:</b> ${esc(L.tr)}</div></div>
    <button class="btn" onclick="TS.page=1;TS.step=0;render();window.scrollTo(0,0)">Devam: Misha örneği çözüyor</button>
    <button class="btn sec" onclick="startTutorPractice()">Kuralı biliyorum, alıştırmaya geç</button>`;
  }else if(TS.page===1){
    const n=L.ex.steps.length,shown=L.ex.steps.slice(0,TS.step);
    h+=`<div class="card gap"><div class="float">${bear('focus',84)}</div><div class="bubble">${TS.lines.ex}</div></div>
    <div class="card learn"><div class="ex"><b>Soru</b><p class="mt">${wrap(L.ex.q)}</p>${shown.length?`<b>Çözüm</b><ol>${shown.map(t=>`<li class="stepin">${wrap(t)}</li>`).join('')}</ol>`:'<p class="sm mt">Çözümü adım adım açacağım.</p>'}</div></div>
    ${TS.step<n?`<button class="btn" onclick="TS.step++;render()">${TS.step===0?'İlk adımı göster':'Sonraki adım ('+TS.step+'/'+n+')'}</button>`:`<button class="btn" onclick="TS.page=2;TS.rev=false;render();window.scrollTo(0,0)">Anladım, benzer bir soru göster</button>`}
    ${TS.step>0?`<button class="btn sec" onclick="TS.step=0;render()">Anlamadım, baştan göster</button>`:''}
    <button class="btn sec" onclick="TS.page=0;render()">Kurala dön</button>`;
  }else{
    const q=TS.exq;
    if(!q){h+=`<div class="card"><p class="mut">Bu konuda örnek soru üretilemedi.</p></div><button class="btn" onclick="startTutorPractice()">Alıştırmaya geç</button>`;return h}
    const isFill=q.t==='fill';
    const opts=isFill?'<p class="sm mt">Bu soruda şık yok, cevabı kendin yazarsın.</p>':`<ul class="plainopts mt">${q.o.map((o,i)=>`<li class="${TS.rev&&i===q.a?'right':''}">${wrap(o)}</li>`).join('')}</ul>`;
    const traps=TS.rev?(q.w||[]).map((w,i)=>i===q.a||!w?'':`<div class="trap"><b>${isFill?'':esc(q.o[i])+' '}</b>${isFill?'':'seçtiysen: '}${esc(w)}</div>`).join(''):'';
    h+=`<div class="card gap"><div class="float">${bear('thinking',84)}</div><div class="bubble">${TS.lines.trap}</div></div>
    ${q.p?`<div class="passage">${wrap(q.p)}</div>`:''}
    <div class="card"><p>${wrap(q.q)}</p>${opts}${TS.rev?`<div class="ex mt"><p><b>Doğru cevap:</b> ${esc(q.o[q.a])}</p><p class="mt">${esc(q.e)}</p></div>${traps?`<h3 class="mt2">Tuzaklar</h3>${traps}`:''}`:''}</div>
    ${TS.rev?'':`<button class="btn" onclick="TS.rev=true;render()">Çözümü aç</button>`}
    <button class="btn ${TS.rev?'':'sec'}" onclick="startTutorPractice()">Alıştırmaya geç</button>
    <button class="btn sec" onclick="TS.exq=qFor(TS.id,Math.min(2,(SK[TS.id]?2:1)),new Set([TS.exq.q]),true)||TS.exq;TS.rev=false;render()">Başka bir örnek</button>`;
  }
  return h;
}

/* ---- seviye ayarlı alıştırma ---- */
function startTutorPractice(){
  const id=TS.id,T={id,level:1,streakOk:0,n:0,max:8,avoid:new Set(),redo:null,peak:1,up:0,down:0};
  const q=qFor(id,1,T.avoid,true);
  if(!q){alert('Bu konuda soru üretilemedi.');return}
  T.avoid.add(q.q);
  Z={kind:'tutor',id,step:0,list:[q],i:0,correct:0,pick:null,sel:null,combo:0,bestCombo:0,missed:[],opts:null,mood:'focus',said:say('tutStart'),hinted:false,showHint:false,okMap:[],t0:Date.now(),tutor:T};
  go('quiz');
}
function tutorBar(q){
  const T=Z.tutor,lv=Math.max(1,Math.min(3,q.d||T.level));
  return `<div class="tbar"><span class="tag">Özel ders</span><span>${esc(SK[T.id].name)}</span><span class="lvl">${[1,2,3].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span><span class="sm">${LVL[lv-1]} · soru ${Math.min(T.n+1,T.max)}/${T.max}</span></div>${Z.i===0&&Z.sel===null?`<div class="card flat"><div class="gap">${bear('focus',50)}<div>${Z.said}</div></div></div>`:''}`;
}
function tutorRecord(Z,q,good){
  const T=Z.tutor;T.n++;T.msg=null;
  if(good){
    T.streakOk++;
    if(T.level>=3&&T.streakOk>=3)T.mastered=true;
    else if(T.streakOk>=2&&T.level<3){T.level++;T.streakOk=0;T.msg='up';T.up++}
  }else{T.streakOk=0;T.redo=q.tp||null;T.msg=T.redo?'redo':'same';if(T.level>1){T.level--;T.down++}}
  T.peak=Math.max(T.peak,T.level);
}
function tutorSay(Z,good){
  const T=Z.tutor;
  if(T.mastered)return say('tutMastery');
  if(good&&T.msg==='up')return say('tutUp',{lv:LVL[T.level-1]});
  if(!good&&T.msg==='redo')return say('tutRedo');
  return Z.said;
}
function tutorNext(Z){
  const T=Z.tutor;
  if(T.n>=T.max||T.mastered)return null;
  let q=null;
  if(T.redo){q=genTplSeeded(T.redo);T.redo=null}
  if(!q||T.avoid.has(q.q))q=qFor(T.id,T.level,T.avoid,T.level<2);
  if(q)T.avoid.add(q.q);
  return q;
}
function tutorEnd(Z){
  const T=Z.tutor;S.stat=S.stat||{};S.stat.tutor=(S.stat.tutor||0)+1;if(T.mastered)S.stat.mastered=(S.stat.mastered||0)+1;
  const k=sk(T.id);k.iv=Math.min(k.iv||2,3);k.due=addDays(dk(),2);   // birkaç gün sonra kısa tekrar
  Z.newBadges=(Z.newBadges||[]).concat(checkBadges());save();
}
function tutorres(){
  const T=Z.tutor,acc=Z.correct/Math.max(1,Z.list.length),s=SK[T.id];
  const mood=T.mastered||acc>=.8?'proud':acc>=.5?'thinking':(etone()>0?'angry':'worried');
  const said=T.mastered?say('tutMastery'):say(acc>=.8?'tutDoneHigh':acc>=.5?'tutDoneMid':'tutDoneLow');
  const notes=[];
  if(Z.rankUp)notes.push(`<div class="card flat" style="border-left:4px solid var(--pri)"><b>Yeni rütbe: ${Z.rankUp}</b></div>`);
  (Z.newBadges||[]).forEach(b=>notes.push(`<div class="card flat badge-new"><span class="bi">${b[3]}</span><div><b>Yeni rozet: ${b[1]}</b><br><span class="mut">${b[2]}</span></div></div>`));
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear(mood,150)}</div><h1 class="mt">Özel ders bitti</h1><p class="mut">${s.name}</p></div>
  <div class="card gap"><div class="bubble">${said}</div></div>
  <div class="card"><div class="row"><span>Doğru</span><b>${Z.correct} / ${Z.list.length}</b></div><div class="row mt"><span>En yüksek seviye</span><b>${LVL[T.peak-1]}</b></div><div class="row mt"><span>Kazanılan XP</span><b>+${Z.xp}</b></div>${T.mastered?`<p class="mt"><b>Ustalık:</b> zor seviyede üç doğru üst üste.</p>`:''}<p class="sm mt">Bu konu birkaç gün sonra günlük tekrarda kısa bir kontrol olarak çıkacak.</p></div>
  ${notes.join('')}
  <button class="btn" onclick="startTutorPractice()">Bir tur daha</button>
  <button class="btn sec" onclick="TS.page=0;go('tutorlesson')">Kuralı tekrar oku</button>
  <button class="btn sec" onclick="TS=null;go('tutor')">Başka konu seç</button>
  <button class="btn sec" onclick="Z=null;go('home')">Ana sayfa</button>`;
}
