// Maskotlar: Misha (uşanka takan Rus ayısı) ve Pamuk (Van kedisi, ay-yıldızlı fular). Tamamı SVG, çevrimdışı çalışır.
// Stil rehberi: 200x200 tuval, kafa + omuzlar. Dış çizgi 2.5 px koyu ton, ışık sol üstten, her yüzeyde 2 tonlu degrade.
// Gözler: koyu ovaller + büyük ve küçük parlama. Kaş 4 px yuvarlak uçlu. Yanaklar pembe %45. Göz kırpma CSS ile (.blink).
// Yeni ifade eklemek için switch içine bir case ekle ve BEAR_MOODS / CAT_MOODS listesine adını yaz.
// İfadeleri görmek: node tools/gallery.js
const BEAR_MOODS=['normal','happy','sad','wink','surprised','angry','sleepy','thinking','proud','cool','worried','focus','reading','smug','cheer','sweat'];
const CAT_MOODS=['normal','happy','sad','wink','angry','think','smug','surprised','sleepy','cheer','worried'];
let _mid=0;
const _sp=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10C1.2-3 3-1.2 10 0 3 1.2 1.2 3 0 10-1.2 3-3 1.2-10 0-3-1.2-1.2-3 0-10Z" fill="${c||'#ffd84a'}"/>`;
const _star5='M0-10l2.9 6.2 6.8.8-5 4.7 1.3 6.7L0 5l-6 3.4 1.3-6.7-5-4.7 6.8-.8z';
// Misha. rank: 0-6 (verilmezse ilerlemeden okunur); küçük aksesuarlar rütbeyle açılır
/* ---- pixel art maskotlar (Noel): 40x40 ızgara ---- */
const PXC={k:'#1b1420',b:'#a86b3c',B:'#c98d55',m:'#f4d9ae',n:'#35201a',w:'#fff8ea',W:'#d9cfc0',h:'#5b5f52',f:'#8a7460',F:'#a8937a',R:'#c9262f',r:'#8f1a24',G:'#1f7a4d',y:'#f2c14e',p:'#e98379',u:'#4aa8ff',a:'#f0a020',c:'#f6f3ee',C:'#cfc8d4'};
function pxArt(who,mood,size,rank){
  const g=Array.from({length:40},()=>Array(40).fill(''));
  const set=(x,y,c)=>{if(x>=0&&x<40&&y>=0&&y<40)g[y][x]=c};
  const shape=(test,c,line)=>{const s=[];for(let y=0;y<40;y++)for(let x=0;x<40;x++)if(test(x+.5,y+.5))s.push([x,y]);
    if(line!==0)s.forEach(([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>set(x+i,y+j,'k')));s.forEach(([x,y])=>set(x,y,c))};
  const el=(cx,cy,rx,ry,c,l)=>shape((x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,c,l);
  const re=(x0,y0,w,h,c,l)=>shape((x,y)=>x>x0&&x<x0+w&&y>y0&&y<y0+h,c,l);
  const dots=(c,list)=>list.forEach(p=>set(p[0],p[1],c));
  const M=who!=='P',fur=M?'b':'c';
  el(20,40,13,9,fur);
  if(M){el(8,13,4,4,'b');el(32,13,4,4,'b')}
  else{[10,30].forEach(x=>shape((px,py)=>py>4&&py<15&&Math.abs(px-x)<Math.min((py-4)*.55,4.5),'c'));dots('p',[[7,11],[8,11],[7,12],[8,12],[31,11],[32,11],[31,12],[32,12]])}
  el(20,22,13,11,fur);
  re(9,31,22,4,M?'R':'G');re(25,34,5,6,M?'R':'G');
  for(let x=11;x<30;x+=5){re(x,31,2,4,M?'G':'R',0)}
  re(25,36,5,2,'w',0);
  for(let i=0;i<Math.min(rank||0,4);i++)dots('y',[[11+i*3,38]]);
  if(M){
    el(20,27,6,4.6,'m',0);
    el(20,10,13,8,'h');re(6,10,5,15,'f');re(29,10,5,15,'f');re(8,11,24,6,'f');
    re(9,12,22,1,'F',0);re(7,14,1,9,'F',0);re(32,14,1,9,'F',0);
    dots('R',[[20,11],[19,12],[20,12],[21,12],[17,13],[18,13],[19,13],[20,13],[21,13],[22,13],[23,13],[19,14],[20,14],[21,14],[18,15],[19,15],[21,15],[22,15]]);
    dots('n',[[18,24],[19,24],[20,24],[21,24],[19,25],[20,25]]);
  }else{
    shape((x,y)=>y>3&&y<13&&x>20-(y-3)*1.2&&x<22+(y-3)*.9,'R');re(9,12,22,3,'w');el(24,4,2.4,2.4,'w');
    dots('p',[[19,25],[20,25]]);dots('W',[[8,25],[9,25],[10,26],[30,26],[31,25],[32,25]]);
  }
  dots('p',[[10,25],[11,25],[28,25],[29,25]]);
  const L=M?14:13,Rx=M?24:25;
  const eye=(x,col)=>{
    if(mood==='proud')dots('y',[[x,19],[x-1,20],[x,20],[x+1,20],[x,21],[x-1,22],[x+1,22]]);
    else if(mood==='surprised'){re(x-1,19,4,4,'w');re(x,20,2,2,M?'n':col,0)}
    else if(mood==='smug'){dots('n',[[x-1,20],[x,20],[x+1,20],[x+2,20]]);re(x,21,2,1,M?'n':col,0)}
    else if(['happy','cheer'].includes(mood))dots('n',[[x-1,21],[x,20],[x+1,20],[x+2,21]]);
    else if(mood==='sleepy'||(mood==='wink'&&x===Rx))dots('n',[[x-1,21],[x,21],[x+1,21],[x+2,21]]);
    else{re(x,20,2,3,M?'n':col,0);set(x,20,'w')}
  };
  eye(L,'u');eye(Rx,'a');
  const br=(a,b)=>[L,Rx].forEach((x,i)=>{const d=i?-1:1;dots('n',[[x+(d>0?-1:2),a],[x,a],[x+1,a],[x+(d>0?2:-1),b]])});
  if(mood==='angry'||mood==='focus')br(17,18);
  if(mood==='sad'||mood==='worried'||mood==='sweat')br(18,17);
  if(mood==='sad'){if(M)dots('u',[[Rx+2,23],[Rx+2,24],[Rx+2,25]]);else{dots('u',[[L,23],[L,24],[L-1,25],[L,25]]);dots('a',[[Rx+1,23],[Rx+1,24],[Rx+1,25],[Rx+2,25]])}}
  if(mood==='sweat')dots('u',[[31,19],[31,20],[30,21],[31,21]]);
  if(mood==='cool'){re(L-2,19,6,4,'k',0);re(Rx-2,19,6,4,'k',0);re(L+4,20,Rx-L-6,1,'k',0);dots('w',[[L-1,20],[Rx-1,20]])}
  if(mood==='reading'){re(10,35,20,5,'u');re(19,35,2,5,'w',0)}
  if(mood==='think'||mood==='thinking')dots('y',[[35,2],[36,2],[37,3],[36,4],[36,6]]);
  if(mood==='cheer')dots('y',[[2,18],[1,19],[2,19],[3,19],[2,20],[37,22],[36,23],[37,23],[38,23],[37,24],[4,4],[35,11]]);
  if(mood==='angry')dots('R',[[33,17],[35,17],[34,18],[33,19],[35,19]]);
  if(mood==='sleepy')dots('u',[[34,2],[35,2],[36,2],[35,3],[34,4],[35,4],[36,4],[37,6],[38,6],[37,7],[37,8],[38,8]]);
  if(['happy','cheer','proud'].includes(mood)){re(18,27,4,2,'n',0);dots('p',[[19,28],[20,28]])}
  else if(mood==='surprised')re(19,26,2,3,'n',0);
  else if(mood==='smug')dots('n',[[18,28],[19,28],[20,28],[21,27],[22,26]]);
  else if(mood==='worried'||mood==='sweat')dots('n',[[17,28],[18,27],[19,28],[20,27],[21,28],[22,27]]);
  else if(mood==='focus')dots('n',[[18,27],[19,27],[20,27],[21,27]]);
  else if(mood==='sad'||mood==='angry')dots('n',[[18,28],[19,27],[20,27],[21,28]]);
  else dots('n',[[18,27],[19,28],[20,28],[21,27]]);
  const d={};g.forEach((row,y)=>{for(let x=0,n;x<40;x=n){n=x+1;while(n<40&&row[n]===row[x])n++;if(row[x])d[row[x]]=(d[row[x]]||'')+`M${x} ${y}h${n-x}v1h${x-n}z`}});
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" shape-rendering="crispEdges" aria-label="${M?'Misha':'Pamuk'}" style="flex:none" role="img">${Object.keys(d).map(c=>`<path fill="${PXC[c]}" d="${d[c]}"/>`).join('')}</svg>`;
}
function bear(mood,size,rank){
  if(rank==null)rank=(typeof S!=='undefined'&&S&&typeof rankOf==='function')?rankOf().i:0;
  return pxArt('M',mood,size||120,rank);
}
function cat(mood,size){return pxArt('P',mood,size||120,0)}
