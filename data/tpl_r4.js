// Şablonlar: Reading & Writing ek paket 2 (kelime bağlamı, veri/kanıt, çıkarım, ana fikir, ton, yapı, sentez, cross-text).
// Tüm metinler bu proje için özgün yazıldı.
(function(){
const T=window.T;
const VOC='Which choice completes the text with the most logical and precise word or phrase?';
const VW='Cümlenin bağlamıyla uyuşmuyor.',GEN='Bu seçenek metnin söylediğiyle örtüşmüyor.';
const POOLQ=(s,d,q,pool,wr)=>T({s,d,q,p:'{e[0]}',v:{e:pool},a:'e[1]',w:[['e[2]',wr],['e[3]',wr],['e[4]',wr]],e:'{e[5]}'});

/* ---------- kelime bağlamı: ipucu türüne göre ---------- */
POOLQ('r-vocab',2,VOC,[
 ['Although the first draft was ___, the final version was clear and concise.','rambling','polished','succinct','brief','“Although” zıtlık kurar: son sürüm özlü, ilk taslak dağınık.'],
 ['Unlike her ___ brother, Lena rarely spoke at family gatherings.','talkative','quiet','shy','reserved','“Unlike” zıtlık kurar: Lena nadiren konuşuyor, kardeşi konuşkan.'],
 ['While critics found the film ___, audiences loved its charm.','tedious','delightful','engaging','brilliant','“While” zıtlık kurar: izleyiciler sevdi, eleştirmenler sıkıcı buldu.'],
 ['Far from being ___, the new manager greeted every employee warmly.','aloof','friendly','gracious','welcoming','“Far from” zıt bir özellik bekler: sıcak karşılayan biri mesafeli değildir.'],
 ['Whereas the first study was ___, the second used a carefully chosen sample.','haphazard','rigorous','meticulous','systematic','“Whereas” zıtlık: ikinci çalışma titiz, birincisi gelişigüzel.']],VW);
POOLQ('r-vocab',2,VOC,[
 ['The long drought left the reservoir nearly ___.','empty','overflowing','pristine','frozen','Kuraklığın sonucu: neredeyse boş.'],
 ['Because the instructions were so ___, even experts needed help assembling the desk.','convoluted','lucid','straightforward','concise','Uzmanlar bile zorlandıysa talimatlar karmaşıktı.'],
 ['The athlete’s ___ training schedule left her little time for anything else.','grueling','relaxed','flexible','occasional','Başka şeye zaman bırakmayan program yorucudur.'],
 ['The sudden storm made the road ___, so drivers slowed to a crawl.','treacherous','inviting','pleasant','predictable','Sürücüler yavaşladıysa yol tehlikeliydi.'],
 ['Years of constant use had left the carpet ___.','threadbare','plush','spotless','vibrant','Sürekli kullanım halıyı yıpratır.'],
 ['The company’s ___ spending drained its savings within a year.','reckless','prudent','modest','thrifty','Birikimi bir yılda tüketen harcama pervasızdır.']],VW);
POOLQ('r-vocab',2,VOC,[
 ['The museum’s collection is ___, including pottery, textiles, tools, and jewelry from many cultures.','varied','uniform','limited','narrow','Birçok kültürden farklı eserler: çeşitli.'],
 ['Many nocturnal animals, such as owls and bats, are ___ during the day.','inactive','hunting','migrating','singing','Gece aktif olanlar gündüz hareketsizdir.'],
 ['The festival offers ___ entertainment: jugglers, singers, painters, and magicians.','diverse','monotonous','scarce','solitary','Farklı gösteriler sayılıyor: çeşitli.'],
 ['Her ___ nature, always ready to help with any task, made her a favorite coworker.','obliging','selfish','distant','indifferent','Her işe yardıma hazır olmak yardımseverliktir.'],
 ['Deserts are ___ environments, receiving less than ten inches of rain a year.','arid','humid','temperate','lush','Çok az yağmur alan ortam kurak (arid).']],VW);
POOLQ('r-vocab',2,VOC,[
 ['The lawyer tried to ___ the jury that her client was innocent.','convince','deny','ignore','forget','Jüriyi ikna etmeye çalışır.'],
 ['Heavy rain can ___ the soil, carrying away the nutrients plants need.','erode','enrich','harden','color','Besinleri taşıyıp götürmek aşındırmaktır.'],
 ['The new law will ___ small businesses by lowering their taxes.','benefit','harm','confuse','ignore','Vergileri düşürmek fayda sağlar.'],
 ['Scientists ___ the sample under a microscope to identify the bacteria.','examined','ignored','sold','forgot','Bakteriyi tanımak için mikroskopla incelenir.'],
 ['The speaker’s humor helped to ___ the tension in the room.','ease','increase','ignore','record','Mizah gerginliği hafifletir.'],
 ['The council voted to ___ the old bridge, saving it from demolition.','preserve','demolish','abandon','ignore','Yıkımdan kurtarmak korumaktır.']],VW);
POOLQ('r-vocab',2,VOC,[
 ['The scientist’s ___ to detail ensured that no error went unnoticed.','attention','indifference','aversion','blindness','Hataları kaçırmamak dikkatten gelir.'],
 ['The hikers faced a serious ___ when their map was lost in the storm.','predicament','celebration','advantage','tradition','Haritayı kaybetmek zor bir durumdur.'],
 ['Her ___ for the arts began when she attended a concert at age ten.','passion','disdain','fear','indifference','Konserle başlayan ilgi tutkudur.'],
 ['The ___ of the ancient manuscript was confirmed by carbon dating.','authenticity','color','title','length','Karbon tarihlemesi gerçekliği doğrular.']],VW);
POOLQ('r-vocab',3,VOC,[
 ['The senator’s tone was ___, offering neither praise nor criticism of the proposal.','neutral','scornful','fervent','jubilant','Ne övgü ne eleştiri: tarafsız.'],
 ['Her ___ praise made the team feel truly valued.','sincere','perfunctory','grudging','mocking','Değerli hissettiren övgü içtendir.'],
 ['The detective’s ___ questioning exposed every inconsistency in the story.','relentless','casual','hesitant','careless','Her tutarsızlığı ortaya çıkaran sorgu amansızdır.'],
 ['The ___ landscape, bare and windswept, offered no shelter.','desolate','lush','crowded','verdant','Çıplak, rüzgârlı ve sığınaksız: ıssız.'],
 ['The architect’s ___ design, bold and unconventional, divided the city.','audacious','conventional','timid','ordinary','Cesur ve alışılmadık tasarım cüretkârdır.']],VW);
POOLQ('r-hard',3,VOC,[
 ['The scholar’s argument was so ___ that few readers could follow its reasoning.','abstruse','lucid','succinct','jocular','Takip edilemeyen akıl yürütme anlaşılması güçtür (abstruse).'],
 ['The mayor’s ___ remarks calmed an angry crowd.','placating','inflammatory','dismissive','cryptic','Kalabalığı yatıştıran sözler yatıştırıcıdır.'],
 ['The explorer’s ___ determination carried her across the frozen plateau.','indomitable','fleeting','feeble','wavering','Donmuş platoyu geçiren azim yılmazdır.'],
 ['Critics called the novel ___: its plot was predictable and its characters familiar.','derivative','groundbreaking','enigmatic','audacious','Öngörülebilir ve tanıdık: özgün olmayan (derivative).']],VW);
POOLQ('r-hard',3,VOC,[
 ['The treaty’s language was deliberately ___, allowing each side to read it as favorable.','ambiguous','explicit','precise','blunt','Her tarafın kendi lehine okuyabilmesi belirsizlik demektir.'],
 ['The professor’s ___ lectures, delivered without notes, captivated students.','extemporaneous','rehearsed','scripted','monotonous','Notsuz konuşma hazırlıksız (extemporaneous) olur.'],
 ['After years of ___, the old rivals finally became allies.','enmity','friendship','cooperation','loyalty','Rakipken müttefik olmak, önceki düşmanlığı gerektirir.'],
 ['The film’s ___ ending left viewers debating what had really happened.','equivocal','conclusive','predictable','tidy','Tartışmaya yol açan son belirsizdir.']],VW);
POOLQ('r-hard',4,VOC,[
 ['The committee’s report was ___, praising some proposals while sharply criticizing others.','mixed','unanimous','glowing','dismissive','Bir kısmını öven, bir kısmını eleştiren rapor karışıktır.'],
 ['Her ___ wit made even serious meetings enjoyable.','sardonic','somber','obtuse','timid','Esprili ve alaycı: sardonik.'],
 ['The ___ of the old building contrasted with the sleek towers around it.','dilapidation','grandeur','novelty','symmetry','Yeni kulelerle zıt: köhne durum.']],VW);

/* ---------- r-evid: veri ve kanıt (sayılar rastgele) ---------- */
const MO="[['January','February','March'],['April','May','June'],['July','August','September'],['October','November','December']]";
T({s:'r-evid',d:1,q:'Which choice most accurately uses data from the table to complete the statement?\n\n“The library recorded its lowest number of checkouts in ___”',
 p:'Books checked out at a library\n{mo[0]}: {a}\n{mo[1]}: {b}\n{mo[2]}: {c}',
 v:{mo:[['January','February','March'],['April','May','June'],['July','August','September'],['October','November','December']],a:'rnd(120,480)',b:'rnd(120,480)',c:'rnd(120,480)',mx:'max(a,b,c)',mn:'min(a,b,c)',md:'a+b+c-mx-mn',mxm:'mo[[a,b,c].indexOf(mx)]',mnm:'mo[[a,b,c].indexOf(mn)]'},ok:'abs(a-b)>15&&abs(b-c)>15&&abs(a-c)>15',
 a:"mnm+', with '+mn+' books.'",w:[["mxm+', with '+mx+' books.'",'En yüksek ayı vermişsin.'],["mnm+', with '+md+' books.'",'Doğru ay, yanlış değer.'],["mxm+', with '+mn+' books.'",'Doğru değer, yanlış ay.']],e:'En düşük değer {mn}, {mnm} ayına ait.'});
T({s:'r-evid',d:1,q:'Which choice most accurately uses data from the table to complete the statement?\n\n“In total, the three clubs had ___ members.”',
 p:'Club membership\nChess: {a}\nRobotics: {b}\nDrama: {c}',
 v:{a:'rnd(12,40)',b:'rnd(12,40)',c:'rnd(12,40)'},ok:'a!=b&&b!=c&&a!=c',
 a:"(a+b+c)+''",w:[["(a+b)+''",'Üçüncü kulübü eklememişsin.'],["max(a,b,c)+''",'En büyük değeri yazmışsın.'],["(a+b+c+10)+''",'Toplamı yanlış hesaplamışsın.']],e:'{a} + {b} + {c} = {=a+b+c}.'});
T({s:'r-evid',d:2,q:'Which choice most effectively uses data from the table to support the claim that {x} had more participants than {y}?',
 p:'Participants in school clubs\n{x}: {px}\n{y}: {py}\n{z}: {pz}',
 v:{x:['The Math Club','The Chess Club','The Art Club'],y:['The Drama Club','The Choir','The Debate Team'],z:['The Garden Club','The Film Club'],py:'rnd(10,30)',px:'py+rnd(6,15)',pz:'rnd(8,40)'},
 a:"x+' had '+px+' participants, '+(px-py)+' more than '+y+', which had '+py+'.'",w:[["y+' had '+py+' participants.'",'Karşılaştırma yapmıyor.'],["x+' had '+py+' participants, compared with '+px+' for '+y+'.'",'Sayıları yer değiştirmişsin.'],["z+' had '+pz+' participants.'",'İddiayla ilgisiz bir kulübü anlatıyor.']],e:'İddia bir karşılaştırma; iki sayıyı ve farkı ({=px-py}) birlikte veren cümle doğru.'});
T({s:'r-evid',d:2,q:'Which choice most accurately uses data from the table to complete the statement?\n\n“{it[1]} sales were ___ {it[0]} sales.”',
 p:'Units sold last quarter\n{it[0]}: {n}\n{it[1]}: {m}\nOther items: {o}',
 v:{it:[['Notebook','Pen'],['Poster','Sticker'],['Ticket','Souvenir']],n:'rnd(20,60)',m:'2*n',o:'rnd(15,150)'},ok:'o!=m&&o!=n',
 a:"'exactly twice'",w:[["'half of'",'İlişkiyi ters kurmuşsun.'],["'three times'",'Oranı yanlış hesaplamışsın.'],["'equal to'",'Değerler eşit değil.']],e:'{m} = 2 · {n}: iki katı.'});
T({s:'r-evid',d:3,q:'Which choice most accurately uses data from the table to complete the statement?\n\n“Enrollment rose by ___ from {y1} to {y2}.”',
 p:'School enrollment\n{y1}: {a}\n{y2}: {b}',
 v:{y1:'rnd(2012,2018)',y2:'y1+rnd(3,6)',p:[10,20,25,50],a:'20*rnd(15,40)',b:'a*(100+p)/100'},
 a:"p+' percent'",w:[["(b-a)+' percent'",'Öğrenci sayısı farkını yüzde sanmışsın.'],["(100+p)+' percent'",'Yeni değerin eskiye oranını artış sanmışsın.'],["(p+10)+' percent'",'Yüzdeyi yanlış hesaplamışsın.']],e:'Artış {=b-a}; {=b-a} ÷ {a} = {p}%.'});
T({s:'r-evid',d:2,q:'Which choice most accurately uses data from the table to complete the statement?',
 p:'Average quiz scores\nGroup A: {a}\nGroup B: {b}',
 v:{b:'rnd(60,80)',d:'rnd(5,15)',a:'b+d'},
 a:"'Group A’s average was '+d+' points higher than Group B’s.'",w:[["'Group A’s average was '+(d+5)+' points higher than Group B’s.'",'Farkı yanlış hesaplamışsın.'],["'Group B’s average was '+d+' points higher than Group A’s.'",'Hangi grubun önde olduğunu ters yazmışsın.'],["'The two groups had the same average.'",'Ortalamalar eşit değil.']],e:'{a} − {b} = {d}.'});
T({s:'r-evid',d:1,q:'Which category accounted for the largest share of the budget?',
 p:'Monthly budget (percent)\nRent: {a}%\nFood: {b}%\nTravel: {c}%\nOther: {d}%',
 v:{a:'rnd(20,40)',b:'rnd(10,30)',c:'rnd(5,20)',d:'100-a-b-c',nm:"['Rent','Food','Travel','Other']",mx:'max(a,b,c,d)',w1:'nm[[a,b,c,d].indexOf(mx)]'},ok:'d>=5&&a!=b&&a!=c&&a!=d&&b!=c&&b!=d&&c!=d',
 a:'w1',w:[["nm[([a,b,c,d].indexOf(mx)+1)%4]",'Daha küçük bir payı seçmişsin.'],["nm[([a,b,c,d].indexOf(mx)+2)%4]",'Daha küçük bir payı seçmişsin.'],["nm[([a,b,c,d].indexOf(mx)+3)%4]",'Daha küçük bir payı seçmişsin.']],e:'En büyük pay %{mx}: {w1}.'});
T({s:'r-evid',d:3,q:'Which choice most accurately uses data from the table to complete the statement?',
 p:'Annual revenue (millions of dollars)\n{y1}: Company A {a1}, Company B {b1}\n{y2}: Company A {a2}, Company B {b2}',
 v:{t:'rnd(0,1)',y1:'rnd(2012,2016)',y2:'y1+rnd(4,6)',a1:'t==0?rnd(40,60):rnd(20,38)',b1:'t==0?rnd(20,38):rnd(40,60)',a2:'t==0?rnd(20,38):rnd(40,60)',b2:'t==0?rnd(40,60):rnd(20,38)',L1:"t==0?'A':'B'",L2:"t==0?'B':'A'"},ok:'a1!=b1&&a2!=b2',
 a:"'Company '+L1+' had higher revenue in '+y1+', but Company '+L2+' had higher revenue in '+y2+'.'",w:[["'Company '+L2+' had higher revenue in '+y1+', but Company '+L1+' had higher revenue in '+y2+'.'",'Yılları ters eşleştirmişsin.'],["'Company '+L1+' had higher revenue in both years.'",'İkinci yılda önde olan değişiyor.'],["'Company '+L2+' had higher revenue in both years.'",'İlk yılda önde olan değişiyor.']],e:'{y1}: A {a1}, B {b1}. {y2}: A {a2}, B {b2}. Öndeki şirket değişiyor.'});

/* ---------- r-infer ---------- */
T({s:'r-infer',d:1,q:'Which choice most logically completes the text?',p:'Machine A produces {k} times as many parts per hour as Machine B. In one hour, Machine B produced {n} parts. Therefore, Machine A produced ___ parts in that hour.',v:{k:'2..5',n:'rnd(12,40)'},a:'k*n',w:[['n','Machine B’nin değerini yazmışsın.'],['k+n','Çarpma yerine toplamışsın.'],['n-k','Çıkarma yapmışsın.'],['fr(n,k)','Bölme yapmışsın.']],e:'{k} katı: {k} · {n} = {=k*n}.'});
POOLQ('r-infer',2,'Which choice most logically completes the text?',[
 ['All of the museum’s oil paintings were created before 1900. The painting in Room 4 is one of the museum’s oil paintings. It follows that the painting in Room 4 ___','was created before 1900.','was created after 1900.','is the museum’s oldest painting.','was painted by a famous artist.','Genel kural bütün yağlıboya tablolar için geçerli; Room 4’teki tablo bunlardan biri.'],
 ['Every member of the robotics team has completed safety training. Dana is a member of the robotics team. Therefore, Dana ___','has completed safety training.','is the team captain.','has built a robot.','has not completed safety training.','Kural tüm üyeler için geçerli; Dana üye.'],
 ['No plant in the greenhouse grows in direct sunlight. The fern is in the greenhouse. Thus, the fern ___','does not grow in direct sunlight.','grows best in sunlight.','is the only plant there.','is a rare species.','Kural serradaki hiçbir bitki için geçerli; eğrelti otu serada.'],
 ['All trains on the Blue Line stop at Central Station. The 9:15 train is on the Blue Line. It follows that the 9:15 train ___','stops at Central Station.','is the fastest train.','skips Central Station.','runs every hour.','Kural Blue Line’daki tüm trenler için geçerli.']],GEN);
POOLQ('r-infer',3,'Which choice most logically completes the text?',[
 ['Cities with more ice cream shops tend to have higher rates of sunburn. A researcher concludes that eating ice cream causes sunburn. A more likely explanation is that ___','both ice cream sales and sunburns rise when the weather is hot and sunny.','ice cream contains ingredients that damage the skin.','sunburns make ice cream taste sweeter.','people with sunburn avoid ice cream.','Üçüncü bir etken (sıcak hava) iki durumu da artırıyor; nedensellik yok.'],
 ['Students who own more books score higher on reading tests. A parent concludes that buying books will raise a child’s scores. The conclusion may be flawed because ___','families that own more books may also differ in other ways, such as time spent reading together.','reading tests are always unreliable.','students who score high never need books.','books cannot affect reading.','İlişki, tek başına kitap sayısından değil başka farklardan da gelebilir.']],GEN);

/* ---------- r-main ---------- */
T({s:'r-main',d:1,q:'According to the text, how many days a week is the library open?',p:'The {pl} Library opened in {y}. It holds about {n},000 books and is open {d} days a week.',v:{pl:['Harbor','Cedar','Hill'],y:'rnd(1950,2010)',n:'rnd(20,90)',d:'rnd(4,7)'},a:"d+' days'",w:[["(d-1)+' days'",'Metindeki sayıyı yanlış okumuşsun.'],["n+' days'",'Kitap sayısını gün sanmışsın.'],["(d+1)+' days'",'Metindeki sayıyı yanlış okumuşsun.']],e:'Metin “open {d} days a week” diyor.'});
POOLQ('r-main',2,'Which choice best states the main idea of the text?',[
 ['Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of marine species. Because so many species depend on so small an area, damage to reefs can have effects far out of proportion to their size.','Reefs are small in area but vital to marine life, so harming them has outsized effects.','Reefs cover a quarter of the ocean floor.','Marine species do not depend on reefs.','Reefs are easily repaired after damage.','Ana fikir: küçük alan, büyük önem.'],
 ['The word “robot” first appeared in a 1920 Czech play, where it described artificial workers made to labor for humans. The word came from a Czech term for forced labor. Today, robots are as likely to assist surgeons or explore planets as to perform factory work.','The meaning of “robot” has broadened since its origin in a play about artificial laborers.','Robots are used only in factories today.','The Czech language has no word for labor.','Robots were invented by the play’s author.','Ana fikir: “robot”un kullanım alanı kökeninden genişlemiş.'],
 ['Bamboo can grow almost three feet in a single day, faster than any other plant. Because it regrows quickly after cutting, it is increasingly used for flooring and furniture in place of slower-growing hardwoods.','Bamboo’s rapid growth makes it a practical alternative to slower-growing woods.','Hardwoods grow faster than bamboo.','Bamboo can only be used for flooring.','Cutting bamboo kills the plant.','Ana fikir: hızlı büyüme bambuyu pratik bir alternatif yapıyor.'],
 ['When people walk in a group, they tend to match one another’s pace without noticing. Researchers who tracked walkers on a crowded sidewalk found that pairs of friends fell into step within a few seconds, while strangers rarely did. The effect appears to depend on social connection rather than on proximity alone.','People walking with friends tend to fall into step, an effect linked to social connection.','Strangers always walk faster than friends.','Crowded sidewalks make it impossible to walk in step.','Walking in step is learned only in childhood.','Ana fikir: adım uydurma sosyal bağla ilişkili.']],GEN);
POOLQ('r-main',3,'Which choice best states the central claim of the text?',[
 ['Some argue that schools should abolish homework because it adds stress. But a blanket ban ignores evidence that short, focused assignments help students retain what they learn. The better approach is to limit homework in amount, not eliminate it.','Schools should keep homework but limit how much is assigned.','Homework should be eliminated entirely.','Homework adds no stress for students.','Short assignments are less effective than long ones.','Yazar yasaklamaya karşı, miktarı sınırlamayı öneriyor.'],
 ['Critics say electric cars merely shift pollution from tailpipes to power plants. Yet as grids add more wind and solar power, each electric car’s emissions fall over its lifetime, while a gasoline car’s stay the same. The criticism describes today’s grid, not tomorrow’s.','Electric cars’ environmental advantage is likely to grow as power grids become cleaner.','Electric cars produce no emissions of any kind.','Gasoline cars become cleaner as grids improve.','Power plants are the main source of all pollution.','Yazar eleştirinin bugünün şebekesini anlattığını, gelecekte avantajın artacağını söylüyor.'],
 ['It is often said that people use only ten percent of their brains. Brain imaging, however, shows activity throughout the brain, even during sleep, and damage to almost any region causes some loss of function. The claim persists mainly because it is encouraging, not because it is accurate.','The idea that people use only ten percent of their brains is a myth contradicted by evidence.','Brain imaging cannot detect activity during sleep.','Damage to the brain rarely affects function.','People should try to use more of their brains.','Yazar iddianın kanıtlarla çeliştiğini savunuyor.']],GEN);

/* ---------- r-tone ---------- */
POOLQ('r-tone',1,'Which choice best describes the tone of the text?',[
 ['The bakery on Maple Street opens at six each morning. By seven, there is usually a line out the door, and the smell of fresh bread drifts down the block.','Warm and appreciative.','Angry and bitter.','Fearful and anxious.','Bored and indifferent.','Sıcak, hoşlanma dolu betimleme.'],
 ['I can’t believe it. After eight months of practice, I finally landed the jump! I’m still shaking, and I can’t stop smiling.','Elated and excited.','Resigned and tired.','Skeptical and cold.','Confused and puzzled.','Coşku ve sevinç.'],
 ['The report notes that water levels dropped by two meters over the decade. It recommends further monitoring and does not attribute the decline to any single cause.','Measured and objective.','Outraged and accusatory.','Playful and joking.','Nostalgic and sentimental.','Tarafsız, temkinli anlatım.'],
 ['Nobody told her the party had been canceled. She stood on the porch, holding a gift, while the windows stayed dark.','Poignant and sympathetic.','Cheerful and festive.','Hostile and threatening.','Clinical and detached.','Yürek burkan, empatik bir sahne.']],GEN);
POOLQ('r-tone',3,'Which choice best describes the tone of the text?',[
 ['The brochure promises “an unforgettable escape.” What it delivers is a three-hour wait for a bus, a room with a view of a parking lot, and a breakfast that is, to be generous, memorable.','Wryly critical.','Enthusiastically promotional.','Neutrally descriptive.','Deeply sorrowful.','İroni: vaat edilenle gerçek arasındaki fark alaycı biçimde veriliyor.'],
 ['Professor Hale did not so much teach the course as survive it, reading his notes aloud in a voice that suggested he, too, wished to be elsewhere.','Gently mocking.','Reverent and admiring.','Alarmed and urgent.','Matter-of-fact and technical.','Hafif alaycı bir tasvir.'],
 ['When the results arrived, no one cheered. The team simply nodded, the way people do when they have waited so long for something that relief has taken the place of joy.','Quietly reflective.','Boisterous and celebratory.','Contemptuous and sharp.','Puzzled and uncertain.','Sakin, düşünceli bir rahatlama.']],GEN);

/* ---------- r-struct ---------- */
const STR=(d,pool)=>T({s:'r-struct',d,q:'{e[1]}',p:'{e[0]}',v:{e:pool},a:'e[2]',w:[['e[3]',GEN],['e[4]',GEN],['e[5]',GEN]],e:'{e[6]}'});
STR(2,[
 ['Scientists have long wondered why some deep-sea fish glow. One theory held that the light attracts prey. Another proposed that it helps fish find mates. Recent experiments suggest that, for many species, the glow serves mainly to camouflage the fish against faint light from above.','Which choice best describes the overall structure of the text?','It poses a question, presents competing explanations, and then reports newer evidence.','It lists the physical features of deep-sea fish.','It argues that one theory is obviously correct from the start.','It describes an experiment step by step.','Soru → rakip açıklamalar → yeni kanıt.'],
 ['The first bicycles had no pedals; riders pushed along with their feet. Pedals came next, attached to the front wheel. Later designs added a chain and equal-sized wheels, producing the “safety bicycle” that resembles bicycles today.','Which choice best describes the overall structure of the text?','It traces the development of an invention in chronological order.','It compares two competing inventions.','It argues for a ban on early bicycles.','It explains why bicycles are unsafe.','Kronolojik gelişim.'],
 ['Why do cats purr? Veterinarians offer several answers. Purring may soothe kittens, signal contentment, or even help cats heal, since the vibrations fall in a range linked to tissue repair. Yet cats also purr when frightened or injured, which suggests the sound serves more than one purpose.','Which choice best describes the function of the last sentence?','It complicates the explanations offered earlier by noting a situation they do not cover.','It repeats the first sentence.','It introduces an unrelated animal.','It proves that purring signals contentment.','Son cümle, önceki açıklamaların kapsamadığı bir durumu gösteriyor.']]);
STR(3,[
 ['The council’s plan had one appealing feature: it was cheap. It had a second, less appealing feature: it did not work. Reducing bus fares without adding routes simply filled the existing buses, leaving riders standing in the aisles and drivers running late.','Which choice best describes the function of the second sentence?','It introduces a flaw that undercuts the advantage mentioned in the first sentence.','It restates the advantage of the plan.','It provides background about bus routes.','It proposes an alternative plan.','İkinci cümle, ilk cümledeki avantajı boşa çıkaran bir kusur ekliyor.'],
 ['In public, the senator praised the bill. In private, according to two aides, she told colleagues it would be “a gift to lobbyists.” The contrast raises a question the senator has so far declined to answer: which statement represents her actual view?','Which choice best describes the overall structure of the text?','It presents a contradiction in a person’s statements and then poses a question about it.','It narrates the passage of a bill through committee.','It defends the senator’s consistency.','It compares two senators.','Çelişki gösterilip bir soruyla bitiyor.']]);

/* ---------- r-synth ---------- */
T({s:'r-synth',d:2,q:'The student wants to emphasize that the two places are alike. Which choice most effectively does this?',
 p:'While researching a topic, a student has taken the following notes:\n• {X} has {n} {u}.\n• {Y} has {n} {u}.\n• {X} is in {c1}.\n• {Y} is in {c2}.',
 v:{cb:[['Cedar Park','Maple Park','trees'],['North Library','South Library','books'],['Harbor High','Ridge High','students'],['Pier Market','Hill Market','vendors']],X:'cb[0]',Y:'cb[1]',u:'cb[2]',n:'rnd(40,200)',c1:['Oak Ridge','Lakeview'],c2:['Fairhaven','Brookside']},
 a:"'Both '+X+' and '+Y+' have '+n+' '+u+'.'",w:[["X+' is in '+c1+', and '+Y+' is in '+c2+'.'",'Farkı anlatıyor; benzerlik vurgulanmıyor.'],["Y+' has '+n+' '+u+'.'",'Yalnızca bir yeri anlatıyor.'],["'The two places are in different cities.'",'Farkı anlatıyor; benzerlik vurgulanmıyor.']],e:'Benzerlik: ikisinde de {n} {u} var.'});
POOLQ('r-synth',3,'The student wants to explain a consequence. Which choice most effectively does this?',[
 ['While researching a topic, a student has taken the following notes:\n• Bees pollinate many fruit and vegetable crops.\n• In some regions, bee populations have fallen sharply.\n• Farmers in those regions now hire workers to pollinate flowers by hand.\n• Hand pollination is slow and expensive.','Because bee populations have fallen in some regions, farmers there must pay workers to pollinate crops by hand, a slow and expensive process.','Bees pollinate many fruit and vegetable crops.','Hand pollination is slow and expensive.','Some regions have fewer bees.','Sonuç isteniyor: neden ve sonucu birlikte anlatan cümle.'],
 ['While researching a topic, a student has taken the following notes:\n• Sea otters eat sea urchins.\n• Sea urchins eat kelp.\n• Where otters were hunted nearly to extinction, urchin numbers exploded.\n• Kelp forests in those areas were devoured.','When sea otters were nearly hunted out, the sea urchins they eat multiplied and devoured the kelp forests.','Sea otters eat sea urchins.','Sea urchins eat kelp.','Kelp forests are underwater habitats.','Sonuç zinciri: su samurları → denizkestaneleri → kelp ormanları.']],GEN);

/* ---------- r-cross ---------- */
const CRS=(pool)=>T({s:'r-cross',d:3,q:'{e[1]}',p:'{e[0]}',v:{e:pool},a:'e[2]',w:[['e[3]',GEN],['e[4]',GEN],['e[5]',GEN]],e:'{e[6]}'});
CRS([
 ['Text 1\nSome economists argue that raising the minimum wage always costs jobs, since employers hire fewer workers when labor becomes more expensive.\n\nText 2\nA study of neighboring counties found that employment in fast-food restaurants did not fall after one county raised its minimum wage, though prices rose slightly.','Based on the texts, how would the authors of Text 2 most likely respond to the claim in Text 1?','By offering evidence that the claim does not always hold.','By agreeing that wages and jobs always move in opposite directions.','By arguing that prices never change when wages rise.','By recommending that all minimum wages be abolished.','Text 2, “her zaman” iddiasına karşı örnek veriyor.'],
 ['Text 1\nThe author contends that reading on paper is superior because readers recall more of what they read.\n\nText 2\nA review of studies notes that paper readers did recall more in some experiments, but the gap shrank when participants were experienced with screens and read at their own pace.','Which choice best describes the relationship between the texts?','Text 2 qualifies the claim in Text 1 by identifying conditions under which the difference shrinks.','Text 2 confirms Text 1 without reservation.','Text 2 argues that no one reads on paper.','Text 2 changes the topic to typing speed.','Text 2 iddiayı koşullara bağlayarak sınırlıyor.']]);
})();
