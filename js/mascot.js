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
function bear(mood,size,rank){
  size=size||110;
  if(rank==null)rank=(typeof S!=='undefined'&&S&&typeof rankOf==='function')?rankOf().i:0;
  const u='b'+(++_mid),K='#3a2418',E='#1f1720';
  const eye=(x,y,r)=>`<g class="blink"><ellipse cx="${x}" cy="${y}" rx="${r||8}" ry="${(r||8)+1.2}" fill="${E}"/><circle cx="${x+2.6}" cy="${y-2.8}" r="2.9" fill="#fff"/><circle cx="${x-2.4}" cy="${y+3}" r="1.3" fill="#fff" opacity=".75"/></g>`;
  const arc=x=>`<path d="M${x-8} 106Q${x} 92 ${x+8} 106" stroke="${E}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`;
  const line=x=>`<path d="M${x-8} 103H${x+8}" stroke="${E}" stroke-width="4.6" stroke-linecap="round"/>`;
  const brow=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/>`;
  const mo={
    smile:`<path d="M90 137Q100 146 110 137" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    big:`<path d="M88 134Q100 156 112 134Z" fill="#8a2f3a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M93 144Q100 139 107 144Q100 152 93 144Z" fill="#f06d85"/>`,
    frown:`<path d="M91 144Q100 134 109 144" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    o:`<ellipse cx="100" cy="141" rx="6" ry="7.6" fill="#8a2f3a" stroke="${K}" stroke-width="2.6"/>`,
    flat:`<path d="M91 139H109" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/>`,
    smirk:`<path d="M91 140Q104 145 113 132" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    skew:`<path d="M91 140Q100 134 110 141" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    small:`<path d="M94 139Q100 142 106 139" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    wavy:`<path d="M90 140q5-5 10 0t10 0" stroke="${K}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
  };
  const star=x=>`<path transform="translate(${x} 104) scale(1.25)" d="${_star5}" fill="#ffd84a" stroke="#c79a00" stroke-width="1"/>`;
  let f='',x='';
  switch(mood){
    case 'happy':f=arc(76)+arc(124)+mo.big;break;
    case 'sad':f=eye(76,104)+eye(124,104)+brow(66,93,86,98)+brow(114,98,134,93)+mo.frown+`<path d="M132 112q5 11 0 15q-5-4 0-15z" fill="#6fc3ff" stroke="#3b9be0" stroke-width="1"/>`;break;
    case 'wink':f=eye(76,103)+arc(124)+mo.smile;break;
    case 'surprised':f=`<circle cx="76" cy="103" r="10.5" fill="#fff" stroke="${E}" stroke-width="3"/><circle cx="124" cy="103" r="10.5" fill="#fff" stroke="${E}" stroke-width="3"/><circle cx="76" cy="104" r="4.2" fill="${E}"/><circle cx="124" cy="104" r="4.2" fill="${E}"/>`+brow(66,88,86,87)+brow(114,87,134,88)+mo.o;break;
    case 'angry':f=eye(76,105,6.6)+eye(124,105,6.6)+brow(65,93,87,101)+brow(113,101,135,93)+mo.flat;break;
    case 'sleepy':f=line(76)+line(124)+mo.small+`<text x="146" y="64" font-size="24" font-weight="800" fill="#8fa3b0">z</text><text x="160" y="46" font-size="17" font-weight="800" fill="#8fa3b0">z</text>`;break;
    case 'thinking':f=eye(79,101)+eye(127,101)+brow(114,90,134,86)+mo.skew+`<text x="148" y="66" font-size="27" font-weight="800" fill="#ffc800" stroke="#b58a00" stroke-width=".8">?</text>`;break;
    case 'proud':f=star(76)+star(124)+mo.big;break;
    case 'cool':f=`<path d="M60 97h80" stroke="#111" stroke-width="3"/><rect x="58" y="94" width="35" height="20" rx="8" fill="#15151c"/><rect x="107" y="94" width="35" height="20" rx="8" fill="#15151c"/><path d="M64 99l10-3M113 99l10-3" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>`+mo.smirk;break;
    case 'worried':f=eye(76,104)+eye(124,104)+brow(66,95,86,89)+brow(114,89,134,95)+mo.wavy+`<path d="M138 78q4 9 0 12q-4-3 0-12z" fill="#6fc3ff"/>`;break;
    case 'focus':f=eye(76,104)+eye(124,104)+brow(66,95,86,99)+brow(114,99,134,95)+mo.flat;x=`<g transform="rotate(35 160 150)"><rect x="152" y="118" width="12" height="44" rx="2" fill="#f4c542" stroke="#8a6a00" stroke-width="2"/><path d="M152 162h12l-6 12z" fill="#f3d9bb" stroke="#8a6a00" stroke-width="2" stroke-linejoin="round"/><path d="M155 166h6l-3 6z" fill="#333"/><rect x="152" y="118" width="12" height="8" rx="2" fill="#ef7a8a"/></g>`;break;
    case 'reading':f=eye(76,109)+eye(124,109)+mo.small;x=`<path d="M54 150Q77 143 100 152Q123 143 146 150V190Q123 183 100 192Q77 183 54 190Z" fill="#4c6ef5" stroke="#2f48b8" stroke-width="2.5" stroke-linejoin="round"/><path d="M100 152V192" stroke="#fff" stroke-width="3"/><path d="M63 160q14-3 28 2M63 169q14-3 28 2M109 162q14-5 28-2M109 171q14-5 28-2" stroke="#bac8ff" stroke-width="3" fill="none" stroke-linecap="round"/>`;break;
    case 'smug':f=`<g class="blink"><path d="M67 104a9 9 0 0 1 18 0z" fill="${E}"/><path d="M115 104a9 9 0 0 1 18 0z" fill="${E}"/></g><path d="M66 103H86M114 103H134" stroke="${K}" stroke-width="4.2" stroke-linecap="round"/>`+brow(66,91,86,93)+brow(114,93,134,89)+mo.smirk;break;
    case 'cheer':f=arc(76)+arc(124)+mo.big+_sp(40,56,1.1)+_sp(162,48,.9,'#ff8fab')+_sp(150,84,.7,'#7cc6ff');break;
    case 'sweat':f=eye(76,104)+eye(124,104)+brow(66,95,86,91)+brow(114,91,134,95)+mo.small+`<path d="M139 86q5 10 0 14q-5-4 0-14z" fill="#6fc3ff" stroke="#3b9be0" stroke-width="1"/><path d="M146 100q3 6 0 8q-3-2 0-8z" fill="#6fc3ff"/>`;break;
    default:f=eye(76,104)+eye(124,104)+mo.smile;
  }
  const gold=rank>=2,stripes=rank>=3,medal=rank>=5,spark=rank>=6;
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" aria-label="Misha" style="flex:none" role="img">
<defs>
<radialGradient id="${u}f" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#d4996a"/><stop offset="1" stop-color="#a5663d"/></radialGradient>
<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87c52"/><stop offset="1" stop-color="#8e5733"/></linearGradient>
<linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5e7a"/><stop offset="1" stop-color="#2d2f43"/></linearGradient>
<linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e6dccb"/></linearGradient>
<linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a63f5"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
<radialGradient id="${u}g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${gold?'#ffe27a':'#a98bff'}"/><stop offset="1" stop-color="${gold?'#d49b00':'#6d28d9'}"/></radialGradient>
</defs>
<ellipse cx="100" cy="195" rx="54" ry="5" fill="#000" opacity=".12"/>
<path d="M30 200C30 170 60 157 100 157C140 157 170 170 170 200Z" fill="url(#${u}b)" stroke="#7a4a2a" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M58 160Q100 184 142 160L150 180Q100 206 50 180Z" fill="url(#${u}s)" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/>
${stripes?'<path d="M62 168l-4 9M78 174l-3 9M122 174l3 9M138 168l4 9" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".85"/>':''}
<path d="M126 176l22-4 6 24-20 4z" fill="url(#${u}s)" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/>
${medal?`<path d="M82 170l-6 16 12-6 6 8 2-18z" fill="#e11d48"/><circle cx="90" cy="186" r="8" fill="url(#${u}g)" stroke="#a16a00" stroke-width="2"/><path transform="translate(90 186) scale(.45)" d="${_star5}" fill="#fff"/>`:''}
<circle cx="45" cy="62" r="17" fill="url(#${u}b)" stroke="#7a4a2a" stroke-width="2.5"/><circle cx="45" cy="62" r="8.5" fill="#e9b88c"/>
<circle cx="155" cy="62" r="17" fill="url(#${u}b)" stroke="#7a4a2a" stroke-width="2.5"/><circle cx="155" cy="62" r="8.5" fill="#e9b88c"/>
<path d="M100 52C152 52 168 84 168 118C168 156 138 178 100 178C62 178 32 156 32 118C32 84 48 52 100 52Z" fill="url(#${u}f)" stroke="#7a4a2a" stroke-width="2.5"/>
<ellipse cx="100" cy="132" rx="32" ry="23" fill="#f7e3ca"/><ellipse cx="100" cy="126" rx="28" ry="16" fill="#fff" opacity=".35"/>
<path d="M100 123V131" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
<path d="M89 117Q100 111 111 117Q111 127 100 128Q89 127 89 117Z" fill="#2a1c1c"/><ellipse cx="96" cy="116" rx="3.6" ry="1.9" fill="#fff" opacity=".7"/>
<circle cx="60" cy="128" r="9" fill="#f58ca0" opacity=".45"/><circle cx="140" cy="128" r="9" fill="#f58ca0" opacity=".45"/>
${f}
<path d="M40 82C36 42 66 20 100 20C134 20 164 42 160 82Z" fill="url(#${u}h)" stroke="#1d1e2b" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M58 40Q80 26 104 28" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".2"/>
<path d="M40 84C26 88 24 106 30 114C36 120 48 118 54 108L56 86Z" fill="url(#${u}h)" stroke="#1d1e2b" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="38" cy="114" rx="11" ry="7" fill="url(#${u}r)" stroke="#d3c8b4" stroke-width="2"/>
<path d="M160 84C174 88 176 106 170 114C164 120 152 118 146 108L144 86Z" fill="url(#${u}h)" stroke="#1d1e2b" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="162" cy="114" rx="11" ry="7" fill="url(#${u}r)" stroke="#d3c8b4" stroke-width="2"/>
<g fill="url(#${u}r)" stroke="#d3c8b4" stroke-width="2"><rect x="34" y="68" width="132" height="24" rx="12"/><circle cx="46" cy="72" r="9"/><circle cx="68" cy="69" r="10"/><circle cx="92" cy="68" r="10"/><circle cx="116" cy="68" r="10"/><circle cx="140" cy="69" r="10"/><circle cx="156" cy="72" r="9"/></g>
<rect x="38" y="76" width="124" height="14" rx="7" fill="url(#${u}r)"/>
<circle cx="100" cy="46" r="14" fill="url(#${u}g)" stroke="${gold?'#a16a00':'#4c1d95'}" stroke-width="2.5"/><path transform="translate(100 46) scale(1.05)" d="${_star5}" fill="#fff"/>
${spark?_sp(30,36,1.1)+_sp(172,30,.9,'#a98bff')+_sp(176,100,.7):''}
${x}</svg>`;
}
// Pamuk: Van kedisi. Bir gözü mavi, bir gözü sarı, boynunda ay-yıldızlı fular
function cat(mood,size){
  size=size||100;
  mood={proud:'cheer',cool:'smug',focus:'think',reading:'think',sweat:'worried',thinking:'think'}[mood]||mood;
  if(!CAT_MOODS.includes(mood))mood='normal';
  const u='c'+(++_mid),LN='#7a4a4a',BL='#38bdf8',AM='#f59e0b';
  const eye=(x,c,y)=>{y=y||110;return `<g class="blink"><ellipse cx="${x}" cy="${y}" rx="10.5" ry="11.5" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="3.4" ry="8.6" fill="#161018"/><circle cx="${x+3.4}" cy="${y-4.2}" r="2.8" fill="#fff"/><circle cx="${x-3}" cy="${y+4.4}" r="1.3" fill="#fff" opacity=".8"/></g><path d="M${x-11} ${y-3}Q${x} ${y-14} ${x+11} ${y-3}" stroke="#8d8aa8" stroke-width="2" fill="none" stroke-linecap="round"/>`};
  const arc=x=>`<path d="M${x-9} 113Q${x} 98 ${x+9} 113" stroke="#222" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
  const brow=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="#8d8aa8" stroke-width="3.6" stroke-linecap="round"/>`;
  const mo={
    w:`<path d="M100 134Q94 143 87 137M100 134Q106 143 113 137" stroke="${LN}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    open:`<path d="M90 135Q100 156 110 135Z" fill="#c23b52" stroke="${LN}" stroke-width="2.6" stroke-linejoin="round"/><path d="M95 146Q100 141 105 146Q100 152 95 146Z" fill="#f58ca0"/>`,
    frown:`<path d="M100 135Q94 130 88 139M100 135Q106 130 112 139" stroke="${LN}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    flat:`<path d="M91 140H109" stroke="${LN}" stroke-width="3" stroke-linecap="round"/>`,
    smirk:`<path d="M100 134Q94 142 88 137M100 134Q108 146 116 133" stroke="${LN}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    o:`<ellipse cx="100" cy="142" rx="5" ry="6.4" fill="#c23b52" stroke="${LN}" stroke-width="2.4"/>`
  };
  let e=eye(74,BL)+eye(126,AM),m=mo.w,x='';
  switch(mood){
    case 'happy':e=arc(74)+arc(126);m=mo.open;break;
    case 'wink':e=eye(74,BL)+arc(126);break;
    case 'sad':e=eye(74,BL)+eye(126,AM)+brow(62,96,84,100)+brow(116,100,138,96);m=mo.frown;x=`<path d="M138 120q5 11 0 15q-5-4 0-15z" fill="#6fc3ff" stroke="#3b9be0" stroke-width="1"/>`;break;
    case 'angry':e=eye(74,BL,112)+eye(126,AM,112)+brow(60,96,88,106)+brow(112,106,140,96);m=mo.flat;break;
    case 'think':e=eye(78,BL,107)+eye(130,AM,107)+brow(116,92,140,89);m=mo.flat;x=`<text x="150" y="64" font-size="27" font-weight="800" fill="#7c3aed" stroke="#4c1d95" stroke-width=".8">?</text>`;break;
    case 'smug':e=`<g class="blink"><path d="M64 111a10.5 10.5 0 0 1 21 0z" fill="${BL}"/><path d="M116 111a10.5 10.5 0 0 1 21 0z" fill="${AM}"/><path d="M71 111v-3M130 111v-3" stroke="#161018" stroke-width="3" stroke-linecap="round"/></g><path d="M63 111H86M115 111H138" stroke="#8d8aa8" stroke-width="3.6" stroke-linecap="round"/>`;m=mo.smirk;break;
    case 'surprised':e=`<circle cx="74" cy="108" r="13" fill="${BL}" stroke="#222" stroke-width="2"/><circle cx="126" cy="108" r="13" fill="${AM}" stroke="#222" stroke-width="2"/><ellipse cx="74" cy="108" rx="3" ry="10" fill="#161018"/><ellipse cx="126" cy="108" rx="3" ry="10" fill="#161018"/><circle cx="78" cy="103" r="3" fill="#fff"/><circle cx="130" cy="103" r="3" fill="#fff"/>`+brow(62,90,86,88)+brow(114,88,138,90);m=mo.o;break;
    case 'sleepy':e=`<path d="M64 112H86M114 112H136" stroke="#222" stroke-width="4.4" stroke-linecap="round"/>`;x=`<text x="150" y="64" font-size="24" font-weight="800" fill="#8fa3b0">z</text><text x="164" y="46" font-size="17" font-weight="800" fill="#8fa3b0">z</text>`;break;
    case 'cheer':e=arc(74)+arc(126);m=mo.open;x=_sp(34,60,1.1)+_sp(166,52,.9,'#ff8fab')+_sp(160,92,.7,'#7cc6ff');break;
    case 'worried':e=eye(74,BL)+eye(126,AM)+brow(62,98,84,92)+brow(116,92,138,98);m=mo.w;x=`<path d="M140 84q4 9 0 12q-4-3 0-12z" fill="#6fc3ff"/>`;break;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" aria-label="Pamuk" style="flex:none" role="img">
<defs>
<radialGradient id="${u}f" cx=".4" cy=".3" r=".95"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e7e1f4"/></radialGradient>
<linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#b91c1c"/></linearGradient>
</defs>
<ellipse cx="100" cy="195" rx="54" ry="5" fill="#000" opacity=".12"/>
<path d="M34 200C34 172 62 160 100 160C138 160 166 172 166 200Z" fill="url(#${u}f)" stroke="#c4bbdc" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M36 94L40 28Q42 24 46 26L86 58Z" fill="url(#${u}f)" stroke="#c4bbdc" stroke-width="2.5" stroke-linejoin="round"/><path d="M164 94L160 28Q158 24 154 26L114 58Z" fill="url(#${u}f)" stroke="#c4bbdc" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M50 80L52 46L74 62Z" fill="#f9b4c4"/><path d="M150 80L148 46L126 62Z" fill="#f9b4c4"/>
<path d="M100 50C150 50 168 78 168 112C168 124 164 134 158 140L166 150L148 152C136 164 118 168 100 168C82 168 64 164 52 152L34 150L42 140C36 134 32 124 32 112C32 78 50 50 100 50Z" fill="url(#${u}f)" stroke="#c4bbdc" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M88 56Q100 66 112 56M96 54Q100 62 104 54" stroke="#d6cfe8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="56" cy="130" r="9" fill="#f58ca0" opacity=".4"/><circle cx="144" cy="130" r="9" fill="#f58ca0" opacity=".4"/>
${e}
<path d="M93 123Q100 119 107 123Q107 130 100 132Q93 130 93 123Z" fill="#f58ca0" stroke="#d96b86" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="98" cy="123" rx="2.4" ry="1.2" fill="#fff" opacity=".7"/>
<path d="M100 132V134" stroke="${LN}" stroke-width="2.6" stroke-linecap="round"/>${m}
<path d="M58 128Q42 122 26 124M58 136Q42 138 28 144M142 128Q158 122 174 124M142 136Q158 138 172 144" stroke="#b5aecb" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M54 160Q100 186 146 160L152 180Q100 208 48 180Z" fill="url(#${u}r)" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="100" cy="182" r="10" fill="#fff"/><circle cx="103.5" cy="182" r="8" fill="#c81e1e"/><path transform="translate(113 180) scale(.5)" d="${_star5}" fill="#fff"/>
${x}</svg>`;
}
