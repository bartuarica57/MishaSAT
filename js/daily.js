// Günün sorusu (tarihe göre herkese aynı), haftalık özet, seri paylaşımı
const dailySeed=()=>+dk().replace(/-/g,'');
function dailyQ(){
  const seed=dailySeed(),ids=SKILLS.filter(s=>GEN[s.id]&&s.stage<=3).map(s=>s.id).sort(),id=ids[(seed*7)%ids.length];
  for(let i=0;i<20;i++){const q=window.genSeeded(id,2,seed+i);if(q)return q}
  return null;
}
const dailyDone=()=>!!(S.daily&&S.daily.last===dk());
function startDaily(){if(dailyDone()){go('home');return}startLesson('daily')}
function endDaily(){   // yolu, seriyi ve rütbeyi etkilemez; kendi serisi ve küçük bir XP'si var
  clearInterval(TM);
  const t=dk(),y=S.daily||{streak:0,best:0},ok=Z.correct>0,cont=!!(y.last&&dayDiff(y.last,t)===1&&y.ok);
  const st=ok?(cont?y.streak+1:1):0,xp=ok?15:5;
  S.daily={last:t,ok,streak:st,best:Math.max(y.best||0,st),qid:(Z.list[0]||{}).id};
  S.xp+=xp;S.todayXp+=xp;logDay(null,xp);save();HM=null;go('dailyres');
}
function shareText(text){
  const d={title:'Misha SAT',text},N=NP('Share');
  if(N){N.share(d).then(thx).catch(()=>{});return}
  if(navigator.share){navigator.share(d).then(thx).catch(()=>{});return}
  try{navigator.clipboard.writeText(text);toast('Metin kopyalandı')}catch(e){prompt('',text)}
}
const DTXT={tr:['Günün Sorusu','Seri'],en:['Daily Question','Streak'],ru:['Вопрос дня','Серия']};
function dailyShare(){const d=S.daily,t=DTXT[lang()]||DTXT.en;shareText(`Misha SAT · ${t[0]} ${dk()}\n${d.ok?'✅':'❌'} · ${t[1]} ${d.streak} 🔥\n${d.qid?challengeUrl(d.qid):SITE}`)}
function dailyCard(){
  if(dailyDone())return `<div class="card mt"><div class="row"><b>Günün sorusu</b><span class="sm"><span>${S.daily.ok?'doğru':'bu sefer olmadı'}</span> · ${S.daily.streak} 🔥</span></div><button class="btn sec" onclick="dailyShare()">Sonucu paylaş</button></div>`;
  return `<div class="card mt"><div class="row"><b>Günün sorusu</b><span class="sm">1 soru · +15 XP</span></div><p class="sm mt">Bugün herkes aynı soruyu çözüyor.</p><button class="btn" onclick="startDaily()">Çöz</button></div>`;
}
function dailyres(){
  const d=S.daily;
  return `<div class="top"><h1>Günün sorusu</h1></div><div class="card center"><div style="display:flex;justify-content:center">${d.ok?bear('proud',120):cat('sad',120)}</div><h2 class="mt">${d.ok?'Doğru!':'Bu sefer olmadı'}</h2><p class="mut">Günün sorusu serisi: <b>${d.streak}</b> · en iyi: <b>${d.best}</b></p></div>
  <button class="btn" onclick="dailyShare()">Sonucu paylaş</button>${imgBtn('dailyImage')}<button class="btn sec" onclick="go('home')">Yola dön</button>`;
}
function weekCard(){   // son 7 gün ve bir önceki hafta
  const sum=(a,b)=>{let n=0,d=0;for(let i=a;i<=b;i++){const L=S.log[addDays(dk(),-i)];if(L&&L.n){n+=L.n;d++}}return{n,d}};
  const w=sum(0,6),p=sum(7,13);if(!w.n&&!p.n)return '';
  const diff=w.n-p.n;
  return `<div class="card"><h3>Bu hafta</h3><p class="mt">${w.n} soru çözdün, ${w.d} gün çalıştın.</p>${p.n?`<p class="sm">Geçen haftaya göre: ${diff>=0?'+':''}${diff} soru</p>`:''}</div>`;
}
const STXT={tr:n=>`Misha SAT'ta ${n} günlük seri 🔥`,en:n=>`${n}-day streak on Misha SAT 🔥`,ru:n=>`Серия ${n} дн. в Misha SAT 🔥`};
function streakShare(){shareText((STXT[lang()]||STXT.en)(S.streak)+'\n'+SITE)}
function milestoneCard(){
  if(typeof Z==='undefined'||!Z||!Z.firstToday||![3,7,14,30,50,100].includes(S.streak))return '';
  return `<div class="card mt"><div class="gap">${bear('proud',54)}<div class="bubble">${S.streak} günlük seri! Arkadaşlarına göster.</div></div><button class="btn sec" onclick="streakShare()">Seriyi paylaş</button>${imgBtn('streakImage')}</div>`;
}
