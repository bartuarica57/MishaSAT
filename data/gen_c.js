// R&W üreteçleri (gramer becerileri). Şablonlar kelime listelerinden sonsuz çeşitlilik üretir.
// Her şablon tek bir doğru seçenek içerir; yanlışlar başka bir kuralı bozduğu için net şekilde yanlıştır.
(function(){
const {R,P,chk,sh,mc}=window.GU;
const g=(id,fn)=>{window.GEN[id]=d=>{const q=fn(d);q.skill=id;q.d=d;q.id='g'+Math.random().toString(36).slice(2,9);return q}};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const STEM='Which choice completes the text so that it conforms to the conventions of Standard English?\n\n';

/* ---------- r-tense ---------- */
// [taban, 3.tekil, geçmiş, participle, nesne]
const VERBS=[
['complete','completes','completed','completed','the renovation'],['publish','publishes','published','published','its findings'],
['write','writes','wrote','written','a detailed report'],['build','builds','built','built','a new research station'],
['discover','discovers','discovered','discovered','an unknown species'],['launch','launches','launched','launched','a recycling program'],
['take','takes','took','taken','a leading role in the project'],['begin','begins','began','begun','a new study'],
['release','releases','released','released','its annual data'],['collect','collects','collected','collected','samples from the river'],
['teach','teaches','taught','taught','a course on local history'],['design','designs','designed','designed','a more efficient engine'],
['record','records','recorded','recorded','the migration patterns'],['choose','chooses','chose','chosen','a new location for the festival'],
['introduce','introduces','introduced','introduced','a stricter safety rule']
];
const SUBJ=[['The research team',false],['The researchers',true],['The museum',false],['Local volunteers',true],['The company',false],['The students',true],['The city council',false],['The engineers',true]];
g('r-tense',d=>{
  const [b,s3,pa,pp,obj]=P(VERBS),[sub,pl]=P(SUBJ);
  const has=pl?'have':'has',pres=pl?b:s3;
  const T={
    pf:{txt:`${has} ${pp}`,tr:'present perfect (has/have + V3)'},
    past:{txt:pa,tr:'simple past'},
    pp:{txt:`had ${pp}`,tr:'past perfect (had + V3)'},
    fut:{txt:`will ${b}`,tr:'gelecek zaman (will + fiil)'},
    pres:{txt:pres,tr:'simple present'},
    would:{txt:`would ${b}`,tr:'would + fiil'}
  };
  let kind,stem,right,wrongs,why;
  const k=d===1?P(['since','last']):d===2?P(['since','last','bytime','next']):P(['bytime','next','if']);
  if(k==='since'){const y=R(2003,2019);kind='pf';stem=`Since ${y}, ${sub.charAt(0).toLowerCase()+sub.slice(1)} ___ ${obj}.`;
    wrongs=[['past','“Since” geçmişte başlayıp şimdiye uzanan süreci anlatır; basit geçmiş zaman bunu karşılamaz.'],['fut','“Since” geçmişten gelir; gelecek zaman uyuşmaz.'],['pres','“Since” ile süreç vurgusu için present perfect gerekir; simple present yetmez.']];
    why=`“Since ${y}” geçmişte başlayıp şimdiye uzanan bir süreç belirtir: present perfect.`}
  else if(k==='last'){const t=P(['year','month','summer','winter','spring']);kind='past';stem=`Last ${t}, ${sub.charAt(0).toLowerCase()+sub.slice(1)} ___ ${obj}.`;
    wrongs=[['pf','“Last '+t+'” bitmiş, belirli bir zamandır; present perfect belirli geçmiş zamanla kullanılmaz.'],['fut','“Last” geçmişe işaret eder; gelecek zaman uyuşmaz.'],['pres','Zaman ifadesi geçmiş; simple present uyuşmaz.']];
    why=`“Last ${t}” bitmiş ve belirli bir geçmiş zaman: simple past.`}
  else if(k==='bytime'){const w=P(['inspectors','guests','reporters','visitors','judges']);kind='pp';stem=`By the time the ${w} arrived, ${sub.charAt(0).toLowerCase()+sub.slice(1)} ___ ${obj}.`;
    wrongs=[['past','İki geçmiş eylem arasında sıralama vurgusu var; önce biten eylem için past perfect gerekir.'],['pf','Present perfect geçmişteki bir anı referans alamaz.'],['fut','“Arrived” geçmiş; gelecek zaman uyuşmaz.']];
    why=`“By the time … arrived” der ki: gelişten önce biten eylem. Önce biten eylem past perfect olur.`}
  else if(k==='next'){const t=P(['month','week','year','spring']);kind='fut';stem=`Next ${t}, ${sub.charAt(0).toLowerCase()+sub.slice(1)} ___ ${obj}.`;
    wrongs=[['past','“Next” geleceğe işaret eder; geçmiş zaman uyuşmaz.'],['pf','“Next” ile present perfect uyuşmaz.'],['pp','Past perfect geçmişi anlatır; “next” gelecek.']];
    why=`“Next ${t}” gelecek zaman belirtir: will + fiil.`}
  else{kind='pres';stem=`If ${sub.charAt(0).toLowerCase()+sub.slice(1)} ___ ${obj}, funding will begin next week.`;
    wrongs=[['fut','If cümleciğinde gelecek zaman (will) kullanılmaz; şimdiki zaman kullanılır.'],['would','“would” sonuç cümleciğinde “will” ile karışır; bu kalıpta yanlış.'],['past','Ana cümle gelecek (will begin); if cümleciği geçmişe kayarsa zaman uyumu bozulur.']];
    why='Gerçek koşul cümlesinde (If + present, … will …) if cümleciği simple present alır.'}
  right=T[kind].txt;
  return mc(STEM+stem,right,wrongs.map(([w,why2])=>[T[w].txt,why2]),`${why} Doğru: “${right}” (${T[kind].tr}).`);
});

/* ---------- r-pron ---------- */
const ONE=['company','museum','university','bank','library','airline','hospital','newspaper'];
const MANY=['engineers','students','farmers','scientists','volunteers','architects','teachers','designers'];
const THING=['policy','report','schedule','proposal','budget','mission statement'];
const PERSON=['nurse','coach','author','engineer','teacher','architect','pilot','scientist'];
g('r-pron',d=>{
  const t=d===1?P(['one','many']):P(['one','many','who','whom']);
  if(t==='one'){const n=P(ONE),th=P(THING);
    return mc(`${STEM}The ${n} announced that ___ new ${th} would take effect in May.`,'its',[['their','“The '+n+'” tekil bir varlıktır; zamir de tekil olmalı (its).'],['it’s','“it’s”, “it is / it has” kısaltmasıdır; sahiplik bildirmez.'],['theirs','“theirs” bağımsız bir zamirdir, isimden önce kullanılamaz.']],`Zamir “${n}” ile sayıca uyuşmalı. ${cap(n)} tekil; sahiplik zamiri “its”.`)}
  if(t==='many'){const n=P(MANY),th=P(['report','findings','proposal','results']);
    return mc(`${STEM}The ${n} submitted ___ ${th} before the deadline.`,'their',[['its','“'+n+'” çoğul; tekil “its” uyuşmaz.'],['there','“there” yer belirtir; sahiplik bildirmez.'],['they’re','“they’re”, “they are” kısaltmasıdır.']],`“${cap(n)}” çoğul; sahiplik zamiri “their”. “There” ve “they’re” ses benzeri ama anlamca farklı.`)}
  if(t==='who'){const p=P(PERSON),pr=P(['wrote the final report','designed the new bridge','led the expedition','organized the festival']);
    return mc(`${STEM}The ${p} ___ ${pr} was honored at the ceremony.`,'who',[['whom','“whom” nesne halidir; burada boşluk fiilin öznesi.'],['whose','“whose” sahiplik bildirir; burada sahiplik yok.'],['which','“which” kişiler için kullanılmaz.']],`Boşluktan sonra doğrudan fiil geliyor (${pr.split(' ')[0]}). Fiilin öznesi gerekir: “who”.`)}
  const p=P(PERSON),sb=P(['the committee selected','the students admired','the director trusted','the readers praised']);
  return mc(`${STEM}The ${p} ___ ${sb} will lead the new project.`,'whom',[['who','“who” özne halidir; burada boşluk fiilin nesnesi (“'+sb+'” cümlesinde özne zaten var).'],['whose','“whose” sahiplik bildirir; burada sahiplik yok.'],['which','“which” kişiler için kullanılmaz.']],`“${sb}” içinde özne ve fiil zaten var; boşluk nesne. Nesne hali: “whom”. İpucu: him/her ile değiştirip bak.`);
});

/* ---------- r-punc1: kesme işareti ve virgül ---------- */
const NOUNS1=['student','teacher','doctor','player','driver','neighbor','author','coach','manager'];
const pl=n=>/(ch|s|x|sh)$/.test(n)?n+'es':n+'s';
const THINGS1=[['locker','lockers','inspected on Friday'],['notebook','notebooks','left in the library'],['car','cars','parked behind the school'],['report','reports','submitted late']];
const INTRO=[
 ['After the storm passed','the crew resumed work on the bridge.'],['Although the test was difficult','most students finished it on time.'],
 ['When the museum finally opened','crowds lined the street for blocks.'],['Because the road was flooded','the bus took a longer route.'],
 ['While the team waited for the results','the coach reviewed the game footage.'],['If the weather improves','the festival will begin at noon.'],
 ['Before the experiment began','the researchers calibrated every instrument.'],['Whenever the snow melts','the river rises quickly.'],['Unless the funding is renewed','the program will end in June.'],['As the audience settled into their seats','the lights slowly dimmed.'],['Since the library extended its hours','more students have used it at night.']
];
const FAN=[
 ['The museum opens at nine','but','the café opens at eight.'],['The first test failed','so','the engineers revised the design.'],
 ['The library offers free tutoring','and','the gym offers free classes.'],['The path looked easy','yet','the hikers lost their way twice.']
];
g('r-punc1',d=>{
  const t=d===1?P(['apos','its']):P(['apos','its','intro','fan']);
  if(t==='apos'){const n=P(NOUNS1),[s,p,pred]=P(THINGS1),sing=Math.random()<.5;
    const mk=sing?P(['Each','One']):P(['Both','All the','The two']);
    const N=pl(n),right=sing?`${n}’s`:`${N}’`,wr=sing?[[`${N}’`,'Çoğul sahiplik; “'+mk+'” tekil bir kişiyi gösteriyor.'],[`${N}`,'Sahiplik bildiren bir kesme işareti gerekir.'],[`${n}’`,'Tekil isimde sahiplik “’s” ile yapılır.']]
      :[[`${n}’s`,'Tekil sahiplik; “'+mk+'” birden fazla kişiyi gösteriyor.'],[`${N}`,'Sahiplik bildiren bir kesme işareti gerekir.'],[`${n}’`,'Çoğul isimde sahiplik çoğul biçim + ’ ile yapılır.']];
    const stem=sing?`${mk} ___ ${s} was ${pred}.`:`${mk} ___ ${p} were ${pred}.`;
    return mc(STEM+stem,right,wr,sing?`Tek kişiye ait: ${n} + ’s = “${right}”.`:`Birden fazla kişiye ait: çoğul ${N} + ’ = “${right}”.`)}
  if(t==='its'){
    if(Math.random()<.5){const th=P(['museum has changed ___ opening hours.','team announced ___ new captain on Monday.','company updated ___ privacy policy this spring.','school has expanded ___ science program.']);
      return mc(`${STEM}The ${th}`,'its',[['it’s','“it’s” = “it is / it has”; burada sahiplik gerekiyor.'],['its’','“its’” diye bir yazım yoktur.'],['their','Özne tekil; “their” uyuşmaz.']],'Sahiplik için “its” (kesme işareti yok). “It’s” sadece “it is / it has” demektir.')}
    const th=P(['___ been three years since the library reopened.','___ clear that the plan needs revision.','___ no surprise that the stadium sold out.','___ a long way from the village to the coast.']);
    return mc(STEM+th,'It’s',[['Its','“Its” sahiplik bildirir; burada “it is / it has” anlamı gerekiyor.'],['Its’','“Its’” diye bir yazım yoktur.'],['Is','Özne eksik kalır; cümle “It is/has” ile başlamalı.']],'Boşluk “it is / it has” anlamını taşıyor: kısaltması “It’s”.')}
  if(t==='intro'){const [clause,main]=P(INTRO),w=clause.split(' '),last=w.pop(),pre=w.join(' ');
    return mc(`${STEM}${pre} ___ ${main}`,`${last},`,[[`${last};`,'Noktalı virgül iki bağımsız cümleyi ayırır; baştaki bağımlı yan cümle tek başına cümle değildir.'],[`${last}:`,'İki nokta, bağımsız bir cümleden sonra gelir; yan cümleden sonra gelmez.'],[last,'Baştaki yan cümle ile ana cümle arasında virgül gerekir.']],'Cümle bir bağımlı yan cümleyle (After / Although / When / Because / If …) başlıyor. Yan cümle bitince virgül konur, ana cümle başlar.')}
  const [c1,conj,c2]=P(FAN);
  return mc(`${STEM}${c1} ___ ${conj} ${c2}`,',',[[';','“'+conj+'” ile birlikte noktalı virgül kullanılmaz.'],[':','İki bağımsız cümleyi iki nokta üst üste ile bağlamak burada uygun değil.'],['(noktalama yok)','İki bağımsız cümle “'+conj+'” ile bağlanırken önüne virgül gelir.']],`İki bağımsız cümle bağlaçla (${conj}) birleşiyor: bağlaçtan önce virgül.`);
});
/* ---------- r-punc2: cümle sınırları ---------- */
const PAIRS2=[
 ['The bridge was closed for repairs','drivers took a longer route.'],['The experiment failed twice','the team tried a third approach.'],
 ['The new phone is very light','it feels fragile in the hand.'],['The orchestra rehearsed for months','the performance still had mistakes.'],
 ['The river flooded last spring','the town built higher walls.'],['Maria studied every night','she earned the top score.'],
 ['The festival draws thousands of visitors','local hotels fill up quickly.'],['The recipe seems simple','it takes years to master.']
];
const ADV=['however','therefore','consequently','nevertheless','moreover','meanwhile'];
g('r-punc2',d=>{
  const [c1,c2]=P(PAIRS2);
  if(d===1||Math.random()<.5){const a=P(ADV);
    return mc(`${STEM}${c1} ___ ${c2}`,`; ${a},`,[[`, ${a},`,'Virgül iki bağımsız cümleyi tek başına bağlayamaz: virgül bileşimi (comma splice).'],[` ${a},`,'Noktalama olmadan iki bağımsız cümle birleşir (run-on).'],[`: ${a},`,'İki nokta, bağlayıcı ifade için değil açıklama/liste için kullanılır; burada yanlış.']],`İki bağımsız cümle bir bağlayıcı ifadeyle (${a}) birleşiyor: önünde noktalı virgül ya da nokta gerekir, ardından virgül gelir.`)}
  const cj=P(['and','but','so','yet']);
  return mc(`${STEM}${c1} ___ ${c2}`,`, ${cj}`,[[`; ${cj}`,'Noktalı virgül bağlaçla birlikte kullanılmaz.'],[`, ${cj},`,'Bağlaçtan sonra gereksiz virgül konmuş.'],[`. ${cj}`,'Nokta cümleyi bitirir; küçük harfle bağlaç ile yeni cümle başlatılmaz.']],`İki bağımsız cümleyi bağlaçla (${cj}) birleştirirken bağlaçtan önce virgül konur.`);
});

/* ---------- r-parallel ---------- */
const ACT=[['hiking','swimming','cycling','cycle'],['reading','writing','drawing','draw'],['cooking','baking','grilling','grill'],['planning','building','testing','test'],['singing','dancing','acting','act'],['measuring','recording','comparing','compare']];
const NOUNL=[
 ['The new library offers free tutoring, quiet study rooms, and ___.','extended weekend hours',['it stays open on weekends','to stay open on weekends','staying open on weekends if possible']],
 ['The program trains students in data analysis, public speaking, and ___.','project management',['how to manage projects','to manage projects','managing projects well is taught']],
 ['The park has walking trails, picnic areas, and ___.','a small boat dock',['you can dock a boat','docking boats','to dock boats there']],
 ['The report examines rising costs, falling enrollment, and ___.','the shortage of qualified teachers',['teachers who are in short supply','that there are too few teachers','how few teachers there are']],
 ['The festival features local musicians, international chefs, and ___.','a juried craft market',['crafts are sold there','to sell crafts','a market sells crafts']]
];
g('r-parallel',d=>{
  if(d===1||Math.random()<.5){const [a,b,c,base]=P(ACT),sub=P(['She','The coach','My brother','The club']);
    return mc(`${STEM}${sub} enjoys ${a}, ${b}, and ___.`,c,[[`to ${base}`,'Gerund (-ing) dizisi bozuldu; “to + fiil” paralel değil.'],[base,'Gerund dizisi bozuldu; yalın fiil paralel değil.'],[`${base}ed`,'Dizi -ing biçiminde; geçmiş zaman paralel değil.']],`“${a}, ${b}” gerund (-ing) biçiminde; üçüncü öğe de aynı biçimde olmalı: “${c}”.`)}
  const [stem,right,ws]=P(NOUNL);
  return mc(STEM+stem,right,ws.map(w=>[w,'Dizinin ilk iki öğesi isim öbeği; bu seçenek cümle ya da farklı bir yapı. Paralellik bozulur.']),'Dizideki öğeler aynı dilbilgisi yapısında olmalı. İlk iki öğe isim öbeği; üçüncüsü de isim öbeği olmalı.');
});

/* ---------- r-concise ---------- */
const CON=[
 ['The scientists were surprised by the ___ of the experiment.','result',['end result','final outcome','ultimate end result']],
 ['The shop gave every customer a ___ with their purchase.','gift',['free gift','complimentary free gift','gift for free']],
 ['The committee reviewed the ___ of the town before voting.','history',['past history','historical past','prior history']],
 ['The new rule will ___ the problem.','eliminate',['completely eliminate','totally eradicate completely','entirely eliminate']],
 ['The author wrote about her ___ in the village.','plans',['future plans','plans for the future ahead','forward plans for later']],
 ['The coach asked the players to ___ the drill.','repeat',['repeat again','redo again','do over again']],
 ['The ___ of the book is clear from the first page.','purpose',['purpose and aim','main purpose and goal','overall purpose and intent']],
 ['The report is ___ and easy to read.','brief',['short in length and brief','brief and short','concise and brief in length']],
 ['Researchers hope to ___ the data by Friday.','combine',['combine together','merge together','join together']],
 ['The artist’s ___ was admired by critics.','talent',['natural born talent','innate natural talent','inborn natural talent']],
 ['The film’s ___ was predictable.','ending',['final ending','concluding end','last and final ending']]
];
g('r-concise',d=>{
  const [stem,right,ws]=P(CON);
  return mc(`Which choice most effectively completes the text with concise wording while keeping the meaning?\n\n${stem}`,right,ws.map(w=>[w,'Gereksiz tekrar ya da uzatma içeriyor; aynı anlam daha az sözcükle verilebilir.']),'En kısa seçenek aynı anlamı verir; diğerleri aynı fikri tekrar ediyor (redundancy).');
});
})();
