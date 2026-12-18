// Yerleşik hesap makinesi ve grafik (Desmos tarzı, çevrimdışı): öğrenci sınavdaki Desmos'a alışsın.
// Desteklenen: + - * / ^, parantez, |x|, pi, e, sqrt abs sin cos tan asin acos atan ln log floor ceil round exp min max, kapalı çarpma (2x, 3(x+1)),
// y=..., 3x+y=13, x=c, çember gibi kapalı eğriler, (a,b) noktası, saf işlemler. Desteklenmeyen: eşitsizlik gölgesi, kaydırıcı, regresyon. Trigonometri radyandır.
const CALC_FN={sqrt:Math.sqrt,abs:Math.abs,sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,ln:Math.log,log:Math.log10,floor:Math.floor,ceil:Math.ceil,round:Math.round,exp:Math.exp,min:Math.min,max:Math.max,sign:Math.sign};
const CALC_NAMES=Object.keys(CALC_FN).concat(['pi','e','x','y']).sort((a,b)=>b.length-a.length);
function calcTokens(src){
  const s=src.replace(/×|·/g,'*').replace(/÷/g,'/').replace(/−|–/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s+/g,''),t=[];
  let i=0;
  while(i<s.length){
    const c=s[i];
    if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;t.push({k:'n',v:parseFloat(s.slice(i,j))});i=j}
    else if(/[a-zA-Z]/.test(c)){const w=s.slice(i).toLowerCase(),nm=CALC_NAMES.find(n=>w.startsWith(n));if(!nm)throw new Error('Bilinmeyen: '+c);t.push({k:'i',v:nm});i+=nm.length}
    else if('+-*/^(),|'.includes(c)){t.push({k:c});i++}
    else throw new Error('Geçersiz karakter: '+c);
  }
  return t;
}
function calcParse(src){   // -> {f:(x,y)=>sayı, hasX, hasY}
  const t=calcTokens(src);let p=0,abs=0;
  const peek=()=>t[p]&&t[p].k,take=()=>t[p++],startsOp=k=>k==='n'||k==='i'||k==='('||(k==='|'&&abs===0);
  function expr(){let l=term();while(peek()==='+'||peek()==='-'){const o=take().k,r=term(),a=l;l=o==='+'?(x,y)=>a(x,y)+r(x,y):(x,y)=>a(x,y)-r(x,y)}return l}
  function term(){
    let l=unary();
    for(;;){
      const k=peek();let r,mul;
      if(k==='*'){take();r=unary();mul=true}
      else if(k==='/'){take();r=unary();while(startsOp(peek())){const m=unary(),q=r;r=(x,y)=>q(x,y)*m(x,y)}mul=false}   // Desmos'ta a/2x = a/(2x)
      else if(startsOp(k)){r=unary();mul=true}
      else break;
      const a=l,b=r;l=mul?(x,y)=>a(x,y)*b(x,y):(x,y)=>a(x,y)/b(x,y);
    }
    return l;
  }
  function unary(){const k=peek();if(k==='-'){take();const f=unary();return(x,y)=>-f(x,y)}if(k==='+'){take();return unary()}return power()}
  function power(){const b=atom();if(peek()==='^'){take();const e=unary();return(x,y)=>Math.pow(b(x,y),e(x,y))}return b}
  function close(k,msg){if(!t[p]||t[p].k!==k)throw new Error(msg);p++}
  function atom(){
    const tk=take();if(!tk)throw new Error('Eksik ifade');
    if(tk.k==='n'){if(isNaN(tk.v))throw new Error('Geçersiz sayı');const v=tk.v;return()=>v}
    if(tk.k==='('){const f=expr();close(')','Parantez kapanmadı');return f}
    if(tk.k==='|'){abs++;const f=expr();abs--;close('|','| kapanmadı');return(x,y)=>Math.abs(f(x,y))}
    if(tk.k==='i'){
      const n=tk.v;
      if(n==='x')return x=>x;
      if(n==='y')return(x,y)=>y;
      if(n==='pi')return()=>Math.PI;
      if(n==='e')return()=>Math.E;
      if(peek()==='('){take();const a=[expr()];while(peek()===','){take();a.push(expr())}close(')','Parantez kapanmadı');return(x,y)=>CALC_FN[n](...a.map(f=>f(x,y)))}
      const f=power();return(x,y)=>CALC_FN[n](f(x,y));   // sin x gibi parantezsiz yazım
    }
    throw new Error('Beklenmeyen: '+tk.k);
  }
  const f=expr();if(p<t.length)throw new Error('Beklenmeyen: '+t[p].k);
  return{f,hasX:t.some(z=>z.k==='i'&&z.v==='x'),hasY:t.some(z=>z.k==='i'&&z.v==='y')};
}
function calcSplitPoint(s){   // "(a,b)" -> [a,b]
  if(s[0]!=='('||s[s.length-1]!==')')return null;
  let d=0,at=-1;
  for(let i=0;i<s.length;i++){const c=s[i];if(c==='(')d++;else if(c===')'){d--;if(d===0&&i<s.length-1)return null}else if(c===','&&d===1){if(at>=0)return null;at=i}}
  return at<0?null:[s.slice(1,at),s.slice(at+1,s.length-1)];
}
function calcRow(src){
  const raw=(src||'').trim();if(!raw)return{k:'empty'};
  try{
    const s=raw.replace(/\s+/g,''),pt=calcSplitPoint(s);
    if(pt)return{k:'pt',x:calcParse(pt[0]).f(0,0),y:calcParse(pt[1]).f(0,0)};
    if(s.includes('=')){
      const q=s.split('=');if(q.length!==2)throw new Error('Desteklenmiyor');
      const L=calcParse(q[0]),R=calcParse(q[1]);
      if(q[0].toLowerCase()==='x'&&!R.hasX&&!R.hasY)return{k:'vl',c:R.f(0,0)};
      if(!L.hasY&&!R.hasY)throw new Error('Desteklenmiyor');
      if(q[0].toLowerCase()==='y'&&!R.hasY)return{k:'fn',f:x=>R.f(x,0)};
      const g=(x,y)=>L.f(x,y)-R.f(x,y);
      const lin=[-3,0.5,2.5].every(x0=>{const a=g(x0,0),b=g(x0,1),c=g(x0,2);return isFinite(a+b+c)&&Math.abs((c-b)-(b-a))<1e-9*Math.max(1,Math.abs(a))&&Math.abs(b-a)>1e-12});
      return lin?{k:'fn',f:x=>{const a=g(x,0),b=g(x,1);return -a/(b-a)}}:{k:'imp',g};   // y'ye göre doğrusalsa y= biçimine çevir; değilse kapalı eğri (çember vb.)
    }
    const r=calcParse(s);
    if(r.hasY)throw new Error('y= ile yaz');
    return r.hasX?{k:'fn',f:x=>r.f(x,0)}:{k:'val',v:r.f(0,0)};
  }catch(e){return{k:'err',msg:e.message}}
}
function calcFmt(v){
  if(typeof v!=='number'||isNaN(v))return 'tanımsız';
  if(!isFinite(v))return v>0?'∞':'-∞';
  if(v!==0&&(Math.abs(v)>=1e12||Math.abs(v)<1e-6))return v.toExponential(6);
  return String(+v.toPrecision(10));
}
const calcR=v=>String(+(+v).toFixed(3)+0);
function calcPoints(items,xmin,xmax){   // sıfırlar, tepe/uç noktalar, y-kesişimi, kesişimler
  const fns=items.filter(r=>r.k==='fn').map(r=>r.f),vls=items.filter(r=>r.k==='vl').map(r=>r.c),pts=[];
  const add=(x,y)=>{if(isFinite(x)&&isFinite(y)&&!pts.some(p=>Math.abs(p.x-x)<1e-6&&Math.abs(p.y-y)<1e-6))pts.push({x,y})};
  const N=600,step=(xmax-xmin)/N;
  const roots=(g,cb)=>{
    let px=xmin,pv=g(px);
    for(let i=1;i<=N;i++){
      const x=xmin+i*step,v=g(x);
      if(isFinite(pv)&&isFinite(v)&&pv*v<0){
        let a=px,b=x;
        for(let k=0;k<50;k++){const m=(a+b)/2,mv=g(m);if(pv*mv<=0)b=m;else a=m}
        const r=(a+b)/2;if(Math.abs(g(r))<1e-6*Math.max(1,Math.abs(r)))cb(r);
      }else if(v===0)cb(x);
      px=x;pv=v;
    }
  };
  fns.forEach(f=>{roots(f,x=>add(x,0));roots(x=>f(x+1e-5)-f(x-1e-5),x=>add(x,f(x)));add(0,f(0))});
  for(let i=0;i<fns.length;i++)for(let j=i+1;j<fns.length;j++)roots(x=>fns[i](x)-fns[j](x),x=>add(x,fns[i](x)));
  vls.forEach(c=>fns.forEach(f=>add(c,f(c))));
  return pts.sort((a,b)=>a.x-b.x).slice(0,12);
}
// ---- arayüz (sadece tarayıcıda) ----
const CALC={rows:['',''],view:{cx:0,cy:0,s:0},items:[]};
const CALC_COL=['#a78bfa','#f472b6','#38bdf8','#fbbf24','#34d399'];
const calcBtn=()=>`<button class="calcbtn" onclick="openCalc()">${ico('calc',16)} Hesap makinesi</button>`;
function openCalc(rows){
  if(Array.isArray(rows)&&rows.length)CALC.rows=rows.slice(0,5);
  while(CALC.rows.length<2)CALC.rows.push('');
  S.calcUses=(S.calcUses||0)+1;save();
  let el=document.getElementById('calc');
  if(!el){el=document.createElement('div');el.id='calc';el.className='calc';el.onclick=e=>{if(e.target===el)closeCalc()};document.body.appendChild(el)}
  calcRender();
}
function closeCalc(){const el=document.getElementById('calc');if(el)el.remove();if(typeof checkBadgesNow==='function')checkBadgesNow()}
function calcRender(){
  const el=document.getElementById('calc');if(!el)return;
  el.innerHTML=`<div class="calc-in"><div class="row"><b>Hesap makinesi</b><button class="x" onclick="closeCalc()" aria-label="Kapat">${ico('x',24)}</button></div>
  <p class="sm">Desmos gibi yaz: 2x+3, y=x^2-4, (2,5), 1234*5678</p>
  ${CALC.rows.map((r,i)=>`<div class="crow"><i style="background:${CALC_COL[i%5]}"></i><input type="text" value="${esc(r)}" autocomplete="off" autocapitalize="off" spellcheck="false" oninput="calcIn(${i},this.value)" onkeydown="calcKey(event,${i})"><span class="cres" id="cr${i}"></span></div>`).join('')}
  ${CALC.rows.length<5?'<button class="btn sec" onclick="calcAddRow()">+ Satır ekle</button>':''}
  <canvas id="cg"></canvas>
  <div class="cbtns"><button class="btn sec" onclick="calcZoom(1.3)">+</button><button class="btn sec" onclick="calcZoom(1/1.3)">−</button><button class="btn sec" onclick="calcReset()">Sıfırla</button></div>
  <h3 class="mt">Önemli noktalar</h3><div class="cpts" id="cpts"></div>
  <div class="cbtns"><a class="btn sec" href="https://www.desmos.com/calculator" target="_blank" rel="noopener">Gerçek Desmos'u aç</a><button class="btn sec" onclick="calcCopy()">Satırları kopyala</button></div></div>`;
  const cv=document.getElementById('cg'),d=window.devicePixelRatio||1,w=cv.clientWidth||320;
  cv.width=w*d;cv.height=Math.round(w*0.75)*d;cv.style.height=Math.round(w*0.75)+'px';
  let drag=null;
  cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drag)return;const v=CALC.view;v.cx-=(e.clientX-drag.x)/v.s;v.cy+=(e.clientY-drag.y)/v.s;drag={x:e.clientX,y:e.clientY};calcUpdate()};
  cv.onpointerup=cv.onpointercancel=()=>{drag=null};
  cv.onwheel=e=>{e.preventDefault();calcZoom(e.deltaY<0?1.15:1/1.15)};
  calcUpdate();
}
function calcIn(i,v){CALC.rows[i]=v;calcUpdate()}
function calcKey(e,i){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();if(i===CALC.rows.length-1&&CALC.rows.length<5)calcAddRow();const ins=document.querySelectorAll('#calc .crow input');if(ins[i+1])ins[i+1].focus()}}
function calcAddRow(){if(CALC.rows.length>=5)return;CALC.rows.push('');calcRender();const ins=document.querySelectorAll('#calc .crow input');if(ins.length)ins[ins.length-1].focus()}
function calcZoom(k){const v=CALC.view;v.s=Math.min(600,Math.max(2,v.s*k));calcUpdate()}
function calcReset(){CALC.view={cx:0,cy:0,s:0};calcUpdate()}
function calcCopy(){const t=CALC.rows.filter(r=>r.trim()).join('\n');try{navigator.clipboard.writeText(t)}catch(e){}toast('Kopyalandı')}
function calcUpdate(){
  CALC.items=CALC.rows.map(calcRow);
  CALC.items.forEach((r,i)=>{
    const el=document.getElementById('cr'+i);if(!el)return;
    el.textContent=r.k==='val'?'= '+calcFmt(r.v):r.k==='pt'?'('+calcR(r.x)+', '+calcR(r.y)+')':r.k==='err'?'hata':'';
    el.className='cres'+(r.k==='err'?' bad':'');
  });
  const cv=document.getElementById('cg');if(!cv)return;
  const g=cv.getContext('2d'),d=window.devicePixelRatio||1,W=cv.width/d,H=cv.height/d,v=CALC.view;
  if(!v.s)v.s=W/20;
  g.setTransform(d,0,0,d,0,0);
  const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue('--ink')||'#fff',line=cs.getPropertyValue('--line')||'#444',soft=cs.getPropertyValue('--soft')||'#222';
  g.fillStyle=soft;g.fillRect(0,0,W,H);
  const X=x=>(x-v.cx)*v.s+W/2,Y=y=>H/2-(y-v.cy)*v.s,xmin=v.cx-W/2/v.s,xmax=v.cx+W/2/v.s,ymin=v.cy-H/2/v.s,ymax=v.cy+H/2/v.s;
  const raw=60/v.s,pw=Math.pow(10,Math.floor(Math.log10(raw))),st=raw/pw<2?pw:raw/pw<5?2*pw:5*pw;
  g.lineWidth=1;g.font='11px system-ui,sans-serif';g.fillStyle=ink;g.textAlign='center';
  for(let x=Math.ceil(xmin/st)*st;x<=xmax;x+=st){g.strokeStyle=line;g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke();if(Math.abs(x)>1e-9)g.fillText(calcR(x),X(x),Math.min(H-3,Math.max(12,Y(0)+13)))}
  g.textAlign='right';
  for(let y=Math.ceil(ymin/st)*st;y<=ymax;y+=st){g.strokeStyle=line;g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke();if(Math.abs(y)>1e-9)g.fillText(calcR(y),Math.min(W-3,Math.max(26,X(0)-4)),Y(y)-2)}
  g.strokeStyle=ink;g.lineWidth=1.5;g.beginPath();g.moveTo(X(0),0);g.lineTo(X(0),H);g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.stroke();
  CALC.items.forEach((r,i)=>{
    g.strokeStyle=g.fillStyle=CALC_COL[i%5];g.lineWidth=2.5;
    if(r.k==='fn'){g.beginPath();let on=false,py=0;for(let px=0;px<=W;px++){const y=r.f(xmin+px/v.s),sy=Y(y);if(!isFinite(y)||Math.abs(sy)>1e5||(on&&Math.abs(sy-py)>H*1.5)){on=false;continue}if(on)g.lineTo(px,sy);else g.moveTo(px,sy);on=true;py=sy}g.stroke()}
    else if(r.k==='vl'){g.beginPath();g.moveTo(X(r.c),0);g.lineTo(X(r.c),H);g.stroke()}
    else if(r.k==='imp'){   // kapalı eğri: kare ızgarada işaret değişimlerini birleştir (marching squares)
      const cs=5,nx=Math.ceil(W/cs),ny=Math.ceil(H/cs),val=[],lp=(a,b)=>a/(a-b);
      for(let j=0;j<=ny;j++){val.push([]);for(let i=0;i<=nx;i++)val[j].push(r.g(xmin+i*cs/v.s,ymax-j*cs/v.s))}
      g.beginPath();
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const a=val[j][i],b=val[j][i+1],c2=val[j+1][i+1],d2=val[j+1][i];
        if(!isFinite(a+b+c2+d2))continue;
        const q=[];
        if(a*b<0)q.push([i+lp(a,b),j]);
        if(b*c2<0)q.push([i+1,j+lp(b,c2)]);
        if(d2*c2<0)q.push([i+lp(d2,c2),j+1]);
        if(a*d2<0)q.push([i,j+lp(a,d2)]);
        for(let m=0;m+1<q.length;m+=2){g.moveTo(q[m][0]*cs,q[m][1]*cs);g.lineTo(q[m+1][0]*cs,q[m+1][1]*cs)}
      }
      g.stroke();
    }
    else if(r.k==='pt'&&isFinite(r.x)&&isFinite(r.y)){g.beginPath();g.arc(X(r.x),Y(r.y),5,0,7);g.fill()}
  });
  const pts=calcPoints(CALC.items,xmin,xmax);
  g.fillStyle=ink;pts.forEach(p=>{g.beginPath();g.arc(X(p.x),Y(p.y),3.5,0,7);g.fill()});
  const box=document.getElementById('cpts');if(box)box.innerHTML=pts.length?pts.map(p=>`<span>(${calcR(p.x)}, ${calcR(p.y)})</span>`).join(''):'<span class="sm">–</span>';
}
// ---- derslere ve sorulara bağlantılar ----
const heavyNums=q=>/\d{4,}|\d+\.\d{2,}/.test((q.q||'')+' '+(q.o||[]).join(' '));
function desmosHint(q,good){   // Math sorusunda yanlışta ya da büyük sayı varsa Desmos ipucu
  if(!q||q.c!=='M'||!window.DTIPS||!DTIPS[q.skill])return '';
  if(good&&!heavyNums(q))return '';
  return `<p class="rule">${ico('calc',14)} <b>Desmos:</b> ${esc(DTIPS[q.skill].t)} <button class="rep" onclick="openCalc(DTIPS['${q.skill}'].x)">Hesap makinesinde dene</button></p>`;
}
function skillDesmos(id){
  const t=window.DTIPS&&DTIPS[id];if(!t)return '';
  return `<div class="trbox"><b>Desmos ile:</b> ${esc(t.t)} <button class="rep" onclick="openCalc(DTIPS['${id}'].x)">Dene</button></div>`;
}
