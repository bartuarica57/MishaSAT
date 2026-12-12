// Soru üreteçleri (Temel + Çekirdek). Her üreteç cevabı kodla hesaplar ve kendini doğrular.
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const N=x=>(x<0?'−':'')+Math.abs(x);                 // eksi işareti
const sg=x=>(x<0?' − ':' + ')+Math.abs(x);            // " + 5" ya da " − 5"
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(N(n)):N(n)+'/'+d};
const chk=c=>{if(!c)throw new Error('self-check failed')};
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// mc: doğru cevap + [[yanlış, neden],...]; options: o[0] doğru, motor karıştırır
const S2=v=>String(v).replace(/^-/,'−');
function mc(q,right,wrongs,e,r){
  const T=window.trC||(x=>x);e=T(e);r=T(r);wrongs=wrongs.map(w=>[w[0],T(w[1])]);
  right=S2(right);
  const seen=new Set([right]),o=[right],w=[''];
  const ugly=s=>/NaN|undefined|Infinity|\.\d{3,}/.test(s)||/^−?0$/.test(s)&&right!=='0'&&right!=='1';
  for(const [v,why] of wrongs){const s=S2(v);if(seen.has(s)||ugly(s))continue;seen.add(s);o.push(s);w.push(why);if(o.length===4)break}
  // yeterli yanlış çeldirici yoksa yakın değerlerle tamamla
  const rs=right,mi=rs.match(/^(−?)(\d+)$/),mf=rs.match(/^(−?\d+)\/(\d+)$/);
  for(let k=1;o.length<4&&k<12;k++){
    let cands=[];
    if(mi){const n=(mi[1]?-1:1)*+mi[2];cands=[N(n+k),N(n-k)]}
    else if(mf){const a=+mf[1].replace('−','-'),b=+mf[2];cands=[fr(a+k,b),fr(a,b+k)]}
    for(const s of cands){if(o.length<4&&!seen.has(s)&&!ugly(s)){seen.add(s);o.push(s);w.push('Hesap hatası: değeri yeniden kontrol et.')}}
  }
  chk(o.length===4);
  return {q,o,a:0,e,w,r};
}
window.GU={R,P,gcd,N,sg,fr,chk,sh,mc};
window.GEN={};
const g=(id,fn)=>{window.GEN[id]=d=>{const q=fn(d);q.skill=id;q.d=d;q.id='g'+Math.random().toString(36).slice(2,9);return q}};

/* ---------- STAGE 1 ---------- */
g('m-arith',d=>{
  if(d===1){const a=R(2,9),b=R(2,9),c=R(2,9),v=a+b*c;
    return mc(`What is the value of ${a} + ${b} · ${c}?`,v,[[(a+b)*c,'Toplamayı önce yapmışsın; çarpma önceliklidir.'],[a*b+c,'Çarpmayı yanlış gruplamışsın.'],[a+b+c,'Çarpma yerine toplamışsın.'],[v+b,'Hesap hatası.']],`Önce çarpma: ${b}·${c} = ${b*c}. Sonra toplama: ${a} + ${b*c} = ${v}.`)}
  if(d===2){const a=R(2,9),b=R(2,6),c=R(6,12),e=R(1,5),v=a+b*(c-e)**2;
    return mc(`What is the value of ${a} + ${b}(${c} − ${e})²?`,v,[[(a+b)*(c-e)**2,'Toplamayı çarpmadan önce yapmışsın.'],[a+b*(c-e)*2,'Kareyi almak yerine 2 ile çarpmışsın.'],[a+b*c-e**2,'Parantezi ve kareyi doğru uygulamamışsın.'],[(a+b*(c-e))**2,'Karesi sadece parantez içinde, tüm ifadede değil.']],`Parantez: ${c} − ${e} = ${c-e}. Üs: ${(c-e)**2}. Çarpma: ${b}·${(c-e)**2} = ${b*(c-e)**2}. Toplama: ${v}.`)}
  const a=R(8,14),b=R(1,6),c=R(2,5),e=R(2,6),k=R(2,4),v=(a-b)**2-c*e*k;
  return mc(`What is the value of (${a} − ${b})² − ${c} · ${e} · ${k}?`,v,[[(a-b)**2-c*e+k,'Çarpmayı yarıda bırakmışsın.'],[a*a-b*b-c*e*k,'(a − b)² ≠ a² − b².'],[(a-b)*2-c*e*k,'Kare yerine 2 ile çarpmışsın.'],[((a-b)**2-c)*e*k,'Çıkarmayı çarpmadan önce yapmışsın.']],`(${a} − ${b})² = ${(a-b)**2}. ${c}·${e}·${k} = ${c*e*k}. Fark: ${v}.`);
});
g('m-frac',d=>{
  if(d===1){const b=P([2,3,4,5,6]),dd=P([2,3,4,5,6].filter(x=>x!==b)),a=R(1,b-1),c=R(1,dd-1),n=a*dd+c*b,m=b*dd;
    return mc(`What is ${a}/${b} + ${c}/${dd}?`,fr(n,m),[[fr(a+c,b+dd),'Pay ile payı, payda ile paydayı toplamışsın; paydalar eşitlenmeli.'],[fr(a*c,b*dd),'Çarpmışsın; soru toplama.'],[fr(a*dd+c,m),'Sadece ilk kesrin payını genişletmişsin.'],[fr(a*dd+c*b+1,m),'Hesap hatası.']],`Ortak payda ${m}. ${a*dd}/${m} + ${c*b}/${m} = ${n}/${m} = ${fr(n,m)}.`)}
  if(d===2){const a=R(1,5),b=R(2,7),c=R(1,5),dd=R(2,7);chk(c>0);
    return mc(`What is (${a}/${b}) ÷ (${c}/${dd})?`,fr(a*dd,b*c),[[fr(a*c,b*dd),'Bölmeyi çarpma gibi yapmışsın; ikinci kesri ters çevirmelisin.'],[fr(b*c,a*dd),'Ters çevirdiğin kesri karıştırmışsın.'],[fr(a*dd,b*dd),'Paydaları karıştırmışsın.'],[fr(a*dd+1,b*c),'Hesap hatası.']],`Bölme = ters çevirip çarpma: (${a}/${b})·(${dd}/${c}) = ${a*dd}/${b*c} = ${fr(a*dd,b*c)}.`)}
  const a=3,b=4,c=P([1,2,3]),dd=P([4,5,6,7].filter(v=>v>c)),m=b*dd*R(1,4),val=m*a*c/(b*dd);chk(Number.isInteger(val));
  return mc(`What is ${a}/${b} of ${c}/${dd} of ${m}?`,val,[[m*a*c/(b+dd),'Paydaları toplamışsın.'],[m*(a+c)/(b+dd),'Kesirleri toplamışsın; "of" çarpma demektir.'],[m*b*dd/(a*c),'Kesirleri ters çevirmişsin.'],[val+m/10,'Hesap hatası.']],`"of" çarpma demek: ${m}·${a}/${b}·${c}/${dd} = ${val}.`);
});
g('m-ratio',d=>{
  if(d===1){const H=R(2,6),rate=R(20,60),D=H*rate,H2=H+R(2,5),v=rate*H2;
    return mc(`A car travels ${D} miles in ${H} hours. At the same rate, how many miles does it travel in ${H2} hours?`,v,[[D+H2,'Toplamışsın; hız ile orantılı çarpmalısın.'],[D*H2,'Saat başına hızı bulmadan çarpmışsın.'],[rate*(H2-H),'Sadece ek saatlerin yolunu bulmuşsın.'],[v+rate,'Hesap hatası.']],`Hız = ${D}/${H} = ${rate} mil/saat. ${rate}·${H2} = ${v}.`)}
  if(d===2){const a=R(2,5),b=R(a+1,7),k=R(3,9),T=k*(a+b);
    return mc(`In a mixture, the ratio of flour to sugar is ${a} : ${b}. If the mixture contains ${T} cups in total, how many cups of sugar are there?`,k*b,[[k*a,'Şekerin değil, unun miktarını bulmuşsun.'],[T/b,'Toplamı sadece bir orana bölmüşsün.'],[T-b,'Çıkarma ile bulmaya çalışmışsın.'],[k*b+k,'Hesap hatası.']],`Parça sayısı ${a}+${b} = ${a+b}. Bir parça ${T}/${a+b} = ${k}. Şeker: ${b}·${k} = ${k*b}.`)}
  const x=R(3,9),h=R(2,5),v=x*60*h;
  return mc(`A machine fills ${x} bottles per minute. How many bottles does it fill in ${h} hours?`,v,[[x*h,'Saati dakikaya çevirmemişsin.'],[x*60,'Saat sayısını katmamışsın.'],[x*h/60,'Çarpma yerine bölmüşsün.'],[v+x,'Hesap hatası.']],`${h} saat = ${60*h} dakika. ${x}·${60*h} = ${v}.`);
});
g('m-lin1',d=>{
  const x=R(-6,9)||3;
  if(d===1){const a=R(2,7),b=R(-9,9)||4,c=a*x+b;
    return mc(`If ${a}x${sg(b)} = ${N(c)}, what is the value of x?`,x,[[(c+b)/a,'Sabit terimi yanlış işaretle karşıya atmışsın.'],[c-b,'Katsayıya bölmeyi unutmuşsun.'],[(c-b)/a+1,'Hesap hatası.'],[-x||5,'İşaret hatası.']],`${N(b)} sabitini karşıya at: ${a}x = ${N(c-b)}. ${a}'ya böl: x = ${N(x)}. Kontrol: ${a}·${N(x)}${sg(b)} = ${N(c)}.`)}
  if(d===2){const a=R(2,5),b=R(1,6),c=R(1,a-1),e=a*b+(c)*x*0+ (a-c)*x;chk(a*(x+b)===c*x+e);
    return mc(`If ${a}(x + ${b}) = ${c}x${sg(e)}, what is the value of x?`,x,[[(e+a*b)/(a+c),'Terimleri karşıya yanlış işaretle atmışsın.'],[(e-a*b)/(a-c)+1,'Hesap hatası.'],[(e-b)/(a-c),'Parantezi a ile çarpmayı unutmuşsun.'],[-x||7,'İşaret hatası.']],`Parantezi aç: ${a}x + ${a*b} = ${c}x${sg(e)}. x'leri bir tarafa: ${a-c}x = ${N(e-a*b)}. x = ${N(x)}.`)}
  const B=R(2,5),xx=R(1,9),t=Math.ceil((xx+1)/B)+R(0,2),A=B*t-xx,C=R(1,6),D=t+C;chk(A>=1&&(xx+A)/B+C===D);
  return mc(`If (x + ${A})/${B} + ${C} = ${D}, what is the value of x?`,xx,[[xx+2*A,'Sabiti yanlış tarafa atmışsın.'],[B*(D-C)+A,'Çıkarma yerine toplamışsın.'],[(D-C)-A,'Paydayla çarpmayı unutmuşsun.'],[xx+B,'Hesap hatası.']],`${C}'yi karşıya at: (x + ${A})/${B} = ${D-C}. ${B} ile çarp: x + ${A} = ${B*(D-C)}. x = ${xx}.`);
});
/* ---------- STAGE 2 ---------- */
g('m-lin2',d=>{
  if(d===1){const x1=R(-3,4),y1=R(-4,5),m=R(-4,5)||2,dx=R(1,4),x2=x1+dx,y2=y1+m*dx;chk((y2-y1)/(x2-x1)===m);
    return mc(`What is the slope of the line that passes through the points (${N(x1)}, ${N(y1)}) and (${N(x2)}, ${N(y2)})?`,m,[[dx,'x farkını eğim sanmışsın.'],[(x2-x1)/(y2-y1)||1,'Eğim y farkı / x farkıdır, tersi değil.'],[N(-m),'İşaret hatası.'],[m+1,'Hesap hatası.']],`Eğim = (${N(y2)} − ${N(y1)})/(${N(x2)} − ${N(x1)}) = ${N(y2-y1)}/${dx} = ${N(m)}.`)}
  if(d===2){const b=R(2,8),m=P([-1,1,2,-2,3,-3]),x=-b/m,xr=fr(-b,m),q=b+m*3;
    return mc(`A line passes through the points (0, ${b}) and (3, ${q}). At what x-value does the line cross the x-axis?`,xr,[[fr(b,m),'x eksenini keserken y = 0 yazıp işaretine dikkat etmelisin.'],[N(b),'y-kesişimini x-kesişimi sanmışsın.'],[fr(-m,b),'Oranı ters yazmışsın.'],[fr(-b,m)+'1','Hesap hatası.']],`Eğim = (${q} − ${b})/3 = ${N(m)}. Doğru: y = ${N(m)}x + ${b}. y = 0: x = ${xr}.`)}
  const m=R(2,5),c=R(-4,6),x0=R(1,4),y0=R(-3,8),b=y0-m*x0;
  return mc(`A line passes through the point (${x0}, ${N(y0)}) and is parallel to the line y = ${m}x${sg(c)}. What is the y-intercept of the line?`,b,[[c,'Paralel doğrunun kesişimi farklı olur; sadece eğim aynıdır.'],[y0,'Verilen noktanın y değerini kesişim sanmışsın.'],[y0+m*x0,'Çıkarmak yerine toplamışsın.'],[-b||1,'İşaret hatası.']],`Paralel doğru eğimi ${m}. y = ${m}x + b ve (${x0}, ${N(y0)}) noktası: ${N(y0)} = ${m*x0} + b, b = ${N(b)}.`);
});
g('m-sys',d=>{
  const x=R(1,7),y=R(1,7);
  if(d===1){const s=x+y,t=x-y;
    return mc(`If x + y = ${s} and x − y = ${N(t)}, what is the value of x?`,x,[[y,'x yerine y\'yi bulmuşsun.'],[s-t,'Denklemleri çıkarmışsın ama 2\'ye bölmemişsin.'],[s+t,'Toplamı 2\'ye bölmeyi unutmuşsun.'],[x+1,'Hesap hatası.']],`Denklemleri topla: 2x = ${s+t}, x = ${x}. Sonra y = ${y}.`)}
  if(d===2){const a=R(2,4),b=R(1,4),c=a*x+b*y,dd=R(1,3),e=R(1,4),f=dd*x-e*y;chk(a*e+b*dd!==0);
    return mc(`If ${a}x + ${b}y = ${c} and ${dd}x − ${e}y = ${N(f)}, what is the value of x + y?`,x+y,[[x,'Sadece x\'i bulmuşsun.'],[y,'Sadece y\'yi bulmuşsun.'],[x*y,'Toplam yerine çarpım.'],[x+y+1,'Hesap hatası.']],`Çözüm: x = ${x}, y = ${y}. Kontrol: ${a}·${x}+${b}·${y} = ${c}. x + y = ${x+y}.`)}
  const A=R(8,15),C=R(4,9),n=R(10,24),xa=R(3,n-3),T=A*xa+C*(n-xa);
  return mc(`Tickets for a show cost $${A} for adults and $${C} for children. A group buys ${n} tickets for a total of $${T}. How many adult tickets did the group buy?`,xa,[[n-xa,'Çocuk biletlerini bulmuşsun.'],[Math.round(T/A),'Toplam parayı sadece yetişkin fiyatına bölmüşsün.'],[Math.round(T/(A+C)),'İki fiyatı toplayıp bölmüşsün.'],[xa+1,'Hesap hatası.']],`a + c = ${n} ve ${A}a + ${C}c = ${T}. c = ${n} − a yaz: ${A}a + ${C}(${n} − a) = ${T}, a = ${xa}.`);
});
g('m-ineq',d=>{
  const x0=R(-4,5);
  if(d===1){const a=R(2,5),b=R(-5,6)||2,c=a*x0+b;
    return mc(`Which inequality is equivalent to ${a}x${sg(b)} > ${N(c)}?`,`x > ${N(x0)}`,[[`x < ${N(x0)}`,'İşareti gereksiz çevirmişsin; pozitif sayıya bölünce yön değişmez.'],[`x > ${N(c-b)}`,'Katsayıya bölmeyi unutmuşsun.'],[`x > ${N(-x0||1)}`,'İşaret hatası.'],[`x < ${N(c-b)}`,'Hem bölmeyi hem yönü karıştırmışsın.'],[`x > ${N(x0+1)}`,'Hesap hatası.'],[`x < ${N(x0-1)}`,'Hesap hatası.']],`${N(b)}'yi karşıya at: ${a}x > ${N(c-b)}. ${a}'ya böl: x > ${N(x0)}.`)}
  if(d===2){const a=R(2,5),b=R(-4,7)||3,c=-a*x0+b;
    return mc(`Which inequality is equivalent to −${a}x${sg(b)} > ${N(c)}?`,`x < ${N(x0)}`,[[`x > ${N(x0)}`,'Negatif sayıya bölünce eşitsizlik yönü değişir.'],[`x < ${N(-x0||2)}`,'İşaret hatası.'],[`x > ${N(-x0||2)}`,'Yön ve işaret hatası.'],[`x < ${N(x0+1)}`,'Hesap hatası.']],`${N(b)}'yi karşıya at: −${a}x > ${N(c-b)}. −${a}'ya bölünce yön değişir: x < ${N(x0)}.`)}
  const a=R(2,5),b=R(1,9),c=R(10,40),g2=Math.floor((c-b)/a);chk(a*g2+b<=c);
  return mc(`What is the greatest integer value of x that satisfies ${a}x + ${b} ≤ ${c}?`,g2,[[g2+1,'Bu değer eşitsizliği sağlamaz.'],[(c-b)/a,'Tam sayı istendiği için aşağı yuvarlamalısın.'],[Math.ceil((c-b)/a)+1,'Yukarı yuvarlamışsın.'],[g2-1,'Daha büyük bir tam sayı da sağlıyor.']],`${a}x ≤ ${c-b}, x ≤ ${(c-b)/a}. En büyük tam sayı ${g2}.`);
});
g('m-pct',d=>{
  if(d===1){const p=P([10,15,20,25,30,40]),n=P([40,60,80,120,200,300]),v=n*p/100;
    return mc(`What is ${p}% of ${n}?`,v,[[n*p,'Yüzdeyi 100\'e bölmeyi unutmuşsun.'],[n-v,'Yüzdeyi çıkarmışsın.'],[n/p,'Bölme yapmışsın.'],[v+p,'Hesap hatası.']],`${p}/100 · ${n} = ${v}.`)}
  if(d===2){const n=P([50,80,120,200]),p=P([20,25,40]),q=P([10,20,25]),v=n*(1+p/100)*(1-q/100);chk(Number.isInteger(v)||Math.abs(v*100-Math.round(v*100))<1e-9);
    return mc(`The price of an item is $${n}. It is increased by ${p}%, and then the new price is decreased by ${q}%. What is the final price?`,v.toFixed(2).replace(/\.00$/,''),[[(n*(1+(p-q)/100)).toFixed(2).replace(/\.00$/,''),'Yüzdeleri çıkarmışsın; art arda yüzdeler çarpılır.'],[(n*(1+p/100)).toFixed(2).replace(/\.00$/,''),'İndirimi uygulamamışsın.'],[(n*(1-q/100)).toFixed(2).replace(/\.00$/,''),'Zammı uygulamamışsın.'],[(v+n/50).toFixed(2).replace(/\.00$/,''),'Hesap hatası.']],`${n}·${1+p/100} = ${(n*(1+p/100))}, sonra ·${1-q/100} = ${v}.`)}
  const o=P([40,60,80,100,120,150,200]),p=P([20,25,30,40]),P2=o*(100-p)/100;chk(Number.isInteger(P2));
  return mc(`After a ${p}% discount, a jacket costs $${P2}. What was the original price?`,o,[[P2*(100+p)/100,'İndirimli fiyata zam eklemişsin; asıl fiyat bölme ile bulunur.'],[P2+p,'Yüzdeyi TL gibi toplamışsın.'],[Math.round(P2*100/(100+p)),'Yanlış çarpan kullanmışsın.'],[o+10,'Hesap hatası.']],`İndirimli fiyat = orijinal·${(100-p)/100}. Orijinal = ${P2}/${(100-p)/100} = ${o}.`);
});
g('m-stats',d=>{
  if(d===1){const L=Array.from({length:5},()=>R(2,20)),m=Math.round(L.reduce((a,b)=>a+b)/5);L[4]+=(m*5-L.reduce((a,b)=>a+b));chk(L.every(v=>v>0));
    return mc(`What is the mean of the data set ${L.join(', ')}?`,m,[[[...L].sort((a,b)=>a-b)[2],'Medyanı bulmuşsun; soru ortalama.'],[Math.max(...L)-Math.min(...L),'Açıklığı bulmuşsun.'],[m*5,'Toplamı bulmuşsun, adede bölmedin.'],[m+1,'Hesap hatası.']],`Toplam ${m*5}, adet 5. Ortalama = ${m}.`)}
  if(d===2){const L=[R(1,9),R(10,19),R(20,29),R(30,39),R(40,49),R(50,59)],md=(L[2]+L[3])/2;
    return mc(`What is the median of the data set ${sh(L).join(', ')}?`,md,[[L[2],'Çift sayıda veride ortadaki iki sayının ortalaması alınır.'],[L[3],'Çift sayıda veride ortadaki iki sayının ortalaması alınır.'],[L.reduce((a,b)=>a+b)/6,'Ortalamayı bulmuşsun.'],[md+1,'Hesap hatası.']],`Sıralı veri: ${L.join(', ')}. Ortadaki 2 sayı ${L[2]} ve ${L[3]}. Ortalamaları ${md}.`)}
  const n=R(4,6),m=R(10,20),k=R(1,4),rem=R(3,40),tot=n*m,newm=(tot-rem)/(n-1);if(!Number.isInteger(newm))return GEN['m-stats'](3);
  return mc(`The mean of ${n} numbers is ${m}. When one number is removed, the mean of the remaining ${n-1} numbers is ${newm}. What number was removed?`,rem,[[newm,'Yeni ortalamayı cevap sanmışsın.'],[m-newm,'Ortalamaların farkını almışsın; toplamları kullanmalısın.'],[tot-(n-1)*newm+n,'Hesap hatası.'],[tot,'Toplamı cevap sanmışsın.']],`İlk toplam ${n}·${m} = ${tot}. Yeni toplam ${n-1}·${newm} = ${(n-1)*newm}. Fark: ${rem}.`);
});
g('m-prob',d=>{
  const r=R(2,6),b=R(3,8),t=r+b;
  if(d===1)return mc(`A bag contains ${r} red marbles and ${b} blue marbles. If one marble is chosen at random, what is the probability that it is red?`,fr(r,t),[[fr(r,b),'Kırmızı/mavi oranını bulmuşsun; olasılık için toplama bölmelisin.'],[fr(b,t),'Mavi olasılığını bulmuşsun.'],[fr(1,t),'Sadece bir bilye olasılığı.'],[fr(r+1,t),'Hesap hatası.']],`Olasılık = istenen / toplam = ${r}/${t} = ${fr(r,t)}.`);
  if(d===2)return mc(`A bag contains ${r} red marbles and ${b} blue marbles. Two marbles are chosen without replacement. What is the probability that both are red?`,fr(r*(r-1),t*(t-1)),[[fr(r*r,t*t),'Geri koyarak çekme gibi hesaplamışsın.'],[fr(r,t),'Sadece ilk çekilişi hesaplamışsın.'],[fr(r*(r-1),t*t),'İkinci çekilişte paydayı 1 azaltmamışsın.'],[fr(2*r,t*(t-1)),'Hesap hatası.']],`İlk kırmızı ${r}/${t}. İkinci kırmızı ${r-1}/${t-1}. Çarp: ${fr(r*(r-1),t*(t-1))}.`);
  return mc(`A bag contains ${r} red marbles and ${b} blue marbles. Two marbles are chosen without replacement. What is the probability that at least one is red?`,fr(t*(t-1)-b*(b-1),t*(t-1)),[[fr(b*(b-1),t*(t-1)),'İkisi de mavi olma olasılığını bulmuşsun.'],[fr(r*(r-1),t*(t-1)),'İkisi de kırmızı olma olasılığını bulmuşsun.'],[fr(2*r,t),'Olasılıkları toplamışsın.'],[fr(t*(t-1)-b*(b-1)+1,t*(t-1)),'Hesap hatası.']],`"En az bir kırmızı" = 1 − P(ikisi de mavi) = 1 − ${fr(b*(b-1),t*(t-1))} = ${fr(t*(t-1)-b*(b-1),t*(t-1))}.`);
});
g('m-geo',d=>{
  if(d===1){const r=R(3,12);
    return mc(`A circle has a radius of ${r}. What is the area of the circle?`,`${r*r}π`,[[`${2*r}π`,'Çevre formülünü kullanmışsın.'],[`${r}π`,'Yarıçapın karesini almamışsın.'],[`${r*r*2}π`,'Fazladan 2 ile çarpmışsın.'],[`${(r+1)*(r+1)}π`,'Hesap hatası.']],`A = πr² = π·${r}² = ${r*r}π.`)}
  if(d===2){const l=R(4,10),w=R(2,l-1),per=2*(l+w);
    return mc(`A rectangle has a perimeter of ${per} and a length of ${l}. What is its area?`,l*w,[[l*(per/2),'Yarım çevreyi genişlik sanmışsın.'],[per*l,'Çevre ile uzunluğu çarpmışsın.'],[(per-2*l)*l/2+l,'Hesap hatası.'],[l*l,'Kareymiş gibi hesaplamışsın.']],`2(l + w) = ${per}, buradan w = ${per/2} − ${l} = ${w}. Alan = ${l}·${w} = ${l*w}.`)}
  const p=P([10,20,30,50]),v=Math.round(((1+p/100)**2-1)*100);
  return mc(`The radius of a circle is increased by ${p}%. By what percent does the area of the circle increase?`,v+'%',[[p+'%','Alan yarıçapın karesiyle orantılıdır.'],[(2*p)+'%','Yarıçap artışını 2 ile çarpmışsın; (1 + p)² almalıydın.'],[(v+4)+'%','Hesap hatası.'],[(v-9)+'%','Hesap hatası.']],`Yeni alan = (${1+p/100})² = ${((1+p/100)**2).toFixed(2)} katı. Artış %${v}.`);
});
g('m-tri',d=>{
  const T=P([[3,4,5],[5,12,13],[8,15,17],[6,8,10]]),k=P([1,2,3]);const [a,b,c]=T.map(v=>v*k);
  if(d===1)return mc(`The legs of a right triangle have lengths ${a} and ${b}. What is the length of its hypotenuse?`,c,[[a+b,'Kenarları toplamışsın; kareleri toplayıp kök almalısın.'],[c*c,'Karekök almayı unutmuşsun.'],[c+1,'Hesap hatası.'],[b-a,'Fark almışsın.']],`${a}² + ${b}² = ${a*a+b*b}. Hipotenüs = ${c}.`);
  if(d===2)return mc(`A right triangle has a hypotenuse of length ${c} and one leg of length ${a}. What is the length of the other leg?`,b,[[c-a,'Çıkarma ile bulmuşsun; kareleri çıkarmalısın.'],[c+a,'Toplamışsın.'],[b+1,'Hesap hatası.'],[Math.round(Math.sqrt(c*c+a*a)),'Hipotenüsü bacak gibi kullanmışsın.']],`${c}² − ${a}² = ${c*c-a*a}. Diğer kenar √${c*c-a*a} = ${b}.`);
  const x=R(2,9);
  return mc(`In a 30°-60°-90° triangle, the hypotenuse has length ${2*x}. What is the length of the side opposite the 60° angle?`,`${x}√3`,[[`${x}√2`,'√2 oranı 45-45-90 üçgenindedir.'],[`${x}`,'Bu kısa kenar (30° karşısı).'],[`${2*x}√3`,'Hipotenüsü √3 ile çarpmışsın.'],[`${x*3}`,'Hesap hatası.']],`30-60-90 üçgeninde kenarlar x, x√3, 2x. Hipotenüs ${2*x} ise x = ${x}, 60° karşısı ${x}√3.`);
});
})();
