// Soru üreteçleri (İleri + Zirve + bazı R&W kalıpları)
(function(){
const {R,P,gcd,N,sg,fr,chk,sh,mc}=window.GU;
const g=(id,fn)=>{window.GEN[id]=d=>{const q=fn(d);q.skill=id;q.d=d;q.id='g'+Math.random().toString(36).slice(2,9);return q}};
const sq=x=>x*x;
/* ---------- STAGE 3 ---------- */
g('m-quad',d=>{
  const r1=R(-5,6)||2,r2=R(-4,7)||3;chk(r1!==r2);
  const b=-(r1+r2),c=r1*r2,eq=`x²${b?sg(b)+'x':''}${c?sg(c):''}`;
  if(d===1)return mc(`What is the sum of the solutions of the equation ${eq} = 0?`,r1+r2,[[c,'Köklerin çarpımını bulmuşsun (c/a).'],[b,'İşaret hatası; toplam −b/a.'],[Math.abs(r1)+Math.abs(r2),'Mutlak değerleri toplamışsın.'],[r1+r2+1,'Hesap hatası.']],`(x ${r1<0?'+':'−'} ${Math.abs(r1)})(x ${r2<0?'+':'−'} ${Math.abs(r2)}) = 0, kökler ${N(r1)} ve ${N(r2)}. Toplam ${N(r1+r2)}.`);
  if(d===2){const h=R(-4,5),k=R(-9,9),bb=-2*h,cc=h*h+k;
    return mc(`What is the minimum value of the function f(x) = x²${bb?sg(bb)+'x':''}${cc?sg(cc):''}?`,k,[[h,'Tepe noktasının x değerini bulmuşsun; minimum değer y\'dir.'],[cc,'f(0) değerini bulmuşsun.'],[-k||3,'İşaret hatası.'],[k+h,'Hesap hatası.']],`Tam kareye tamamla: (x ${h<0?'+':'−'} ${Math.abs(h)})² ${k<0?'−':'+'} ${Math.abs(k)}. Kare terim en az 0 olur, minimum ${N(k)}.`)}
  const s=r1+r2,p=r1*r2,v=sq(r1)+sq(r2);
  return mc(`If p and q are the solutions of ${eq} = 0, what is the value of p² + q²?`,v,[[sq(s),'(p + q)² değerini bulmuşsun; 2pq\'yu çıkarmalısın.'],[sq(s)+2*p,'2pq\'yu çıkarmak yerine eklemişsin.'],[s*s-p,'2 ile çarpmayı unutmuşsun.'],[v+2,'Hesap hatası.']],`p + q = ${N(s)}, pq = ${N(p)}. p² + q² = (p+q)² − 2pq = ${sq(s)} − (${N(2*p)}) = ${v}.`);
});
g('m-exp',d=>{
  if(d===1){const b=P([2,3,5]),n=R(2,5),k=R(1,3),x=n-k;
    return mc(`If ${b}^(x + ${k}) = ${b**n}, what is the value of x?`,x,[[n,'Üsleri eşitledikten sonra k\'yi çıkarmayı unutmuşsun.'],[n+k,'k\'yi çıkarmak yerine eklemişsin.'],[b**n-k,'Üssü değil sayıyı kullanmışsın.'],[x+1,'Hesap hatası.']],`${b**n} = ${b}^${n}. Tabanlar eşit olduğundan x + ${k} = ${n}, x = ${x}.`)}
  if(d===2){const b=P([2,3,4]),n=R(3,5),k=R(1,3),x=n+k;
    return mc(`If ${b}^(x − ${k}) = ${b**n}, what is the value of x?`,x,[[n,'Eksilen k\'yi karşıya atmayı unutmuşsun.'],[n-k,'İşaret hatası.'],[b**n+k,'Üssü değil sayıyı kullanmışsın.'],[x+1,'Hesap hatası.']],`${b**n} = ${b}^${n}. x − ${k} = ${n}, x = ${x}.`)}
  const f=P([2,3]),T=P([2,3,4]),n0=P([100,200,500]),t=T*R(2,4),v=n0*f**(t/T);
  return mc(`A population grows by a factor of ${f} every ${T} years. If the population is ${n0} now, what will it be after ${t} years?`,v,[[n0*f*(t/T),'Üstel büyümeyi doğrusal gibi hesaplamışsın.'],[n0*f**t,'Dönem sayısını (t/T) değil yılı üs yapmışsın.'],[n0+f*(t/T),'Toplama yapmışsın.'],[v+n0,'Hesap hatası.']],`${t} yıl = ${t/T} dönem. ${n0}·${f}^${t/T} = ${v}.`);
});
g('m-func',d=>{
  const a=R(2,5),b=R(-6,7)||2,c=R(-5,6)||1,x=R(-4,4)||2;
  if(d===1){const v=a*x+b;
    return mc(`If f(x) = ${a}x${sg(b)}, what is the value of f(${N(x)})?`,v,[[a+x+b,'Çarpma yerine toplamışsın.'],[a*x-b,'Sabitin işaretini değiştirmişsin.'],[a*(x+b),'Sabiti çarpmaya katmışsın.'],[v+1,'Hesap hatası.']],`f(${N(x)}) = ${a}·(${N(x)})${sg(b)} = ${v}.`)}
  if(d===2){const v=a*x*x+b*x+c;
    return mc(`If f(x) = ${a}x²${sg(b)}x${sg(c)}, what is the value of f(${N(x)})?`,v,[[a*x*x-b*x+c,'Negatif sayıyı karelerken ve çarparken işareti kaybetmişsin.'],[(a*x)**2+b*x+c,'Kare sadece x\'e uygulanır, a\'ya değil.'],[a*x*x+b*x,'Sabit terimi unutmuşsun.'],[v+a,'Hesap hatası.']],`f(${N(x)}) = ${a}·${x*x}${sg(b*x)}${sg(c)} = ${v}.`)}
  const m=R(2,4),n=R(-3,5)||1,k=R(2,5),h=R(-3,4)||1,v=m*(k*x+h)+n;
  return mc(`If f(x) = ${m}x${sg(n)} and g(x) = ${k}x${sg(h)}, what is the value of f(g(${N(x)}))?`,v,[[k*(m*x+n)+h,'Fonksiyonların sırasını karıştırmışsın: önce iç fonksiyon g.'],[m*x+n+k*x+h,'Fonksiyonları toplamışsın.'],[(m*x+n)*(k*x+h),'Fonksiyonları çarpmışsın.'],[v+m,'Hesap hatası.']],`g(${N(x)}) = ${k*x+h}. f(${k*x+h}) = ${m}·${k*x+h}${sg(n)} = ${v}.`);
});
g('m-abs',d=>{
  const a=R(1,9),b=R(2,9),c=R(2,6);
  if(d===1)return mc(`What is the sum of the solutions of the equation |x − ${a}| = ${b}?`,2*a,[[a,'Merkez değerini bulmuşsun.'],[b,'Sağ tarafı cevap sanmışsın.'],[2*b,'Yanlış toplam.'],[2*a+b,'Hesap hatası.']],`x − ${a} = ${b} ya da x − ${a} = −${b}; x = ${a+b} ya da x = ${a-b}. Toplam ${2*a}.`);
  if(d===2){const m=R(2,4),k=R(1,9),rr=m*R(2,5);
    return mc(`What is the sum of the solutions of the equation |${m}x + ${k}| = ${rr}?`,fr(-2*k,m),[[fr(2*rr,m),'Sağ tarafı kullanmışsın; toplamda sağ taraf birbirini götürür.'],[fr(-k,m),'Sadece bir çözümün değeri.'],[fr(2*k,m),'İşaret hatası.'],[fr(-2*k,m+1),'Hesap hatası.']],`${m}x + ${k} = ${rr} ya da ${m}x + ${k} = −${rr}. Çözümlerin toplamı: (−2·${k})/${m} = ${fr(-2*k,m)}.`)}
  return mc(`How many integer values of x satisfy |x − ${a}| < ${c}?`,2*c-1,[[2*c,'Sınır değerleri de saymışsın; < kesin eşitsizlik.'],[c,'Sadece bir tarafı saymışsın.'],[2*c+1,'Sınırlar dahil sanmışsın.'],[2*c-2,'Bir değeri eksik saymışsın.']],`${a-c} < x < ${a+c}. Tam sayılar: ${2*c-1} adet.`);
});
g('m-circle',d=>{
  const h=R(-5,6)||2,k=R(-5,6)||3,r=R(2,9);
  if(d===1)return mc(`The equation (x ${h<0?'+':'−'} ${Math.abs(h)})² + (y ${k<0?'+':'−'} ${Math.abs(k)})² = ${r*r} represents a circle in the xy-plane. What is the radius of the circle?`,r,[[r*r,'r² değerini yarıçap sanmışsın.'],[h+k,'Merkezin koordinatlarını toplamışsın.'],[r*2,'Çapı bulmuşsun.'],[r+1,'Hesap hatası.']],`Standart form (x − h)² + (y − k)² = r². r² = ${r*r}, r = ${r}.`);
  const D=-2*h,E=-2*k,F=r*r-h*h-k*k,eq=`x² + y²${D?sg(D)+'x':''}${E?sg(E)+'y':''} = ${N(F)}`;
  if(d===2)return mc(`The equation ${eq} represents a circle in the xy-plane. What is the radius of the circle?`,r,[[Math.sqrt(Math.abs(F)),'Sağ taraftaki sayının karekökünü almışsın; tam kareye tamamlarken eklenenleri unutma.'],[r*r,'r² değerini yarıçap sanmışsın.'],[r+2,'Hesap hatası.'],[Math.abs(h)+Math.abs(k),'Merkezi kullanmışsın.']],`Tam kareye tamamla: (x ${h<0?'+':'−'} ${Math.abs(h)})² + (y ${k<0?'+':'−'} ${Math.abs(k)})² = ${N(F)} + ${h*h} + ${k*k} = ${r*r}. r = ${r}.`);
  return mc(`The equation ${eq} represents a circle in the xy-plane. What is the sum of the x- and y-coordinates of the center?`,h+k,[[-(h+k)||1,'Merkezin işaretlerini ters yazmışsın: x² − 6x için merkez +3.'],[D+E,'Katsayıları toplamışsın; yarısını almalısın.'],[(D+E)/2,'İşaret hatası.'],[h+k+1,'Hesap hatası.']],`x ve y için tam kareye tamamla. Merkez (${N(h)}, ${N(k)}). Toplam ${N(h+k)}.`);
});
g('m-trig',d=>{
  const T=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),[p,q,h]=T;
  if(d===1)return mc(`In a right triangle, angle θ is acute and sin θ = ${p}/${h}. What is the value of cos θ?`,fr(q,h),[[fr(p,q),'tan θ değerini bulmuşsun.'],[fr(h,q),'Oranı ters yazmışsın.'],[fr(q,p),'cot θ değerini bulmuşsun.'],[fr(p,h+1),'Hesap hatası.']],`Kenarlar ${p}, ${q}, ${h}. cos θ = komşu/hipotenüs = ${q}/${h}.`);
  if(d===2)return mc(`In a right triangle, angle θ is acute and cos θ = ${q}/${h}. What is the value of tan θ?`,fr(p,q),[[fr(q,p),'Tersini yazmışsın: tan = karşı/komşu.'],[fr(p,h),'sin θ değerini bulmuşsun.'],[fr(q,h),'cos θ değerini vermişsin.'],[fr(h,q),'sec θ değerini bulmuşsun.']],`Komşu ${q}, hipotenüs ${h}, karşı ${p}. tan θ = ${p}/${q}.`);
  const x=P([20,25,30,35,40,55]);
  return mc(`If sin(${x}°) = ${p}/${h}, what is the value of cos(${90-x}°)?`,fr(p,h),[[fr(q,h),'Tümler açının kosinüsü sinüse eşittir: cos(90° − x) = sin x.'],[fr(p,q),'tan değerini bulmuşsun.'],[fr(h-p,h),'1\'den çıkarmışsın.'],[fr(q,p),'Hesap hatası.']],`cos(90° − x°) = sin(x°) = ${p}/${h}.`);
});
/* ---------- STAGE 4 ---------- */
g('m-tangent',d=>{
  const a=R(1,3),b=R(-8,9)||3,c=R(1,9),disc=b*b-4*a*c;
  if(d===1)return mc(`What is the value of the discriminant of the equation ${a}x²${sg(b)}x${sg(c)} = 0?`,disc,[[b*b+4*a*c,'4ac\'yi çıkarmak yerine eklemişsin.'],[b*b-2*a*c,'4 yerine 2 kullanmışsın.'],[-b*b-4*a*c||1,'b² işaretini değiştirmişsin.'],[b-4*a*c,'b\'nin karesini almamışsın.']],`Δ = b² − 4ac = ${b*b} − ${4*a*c} = ${disc}.`);
  if(d===2){const t=R(1,5),A=P([1,2,3]),B=2*A*t,C=A*t*t;
    return mc(`For what positive value of c does the equation ${A}x² + ${B}x + c = 0 have exactly one real solution?`,C,[[B,'b değerini vermişsin.'],[C+A,'Hesap hatası.'],[B*B,'b²\'yi vermişsin; Δ = 0 için c = b²/(4a).'],[2*C,'Hesap hatası.']],`Tek çözüm için Δ = 0: ${B*B} − ${4*A}c = 0, c = ${B*B}/${4*A} = ${C}.`)}
  const m=2*R(1,4),c0=R(-3,6),k=c0-m*m/4;
  chk(m*m-4*(c0-k)===0);
  return mc(`The line y = ${m}x + k is tangent to the parabola y = x²${sg(c0)} in the xy-plane. What is the value of k?`,N(k),[[N(c0),'Parabolün sabitini kullanmışsın.'],[N(c0+m*m/4),'İşaret hatası: Δ = 0 koşulundan k = c − m²/4.'],[N(m*m/4),'Sadece m²/4.'],[N(k+2),'Hesap hatası.']],`x² + ${c0} = ${m}x + k → x² − ${m}x + (${c0} − k) = 0. Δ = ${m*m} − 4(${c0} − k) = 0 → k = ${c0} − ${m*m/4} = ${N(k)}.`);
});
g('m-inf',d=>{
  const a=R(2,6),b=R(1,7);
  if(d===1)return mc(`If ${a}x${sg(b)} = ${a}x + k has infinitely many solutions, what is the value of k?`,b,[[a,'Katsayıyı vermişsin.'],[a*b,'Çarpmışsın.'],[b+a,'Hesap hatası.'],[0,'k = 0 olursa çözüm kalmaz (b ≠ 0).']],`Sonsuz çözüm için iki taraf birebir aynı olmalı: k = ${b}.`);
  if(d===2)return mc(`If ${a}(x + ${b}) = ${a}x + k has infinitely many solutions, what is the value of k?`,a*b,[[b,'Parantezin dağıtılmasını unutmuşsun.'],[a+b,'Toplamışsın.'],[a*b+a,'Hesap hatası.'],[a,'Katsayıyı vermişsin.']],`${a}x + ${a*b} = ${a}x + k → k = ${a*b}.`);
  const p=R(1,4),q=R(1,4),c=R(2,9),m=R(2,4);
  return mc(`The system ${p}x + ${q}y = ${c} and ${p*m}x + ${q*m}y = k has infinitely many solutions. What is the value of k?`,c*m,[[c,'İkinci denklem birincinin m katı olmalı; sabit de m katı.'],[c+m,'Toplamışsın.'],[p*m+q*m,'Katsayıları toplamışsın.'],[c*m+m,'Hesap hatası.']],`İkinci denklem birincinin ${m} katı olmalı. k = ${m}·${c} = ${c*m}.`);
});
g('m-rad',d=>{
  if(d===1){const b=R(2,8),a=R(1,9),x=b*b-a;
    return mc(`If √(x + ${a}) = ${b}, what is the value of x?`,x,[[b,'Karesini almayı unutmuşsun.'],[b*b+a,'a\'yı karşıya atarken işareti değiştirmemişsin.'],[b+a,'Karekökü doğru kaldırmamışsın.'],[x+1,'Hesap hatası.']],`İki tarafın karesini al: x + ${a} = ${b*b}, x = ${x}. Kontrol: √${b*b} = ${b}.`)}
  if(d===2){const c=R(2,6),a=c*R(2,6),b=R(1,7),x=a/c-b;
    return mc(`If ${a}/(x + ${b}) = ${c}, what is the value of x?`,x,[[a/c,'b\'yi çıkarmayı unutmuşsun.'],[a/c+b,'İşaret hatası.'],[a*c-b,'Bölme yerine çarpmışsın.'],[x+1,'Hesap hatası.']],`Her iki tarafı (x + ${b}) ile çarp: ${a} = ${c}(x + ${b}). x + ${b} = ${a/c}, x = ${x}.`)}
  for(let t=0;t<60;t++){const q=R(1,3),r=R(q+2,q+6),r2=2*q+1-r,p=q*q-r*r2;
    if(r+p<=0||r2+p<0||r2>=q)continue;
    chk(Math.sqrt(r+p)===r-q&&Math.sqrt(r2+p)!==r2-q);
    return mc(`What is the solution to the equation √(x + ${p}) = x − ${q}?`,r,[[r2,'Bu değer denklemi sağlamaz: yabancı kök. Karesini alınca eklenen bir çözümdür.'],[r+1,'Hesap hatası.'],[q,'Hesap hatası.'],[r2+r,'Kökleri toplamışsın.']],`Karesini al: x + ${p} = x² − ${2*q}x + ${q*q}. x² − ${2*q+1}x + ${q*q-p} = 0, kökler ${r} ve ${N(r2)}. Kontrol: x = ${N(r2)} için √${r2+p} = ${Math.sqrt(r2+p)} ama ${N(r2)} − ${q} = ${N(r2-q)} (yabancı kök). Çözüm ${r}.`)}
  throw new Error('rad');
});
g('m-poly',d=>{
  const a=R(-3,4)||2,b=R(-5,6)||3,c=R(-6,7)||1;
  if(d===1){const v=a*a+b*a+c;
    return mc(`What is the remainder when x² ${sg(b)}x${sg(c)} is divided by x ${a<0?'+':'−'} ${Math.abs(a)}?`,v,[[a*a+b*(-a)+c,'Kalan p(a)\'dır; x − a ile bölerken x yerine a yazılır, −a değil.'],[b+c,'x yerine 1 yazmışsın.'],[c,'Sadece sabit terim.'],[v+a,'Hesap hatası.']],`Kalan teoremi: p(${N(a)}) = ${a*a}${sg(b*a)}${sg(c)} = ${v}.`)}
  if(d===2){const v=a**3+b*a*a+c;
    return mc(`What is the remainder when x³${sg(b)}x²${sg(c)} is divided by x ${a<0?'+':'−'} ${Math.abs(a)}?`,v,[[-(a**3)+b*a*a+c,'x yerine a yazılmalı; işareti ters uygulamışsın.'],[1+b+c,'x yerine 1 yazmışsın.'],[c,'Sadece sabit terim.'],[v+b,'Hesap hatası.']],`p(${N(a)}) = ${a**3}${sg(b*a*a)}${sg(c)} = ${v}.`)}
  const k=R(-5,6)||2,cc=-(a*a+k*a);
  chk(a*a+k*a+cc===0);
  return mc(`If x ${a<0?'+':'−'} ${Math.abs(a)} is a factor of x² + kx${sg(cc)}, what is the value of k?`,k,[[-k||1,'İşaret hatası: p(a) = 0.'],[cc,'c değerini vermişsin.'],[k+1,'Hesap hatası.'],[a,'a\'yı vermişsin.']],`p(${N(a)}) = 0: ${a*a} + ${N(a)}k ${cc<0?'−':'+'} ${Math.abs(cc)} = 0, k = ${N(k)}.`);
});
/* ---------- R&W kalıpları ---------- */
const NP=[['The stack of papers',1],['The papers on the desk',0],['The list of winners',1],['The winners of the contest',0],['The box of old letters',1],['The letters in the box',0],['The collection of stamps',1],['The stamps in the album',0],['The report on the findings',1],['The findings in the report',0],['The row of trees',1],['The trees along the road',0]];
const PRED=['currently on display','still waiting to be reviewed','ready for the meeting','kept in the archive','missing from the shelf'];
const NN=[['teacher',1],['students',0],['manager',1],['employees',0],['coach',1],['players',0],['editor',1],['writers',0],['pilot',1],['passengers',0]];
g('r-sv',d=>{
  const pr=P(PRED);let stem,sing,why;
  if(d===1){const [np,s]=P(NP);sing=s;stem=`${np}, along with several other items, ___ ${pr}.`;why=`Asıl özne “${np.replace(/^The /,'').split(' ')[0]}” (${s?'tekil':'çoğul'}); araya giren “of / on / in / along with” öbekleri özneyi değiştirmez.`}
  else{const [A]=P(NN),[B,s]=P(NN);sing=s;stem=`Neither the ${A} nor the ${B} ___ ${pr}.`;why=`“Neither … nor” yapısında fiil, kendisine en yakın özneye (${B}) uyar; o da ${s?'tekil':'çoğul'}.`}
  const right=sing?'is':'are',other=sing?'are':'is';
  return mc(stem,right,[[other,'Fiil, asıl özneyle uyuşmuyor.'],[sing?'were':'was','Hem özneyle hem şimdiki zaman ipucuyla uyuşmuyor.'],[sing?'have been':'has been','Özne-fiil uyumu bozuk.']],why+` Doğru: “${right}”.`);
});
const REL={contrast:['However','Nevertheless','In contrast'],cause:['Therefore','As a result','Consequently'],add:['Moreover','Furthermore','In addition'],example:['For instance','For example'],sim:['Similarly','Likewise']};
const RELTR={contrast:'zıtlık',cause:'neden-sonuç',add:'ekleme',example:'örnek verme',sim:'benzerlik'};
const PAIRS=[
['contrast','The plan seemed too risky to try.','it succeeded beyond everyone’s expectations.'],['contrast','Early reports claimed the drug was safe.','later studies found serious side effects.'],['contrast','Most birds fly south in winter.','the emperor penguin stays in Antarctica.'],['contrast','The city has excellent public transport.','many residents still prefer to drive.'],['contrast','The first experiment failed.','the team gained useful data from it.'],['contrast','Prices rose sharply last year.','wages stayed almost the same.'],
['cause','Heavy snow covered the roads overnight.','the school opened two hours late.'],['cause','The company lost its main supplier.','production stopped for a week.'],['cause','The river’s water level dropped steadily.','the town introduced water-saving rules.'],['cause','Demand for electric cars increased.','manufacturers expanded their factories.'],['cause','The bridge was found to be unsafe.','engineers closed it immediately.'],
['add','The new library has thousands of books.','it offers free internet and study rooms.'],['add','The app is easy to use.','it works without an internet connection.'],['add','Regular exercise strengthens the heart.','it improves sleep quality.'],['add','The museum’s collection is vast.','its building is a landmark of modern design.'],
['example','Many animals use camouflage to survive.','the chameleon changes color to match its surroundings.'],['example','Some plants have unusual ways of getting nutrients.','the Venus flytrap catches insects.'],['example','Urban areas face several environmental problems.','air pollution is a growing concern.'],['example','Several inventions began as accidents.','penicillin was discovered by chance.'],
['sim','Bees communicate through movement.','ants use chemical signals to share information.'],['sim','Her first novel was praised for its realism.','her second won awards for its honest characters.'],['sim','Spain’s coastline depends on summer tourism.','Greece’s islands rely on visitors in July and August.']];
g('r-trans',d=>{
  const [rel,s1,s2]=P(PAIRS);const right=P(REL[rel]);
  const others=sh(Object.keys(REL).filter(k=>k!==rel)).slice(0,3).map(k=>[P(REL[k]),k]);
  return mc(`${s1} ___, ${s2}`,right,others.map(([w,k])=>[w,`“${w}” ${RELTR[k]} bildirir; bu iki cümle arasındaki ilişki ${RELTR[rel]}.`]),`İki cümle arasındaki ilişki: ${RELTR[rel]}. Bu ilişkiyi “${right}” kurar.`);
});
// kelime düzeltme: soru metnindeki yer tutucuyu temizle ("___, ")
})();
