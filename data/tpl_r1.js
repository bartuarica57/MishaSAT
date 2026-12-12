// Şablonlar: Reading & Writing, gramer ve noktalama kalıpları (özne-fiil, zaman, zamir, noktalama, cümle sınırı, paralellik, sadelik, geçişler).
(function(){
const T=window.T,PL=window.TPOOL;
const STD='Which choice completes the text so that it conforms to the conventions of Standard English?\n\n';
const TR='Which choice completes the text with the most logical transition?\n\n';
const WHY_PUNC='Bu noktalama, cümlenin yapısına uymuyor.';

/* ---------- havuzlar ---------- */
PL.sv=[
 ['is','are','were','being',['now on display in the main hall.','available to the public.','listed on the museum’s website.']],
 ['has','have','having','to have',['been reviewed by the committee.','attracted a lot of attention.','improved over the years.']],
 ['seems','seem','seeming','to seem',['larger than expected.','popular with local visitors.','unusual for this region.']],
 ['remains','remain','remaining','to remain',['open to the public.','unchanged since 2010.','popular among tourists.']]
];
PL.headsg=[['collection','paintings'],['stack','books'],['group','students'],['series','lectures'],['list','names'],['box','pencils'],['set','tools'],['row','houses'],['bundle','letters'],['cluster','stars']];
PL.headpl=[['students','class'],['books','library'],['windows','old house'],['posters','exhibit'],['members','committee'],['photographs','album'],['engineers','project team'],['volunteers','shelter']];
PL.svp=[
 ['is','are','were','being',['ready to begin.','scheduled to speak at noon.','available after class.']],
 ['has','have','having','to have',['arrived early.','reviewed the plan.','agreed to help.']],
 ['seems','seem','seeming','to seem',['confident about the plan.','eager to start.','pleased with the results.']],
 ['remains','remain','remaining','to remain',['hopeful about the season.','committed to the project.','available for questions.']]
];
PL.persons=['students','volunteers','engineers','players','teachers'];
PL.place2=['main hall','east wing','school library','lobby','town hall'];
PL.plnoun=['paintings','students','volunteers','books','engineers','reports'];
PL.sgrole=['director','coach','teacher','mayor','captain','principal'];
PL.sgnoun=['report','plan','proposal','schedule','invitation'];
PL.verb=[
 ['complete','completes','completed','completed','the renovation'],['publish','publishes','published','published','its findings'],
 ['write','writes','wrote','written','a detailed report'],['build','builds','built','built','a new research station'],
 ['discover','discovers','discovered','discovered','an unknown species'],['launch','launches','launched','launched','a recycling program'],
 ['release','releases','released','released','its annual data'],['collect','collects','collected','collected','samples from the river'],
 ['design','designs','designed','designed','a more efficient engine'],['record','records','recorded','recorded','the migration patterns']
];
PL.subj=[['the research team',false],['the researchers',true],['the museum',false],['local volunteers',true],['the company',false],['the students',true]];
PL.cond=[['finish','finished','the design'],['approve','approved','the budget'],['test','tested','the system'],['review','reviewed','the contract'],['submit','submitted','the report']];
PL.workers=['engineers','students','volunteers','apprentices','mechanics'];
PL.authpair=[['author','novel'],['architect','design'],['chef','recipe'],['composer','symphony'],['director','film']];
PL.intro=['In 2019','Last spring','After the meeting','During the summer','Despite the rain','By noon'];
PL.clause=[
 ['The Eiffel Tower','which was completed in 1889','attracts millions of visitors each year.'],
 ['The Pacific Ocean','which covers about a third of Earth’s surface','is the largest ocean on the planet.'],
 ['Mount Kilimanjaro','which is located in Tanzania','is the highest peak in Africa.'],
 ['The Nile','which flows north into the Mediterranean','is one of the longest rivers in the world.'],
 ['The Sahara','which stretches across North Africa','is the largest hot desert on Earth.'],
 ['The Great Barrier Reef','which lies off the coast of Australia','supports thousands of marine species.']
];
PL.essential=[
 ['Students','who finish the survey','will receive a gift card.'],['Employees','who complete the training','may apply for the new position.'],
 ['Visitors','who arrive before noon','receive free parking.'],['Runners','who qualify in the first round','advance to the final.'],
 ['Applicants','who submit the form late','will not be considered.']
];
PL.irr=[['children','childrens','childrens’','children’'],['women','womens','womens’','women’'],['men','mens','mens’','men’'],['people','peoples','peoples’','people’']];
PL.lists=[
 ['The kit includes three items','a map, a compass, and a flashlight.'],['The recipe calls for four ingredients','flour, butter, sugar, and eggs.'],
 ['The club offers three activities','hiking, climbing, and kayaking.'],['The museum has two main galleries','the Modern Wing and the Old Masters Hall.'],
 ['The team needs two things','more practice and better equipment.']
];
PL.verbobj=[
 ['The kit includes','a map, a compass, and a flashlight.'],['The recipe calls for','flour, butter, sugar, and eggs.'],
 ['Our trip will take us to','Lisbon, Madrid, and Rome.'],['The committee consists of','three teachers, two parents, and a student.']
];

/* ---------- r-sv: özne-fiil uyumu ---------- */
const SVW=(sg)=>[['vb[1]',''],['vb[2]',''],['vb[3]','']];
T({s:'r-sv',d:1,q:STD+'The {hs[0]} of {hs[1]} in the {pl} ___ {pr}',v:{hs:'$headsg',pl:'$place2',vb:'$sv',pr:'pick(vb[4])'},a:'vb[0]',w:[['vb[1]','Özne “{hs[0]}” tekildir; “of {hs[1]}” yalnızca ek bilgidir. Çoğul fiil uymaz.'],['vb[2]','Zaman ve uyum bozulmuş; özne tekil.'],['vb[3]','Bu biçim cümlede çekimli fiil yerine geçemez.']],e:'Özne “the {hs[0]}” tekil. Araya giren “of {hs[1]}” ifadesi özneyi çoğul yapmaz. Tekil özne tekil fiil alır: “{vb[0]}”.'});
T({s:'r-sv',d:1,q:STD+'The {hp[0]} of the {hp[1]} ___ {pr}',v:{hp:'$headpl',vb:'$sv',pr:'pick(vb[4])'},a:'vb[1]',w:[['vb[0]','Özne “{hp[0]}” çoğuldur; tekil fiil uymaz.'],['vb[2]','Zaman ve uyum bozulmuş.'],['vb[3]','Bu biçim cümlede çekimli fiil yerine geçemez.']],e:'Özne “the {hp[0]}” çoğul. “Of the {hp[1]}” yalnızca ek bilgi. Çoğul özne çoğul fiil alır: “{vb[1]}”.'});
T({s:'r-sv',d:2,q:STD+'Each of the {pn} ___ {pr}',v:{pn:'$persons',vb:'$svp',pr:'pick(vb[4])'},a:'vb[0]',w:[['vb[1]','“Each” tekil bir zamirdir; sonraki çoğul isim özneyi çoğul yapmaz.'],['vb[2]','Zaman ve uyum bozulmuş.'],['vb[3]','Bu biçim cümlede çekimli fiil yerine geçemez.']],e:'“Each” tekil bir özne. “Of the {pn}” araya giren ifade. Tekil fiil: “{vb[0]}”.'});
T({s:'r-sv',d:2,q:STD+'The {r}, along with {n1} and {n2}, ___ {pr}',v:{r:'$sgrole',n1:'$name',n2:'$name2',vb:'$svp',pr:'pick(vb[4])'},a:'vb[0]',w:[['vb[1]','“Along with” özneyi çoğul yapmaz; asıl özne “{r}” tekildir.'],['vb[2]','Zaman ve uyum bozulmuş.'],['vb[3]','Bu biçim cümlede çekimli fiil yerine geçemez.']],e:'“Along with …” virgüllerle ayrılmış ek bilgidir. Asıl özne “the {r}” tekil: “{vb[0]}”.'});
T({s:'r-sv',d:3,q:STD+'There ___ currently {k} {pn} on the waiting list.',v:{k:'3..9',pn:'$plnoun'},a:"'are'",w:[["'is'",'Özne fiilden sonra gelen “{pn}” (çoğul); tekil fiil uymaz.'],["'has been'",'Özne çoğul; “has been” tekil.'],["'was'",'“Currently” şimdiki zamanı belirtir; ayrıca özne çoğul.']],e:'“There” özne değildir. Gerçek özne fiilden sonra gelen “{k} {pn}” (çoğul): “are”.'});
T({s:'r-sv',d:3,q:STD+'Neither the {r} nor the {pn} ___ {pr}',v:{r:'$sgrole',pn:'$persons',vb:'$svp',pr:'pick(vb[4])'},a:'vb[1]',w:[['vb[0]','“Neither … nor” yapısında fiil, kendisine en yakın özneye uyar: “{pn}” çoğul.'],['vb[2]','Zaman ve uyum bozulmuş.'],['vb[3]','Bu biçim cümlede çekimli fiil yerine geçemez.']],e:'“Neither … nor” yapısında fiil en yakın özneye uyar. En yakın özne “{pn}” çoğul: “{vb[1]}”.'});

/* ---------- r-tense: fiil zamanı ---------- */
T({s:'r-tense',d:2,q:STD+'By {yr}, {sb[0]} ___ {vb[4]}.',v:{yr:'2028..2045',sb:'$subj',vb:'$verb'},a:"'will have '+vb[3]",w:[["(sb[1]?'have ':'has ')+vb[3]",'“By {yr}” gelecekteki bir tarihtir; present perfect uymaz.'],["'had '+vb[3]",'Past perfect geçmişi anlatır; “by {yr}” gelecek.'],["'will '+vb[0]",'“By + gelecek tarih” bitmişliği vurgular: future perfect gerekir.']],e:'“By {yr}” gelecekte bir noktaya kadar tamamlanmayı belirtir: will have + V3 → “will have {vb[3]}”.'});
T({s:'r-tense',d:1,q:STD+'In {yr}, {sb[0]} ___ {vb[4]}.',v:{yr:'1988..2015',sb:'$subj',vb:'$verb'},a:'vb[2]',w:[["(sb[1]?'have ':'has ')+vb[3]",'“In {yr}” bitmiş, belirli bir zamandır; present perfect kullanılmaz.'],["'will '+vb[0]",'“In {yr}” geçmiş; gelecek zaman uyuşmaz.'],["sb[1]?vb[0]:vb[1]",'Zaman ifadesi geçmiş; simple present uyuşmaz.']],e:'“In {yr}” bitmiş ve belirli bir geçmiş zaman: simple past → “{vb[2]}”.'});
T({s:'r-tense',d:3,q:STD+'If the engineers ___ {cd[2]} earlier, the launch would have gone smoothly.',v:{cd:'$cond'},a:"'had '+cd[1]",w:[['cd[1]','Üçüncü tip koşulda (would have + V3) if cümleciği past perfect alır.'],["'would '+cd[0]",'If cümleciğinde “would” kullanılmaz.'],["'have '+cd[1]",'If cümleciği “had + V3” olmalı.']],e:'“Would have gone” sonucu, geçmişte gerçekleşmemiş koşulu gösterir. If cümleciği past perfect olur: “had {cd[1]}”.'});

/* ---------- r-pron: zamirler ---------- */
T({s:'r-pron',d:1,q:STD+'The prize was shared by {n} and ___.',v:{n:'$name'},a:"'me'",w:[["'I'",'“By” edatından sonra nesne hali gerekir; “I” özne halidir.'],["'myself'",'Dönüşlü zamir yalnızca özneye geri dönen eylemlerde kullanılır.'],["'mine'",'“Mine” sahiplik bildirir; burada kişinin kendisi gerekir.']],e:'“By” bir edattır, ardından nesne hali gelir: “by {n} and me”. İpucu: “by me” de doğru olur, “by I” olmaz.'});
T({s:'r-pron',d:2,q:STD+'The {w} built the prototype by ___.',v:{w:'$workers'},a:"'themselves'",w:[["'them'",'Eylemi yapan ile nesne aynı kişiler; dönüşlü zamir gerekir.'],["'theirs'",'“Theirs” sahiplik bildirir.'],["'they'",'“By” edatından sonra özne zamiri kullanılmaz.']],e:'Eylemi yapanlar ve eylemin nesnesi aynı kişiler: dönüşlü zamir “themselves”.'});
T({s:'r-pron',d:2,q:STD+'The {ap[0]} ___ {ap[1]} was praised by critics has won several awards.',v:{ap:'$authpair'},a:"'whose'",w:[["'who’s'",'“Who’s” = “who is / who has”; burada sahiplik gerekiyor.'],["'who'",'“Who” özne halidir; burada “{ap[1]}” sahibi belirtiliyor.'],["'whom'",'“Whom” nesne halidir; sahiplik bildirmez.']],e:'“The {ap[0]}’s {ap[1]}” anlamı gerekiyor: sahiplik zamiri “whose”. “Who’s” ise “who is”.'});

/* ---------- r-punc1: virgül ve kesme işareti ---------- */
T({s:'r-punc1',d:1,q:STD+'{ph} ___ the library moved to a new building.',v:{ph:'$intro'},a:"','",w:[["';'",'Noktalı virgül iki bağımsız cümleyi ayırır; baştaki ifade cümle değil.'],["':'",'İki nokta bu yapıda kullanılmaz.'],["'(noktalama yok)'",'Giriş ifadesinden sonra virgül gerekir.']],e:'Cümleyi bir giriş ifadesiyle (“{ph}”) başlatınca ifadeden sonra virgül konur.'});
T({s:'r-punc1',d:2,q:STD+'{pr[0]} ___ {pr[2]}',v:{pr:'$clause'},a:"', '+pr[1]+','",w:[["pr[1]+','",'Ara cümleciğin başında da virgül gerekir.'],["', '+pr[1]",'Ara cümleciğin sonunda da virgül gerekir.'],["pr[1]",'Ek bilgi veren (gerekli olmayan) cümlecik iki virgül arasına alınır.']],e:'“{pr[1]}” cümleye yalnızca ek bilgi katıyor (özne zaten belli). Böyle cümlecikler iki virgülle ayrılır.'});
T({s:'r-punc1',d:2,q:STD+'{e[0]} ___ {e[2]}',v:{e:'$essential'},a:"e[1]",w:[["', '+e[1]+','",'Cümlecik özneyi tanımlıyor (hangi öğrenciler?); virgül konmaz.'],["', '+e[1]",'Cümlecik özneyi tanımlıyor; virgül konmaz.'],["e[1]+','",'Özne ile cümlecik arasında virgül konmaz.']],e:'“{e[1]}” özneyi sınırlayan, gerekli bir cümlecik. Böyle cümleciklerde virgül kullanılmaz.'});
T({s:'r-punc1',d:3,q:STD+'The ___ shoes were lined up by the door.',v:{ir:'$irr'},a:"ir[0]+'’s'",w:[['ir[1]','Sahiplik için kesme işareti gerekir.'],['ir[2]','Düzensiz çoğulda (“{ir[0]}”) sahiplik “’s” ile yapılır; “s’” biçimi çoğul -s alan isimler içindir.'],['ir[3]','Düzensiz çoğul “{ir[0]}” zaten çoğul; sahiplik için “’s” eklenir.']],e:'“{ir[0]}” düzensiz çoğuldur ve -s ile bitmez. Sahiplik: “{ir[0]}’s”.'});

/* ---------- r-punc2: cümle sınırları ve iki nokta ---------- */
T({s:'r-punc2',d:2,q:STD+'{l[0]} ___ {l[1]}',v:{l:'$lists'},a:"':'",w:[["';'",'Noktalı virgülden sonra bağımsız cümle gerekir; liste değil.'],["','",'Virgül, bağımsız cümleden sonra listeyi ayırmak için yeterli değil.'],["'(noktalama yok)'",'Bağımsız cümleden sonra listeyi tanıtmak için iki nokta gerekir.']],e:'Tam bir cümleden (“{l[0]}”) sonra liste geliyor. Listeyi tanıtmak için iki nokta (:) kullanılır.'});
T({s:'r-punc2',d:3,q:STD+'{v[0]} ___ {v[1]}',v:{v:'$verbobj'},a:"'(noktalama yok)'",w:[["':'",'Fiilden hemen sonra iki nokta konmaz; cümle henüz tamamlanmadı.'],["';'",'Fiilden sonra noktalı virgül konmaz.'],["','",'Fiil ile nesnesi arasına virgül konmaz.']],e:'“{v[0]}” fiili nesnesini bekliyor; cümle tamamlanmadan iki nokta konmaz. Noktalama gerekmez.'});

/* ---------- r-trans: geçişler ---------- */
const CON=[['Many early cameras required subjects to hold still for several minutes.','modern smartphone cameras capture an image in a fraction of a second.'],['Cities often have excellent public transportation.','rural areas may have no bus service at all.'],['The first prototype was heavy and expensive.','the latest model is light and affordable.'],['Hand-written letters once took weeks to arrive.','email arrives in seconds.'],['Most plants need sunlight to grow.','some fungi thrive in complete darkness.']];
const CAU=[['The river flooded after three days of heavy rain.','the town closed the bridge until repairs could be made.'],['The bakery doubled its prices last month.','many regular customers stopped coming.'],['The team practiced every morning for a year.','it finally won the regional championship.'],['The software update fixed several security flaws.','the company reported far fewer data breaches.'],['Bees pollinate a large share of the crops people eat.','a decline in bee populations threatens food supplies.']];
const EXA=[['Many animals have adapted to extreme cold.','the Arctic fox grows a thicker coat each winter.'],['Some words in English come from other languages.','“piano” comes from Italian.'],['Regular exercise has many benefits.','it can improve sleep and lower stress.'],['Several cities have banned plastic bags.','Seattle introduced its ban in 2012.'],['Renewable energy can come from many sources.','wind turbines now power thousands of homes.']];
const ADD=[['The new library offers free internet access.','it provides quiet rooms for studying.'],['The festival features local musicians.','it includes a market with handmade crafts.'],['The app tracks daily steps.','it records sleep and heart rate.'],['The course teaches basic statistics.','it introduces students to data visualization.'],['The park has miles of walking trails.','it has a large playground for children.']];
PL.con=CON;PL.cau=CAU;PL.exa=EXA;PL.add=ADD;
const OW="['However,','Therefore,','For example,','In addition,','As a result,','In contrast,','Similarly,','Meanwhile,']";
T({s:'r-trans',d:1,q:TR+'{p[0]} ___ {p[1]}',v:{p:'$con',r:"pick(['By contrast,','In contrast,','However,'])"},a:'r',w:[["'For example,'",'Zıtlık var; örnek verilmiyor.'],["'As a result,'",'İkinci cümle birincinin sonucu değil, zıttı.'],["'Similarly,'",'İki cümle birbirine benzemiyor, zıt.'],["'In addition,'",'İkinci cümle ek bilgi değil, karşıtlık.']],e:'İki cümle birbirine zıt durumları anlatıyor. Zıtlık bağlacı gerekir: “{r}”.'});
T({s:'r-trans',d:1,q:TR+'{p[0]} ___ {p[1]}',v:{p:'$cau',r:"pick(['As a result,','Consequently,','Therefore,'])"},a:'r',w:[["'However,'",'İkinci cümle birincinin zıttı değil, sonucu.'],["'For example,'",'İkinci cümle örnek değil, sonuç.'],["'Similarly,'",'Benzerlik değil, neden-sonuç ilişkisi var.'],["'Meanwhile,'",'Eş zamanlılık değil, sonuç ilişkisi var.']],e:'İkinci cümle birincinin sonucu. Neden-sonuç bağlacı gerekir: “{r}”.'});
T({s:'r-trans',d:2,q:TR+'{p[0]} ___ {p[1]}',v:{p:'$exa',r:"pick(['For example,','For instance,'])"},a:'r',w:[["'However,'",'Zıtlık yok; ikinci cümle bir örnek.'],["'Therefore,'",'Sonuç ilişkisi yok; örnek veriliyor.'],["'In contrast,'",'Zıtlık yok.'],["'Meanwhile,'",'Eş zamanlılık değil, örnekleme var.']],e:'İkinci cümle birinci cümledeki genel ifadenin bir örneği. Örnek bağlacı: “{r}”.'});
T({s:'r-trans',d:2,q:TR+'{p[0]} ___ {p[1]}',v:{p:'$add',r:"pick(['In addition,','Moreover,','Furthermore,'])"},a:'r',w:[["'However,'",'Zıtlık yok; ikinci cümle ek bilgi veriyor.'],["'For example,'",'İkinci cümle bir örnek değil, ek bilgi.'],["'In contrast,'",'Zıtlık yok.'],["'Nevertheless,'",'Ödün ya da karşıtlık yok.']],e:'İkinci cümle birinciye yeni bir bilgi ekliyor. Ekleme bağlacı: “{r}”.'});

/* ---------- r-parallel: paralellik ve sıfat-fiil grupları ---------- */
PL.par=[
 ['The program not only teaches coding but also ___.','builds teamwork',['it builds teamwork','building teamwork','teamwork is built']],
 ['Maya is both a talented painter and ___.','a skilled sculptor',['she sculpts skillfully','sculpting skillfully','sculpts']],
 ['The mayor promised to lower taxes, to repair roads, and ___.','to expand parks',['expanding parks','that parks would be expanded','she will expand parks']],
 ['The tutor was patient, knowledgeable, and ___.','encouraging',['she encouraged students','was encouraging students','an encourager of students']],
 ['Applicants must submit a résumé, write an essay, and ___.','attend an interview',['an interview is required','attending an interview','they should go for an interview']],
 ['The garden is valued for its beauty, its history, and its ___.','educational programs',['it educates visitors','educating visitors','how it educates visitors']],
 ['Either the museum will extend its hours or it will ___.','add weekend tours',['adding weekend tours','weekend tours will be added','to add weekend tours']],
 ['Rather than waiting for the report, the team decided to start the project and ___.','review the data later',['reviewing the data later','the data would be reviewed later','having reviewed the data later']]
];
PL.dang=[
 ['Exhausted after the long hike,','the campers fell asleep within minutes.',['the tents were pitched in the dark.','a quick dinner seemed like enough.','sleep came easily.']],
 ['Having reviewed the budget,','the committee approved the proposal.',['the proposal was approved quickly.','approval of the proposal followed.','the budget seemed reasonable.']],
 ['To qualify for the final round,','contestants must score at least 80 points.',['at least 80 points must be scored.','a score of 80 is required.','80 points is the minimum.']],
 ['After finishing the experiment,','the students cleaned their equipment.',['the equipment was cleaned by the students.','cleaning the equipment was required.','the cleanup took twenty minutes.']],
 ['Looking out the window,','Lena saw the first snow of the season.',['the first snow of the season appeared.','snow was falling heavily.','it was the first snow of the season.']],
 ['Written in 1925,','the novel remains popular today.',['critics still praise the novel today.','readers still love it.','its popularity has not faded.']]
];
T({s:'r-parallel',d:2,q:STD+'{e[0]}',v:{e:'$par'},a:'e[1]',w:[['e[2][0]','Dizideki öğelerle aynı dilbilgisi yapısında değil (paralellik bozulmuş).'],['e[2][1]','Dizideki öğelerle aynı dilbilgisi yapısında değil (paralellik bozulmuş).'],['e[2][2]','Dizideki öğelerle aynı dilbilgisi yapısında değil (paralellik bozulmuş).']],e:'Sıralanan öğeler aynı yapıda olmalı. Doğru seçenek önceki öğelerle paralel: “{e[1]}”.'});
T({s:'r-parallel',d:3,q:STD+'{e[0]} ___',v:{e:'$dang'},a:'e[1]',w:[['e[2][0]','Giriş ifadesinin öznesi yanlış: ifade eylemi yapan kişiyi hemen sonra bekler (dangling modifier).'],['e[2][1]','Giriş ifadesinin öznesi yanlış (dangling modifier).'],['e[2][2]','Giriş ifadesinin öznesi yanlış (dangling modifier).']],e:'“{e[0]}” ifadesinin eylemini yapan özne hemen virgülden sonra gelmeli. Doğru seçenek bu şartı sağlıyor.'});

/* ---------- r-concise: sadelik ---------- */
PL.con2=[
 ['The manager arrived late ___ traffic was heavy.','because',['due to the fact that','owing to the fact that','for the reason that']],
 ['___ the weather improves, the festival will resume.','If',['In the event that','In the case that','Under the circumstances that']],
 ['The study was conducted ___ five years.','over',['during the period of','throughout the duration of','across the span of time of']],
 ['The library will remain closed ___ Monday.','until',['up until the point in time of','up to and until','through to the time of']],
 ['The results were ___ the researchers expected.','what',['exactly what precisely','just what exactly','precisely and exactly what']],
 ['The new bridge will ___ the commute for thousands of drivers.','shorten',['make shorter','bring about a reduction in the length of','cause the shortening of']],
 ['The senator ___ the proposal at the meeting.','opposed',['was in opposition to','took a position against','expressed opposition against']],
 ['Several students ___ the lab each afternoon.','visit',['pay a visit to','make visits to','go and visit with']]
];
T({s:'r-concise',d:2,q:'Which choice most effectively completes the text with concise wording while keeping the meaning?\n\n{e[0]}',v:{e:'$con2'},a:'e[1]',w:[['e[2][0]','Aynı anlam daha az sözcükle verilebilir; gereksiz uzatma var.'],['e[2][1]','Aynı anlam daha az sözcükle verilebilir; gereksiz uzatma var.'],['e[2][2]','Aynı anlam daha az sözcükle verilebilir; gereksiz uzatma var.']],e:'En kısa seçenek aynı anlamı verir: “{e[1]}”. Diğerleri aynı fikri uzatıyor.'});
})();
