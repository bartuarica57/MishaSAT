// Misha: uşanka takan ayı. 13 ifade.
function bear(mood,size){
  size=size||110;const Y=108;
  const dot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#222"/><circle cx="${x+2}" cy="${y-2.5}" r="2" fill="#fff"/>`;
  const arc=x=>`<path d="M${x-7} ${Y+3} Q${x} ${Y-8} ${x+7} ${Y+3}" stroke="#222" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const ln=x=>`<path d="M${x-7} ${Y} L${x+7} ${Y}" stroke="#222" stroke-width="4.5" stroke-linecap="round"/>`;
  const star=x=>`<path transform="translate(${x} ${Y}) scale(1.3) translate(-100 -50)" d="M100 42l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.3 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#ffd84a" stroke="#c79a00" stroke-width="1"/>`;
  const brow=(a,b,c,d)=>`<path d="M${a} ${b} L${c} ${d}" stroke="#3a2418" stroke-width="4.5" stroke-linecap="round"/>`;
  const M={
    smile:'<path d="M90 136 Q100 144 110 136" stroke="#3a2418" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    big:'<path d="M88 134 Q100 152 112 134 Z" fill="#7a2e2e" stroke="#3a2418" stroke-width="3" stroke-linejoin="round"/>',
    frown:'<path d="M90 142 Q100 132 110 142" stroke="#3a2418" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    o:'<ellipse cx="100" cy="139" rx="6" ry="7.5" fill="#7a2e2e" stroke="#3a2418" stroke-width="2.5"/>',
    flat:'<path d="M91 138 L109 138" stroke="#3a2418" stroke-width="3.5" stroke-linecap="round"/>',
    smirk:'<path d="M92 139 Q104 144 112 132" stroke="#3a2418" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    skew:'<path d="M91 139 Q100 134 110 140" stroke="#3a2418" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    small:'<path d="M94 138 Q100 141 106 138" stroke="#3a2418" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
  };
  let f='',extra='';
  switch(mood){
    case 'happy':f=arc(78)+arc(122)+M.big;break;
    case 'sad':f=dot(78,Y,6)+dot(122,Y,6)+brow(68,100,86,95)+brow(114,95,132,100)+M.frown+'<path d="M128 114 q5 11 0 15 q-5 -4 0 -15z" fill="#6fc3ff"/>';break;
    case 'wink':f=dot(78,Y,6.5)+arc(122)+M.smile;break;
    case 'surprised':f='<circle cx="78" cy="'+Y+'" r="9" fill="#fff" stroke="#222" stroke-width="3"/><circle cx="122" cy="'+Y+'" r="9" fill="#fff" stroke="#222" stroke-width="3"/>'+dot(78,Y,3.5)+dot(122,Y,3.5)+brow(70,95,86,95)+brow(114,95,130,95)+M.o;break;
    case 'angry':f=dot(78,Y,6)+dot(122,Y,6)+brow(68,95,86,101)+brow(114,101,132,95)+M.flat;break;
    case 'sleepy':f=ln(78)+ln(122)+M.small+'<text x="146" y="62" font-size="24" font-weight="800" fill="#8fa3b0">z</text><text x="160" y="46" font-size="17" font-weight="800" fill="#8fa3b0">z</text>';break;
    case 'thinking':f=dot(81,Y-3,6)+dot(125,Y-3,6)+brow(114,95,132,92)+M.skew+'<text x="146" y="66" font-size="26" font-weight="800" fill="#ffc800">?</text>';break;
    case 'proud':f=star(78)+star(122)+M.big;break;
    case 'cool':f='<rect x="62" y="99" width="32" height="18" rx="6" fill="#111"/><rect x="106" y="99" width="32" height="18" rx="6" fill="#111"/><rect x="94" y="105" width="12" height="4" fill="#111"/>'+M.smirk;break;
    case 'worried':f=dot(78,Y,6)+dot(122,Y,6)+brow(68,98,86,92)+brow(114,92,132,98)+M.small;break;
    case 'focus':f=dot(78,Y,6)+dot(122,Y,6)+brow(68,96,86,99)+brow(114,99,132,96)+M.flat+'<path d="M150 150l22-22 8 8-22 22-10 2z" fill="#f4c542" stroke="#8a6a00" stroke-width="2"/>';break;
    case 'reading':f=dot(78,Y+4,6)+dot(122,Y+4,6)+M.small;extra='<rect x="58" y="150" width="84" height="36" rx="5" fill="#4c6ef5"/><path d="M100 150v36" stroke="#fff" stroke-width="3"/><path d="M68 160h24M108 160h24M68 168h24M108 168h24" stroke="#bac8ff" stroke-width="3"/>';break;
    default:f=dot(78,Y,6.5)+dot(122,Y,6.5)+M.smile;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" aria-label="Misha" style="flex:none">
  <circle cx="40" cy="64" r="19" fill="#9a6544"/><circle cx="160" cy="64" r="19" fill="#9a6544"/>
  <path d="M100 50C150 50 168 82 168 116C168 156 138 178 100 178C62 178 32 156 32 116C32 82 50 50 100 50Z" fill="#b87c52"/>
  <path d="M46 76Q22 92 28 134Q32 150 46 146Q58 140 55 112L60 82Z" fill="#17141f"/><path d="M154 76Q178 92 172 134Q168 150 154 146Q142 140 145 112L140 82Z" fill="#17141f"/>
  <path d="M46 80Q44 20 100 20Q156 20 154 80Z" fill="#17141f"/>
  <g fill="#f5f3ff"><rect x="42" y="70" width="116" height="20" rx="10"/><circle cx="56" cy="74" r="9"/><circle cx="78" cy="72" r="10"/><circle cx="100" cy="71" r="10"/><circle cx="122" cy="72" r="10"/><circle cx="144" cy="74" r="9"/></g>
  <circle cx="100" cy="46" r="13" fill="#7c3aed"/><path d="M100 37l2.6 5.9 6.4.6-4.8 4.3 1.4 6.300-5.600-3.300-5.600 3.300 1.4-6.300-4.800-4.300 6.4-.6z" fill="#fff"/>
  <ellipse cx="100" cy="135" rx="32" ry="23" fill="#f3d9bb"/><ellipse cx="100" cy="123" rx="10" ry="7" fill="#231a1a"/><ellipse cx="97" cy="121" rx="3" ry="1.6" fill="#fff" opacity=".6"/>
  <circle cx="62" cy="126" r="8" fill="#f58ca0" opacity=".55"/><circle cx="138" cy="126" r="8" fill="#f58ca0" opacity=".55"/>
  <path d="M58 166Q100 188 142 166L146 180Q100 204 54 180Z" fill="#7c3aed"/>
  ${f}${extra}</svg>`;
}
// Pamuk: Van kedisi (bir gözü mavi, bir gözü sarı), boynunda ay-yıldızlı fular
function cat(mood,size){
  size=size||100;mood={proud:'happy',cool:'happy',surprised:'happy',thinking:'think',focus:'think',reading:'think',worried:'sad',sleepy:'normal'}[mood]||mood;
  const eye=(x,c)=>`<circle cx="${x}" cy="108" r="10" fill="${c}"/><ellipse cx="${x}" cy="108" rx="3.2" ry="7" fill="#111"/><circle cx="${x+3}" cy="104" r="2.2" fill="#fff"/>`;
  const arc=x=>`<path d="M${x-8} 111Q${x} 99 ${x+8} 111" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  let e=eye(76,'#38bdf8')+eye(124,'#f59e0b'),m='<path d="M92 138Q100 145 108 138" stroke="#7a4a4a" stroke-width="3" fill="none" stroke-linecap="round"/>',x='';
  if(mood==='happy')e=arc(76)+arc(124),m='<path d="M90 136Q100 150 110 136Z" fill="#f58ca0" stroke="#7a4a4a" stroke-width="2.5" stroke-linejoin="round"/>';
  if(mood==='wink')e=eye(76,'#38bdf8')+arc(124);
  if(mood==='sad')m='<path d="M92 144Q100 136 108 144" stroke="#7a4a4a" stroke-width="3" fill="none" stroke-linecap="round"/>',x='<path d="M128 118q5 11 0 15q-5-4 0-15z" fill="#6fc3ff"/>';
  if(mood==='angry')m='<path d="M92 140H108" stroke="#7a4a4a" stroke-width="3" stroke-linecap="round"/>',x='<path d="M62 92L88 100M138 92L112 100" stroke="#555" stroke-width="4" stroke-linecap="round"/>';
  if(mood==='think')x='<text x="150" y="62" font-size="26" font-weight="800" fill="#7c3aed">?</text>';
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" aria-label="Pamuk" style="flex:none">
  <path d="M40 90L46 30L84 62Z" fill="#fff" stroke="#cfc8e0" stroke-width="3" stroke-linejoin="round"/><path d="M160 90L154 30L116 62Z" fill="#fff" stroke="#cfc8e0" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52 80L54 48L74 64Z" fill="#f9b4c4"/><path d="M148 80L146 48L126 64Z" fill="#f9b4c4"/>
  <ellipse cx="100" cy="116" rx="64" ry="54" fill="#fff" stroke="#cfc8e0" stroke-width="3"/>
  ${e}<path d="M94 124L106 124L100 131Z" fill="#f58ca0"/>${m}
  <path d="M60 128L30 122M60 136L32 140M140 128L170 122M140 136L168 140" stroke="#b9b2c9" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M56 162Q100 188 144 162L150 180Q100 206 50 180Z" fill="#dc2626"/>
  <circle cx="100" cy="184" r="9" fill="#fff"/><circle cx="103" cy="184" r="7.2" fill="#dc2626"/><path d="M110 178l1.5 3.4 3.6.3-2.8 2.3.9 3.5-3.2-1.9-3.2 1.9.9-3.5-2.8-2.3 3.6-.3z" fill="#fff"/>${x}</svg>`;
}
