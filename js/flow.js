// Ders akışı: soru ekranı, sonuç, seviye tespiti, mini deneme
const noFb=()=>Z&&(Z.kind==='mock'||Z.kind==='placement');
let DG=null;
function startLesson(kind,id,step){
  let list;
  if(kind==='vocab')list=vocabQs();
  else if(kind==='mistakes')list=shuf(S.mistakes).slice(0,8);
  else if(kind==='placement'){DG=dgInit();const f=dgNextQ(DG);list=f?[f]:[]}
  else if(kind==='daily'){const q=dailyQ();list=q?[q]:[]}
  else if(kind==='challenge'){list=CH?[CH]:[]}
  else list=buildLesson(kind,id,step);
  if(!list.length){alert('Bu ders için yeterli soru bulunamadı.');return}
  Z={kind,id,step,list,i:0,correct:0,pick:null,sel:null,combo:0,bestCombo:0,missed:[],opts:null,mood:'normal',said:'',hinted:false,showHint:false,okMap:[],t0:Date.now()};
  if(kind==='placement')Z.dg=DG;
  go('quiz');
}
function quiz(){
  const q=Z.list[Z.i];
  Z.pw=Z.pw||[];if(Z.pw[Z.i]==null)Z.pw[Z.i]=Math.random()<(q.c==='M'?.4:.3)?'P':'M';
  const WH=Z.kind==='tutor'||noFb()?'M':Z.pw[Z.i];
  const isFill=q.t==='fill';
  if(!Z.opts)Z.opts=isFill?[]:shuf(q.o.map((t,i)=>({t,i})));
  const tot=Z.dg?Z.i+1+dgLeft(Z.dg):Z.tutor?Z.tutor.max:Z.list.length,pct=Math.round(Z.i/tot*100),checked=Z.sel!==null,nf=noFb();
  const opts=Z.opts.map((o,k)=>{
    let cls='';
    if(checked){if(o.i===q.a)cls='ok';else if(k===Z.sel)cls='no';else cls='dim'}else if(k===Z.pick)cls='pick';
    return `<div class="opt ${cls}" role="button" tabindex="0" onclick="pickOpt(${k})"><span class="key">${k+1}</span><span>${q.tr?mth(o.t):wrap(o.t)}</span></div>`;
  }).join('');
  const fillHtml=isFill?`<div class="fillbox ${checked?(Z.okMap[Z.i]?'ok':'no'):''}"><input id="fi" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz (örn. 12, −3, 5/4, 0.75)" value="${esc(Z.val||'')}" ${checked?'disabled':''} oninput="fillIn(this)" onkeydown="if(event.key==='Enter'){event.preventDefault();event.stopPropagation();check()}"></div>${checked?'':'<p class="sm">Kesir ya da ondalık yazabilirsin. 1/2 ile 0.5 aynı sayılır.</p>'}`:'';
  const ready=isFill?!!(Z.val||'').trim():Z.pick!==null;
  let bottom;
  if(!checked){
    bottom=`<div class="bottom"><div class="in"><button class="btn" id="chk" style="margin:0" ${ready?'':'disabled'} onclick="check()">${nf?(!Z.dg&&Z.i===Z.list.length-1?'Bitir':'Sonraki'):'Kontrol et'}</button>${Z.dg?`<button class="btn sec" style="margin:8px 0 0" onclick="dgIdk()">Bilmiyorum, tahmin etmeyeceğim</button>`:''}</div></div>`;
  }else{
    const good=isFill?!!Z.okMap[Z.i]:Z.opts[Z.sel].i===q.a,wt=isFill?'':(q.w||[])[Z.opts[Z.sel].i];
    const det=good?`<p>${mth(q.e)}</p>`:`<p><b>Doğru cevap:</b> ${mth(q.o[q.a])}</p>${wt?`<p><b>Seçtiğin neden olmaz:</b> ${mth(wt)}</p>`:''}<p><b>Çözüm:</b> ${mth(q.e)}</p>${q.r?`<p class="rule"><b>${SK[q.skill]?esc(SK[q.skill].tr):'Kural'}</b>${SK[q.skill]?'':': '+esc(q.r)}</p>`:''}`;
    bottom=`<div class="bottom ${good?'ok':'no'}"><div class="in"><div class="gap">${face(Z.who||WH,Z.mood,60)}<div><b style="font-size:18px;color:${good?'var(--pri)':'var(--bad)'}">${good?'Doğru':'Yanlış'}</b><br><span>${Z.said}</span></div></div><div class="det">${det}${desmosHint(q,good)}</div>${challengeBtn(Z.list[Z.i])}<button class="rep" onclick="reportQ(this,Z.list[Z.i])">Soru hatalı mı?</button><button class="btn ${good?'':'bad'}" onclick="next()">${Z.tutor&&!good&&Z.tutor.redo&&Z.tutor.n<Z.tutor.max?'Aynı kalıptan bir tane daha':'Devam'}</button></div></div>`;
  }
  const sname=SK[q.skill]?SK[q.skill].name:'Vocabulary';
  const timer=Z.kind==='mock'?`<span class="timer" id="tm">${fmt(Z.tleft)}</span>`:'';
  const hint=!checked&&!nf&&q.r?(Z.showHint?`<div class="hint">${ico('bulb',16)} ${esc(q.r)}</div>`:`<button class="btn sec sm2" onclick="Z.hinted=true;Z.showHint=true;render()">${ico('bulb',16)} İpucu</button>`):'';
  return `<div style="padding-bottom:${checked?'340px':Z.dg?'170px':'100px'}"><div class="top"><button class="x" onclick="quitLesson()" aria-label="Çık">${ico('x',24)}</button><div class="bar" style="flex:1"><i style="width:${pct}%"></i></div>${Z.combo>=2&&!nf?`<span class="chip">${ico('flame',14)} ${Z.combo}</span>`:''}${timer}</div>
  <span class="tag">${Z.kind==='placement'?'Seviye tespiti':secName(q.c)+' · '+esc(sname)}</span>${q.c==='M'?calcBtn():''}${isFill?' <span class="tag fillt">Cevabını sen yaz</span>':''}${Z.i===0&&!nf&&Z.kind!=='vocab'?'<div class="sm">Bilmediğin kelimeye dokun, Türkçe anlamını gör.</div>':''}
  ${Z.tutor?tutorBar(q):''}${q.p?`<div class="passage">${wrap(q.p)}</div>`:''}<div class="qrow"><div class="${checked?(['sad','surprised','worried','angry'].includes(Z.mood)?'wob':'hop'):''}">${face(checked?(Z.who||WH):WH,checked?Z.mood:(Z.kind==='mock'?'focus':'normal'),68)}</div><div class="qb">${wrap(q.q)}</div></div>${hint}${isFill?fillHtml:opts}</div>${bottom}`;
}
function quitLesson(){if(confirm('Çıkılsın mı? Bu dersin ilerlemesi kaybolur.')){clearInterval(TM);const tut=Z&&Z.tutor;Z=null;HM=null;if(tut){go('tutor');return}go(MK&&Z===null&&view==='quiz'&&MK.active?'mock':'home');MK=null}}
function dgIdk(){
  if(!Z||!Z.dg||Z.sel!==null)return;
  const q=Z.list[Z.i];Z.okMap[Z.i]=false;
  recordAnswer(Z,q,false,false);dgRecord(Z,q,false,true);
  const n=SK[q.skill].name;if(!Z.missed.includes(n))Z.missed.push(n);
  next();
}
function fillIn(el){Z.val=el.value;const b=document.getElementById('chk');if(b)b.disabled=!el.value.trim()}
function pickOpt(k){if(Z.sel!==null)return;Z.pick=k;render()}
function check(){
  if(Z.sel!==null)return;
  const q=Z.list[Z.i];let good;
  if(q.t==='fill'){
    if(!(Z.val||'').trim())return;
    Z.sel=0;good=fillOk(q,Z.val);S.stat=S.stat||{};S.stat.fillN=(S.stat.fillN||0)+1;if(good)S.stat.fillOk=(S.stat.fillOk||0)+1;
  }else{
    if(Z.pick===null)return;
    Z.sel=Z.pick;good=Z.opts[Z.sel].i===q.a;
  }
  Z.okMap[Z.i]=good;
  recordAnswer(Z,q,good,Z.hinted);
  if(Z.dg)dgRecord(Z,q,good,false);
  const nm0=SK[q.skill]?SK[q.skill].name:'Vocabulary',rep0=!good&&Z.missed.includes(nm0);
  if(MK&&Z.kind==='mock'){(MK.touched=MK.touched||{})[q.skill]=1}
  if(good){Z.correct++;Z.combo++;Z.bestCombo=Math.max(Z.bestCombo,Z.combo);if(q.vk&&S.vocab[q.vk])S.vocab[q.vk].ok=(S.vocab[q.vk].ok||0)+1}
  else{Z.combo=0;const n=SK[q.skill]?SK[q.skill].name:'Vocabulary';if(!Z.missed.includes(n))Z.missed.push(n)}
  const r=reaction(Z,good,rep0);Z.mood=r[0];Z.said=r[1];Z.who=r[2];
  if(Z.tutor){tutorRecord(Z,q,good);{const ts=tutorSay(Z,good);if(ts!==Z.said){Z.said=ts;Z.who='M'}}if(Z.tutor.mastered||(good&&Z.tutor.msg==='up'))Z.mood='proud'}
  if(noFb()){next();return}
  sfx(good?'ok':'no');
  save();render();
}
function next(){
  ANIM=true;Z.i++;Z.pick=null;Z.sel=null;Z.opts=null;Z.val='';Z.hinted=false;Z.showHint=false;
  if(Z.dg){const nq=dgNextQ(Z.dg);if(!nq){endLesson();return}Z.list.push(nq);Z.t0=Date.now()}
  if(Z.tutor){const nq=tutorNext(Z);if(!nq){endLesson();return}Z.list.push(nq);Z.t0=Date.now()}
  if(Z.i>=Z.list.length){endLesson();return}
  render();window.scrollTo(0,0);
}
function endLesson(){
  clearInterval(TM);
  if(Z.kind==='placement'){finishPlacement(Z);HM=null;go('placeres');return}
  if(Z.kind==='daily'){endDaily();return}
  if(Z.kind==='challenge'){endChallenge();return}
  if(Z.kind==='mock'){endModule();return}
  finishLesson(Z);HM=null;scheduleNags();
  if(Z.kind==='tutor'){tutorEnd(Z);go('tutorres');return}
  go('result');
}
function result(){
  const acc=Z.correct/Z.list.length,stars=acc===1?3:acc>=.8?2:acc>=.6?1:0;
  const mood=acc===1?'proud':acc>=.6?(Z.bestCombo>=4?'cool':'happy'):(etone()>0?'angry':'sad'),U=uni();
  const said=say(acc===1?'rPerfect':acc>=.6?'rGood':'rBad');
  const gated=(Z.kind==='cur'||Z.kind==='rem')&&!Z.passed;
  const names=Z.newRem&&Z.newRem.length?Z.newRem.map(i=>SK[i].name).join(', '):'';
  const notes=[];
  if(Z.unitDone)notes.push(`<div class="card flat"><b>Beceri tamamlandı:</b> ${SK[Z.id].name}</div>`);
  if(acc<.6&&Z.id&&SK[Z.id]&&Z.kind!=='tutor')notes.push(`<div class="card flat" style="border-left:4px solid var(--warn)"><b>Bu konu seni zorladı.</b><p class="mut mt">Misha sana bu konuda baştan, adım adım özel ders verebilir.</p><button class="btn sm2" onclick="startTutor('${Z.id}')">Özel ders iste</button></div>`);
  if(Z.fixDone)notes.push(`<div class="card flat"><b>Tekrar ünitesi tamam:</b> ${SK[Z.id].name}. Birkaç gün sonra tekrar karşına çıkacak.</div>`);
  if(names)notes.push(`<div class="card flat" style="border-left:4px solid var(--warn)"><div class="gap">${bear('worried',54)}<div><b>Yolunu değiştirdim.</b><br><span class="mut">${names} konusunda zorlandın. Yoluna bu konunun tekrar ünitesini ekledim.</span></div></div></div>`);
  if(Z.rankUp)notes.push(`<div class="card flat" style="border-left:4px solid var(--pri)"><b>Yeni rütbe: ${Z.rankUp}</b></div>`);
  (Z.newBadges||[]).forEach(b=>notes.push(`<div class="card flat badge-new"><span class="bi">${b[3]}</span><div><b>Yeni rozet: ${b[1]}</b><br><span class="mut">${b[2]}</span></div></div>`));
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear(mood,160)}</div><div class="stars">${[0,1,2].map(i=>`<span class="star ${i<stars?'on':''}" style="animation-delay:${.35+i*.3}s">${ico('star',44)}</span>`).join('')}</div>
  <h1>${Z.unitDone?'Beceri tamam':Z.fixDone?'Toparlandın':gated?'Bu sefer olmadı':'Ders tamam'}</h1>
  <div class="bubble mt" style="margin-left:8px">${said}</div>${(Z.pj=Z.pj||(Math.random()<.75?jk('P',acc===1?'perfect':acc>=.6?'okay':'poor'):''))?`<div class="gap mt">${cat(acc>=.6?'happy':'sad',54)}<div class="bubble">${Z.pj}</div></div>`:''}${milestoneCard()}${feedbackCard()||starPrompt()}${Z.goalHit?'<div class="goalhit">Günlük hedef tamam</div>':''}
  <div class="card mt"><div class="row"><span>Doğru</span><b>${Z.correct} / ${Z.list.length}</b></div><div class="row mt"><span>Kazanılan XP</span><b style="color:var(--pri)">+<span id="xpn" data-v="${Z.xp}">0</span></b></div><div class="row mt"><span>Seri</span><b style="color:var(--warn)">${liveStreak()} gün</b></div>
  ${Z.missed.length?`<p class="sm mt" style="text-align:left">Dikkat edilecek konular: <b>${Z.missed.map(esc).join(', ')}</b></p>`:''}${gated?`<p class="sm mt" style="text-align:left">Bu aşamayı geçmek için en az %${(Z.kind==='cur'&&Z.step===3)||(Z.kind==='rem'&&Z.step===2)?70:60} doğru gerekiyor.</p>`:''}</div></div>${notes.join('')}
  ${gated?`<button class="btn" onclick="startLesson('${Z.kind}','${Z.id}',${Z.step})">Tekrar dene</button><button class="btn sec" onclick="go('home')">Yola dön</button>`:`<button class="btn" onclick="go('home')">Devam</button>`}`;
}
function celebrate(){
  if(!Z||Z.celebrated)return;Z.celebrated=true;
  const el=$('#xpn');
  if(el){const v=+el.dataset.v,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(v*p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  if(view==='result'&&Z.passed)sfx('win');
  if(view==='result'&&Z.passed)confetti(Z.unitDone||Z.fixDone?130:Z.correct===Z.list.length?90:50);
  if(view==='mockres')confetti(60);
}
/* ---- tanı sınavı sonucu: Misha'nın karnesi ---- */
function placeres(){
  const g=S.diag;
  if(!g)return `<div class="top"><h1>Karne</h1></div><div class="card"><p class="mut">Henüz tanı sınavı çözmedin.</p></div><button class="btn" onclick="OB.step=3;go('onboard')">Tanı sınavını başlat</button>`;
  const band=g.pct>=.8?'vHigh':g.pct>=.5?'vMid':'vLow',mood=g.pct>=.8?'proud':g.pct>=.5?'thinking':(etone()>0?'angry':'worried');
  const sc=(s,l,ic)=>{const x=g.sec[s];if(!x||!x.n)return '';
    const slow=x.avgT&&x.avgT>REF_T[s]*1.3;
    return `<div class="card"><div class="row"><span class="gap">${ico(ic,20)} ${l}</span><b>${placeLabel(x.lvl)} aşaması</b></div>
    <div class="bar mt"><i style="width:${Math.round(x.ok/x.n*100)}%"></i></div>
    <p class="sm mt">${x.ok} / ${x.n} konu doğru${x.idk?` · ${x.idk} “bilmiyorum”`:''}${x.untested?` · üst aşamalardaki ${x.untested} konu sınanmadı (taban sağlam olmadan atlamıyoruz)`:''}</p>
    ${x.avgT?`<p class="sm mt">Ortalama süre: <b>${x.avgT} sn</b> (gerçek sınavda soru başına yaklaşık ${REF_T[s]} sn)</p>`:''}${slow?`<p class="sm mt">${say('vSlow')}</p>`:''}</div>`};
  const wk=g.weak.slice(0,8),idkNames=g.idk.slice(0,4).map(id=>SK[id].name).join(', ');
  const w=g.weak.length?`<div class="card"><h3>Yoluna aldığım konular (${g.weak.length})</h3>${wk.map(id=>`<div class="row mt"><span>${SK[id].name}<br><span class="sm">${secName(SK[id].sec)} · Aşama ${SK[id].stage}${g.idk.includes(id)?' · bilmiyorum dedin':''}</span></span><span class="pill weak">Yolda</span></div>`).join('')}${g.weak.length>8?`<p class="sm mt">Ve ${g.weak.length-8} konu daha.</p>`:''}${idkNames?`<p class="mut mt">${say('vIdk',{list:idkNames})}</p>`:''}</div>`:'';
  const st=g.ok.length?`<div class="card"><h3>Şimdilik atladığım konular (${g.ok.length})</h3><div class="mt">${g.ok.map(id=>`<span class="vw">${SK[id].name}</span>`).join('')}</div><p class="mut mt">${say('vStrong')}</p></div>`:'';
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear(mood,140)}</div><h1 class="mt">Misha'nın karnesi</h1></div>
  <div class="card mt"><div class="gap"><div class="bubble">${say(band)}</div></div><div class="gap mt">${cat('happy',54)}<div class="bubble">${g.pj=g.pj||jk('P','place')}</div></div><div class="row mt"><span>Toplam</span><b>${g.ok.length} / ${g.n} konu doğru</b></div></div>
  ${sc('M','Math','calc')}${sc('RW','Reading &amp; Writing','pen')}${w}${st}
  <div class="card flat" style="border-left:4px solid var(--warn)"><b>Yolunu değiştirdim.</b><p class="mut mt">${say('vPlan',{left:g.left,weeks:g.weeks,goal:g.goal})}</p><p class="sm mt">Süre tahmini kabadır: derslerin aralıksız ve günlük hedefine göre yapıldığını varsayar. Tek soruyla sınanan konularda şans payı olabilir, bu yüzden doğru bildiklerini de birkaç gün sonra tekrar kontrol edeceğim.</p></div>
  <button class="btn" onclick="HM=null;go('home')">Yola çık</button>`;
}
/* ---- mini deneme ---- */
const fmt=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function startMock(){
  if(isPhone()){go('mock');toast('Denemeler bilgisayarda çözülür');return}
  const size=MOCK_PLANS[S.mockSize]?S.mockSize:'mini';
  MK={size,mods:MOCK_PLANS[size].map(p=>Object.assign({},p,{done:false,ok:[],list:null,mode:null})),mi:0,touched:{},active:true};
  runModule(0);
}
function modMode(mi){   // ilk modül karışık; ikincisi ilkindeki doğruluğa göre zor/kolay
  const m=MK.mods[mi],first=!MK.mods.slice(0,mi).some(x=>x.sec===m.sec);
  if(first)return 'mix';
  const pm=MK.mods.filter(x=>x.sec===m.sec&&x.done)[0],acc=pm.ok.filter(Boolean).length/pm.list.length;
  return acc>=.65?'hard':'easy';
}
function runModule(mi){   // modülü hazırla; sınav ekranı ve araçları js/remote.js içinde (exReady)
  const m=MK.mods[mi];MK.mi=mi;
  m.mode=modMode(mi);
  m.list=mockQs(m.sec,m.n,m.mode);
  clearInterval(TM);Z=null;
  exReady(mi);
}
function endModule(){
  const m=MK.mods[MK.mi];
  m.ok=m.list.map((_,i)=>!!Z.okMap[i]);m.done=true;
  if(MK.mi+1<MK.mods.length){HM=null;go('modbreak')}else finishMock();
}
function modbreak(){
  const m=MK.mods[MK.mi],n=MK.mods[MK.mi+1],c=m.ok.filter(Boolean).length;
  return `<div class="center mt"><div style="display:flex;justify-content:center">${bear('focus',130)}</div><h2 class="mt">Modül ${MK.mi+1} bitti</h2></div>
  <div class="card mt"><p>Sonraki modül: <b>${secName(n.sec)}</b>, ${n.n} soru, ${n.min} dakika.</p><p class="sm mt">Gerçek SAT'ta bir sonraki modülün zorluğu önceki modüldeki performansa göre ayarlanır. Burada da öyle olacak. Sonuçlar deneme bitince açıklanır.</p></div>
  <button class="btn" onclick="runModule(${MK.mi+1})">Devam</button>`;
}
function finishMock(){
  const t=dk();
  const sc=mockScore(MK.mods);
  const tot=sc.RW&&sc.M?[sc.RW.lo+sc.M.lo,sc.RW.hi+sc.M.hi]:null;
  MK.res={sc,tot};
  setTimeout(()=>{try{rxHostFinish()}catch(e){}},0);
  const bySk={};
  MK.mods.forEach(m=>m.list.forEach((q,i)=>{if(!SK[q.skill])return;const b=bySk[q.skill]||(bySk[q.skill]={n:0,ok:0});b.n++;if(m.ok[i])b.ok++}));
  MK.worst=Object.keys(bySk).map(id=>({id,p:bySk[id].ok/bySk[id].n,n:bySk[id].n})).filter(x=>x.p<.6).sort((a,b)=>a.p-b.p).slice(0,4);
  const touched=Object.keys(MK.touched||{});
  MK.newRem=scanWeak(touched);
  S.mocks.push({date:t,total:tot,RW:sc.RW&&sc.RW.mid,M:sc.M&&sc.M.mid,size:MK.size});
  const prevXp=S.todayXp;S.xp+=40;S.todayXp+=40;logDay(null,40);S.lessons++;
  const d=S.last?dayDiff(S.last,t):null;if(d!==0){if(d===1)S.streak++;else if(d===2&&S.freezes>0){S.freezes--;S.streak++}else S.streak=1;S.last=t;S.best=Math.max(S.best,S.streak)}
  MK.rankUp=rankUpCheck();MK.newBadges=checkBadges();
  save();Z={kind:'mockres',list:[],correct:0,celebrated:false};go('mockres');
}
function mockres(){
  const {sc,tot}=MK.res;
  const row=(l,x)=>x?`<div class="row mt"><span>${l}</span><b>${x.lo}–${x.hi}</b></div>`:'';
  return `<div class="center mt"><div class="tada" style="display:flex;justify-content:center">${bear('proud',130)}</div><h1 class="mt">Deneme bitti</h1></div>
  <div class="gap mt">${cat('happy',54)}<div class="bubble">${MK.pj=MK.pj||jk('P','mock')}</div></div>
  <div class="card center mt"><span class="tag">Tahmini toplam</span><div class="score">${tot?tot[0]+'–'+tot[1]:'—'}</div><p class="sm">Bu, kısa bir denemeden çıkan kaba bir tahmindir. Gerçek SAT puanı değildir ve 1550+ için kesin bir ölçü olarak kullanılmamalı.</p></div>
  <div class="card"><h3>Bölümler</h3>${row('Reading &amp; Writing',sc.RW)}${row('Math',sc.M)}${MK.mods.map((m,i)=>`<div class="row mt"><span class="sm">Modül ${i+1} · ${secName(m.sec)} · ${m.mode==='mix'?'karışık':m.mode==='hard'?'zor':'kolay'}</span><b>${m.ok.filter(Boolean).length}/${m.list.length}</b></div>`).join('')}</div>
  <div class="card"><h3>Çalışılacak konular</h3>${MK.worst.length?MK.worst.map(w=>`<div class="row mt"><span>${SK[w.id].name}</span><span class="sm">%${Math.round(w.p*100)} doğru</span></div>`).join(''):'<p class="mut mt">Bu denemede belirgin bir zayıf konu çıkmadı.</p>'}</div>
  ${MK.newRem&&MK.newRem.length?`<div class="card flat" style="border-left:4px solid var(--warn)"><div class="gap">${bear('worried',54)}<div><b>Yolunu değiştirdim.</b><br><span class="mut">${MK.newRem.map(i=>SK[i].name).join(', ')} için tekrar ünitesi ekledim.</span></div></div></div>`:''}
  ${MK.rankUp?`<div class="card flat" style="border-left:4px solid var(--pri)"><b>Yeni rütbe: ${MK.rankUp}</b></div>`:''}${(MK.newBadges||[]).map(b=>`<div class="card flat badge-new"><span class="bi">${b[3]}</span><div><b>Yeni rozet: ${b[1]}</b><br><span class="mut">${b[2]}</span></div></div>`).join('')}
  ${mockReview()}
  <p class="sm">Yanlış yaptığın sorular hata defterine eklendi.</p>
  <button class="btn" onclick="rxHostClose();MK=null;HM=null;go('home')">Yola dön</button>`;
}
/* ---- klavye (PC): 1-4 şık, Enter ---- */
document.addEventListener('keydown',e=>{
  if(view!=='quiz'||!Z||!Z.opts)return;
  if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName||'')&&e.key!=='Enter')return;
  const n=Z.opts.length,j='1234'.indexOf(e.key)>=0?+e.key-1:'abcd'.indexOf(e.key.toLowerCase()),step={ArrowDown:1,ArrowUp:-1}[e.key];
  if(e.key.length===1&&j>=0&&Z.sel===null){if(j<n){Z.pick=j;render()}}
  else if(step&&Z.sel===null&&n){e.preventDefault();Z.pick=Z.pick==null?(step>0?0:n-1):(Z.pick+step+n)%n;render()}
  else if(e.key==='Enter'){Z.sel===null?check():next()}
});
/* ---- başlangıç ---- */
function initView(){
  if(!S.grade){OB.step=0;return'onboard'}
  if(!S.uni){OB.step=1;return'onboard'}
  if(!S.placed){OB.step=3;return'onboard'}
  return'home';
}
if(!S.lang&&!S.grade){const l=((navigator.language||'tr')+'').slice(0,2);S.lang=['tr','en','ru'].includes(l)?l:'en'}
document.documentElement.lang=lang();
if(!S.grade)S.seenV=APP_V;
applyTheme();
function boot(){view=initView();render();bootLinks()}
loadLang(lang(),boot);
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register(NATIVE?'sw.js?native=1':'sw.js').catch(()=>{});
otaBoot();

scheduleNags();
pingStats();

/* ---- deneme sonrası inceleme: yanlışlar, senin cevabın, doğrusu, açıklama ---- */
function mockReview(){
  const items=[];
  MK.mods.forEach((m,mi)=>m.list.forEach((q,i)=>{if(!m.ok[i])items.push({q,mi,i,v:(m.given||[])[i]})}));
  if(!items.length)return `<div class="card"><h3>Yanlışların</h3><p class="mut mt">Bu denemede yanlışın yok.</p></div>`;
  const mine=(q,v)=>v==null?'boş bıraktın':q.t==='fill'?esc(String(v)):mth(q.o[v]);
  const right=q=>q.t==='fill'?esc(String((q.ans||[''])[0])):mth(q.o[q.a]);
  return `<div class="card"><h3>Yanlışların (${items.length})</h3><p class="sm mt">Bir soruya dokun, cevabını ve açıklamasını gör.</p>${items.map(x=>`<details class="mrev mt"><summary>Modül ${x.mi+1} · Soru ${x.i+1} · ${SK[x.q.skill]?SK[x.q.skill].name:''}</summary>
    ${x.q.p?`<div class="passage">${wrap(x.q.p)}</div>`:''}<p class="mt">${wrap(x.q.q)}</p>
    <p class="sm mt"><b>Senin cevabın:</b> ${mine(x.q,x.v)}</p><p class="sm"><b>Doğru cevap:</b> ${right(x.q)}</p><p class="sm mt">${mth(x.q.e||'')}</p></details>`).join('')}</div>`;
}
/* ---- klavye (PC): sınav sırasında 1-4 şık, ok tuşları, F işaretle ---- */
document.addEventListener('keydown',e=>{
  if(view!=='exam'||!EX||EX.st!=='run'||EX.review)return;
  const tag=(e.target&&e.target.tagName)||'';if(tag==='INPUT'||tag==='TEXTAREA')return;
  const q=EX.qs[EX.i];
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k='1234'.indexOf(e.key)>=0&&e.key.length===1?+e.key-1:e.key.length===1?'abcd'.indexOf(e.key.toLowerCase()):-1;
  if(k>=0&&q.t!=='fill'){if(EX.opts[EX.i]&&k<EX.opts[EX.i].length)exSel(k)}
  else if(e.key==='ArrowRight'||e.key==='Enter')exNext();
  else if(e.key==='ArrowLeft')exPrev();
  else if(e.key==='f'||e.key==='F')exFlag();
});
