// Taktik sekmesi: Desmos dersleri + SAT taktikleri (Pamuk anlatır)
let TX='d',DL=null;
const SECN={time:'Zaman ve sınav yapısı',M:'Math',RW:'Reading & Writing',mind:'Hazırlık ve zihin'};
const tipOfDay=()=>{const t=TACTICS[Math.floor(Date.now()/864e5)%TACTICS.length];return `<b>${t.t}.</b> ${t.b}`};
function cp(el){try{navigator.clipboard.writeText(el.dataset.c)}catch(e){}const o=el.innerHTML;el.innerHTML='Kopyalandı';setTimeout(()=>{el.innerHTML=o},900)}
function tacticsView(){
  const tab=(k,l)=>`<button class="${TX===k?'on':''}" onclick="TX='${k}';render()"><b>${l}</b></button>`;
  let h=`<div class="top"><h1>Taktik</h1></div>
  <div class="card gap" onclick="PM=null;render()" style="cursor:pointer"><div class="float">${cat('happy',92)}</div><div class="bubble">${PM||(PM=jk('P','idle')||pick(PAMUK.intro))}</div></div>
  <div class="goals">${tab('d','Desmos')}${tab('t','Taktikler')}</div><div class="mt">`;
  if(TX==='d'){
    h+=`<div class="card"><h3>Yerleşik hesap makinesi</h3><p class="mut mt">Sınavdaki Desmos gibi çalışır: sayı hesapla, grafik çiz, kesişimleri gör. İnternet gerekmez.</p><button class="btn" onclick="openCalc()">Hesap makinesini aç</button></div><p class="mut" style="margin-bottom:6px">Dijital SAT’ta Desmos hesap makinesi sınavın içinde hazır gelir. Her Math sorusunda kullanabilirsin. Burada kullanımını adım adım öğrenirsin.</p>`+
    DESMOS.map(d=>`<button class="skill M" onclick="DL='${d.id}';go('dlesson')"><span class="ib">${ico('calc',22)}</span><span style="flex:1"><b>${d.title}</b><br><span class="sm">${d.sat}</span></span></button>`).join('');
  }else{
    const f=S.focus==='RW'?['RW','time','M','mind']:S.focus==='M'?['M','time','RW','mind']:['time','M','RW','mind'];
    h+=`<div class="card"><h3>Hız hedefin</h3><p class="mut mt">Math: soru başına ≈ ${REF_T.M} sn · Reading &amp; Writing: ≈ ${REF_T.RW} sn</p></div>`+
    f.map(s=>`<h3 class="mt2">${SECN[s]}</h3>`+TACTICS.filter(t=>t.sec===s).map(t=>`<div class="card"><b>${t.t}</b><p class="mut mt">${t.b}</p></div>`).join('')).join('');
  }
  return h+'</div>';
}
let PM=null;
function dlesson(){
  const d=DESMOS.find(x=>x.id===DL)||DESMOS[0];
  return `<div class="top"><button class="x" onclick="go('tactics')" aria-label="Geri">${ico('back',24)}</button><span class="tag">Desmos dersi</span><span style="width:30px"></span></div>
  <div class="card gap"><div class="float">${cat('think',84)}</div><div class="bubble">${d.say}</div></div>
  <div class="card learn"><h2>${d.title}</h2><p class="mt">${d.what}</p><ol>${d.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
  <h3 class="mt">Desmos’a şunu yaz (dokununca kopyalanır)</h3><p class="sm">Tuşlara bastığın hâli (soldaki) ve Desmos’ta ekranda görünen hâli (altındaki):</p>${d.type.map(t=>`<code class="kb" data-c="${esc(t)}" onclick="cp(this)">${esc(t)}</code><div class="dshow">${dmShow(t)}</div>`).join('')}
  <div class="trbox"><b>Dikkat:</b> ${d.trap}</div></div>
  <a class="btn" href="https://www.desmos.com/calculator" target="_blank" rel="noopener">Desmos’u aç</a>
  ${d.type.every(x=>calcRow(x).k!=='err')?`<button class="btn sec" onclick="openCalc(DESMOS.find(x=>x.id==='${d.id}').type)">Hesap makinesinde dene</button>`:''}<button class="btn sec" onclick="startLesson('free','${d.skill}',0)">Bu konudan 8 soru çöz (Desmos açık dursun)</button>`;
}

// Desmos'a yazdığın metnin ekranda nasıl görüneceği: / kesir olur, ^ üs olur, sqrt kök olur, * çarpma işareti olur
function dmShow(t){
  const s=t.replace(/([0-9a-z)])-(?=[0-9a-z(])/g,'$1−').replace(/\s*([=+−~])\s*/g,' $1 ').trim();
  return mth(s).replace(/\b([xy])([0-9])(?![0-9])/g,'$1<sub>$2</sub>');
}
