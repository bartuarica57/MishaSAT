// Arkadaşa meydan okuma, öğretmen planı bağlantısı, ilerleme raporu, takvim (.ics), görsel kart, güncelleme denetimi, kısayollar
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
let CH=null;
const CHTXT={tr:'Bu SAT sorusunu çözebilir misin? Misha SAT:',en:'Can you solve this SAT question? Misha SAT:',ru:'Сможешь решить этот вопрос SAT? Misha SAT:'};
const challengeUrl=id=>SITE+'#c='+encodeURIComponent(id);
const shareChallenge=id=>shareText((CHTXT[lang()]||CHTXT.en)+'\n'+challengeUrl(id));
const challengeBtn=q=>q&&q.id&&/^g:/.test(q.id)&&Z.kind!=='challenge'?`<button class="rep" onclick="shareChallenge('${esc(q.id)}')">Arkadaşına meydan oku</button>`:'';
function startChallenge(q){CH=q;startLesson('challenge')}
function endChallenge(){clearInterval(TM);go('challengeres')}
function challengeres(){
  const ok=Z.correct>0,q=CH||{};
  return `<div class="top"><h1>Meydan okuma</h1></div><div class="card center"><div style="display:flex;justify-content:center">${ok?bear('proud',120):cat('sad',120)}</div><h2 class="mt">${ok?'Doğru!':'Bu sefer olmadı'}</h2></div>
  <button class="btn" onclick="shareChallenge('${esc(q.id||'')}')">Arkadaşına meydan oku</button><button class="btn sec" onclick="CH=null;go(S.grade&&S.uni&&S.placed?'home':'onboard')">Misha SAT'a başla</button>`;
}
// Plan bağlantısı: hedef üniversite, puan, sınav tarihi, odak, günlük hedef, çalışma saati. Ad ve ilerleme girmez.
const planObj=()=>({u:S.uni,t:S.target||uni().target,x:S.exam||'',f:S.focus||'bal',g:S.goal,a:S.studyAt||''});
const planLink=()=>SITE+'#p='+b64e(planObj());
const PLTXT={tr:'Misha SAT çalışma planım:',en:'My Misha SAT study plan:',ru:'Мой план в Misha SAT:'};
function cleanPlan(p){
  if(!p||!window.UNI[p.u])return null;
  const t=+p.t,g=+p.g;
  return{uni:p.u,target:t>=400&&t<=1600?Math.round(t/10)*10:null,exam:/^\d{4}-\d{2}-\d{2}$/.test(p.x||'')?p.x:'',focus:['bal','M','RW'].includes(p.f)?p.f:'bal',goal:g>=10&&g<=500?g:S.goal,studyAt:WINS[p.a]?p.a:''};
}
function applyPlan(raw){
  const p=cleanPlan(raw);if(!p)return;
  if(!S.grade){   // yeni kullanıcı: kurulum bu değerlerle dolu açılır
    Object.assign(S,p);Object.assign(OB,p);save();return;
  }
  if(confirm('Bir öğretmenin hazırladığı plan uygulansın mı? Hedef üniversite, puan, sınav tarihi ve günlük hedefin değişecek.')){Object.assign(S,p);replan();save();scheduleNags();render()}
}
function reportText(){
  const n=nowScore(),U=uni(),d=daysLeft(),weak=SKILLS.filter(s=>status(s.id)==='weak').slice(0,3).map(s=>SK[s.id].name).join(', ')||'-';
  if(lang()==='tr')return `Misha SAT ilerleme raporu\nHedef: ${U.n} ${U.target}\nSeri: ${S.streak} gün · Ders: ${S.lessons||0} · XP: ${S.xp}\n${n?`Tahmini puan: ≈${n.v}\n`:''}Zayıf konular: ${weak}${d!==null?`\nSınava ${d} gün`:''}`;
  return `Misha SAT progress report\nGoal: ${U.n} ${U.target}\nStreak: ${S.streak} days · Lessons: ${S.lessons||0} · XP: ${S.xp}\n${n?`Estimated score: ≈${n.v}\n`:''}Weak topics: ${weak}${d!==null?`\n${d} days to the exam`:''}`;
}
function downloadICS(){
  const pad=n=>String(n).padStart(2,'0'),now=new Date(),ymd=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const w=winOf(),m1=w[0]*60+w[1],m2=m1+30,hm=m=>pad(Math.floor(m/60)%24)+pad(m%60)+'00';
  const exam=S.exam?S.exam.replace(/-/g,''):'',until=exam||ymd(new Date(now.getTime()+30*864e5)),stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Misha SAT//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:daily@mishasat','DTSTAMP:'+stamp,`DTSTART:${ymd(now)}T${hm(m1)}`,`DTEND:${ymd(now)}T${hm(m2)}`,`RRULE:FREQ=DAILY;UNTIL=${until}T235959`,'SUMMARY:Misha SAT: daily lesson','DESCRIPTION:One lesson a day. '+SITE,'BEGIN:VALARM','TRIGGER:-PT5M','ACTION:DISPLAY','DESCRIPTION:Misha SAT','END:VALARM','END:VEVENT'];
  if(exam)L.push('BEGIN:VEVENT','UID:exam@mishasat','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+exam,'SUMMARY:SAT exam','END:VEVENT');
  L.push('END:VCALENDAR');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'}));a.download='misha-sat-plan.ics';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
async function cardBlob(title,big,sub,svg){
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,1350);
  gr.addColorStop(0,'#2e1065');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,1080,1350);
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));
  await new Promise(r=>{img.onload=r;img.onerror=r});g.drawImage(img,340,140,400,400);
  g.textAlign='center';g.fillStyle='#fff';g.font='700 56px system-ui,sans-serif';g.fillText(title,540,680);
  g.fillStyle='#a78bfa';g.font='800 200px system-ui,sans-serif';g.fillText(big,540,900);
  g.fillStyle='#fff';g.font='600 52px system-ui,sans-serif';g.fillText(sub,540,1010);
  g.fillStyle='#8b5cf6';g.font='700 44px system-ui,sans-serif';g.fillText('Misha SAT',540,1220);g.fillStyle='#a1a1aa';g.font='500 34px system-ui,sans-serif';g.fillText(SITE.replace('https://',''),540,1275);
  return new Promise(r=>c.toBlob(r,'image/png'));
}
async function shareImage(title,big,sub,svg){
  try{
    const b=await cardBlob(title,big,sub,svg),f=new File([b],'misha-sat.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:SITE});thx();return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='misha-sat.png';document.body.appendChild(a);a.click();a.remove();toast('Görsel indirildi');
  }catch(e){}
}
const dailyImage=()=>{const d=S.daily,t=DTXT[lang()]||DTXT.en;shareImage(t[0],(d.ok?'✓ ':'✗ ')+d.streak,t[1]+' · '+dk(),d.ok?bear('proud',400):cat('sad',400))};
const SUNIT={tr:'günlük seri',en:'day streak',ru:'дн. серия'};
const streakImage=()=>shareImage('Misha SAT',String(S.streak),SUNIT[lang()]||SUNIT.en,bear('proud',400));
const imgBtn=fn=>NATIVE?'':`<button class="btn sec" onclick="${fn}()">Görsel olarak paylaş</button>`;
function shareCard(){
  return `<div class="card"><h3>Öğretmenler ve paylaşım</h3><p class="sm mt">Çalışma planını bağlantıyla paylaş ya da ilerleme raporunu öğretmenine gönder. Planın bağlantısında ad ve ilerleme olmaz.</p>
  <button class="btn sec" onclick="shareText('${esc((PLTXT[lang()]||PLTXT.en))}\\n'+planLink())">Planımı bağlantı olarak paylaş</button><button class="btn sec" onclick="shareText(reportText())">İlerleme raporumu gönder</button>${NATIVE?'':'<button class="btn sec" onclick="downloadICS()">Takvime ekle (.ics)</button>'}</div>`;
}
const vcmp=(a,b)=>{for(let i=0;i<3;i++){const x=a[i]||0,y=b[i]||0;if(x!==y)return x>y?1:-1}return 0};
async function checkUpdate(silent){   // GitHub'daki son sürüm etiketine bakar. silent: açılışta günde en fazla bir kez, otomatik güncelleme açıksa
  if(silent&&(S.noAuto||S.updAt===dk()))return;
  try{
    const r=await fetch('https://api.github.com/repos/bartuarica57/MishaSAT/releases/latest',{headers:{Accept:'application/vnd.github+json'}});
    if(!r.ok)throw 0;
    const v=((await r.json()).tag_name||'').replace(/^v/,''),newer=vcmp(v.split('.').map(Number),APP_V.split('.').map(Number))>0;
    if(silent){S.updAt=dk();save();if(newer&&S.apkSeen!==v){S.apkSeen=v;save();updBar('Yeni uygulama sürümü var.','İndir',()=>window.open(APK_URL,'_blank'))}return}
    toast(newer?'Yeni sürüm var: '+v:'Güncelsin');if(newer)window.open(APK_URL,'_blank');
  }catch(e){if(!silent)toast('Kontrol edilemedi')}
}
function bootLinks(){   // #c=soru, #p=plan, #daily, #tactics
  const h=(location.hash||'').slice(1);if(!h)return;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  try{
    if(h.startsWith('c=')){const q=window.regenById(decodeURIComponent(h.slice(2)));if(q)startChallenge(q)}
    else if(h==='m')go(S.placed?'mock':'onboard');
    else if(h.startsWith('t='))xfJoin(decodeURIComponent(h.slice(2)));
    else if(h.startsWith('j='))rxJoin(decodeURIComponent(h.slice(2)));
    else if(h.startsWith('p='))applyPlan(b64d(h.slice(2)));
    else if(h==='daily'&&S.grade&&S.placed&&!dailyDone())startDaily();
    else if(h==='tactics'&&S.grade&&S.placed)go('tactics');
  }catch(e){}
}
