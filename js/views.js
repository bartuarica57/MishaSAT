// Ekranlar (statik görünümler)
let view,Z=null,HM=null,LC=null,MK=null,lastView=null,TM=null,ANIM=false;
let OB={step:0,name:S.name,grade:S.grade||9,uni:S.uni,goal:S.goal,tone:S.tone==null?1:S.tone,target:S.target,exam:S.exam||'',focus:S.focus||'bal',cur:S.cur||0,studyAt:S.studyAt||'',dream:S.dream||''};
const opt=(list,cur)=>list.map(([k,l])=>`<option value="${k}" ${String(cur)===String(k)?'selected':''}>${l}</option>`).join('');
const prefFields=(p,on)=>`<label class="sm">Hedef SAT puanın</label><select id="tg" ${on('target','+this.value')}>${opt([...Array(41)].map((_,i)=>[1600-i*10,1600-i*10]),p.target)}</select>
  <label class="sm">Sınav tarihin (isteğe bağlı)</label><input id="ex" type="date" value="${esc(p.exam||'')}" ${on('exam','this.value')}>
  <label class="sm">En çok nerede zorlanıyorsun?</label><select id="fc" ${on('focus','this.value')}>${opt([['bal','Emin değilim / ikisi de'],['M','Math'],['RW','Reading & Writing']],p.focus||'bal')}</select>
  <label class="sm">Şu anki SAT puanın (biliyorsan)</label><select id="cu" ${on('cur','+this.value')}>${opt([[0,'Bilmiyorum / hiç girmedim']].concat([...Array(25)].map((_,i)=>[400+i*50,400+i*50])),p.cur||0)}</select>
  <label class="sm">Ne zaman çalışmayı seversin?</label><select id="sa" ${on('studyAt','this.value')}>${opt([['','Fark etmez'],['morning','Sabah'],['noon','Öğle'],['evening','Akşam'],['night','Gece']],p.studyAt||'')}</select>
  <label class="sm">Seni motive eden şey (isteğe bağlı)</label><input id="dr" type="text" maxlength="40" placeholder="Örn. MIT'de robotik" value="${esc(p.dream||'')}" ${on('dream','this.value')}>`;
const toneBtns=(cur,fn)=>`<div class="goals" style="grid-template-columns:1fr">${TONES.map((t,i)=>`<button class="${cur===i?'on':''}" onclick="${fn(i)}"><b>${t.k}</b> <span class="sm">${t.d}</span><br><span class="sm" style="font-style:italic">“${t.ex}”</span></button>`).join('')}</div>`;
const secName=s=>s==='M'?'Math':'Reading & Writing';
const secIcon=s=>s==='M'?'calc':'pen';
const mastery=id=>{const s=score(id);return s===null?0:Math.round(s*100)};
const STAT={new:'Yeni',weak:'Zayıf',learning:'Öğreniyor',strong:'Güçlü'};
const go=v=>{view=v;render()};
function render(){
  applySeason();
  let h='';
  const V={onboard,home:()=>home()+nav('home'),map:()=>skillMap()+nav('map'),mock:()=>mockMenu()+nav('mock'),profile:()=>profile()+nav('profile'),settings:()=>settings()+nav('settings'),learn,quiz,dailyres,result,modbreak,mockres,placeres,tactics:()=>tacticsView()+nav('tactics'),dlesson,tutor:tutorMenu,tutorlesson:tutorTeach,tutorres,exam:examView,rhost,rjoin:rjoinView,rexam:rexamView,xfsend:xfSendView,xfrecv:xfRecvView};
  h=(V[view]||home)();
  $('#app').innerHTML=h+(view==='home'?homeFooter():'');i18nApply($('#app'));
  if(view!==lastView){window.scrollTo(0,0);lastView=view;const a=$('#app');a.classList.remove('enter');void a.offsetWidth;a.classList.add('enter')}
  else $('#app').classList.remove('enter'); // aynı ekranda dokununca giriş animasyonu tekrar oynamasın
  if(ANIM){const q=$('.qrow');if(q)q.classList.add('slidein');ANIM=false}
  if(view==='result'||view==='mockres'||view==='placeres')celebrate();
  const fi=$('#fi');if(fi&&!fi.disabled&&window.matchMedia&&matchMedia('(hover:hover)').matches)fi.focus();
}
function nav(a){
  const b=(v,i,l)=>`<button class="${a===v?'on':''}" onclick="HM=null;go('${v}')">${ico(i,22)}<span>${l}</span></button>`;
  return `<div class="nav">${b('home','route','Yol')}${b('map','grid','Beceriler')}${b('mock','clock','Deneme')}${b('tactics','bulb','Taktik')}${b('profile','target','Hedef')}${b('settings','sliders','Ayarlar')}</div>`;
}
const topbar=()=>`<div class="top"><div class="stat fl">${ico('flame',20)}${liveStreak()}</div><div class="stat sh">${ico('shield',20)}${S.freezes}</div><div class="stat xp">${ico('bolt',20)}${S.xp}</div><div class="stat">${ico('cap',20)}${uni().n}</div></div><div class="rankline"><span>${rankOf().name}</span><div class="bar"><i style="width:${rankOf().pct}%"></i></div><span class="sm">${rankOf().next?'sonraki: '+rankOf().next:'zirve'}</span></div>`;

/* ---- giriş ---- */
function onboard(){
  if(OB.step===0)return `<div class="mt">${langBtns()}</div><div class="center mt2"><div style="display:flex;justify-content:center">${bear('happy',160)}</div><h1 class="mt">Merhaba, ben Misha</h1><p class="mut mt">SAT'ta 1550+ yapmana sıfırdan yardım edeceğim. Önce seni tanıyalım.</p></div>
  <div class="card mt2"><label class="sm">Adın</label><input id="nm" type="text" placeholder="Adın" value="${esc(OB.name||'')}">
  <label class="sm">Kaçıncı sınıftasın?</label><select id="gr">${[9,10,11,12,13].map(g=>`<option value="${g}" ${OB.grade===g?'selected':''}>${g>12?'Mezun':g+'. sınıf'}</option>`).join('')}</select>
  <button class="btn" onclick="obNext()">Devam</button></div>`;
  if(OB.step===1)return `<div class="gap mt">${bear('thinking',90)}<div class="bubble">Hayalindeki üniversite hangisi? Sana özel bir program hazırlayacağım.</div></div>
  <div class="mt">${Object.keys(UNI).map(k=>{const U=UNI[k];return `<button class="uni" onclick="obUni('${k}')"><span class="ib">${ico('cap',22)}</span><span><b>${k==='Genel'?'Henüz karar vermedim (Genel 1550+)':U.n}</b><br><span class="sm">${U.prog}</span></span></button>`}).join('')}</div>`;
  if(OB.step===2){const U=UNI[OB.uni]||UNI.Genel;return `<div class="gap mt">${bear('cool',90)}<div class="bubble">${U.n} için “${U.prog}” hazır. ${U.desc}</div></div>
  <div class="card mt">${prefFields(Object.assign({},OB,{target:OB.target||U.target}),(k,x)=>`onchange="OB.${k}=${x}"`)}</div>
  <div class="card mt"><h3>Günlük hedefin</h3><p class="sm">Her gün bu kadar XP toplayacağız.</p><div class="goals mt">${[[30,'Rahat'],[50,'Düzenli'],[80,'Ciddi'],[120,'Yoğun']].map(g=>`<button class="${OB.goal===g[0]?'on':''}" onclick="OB.goal=${g[0]};render()"><b>${g[1]}</b><br><span class="sm">${g[0]} XP</span></button>`).join('')}</div>
  <h3 class="mt2">Misha ne kadar sert olsun?</h3><p class="sm">Sertlik sadece üslup. Ayarlardan istediğin zaman değiştirirsin. Üst üste kötü dersler yaparsan Misha kendiliğinden bir kademe yumuşar.</p><div class="mt">${toneBtns(OB.tone,i=>`OB.tone=${i};render()`)}</div>
  <button class="btn" onclick="obGoal()">Devam</button></div>`}
  return `<div class="gap mt">${bear('focus',90)}<div class="bubble">Şimdi seviyeni ölçelim. Böylece bildiğin konuları atlayıp tam eksik olduğun yerden başlarız.</div></div>
  <div class="card mt"><h3>Tanı sınavı</h3><p class="mut mt">En fazla 39 soru, 25-30 dakika. Her beceriden bir soru sorulur ve zorluk cevaplarına göre ayarlanır. Doğru ya da yanlış anında gösterilmez. Bilmediğin soruda tahmin etme, “Bilmiyorum” de: Misha bunu daha çok sever. Sonunda her konu için ayrı karar verilir, bildiklerin atlanır, eksiklerin yoluna eklenir ve Misha sana karne verir.</p><button class="btn" onclick="startLesson('placement')">Sınava başla</button></div>
  <div class="card"><h3>Sıfırdan başla</h3><p class="mut mt">Temel aşamadan, ilk konudan başlarsın. SAT'a hiç çalışmadıysan en güvenli yol.</p><button class="btn sec" onclick="startPath(1,1);HM=null;go('home')">Temelden başla</button></div>`;
}
function obNext(){OB.name=$('#nm').value.trim()||'Şampiyon';OB.grade=+$('#gr').value;OB.step=1;render()}
function obUni(k){OB.uni=k;OB.target=UNI[k].target;OB.step=2;render()}
function obGoal(){S.name=OB.name||'Şampiyon';S.grade=OB.grade;S.uni=OB.uni;S.goal=OB.goal;S.tone=OB.tone;S.target=OB.target;S.exam=OB.exam;S.focus=OB.focus;S.cur=OB.cur||0;S.studyAt=OB.studyAt||'';S.dream=(OB.dream||'').trim().slice(0,40);replan();save();OB.step=3;render()}

/* ---- yol ---- */
function home(){
  if(!HM)HM=mishaHome();
  const pct=Math.min(100,Math.round(S.todayXp/S.goal*100)),units=activeUnits(),due=dueSkills().length;
  const offs=[0,-34,-50,-34];
  let body='';
  units.forEach((u,ui)=>{
    const s=SK[u.id],cls=u.kind==='rem'?'rem':s.sec,names=u.kind==='rem'?REM_NAMES:NODE_NAMES;
    body+=`<div class="unit ${cls}"><span class="tag">${u.kind==='rem'?'Misha seni toparlıyor':'Aşama '+s.stage+' · '+STAGES[s.stage-1]}</span><h2>${s.name}</h2><div style="font-size:14px;opacity:.9">${s.tr}</div></div><div class="path">`;
    for(let i=0;i<u.steps;i++){
      const st=ui>0?'lock':i<u.step?'done':i===u.step?'cur':'lock';
      const icon=st==='done'?'check':st==='lock'?'lock':(i===u.steps-1?'trophy':'play');
      body+=`<div style="transform:translateX(${offs[i%4]}px)"><button class="node ${st} ${cls}" style="animation-delay:${i*.06}s" ${st==='cur'?`onclick="openNode('${u.kind}','${u.id}',${i})"`:'disabled'} aria-label="${names[i]}">${st==='cur'?`<span class="lab">${names[i]}</span>`:''}${ico(icon,30)}</button></div>`;
    }
    body+='</div>';
  });
  if(!units.length)body=`<div class="card center mt">${bear('proud',110)}<h2 class="mt">Müfredat tamam</h2><p class="mut mt">Tüm becerileri bitirdin. Deneme sınavı çöz, günlük tekrarla seviyeni koru.</p></div>`;
  return `${topbar()}<div class="card gap" onclick="HM=mishaHome();render()" style="cursor:pointer"><div class="float">${bear(HM[0],92)}</div><div class="bubble">${HM[1]}</div></div>
  ${dailyCard()}${whatsNewCard()}${apkBanner()}${iosBanner()}${qrBanner()}
  ${units.length?`<button class="btn cta" onclick="openNode('${units[0].kind}','${units[0].id}',${units[0].step})">${ico('play',20)} <span>Devam et</span> <small>${SK[units[0].id].name}</small></button>`:''}
  <button class="btn sec" onclick="openTutor()">${ico('cap',18)} Misha’dan özel ders iste</button>
  ${body}
  <div class="card"><div class="row"><h3>Günlük hedef</h3><span class="sm">${S.todayXp} / ${S.goal} XP</span></div><div class="bar mt"><i style="width:${pct}%"></i></div></div>
  <button class="btn sec" ${due||S.mistakes.length?'':'disabled'} onclick="startLesson('review')">${ico('refresh',18)} Günlük tekrar (${due} konu)</button>
  <button class="btn sec" ${S.mistakes.length?'':'disabled'} onclick="startLesson('mistakes')">${ico('list',18)} Hata defteri (${S.mistakes.length})</button>
  <button class="btn sec" ${Object.keys(S.vocab).length>=4?'':'disabled'} onclick="startLesson('vocab')">${ico('book',18)} Kelime turu (${Object.keys(S.vocab).length})</button>`;
}
function openNode(kind,id,step){
  if(step===0){LC={kind,id,step,from:'path'};go('learn')}
  else startLesson(kind,id,step);
}
/* ---- anlatım kartı ---- */
function learn(){
  const s=SK[LC.id],L=s.learn,names=LC.from==='path'?(LC.kind==='rem'?REM_NAMES:NODE_NAMES):[];
  return `<div class="top"><button class="x" onclick="go('${LC.from==='path'?'home':'map'}')" aria-label="Geri">${ico('back',24)}</button><span class="tag">${secName(s.sec)} · Aşama ${s.stage}</span><span style="width:30px"></span></div>
  <div class="card learn"><div class="gap"><div class="float">${bear('reading',84)}</div><div><h2>${wrap(s.name)}</h2><div class="sm">${s.tr}</div></div></div>
  <p class="mt">${wrap(L.goal)}</p><ul>${L.body.map(b=>`<li>${wrap(b)}</li>`).join('')}</ul>
  <div class="ex"><b>Worked example</b><p class="mt">${wrap(L.ex.q)}</p><ol>${L.ex.steps.map(t=>`<li>${wrap(t)}</li>`).join('')}</ol></div>
  ${skillDesmos(LC.id)}<div class="trbox"><b>Kısaca:</b> ${esc(L.tr)}</div><p class="sm">${ico('info',14)} Bilmediğin İngilizce kelimeye dokun, anlamı çıksın.</p></div>
  ${LC.from==='path'?`<button class="btn" onclick="startLesson('${LC.kind}','${LC.id}',${LC.step})">Anladım, soruları başlat</button>`:`<button class="btn" onclick="startLesson('free','${LC.id}',0)">Alıştırma yap (8 soru)</button>`}
   <button class="btn sec" onclick="startTutor('${LC.id}')">${ico('cap',18)} Misha’dan özel ders iste</button>`;
}
/* ---- beceri haritası ---- */
function skillMap(){
  let h=`<div class="top"><h1>Beceriler</h1></div><p class="mut" style="margin-bottom:10px">Her beceriyi istediğin zaman çalışabilirsin. Çubuk, son cevaplarına göre hâkimiyetini gösterir.</p>`;
  for(let st=1;st<=4;st++){
    h+=`<h3 class="mt2">Aşama ${st} · ${STAGES[st-1]}</h3>`;
    SKILLS.filter(s=>s.stage===st).forEach(s=>{
      const stt=status(s.id),done=isLearned(s.id),m=mastery(s.id);
      h+=`<button class="skill ${s.sec} ${stt==='weak'?'weak':''}" onclick="LC={kind:'free',id:'${s.id}',step:0,from:'map'};go('learn')"><span class="ib">${ico(secIcon(s.sec),22)}</span><span style="flex:1"><b>${s.name}</b><br><span class="sm">${s.tr}</span><div class="bar mini"><i style="width:${m}%;background:${stt==='weak'?'var(--warn)':'var(--pri)'}"></i></div></span><span class="pill ${stt==='weak'?'weak':done?'done':stt==='strong'?'strong':''}">${stt==='weak'?'Zayıf':done?'Tamam':STAT[stt]}</span></button>`;
    });
  }
  return h;
}
/* ---- deneme ---- */
function mockMenu(){
  if(isPhone())return mockMenuPhone();
  const L=S.mocks.slice(-3).reverse(),sz=MOCK_PLANS[S.mockSize]?S.mockSize:'mini',inf=MOCK_INFO[sz];
  return `<div class="top"><h1>Deneme</h1></div>
  <div class="card"><div class="gap">${bear('focus',84)}<div class="bubble">Deneme: gerçek SAT'ın süreli hâli. İkinci modülün zorluğu ilk modüldeki performansına göre değişir.</div></div></div>
  <div class="card"><h3>Gerçek dijital SAT</h3><ul class="pl"><li>Reading &amp; Writing: 2 modül (27 soru, 32 dk)</li><li>Math: 2 modül (22 soru, 35 dk)</li><li>Her bölümde ikinci modülün zorluğu, ilk modüldeki performansa göre belirlenir</li><li>Bölüm puanı 200–800, toplam 400–1600</li></ul><p class="sm">Kaynak: College Board resmî format sayfası.</p></div>
  <div class="card"><h3>Deneme boyutu</h3><div class="goals mt" style="grid-template-columns:1fr">${Object.keys(MOCK_INFO).map(k=>`<button class="${sz===k?'on':''}" onclick="S.mockSize='${k}';save();render()"><b>${MOCK_INFO[k][0]}</b> <span class="sm">${MOCK_INFO[k][1]} · ${MOCK_INFO[k][2]}</span></button>`).join('')}</div>
  <p class="sm mt">${sz==='full'?'Tam deneme gerçek sınavın süre ve soru sayısıdır. Kafanı boşalt, telefonu sessize al, bir oturuşta bitir.':'Kısa denemeler daha kaba bir puan tahmini verir. Tam deneme daha güvenilirdir.'} Sonunda kaba bir puan aralığı çıkar.</p><button class="btn" onclick="startMock()">${inf[0]} denemeyi başlat</button></div>
  ${remoteCard()}
  ${scoreTrend()}
  ${L.length?`<div class="card"><h3>Son denemeler</h3>${L.map(m=>`<div class="row mt"><span class="sm">${m.date}${m.size?' · '+MOCK_INFO[m.size][0]:''}</span><b>${m.total?`${m.total[0]}–${m.total[1]}`:'tamamlanmadı'}</b></div>`).join('')}</div>`:''}`;
}
function mockMenuPhone(){
  const L=S.mocks.slice(-3).reverse();
  return `<div class="top"><h1>Deneme</h1></div>${phoneMockCard()}
  ${scoreTrend()}
  ${L.length?`<div class="card"><h3>Son denemeler</h3>${L.map(m=>`<div class="row mt"><span class="sm">${m.date}${m.size?' · '+MOCK_INFO[m.size][0]:''}</span><b>${m.total?`${m.total[0]}–${m.total[1]}`:'tamamlanmadı'}</b></div>`).join('')}</div>`:''}`;
}
/* ---- hedef ---- */
const secAcc=sec=>{let a=0,b=0;SKILLS.filter(s=>s.sec===sec).forEach(s=>{const k=S.skills[s.id];if(k)k.h.forEach(v=>{b++;a+=v})});return b?Math.round(a/b*100):null};
function profile(){
  const U=uni(),aM=secAcc('M'),aR=secAcc('RW'),days=[...Array(7)].map((_,i)=>{const d=addDays(dk(),i-6);return{d,n:(S.log[d]||{n:0}).n}}),mx=Math.max(10,...days.map(x=>x.n));
  const bar=(l,a,tg)=>`<div class="row"><b>${l}</b><span class="sm">${a===null?'henüz veri yok':'%'+a+' · hedef %'+tg}</span></div><div class="bar mt"><i style="width:${a||0}%;background:${a!==null&&a>=tg?'var(--pri)':'var(--warn)'}"></i><b style="left:${tg}%"></b></div>`;
  const weak=SKILLS.filter(s=>status(s.id)==='weak'),V=Object.values(S.vocab).sort((a,b)=>b.n-a.n).slice(0,40),nv=Object.keys(S.vocab).length;
  const dn=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
  return `<div class="top"><h1>Hedef</h1></div>
  <div class="card gap">${bear('proud',84)}<div><span class="tag">Hedefin</span><h2>${U.n} · ${U.target}+</h2><div class="sm">${U.prog}</div>${daysLeft()!==null?`<b>Sınava ${daysLeft()} gün</b>`:''}${(S.alts||[]).length?`<div class="sm">Diğer tercihlerin: ${S.alts.join(', ')}</div>`:''}</div></div>
  ${scoreCard()}${weekCard()}${examCard()}
  <div class="card"><p>${U.desc}</p><div class="mt2">${bar('Math',aM,U.accM)}</div><div class="mt2">${bar('Reading & Writing',aR,U.accR)}</div><p class="sm mt">Doğruluk yüzdeleri son cevaplarından hesaplanır. Hedef çizgisi kendi çalışma hedefindir, resmî şart değildir.</p></div>
  ${(()=>{const r=rankOf(),nb=Object.keys(S.badges||{}).length;return `<div class="card"><div class="row"><h3>Rütben: ${r.name}</h3><span class="sm">${S.xp} XP</span></div><div class="bar mt"><i style="width:${r.pct}%"></i></div><p class="sm mt">${r.next?`${r.next} rütbesine ${r.to-S.xp} XP kaldı.`:'En yüksek rütbedesin.'}</p>
  <h3 class="mt2">Rozetler (${nb} / ${BADGES.length})</h3><div class="badges mt">${BADGES.map(b=>{const got=!!(S.badges||{})[b[0]];return `<div class="bd ${got?'got':''}" title="${esc(b[2])}"><span class="bi">${got?b[3]:'🔒'}</span><b>${b[1]}</b><span class="sm">${b[2]}</span></div>`}).join('')}</div></div>`})()}
  <div class="card"><h3>Son 7 gün</h3><div class="bars">${days.map(x=>`<div><i style="height:${Math.round(x.n/mx*60)}px"></i>${dn[new Date(x.d+'T00:00').getDay()]}</div>`).join('')}</div></div>
  ${S.diag?`<div class="card"><div class="row"><h3>Misha'nın karnesi</h3><span class="sm">${S.diag.date}</span></div><p class="mut mt">${S.diag.ok.length} / ${S.diag.n} konu doğru. Yolunda ${S.diag.weak.length} konu aldım.</p><button class="btn sec sm2" style="margin-top:10px" onclick="go('placeres')">Karneyi aç</button></div>`:''}
  <div class="card"><h3>Zayıf konular</h3>${weak.length?weak.map(s=>`<div class="row mt"><span>${s.name}<br><span class="sm">%${mastery(s.id)} hâkimiyet</span></span><button class="btn sm2" onclick="startTutor('${s.id}')">Özel ders</button></div>`).join(''):'<p class="mut mt">Şu an zayıf konu yok. Ders çözdükçe burada görünür.</p>'}</div>
  <div class="card"><h3>Kelime defterin (${nv})</h3><div class="mt">${V.length?V.map(v=>`<span class="vw">${esc(v.w)} <small>${esc(v.tr)}</small></span>`).join(''):'<p class="mut">Sorulardaki bilmediğin kelimelere dokun, burada birikir.</p>'}</div></div>
  <div class="card"><h3>Bu haftanın planı</h3><ul class="pl">${myPlan().concat(U.weekly).map(w=>`<li>${w}</li>`).join('')}</ul></div>
  <p class="sm">Üniversitelerin sınav politikaları ve kabul aralıkları yıldan yıla değişir. Güncel bilgi için üniversitenin kendi sitesine bak.</p>`;
}
/* ---- ayarlar ---- */
function settings(){
  return `<div class="top"><h1>Ayarlar</h1></div>
  <div class="card"><label class="sm">Ad</label><input id="nm" type="text" value="${esc(S.name)}">
  <label class="sm">Sınıf</label><select id="gr">${[9,10,11,12,13].map(g=>`<option value="${g}" ${S.grade===g?'selected':''}>${g>12?'Mezun':g+'. sınıf'}</option>`).join('')}</select>
  <label class="sm">Hedef üniversite</label><select id="un">${Object.keys(UNI).map(k=>`<option value="${k}" ${S.uni===k?'selected':''}>${k==='Genel'?'Genel 1550+':UNI[k].n}</option>`).join('')}</select>
  ${[0,1].map(i=>`<label class="sm">${i+2}. tercih</label><select id="al${i}">${opt([['','Yok']].concat(Object.keys(UNI).filter(k=>k!=='Genel').map(k=>[k,k])),(S.alts||[])[i]||'')}</select>`).join('')}
  ${prefFields({target:uni().target,exam:S.exam,focus:S.focus,cur:S.cur||0,studyAt:S.studyAt||'',dream:S.dream||''},()=>'')}
  <label class="sm">Günlük hedef (XP)</label><select id="gl">${[30,50,80,120].map(g=>`<option ${S.goal===g?'selected':''}>${g}</option>`).join('')}</select>
  <button class="btn" onclick="saveSet()">Kaydet</button></div>
  <div class="card"><h3>Dil</h3>${langBtns()}</div>
  <div class="card"><h3>Misha'nın sertliği</h3><p class="sm mt">Sadece üslubu değiştirir. Üst üste kötü dersler yaparsan Misha kendiliğinden bir kademe yumuşar.</p><div class="mt">${toneBtns(S.tone==null?1:S.tone,i=>`S.tone=${i};save();HM=null;render()`)}</div></div>
  <div class="card"><h3>Görünüm ve ses</h3><button class="goal mt ${S.season!==false?'on':''}" onclick="S.season=S.season===false;save();applySeason();render()"><b>Kış teması</b> <span class="sm">${S.season!==false?'açık':'kapalı'}</span></button><div class="goals mt" style="grid-template-columns:repeat(3,1fr)">${[['auto','Otomatik'],['light','Açık'],['dark','Koyu']].map(x=>`<button class="${(S.theme||'auto')===x[0]?'on':''}" onclick="S.theme='${x[0]}';save();applyTheme();render()"><b>${x[1]}</b></button>`).join('')}</div>
  <div class="goals mt"><button class="${S.sound!==false?'on':''}" onclick="S.sound=S.sound===false;save();if(S.sound!==false)sfx('ok');render()"><b>Ses</b> <span class="sm">${S.sound!==false?'açık':'kapalı'}</span></button><button class="${S.vibe!==false?'on':''}" onclick="S.vibe=S.vibe===false;save();if(S.vibe!==false)sfx('ok');render()"><b>Titreşim</b> <span class="sm">${S.vibe!==false?'açık':'kapalı'}</span></button></div></div>
  <div class="card"><h3>Yazı ve okuma</h3><p class="sm mt">Yazı boyutu</p><div class="goals" style="grid-template-columns:repeat(3,1fr)">${[['Normal',0],['Büyük',1],['Çok büyük',2]].map(x=>`<button class="${(S.fs||0)===x[1]?'on':''}" onclick="S.fs=${x[1]};save();applyReading();render()"><b>${x[0]}</b></button>`).join('')}</div>
  <div class="goals mt"><button class="${S.easy?'on':''}" onclick="S.easy=!S.easy;save();applyReading();render()"><b>Okumayı kolaylaştır</b> <span class="sm">${S.easy?'açık':'kapalı'}</span></button></div><p class="sm mt">Açıkken harf ve satır aralığı açılır, daha okunaklı bir yazı tipi kullanılır.</p></div>
  <div class="card"><h3>Seviye</h3><p class="mut mt">Tanı sınavını yeniden çözebilir ya da yolu baştan kurabilirsin. Hâkimiyet verilerin silinmez.</p><button class="btn sec" onclick="OB.step=3;go('onboard')">Tanı sınavını yenile</button></div>
  <div class="card"><h3>Bildirimler</h3><p class="sm mt">Ders yapmadığın sürece Misha seni hatırlatır. Gece 23:00 ile sabah 09:00 arası susar.</p>
  <label class="sm">Hatırlatma sıklığı</label><select onchange="S.nagMin=+this.value;save();scheduleNags()">${[[30,'30 dakikada bir'],[60,'1 saatte bir'],[90,'1,5 saatte bir'],[180,'3 saatte bir']].map(x=>`<option value="${x[0]}" ${S.nagMin===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>
  ${S.notif?`<button class="btn sec" onclick="notify('Misha SAT','Test bildirimi')">Test bildirimi gönder</button><button class="btn sec" onclick="S.notif=false;save();render()">Bildirimleri kapat</button>`:`<button class="btn" onclick="enableNotif()">Bildirimleri aç</button>`}
  <p class="sm mt">Web sürümünde bildirimler uygulama ya da sekme açıkken çalışır. Kapalıyken de gelmesi için mobil uygulama sürümü gerekir.</p></div>
  ${transferCard()}
  <div class="card"><h3>Yedek</h3><p class="sm mt">İlerlemen sadece bu tarayıcıda saklanır. Tarayıcı verisi silinirse ya da başka cihaza geçersen kaybolur. Düzenli olarak yedek indir.</p><button class="btn sec" onclick="exportBackup()">Yedeği indir</button><label class="btn sec" style="display:block;text-align:center;cursor:pointer">Yedeği yükle<input type="file" accept="application/json,.json" style="display:none" onchange="importBackup(this)"></label></div>
  ${shareCard()}${aboutCard()}
  <div class="card"><h3>Hatalı soru bildirimleri</h3><p class="sm mt">Soru çözerken “Soru hatalı mı?” dediklerin burada birikir (${(S.reports||[]).length}). Kopyalayıp geliştiriciye gönderebilirsin.</p>${(S.reports||[]).length?`<button class="btn" onclick="reportGithub()">GitHub'da gönder</button><button class="btn sec" onclick="copyReports(this)">Bildirimleri kopyala</button>`:''}</div>
  <div class="card"><button class="btn bad" style="margin:0" onclick="if(confirm('Tüm ilerleme silinsin mi?')){localStorage.removeItem(KEY);location.reload()}">Tüm ilerlemeyi sıfırla</button></div>`;
}
function copyReports(b){const t=JSON.stringify(S.reports||[],null,1);try{navigator.clipboard.writeText(t).then(()=>{b.textContent='Kopyalandı'},()=>prompt('Kopyala:',t))}catch(e){prompt('Kopyala:',t)}}
function saveSet(){S.name=$('#nm').value.trim()||S.name;S.grade=+$('#gr').value;const u=$('#un').value,t=+$('#tg').value;S.target=u!==S.uni&&t===uni().target?UNI[u].target:t;S.uni=u;S.exam=$('#ex').value;S.focus=$('#fc').value;S.alts=[...new Set([$('#al0').value,$('#al1').value])].filter(k=>k&&k!==u);S.cur=+$('#cu').value||0;S.studyAt=$('#sa').value;S.dream=$('#dr').value.trim().slice(0,40);S.goal=+$('#gl').value;replan();save();scheduleNags();HM=null;go('home')}

/* ---- puan eğrisi: denemelerden tahmini toplam puanın zaman içindeki seyri ---- */
function scoreTrend(){
  const P=(S.mocks||[]).filter(m=>m.total).slice(-8).map(m=>({d:m.date,v:Math.round((m.total[0]+m.total[1])/2)}));
  if(P.length<2)return '';
  const W=300,H=130,L=34,R=10,T=12,B=22,tg=uni().target;
  const vals=P.map(p=>p.v).concat(tg?[tg]:[]),mn=Math.floor((Math.min(...vals)-40)/50)*50,mx=Math.ceil((Math.max(...vals)+40)/50)*50;
  const x=i=>L+i*(W-L-R)/(P.length-1),y=v=>T+(mx-v)*(H-T-B)/(mx-mn);
  const pts=P.map((p,i)=>`${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const delta=P[P.length-1].v-P[0].v;
  return `<div class="card"><h3>Puan eğrin</h3><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Deneme puanları" style="max-width:420px">
  <line x1="${L}" y1="${y(mn)}" x2="${W-R}" y2="${y(mn)}" stroke="var(--line,#ddd)"/><line x1="${L}" y1="${y(mx)}" x2="${W-R}" y2="${y(mx)}" stroke="var(--line,#ddd)"/>
  ${tg?`<line x1="${L}" y1="${y(tg)}" x2="${W-R}" y2="${y(tg)}" stroke="var(--warn)" stroke-dasharray="4 4"/><text x="${L}" y="${y(tg)-3}" font-size="9" fill="var(--warn)">hedef ${tg}</text>`:''}
  <polyline points="${pts}" fill="none" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  ${P.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="var(--pri)"/>${i===P.length-1||i===0?`<text x="${x(i)}" y="${y(p.v)-8}" font-size="10" font-weight="700" fill="currentColor" text-anchor="${i===0?'start':'end'}">${p.v}</text>`:''}`).join('')}
  <text x="2" y="${y(mx)+3}" font-size="9" fill="currentColor" opacity=".6">${mx}</text><text x="2" y="${y(mn)+3}" font-size="9" fill="currentColor" opacity=".6">${mn}</text>
  </svg><p class="sm"><span>Son ${P.length} denemenin tahmini orta puanı.</span> <span>${delta>0?'Bu aralıkta +'+delta+' puan':delta<0?'Bu aralıkta '+delta+' puan':'Puan aynı kaldı'}</span> <span>Kısa denemeler kaba bir tahmindir.</span></p></div>`;
}
/* ---- sınav günü hazırlık listesi ---- */
const EXAM_CHK=[['bb','Bluebook uygulamasını kur, cihazında bir deneme yap'],['id','Kayıt onayını ve kimliğini hazırla'],['ch','Şarj aleti ve yedek cihaz planı'],['rt','Sınav yerine yolu bir gün önce kontrol et'],['sl','Sınavdan önceki gece uyku: gece geç çalışma yok'],['pc','En az bir tam deneme çöz (süreli, bilgisayarda)']];
function examCard(){
  const c=S.chk||{},n=EXAM_CHK.filter(x=>c[x[0]]).length,dl=daysLeft();
  return `<div class="card"><div class="row"><h3>Sınav günü hazırlığı</h3><span class="sm">${n} / ${EXAM_CHK.length}</span></div>${dl!==null?`<p class="sm mt">Sınava ${dl} gün kaldı.</p>`:''}
  ${EXAM_CHK.map(x=>`<label class="chk mt"><input type="checkbox" ${c[x[0]]?'checked':''} onchange="S.chk=S.chk||{};S.chk['${x[0]}']=this.checked;save();render()"> <span>${x[1]}</span></label>`).join('')}
  <p class="sm mt">Tarih, yer ve izin verilen eşyalar için resmî kaynağa (collegeboard.org) bak, kurallar değişebilir.</p></div>`;
}
