// Beceri ağacı. sec: M = Math, RW = Reading & Writing. stage: 1 Temel, 2 Çekirdek, 3 İleri, 4 Zirve
(function(){
const K=(id,sec,stage,name,tr,learn)=>({id,sec,stage,name,tr,learn});
window.STAGES=['Temel','Çekirdek','İleri','Zirve'];
window.SKILLS=[
/* ============ STAGE 1 ============ */
K('m-arith','M',1,'Order of Operations','İşlem Sırası',{
 goal:'Evaluate expressions in the correct order.',
 body:['Work in this order: parentheses, exponents, multiplication and division (left to right), then addition and subtraction (left to right).','A minus sign in front of a parenthesis flips every sign inside it.'],
 ex:{q:'Evaluate 3 + 4 · (6 − 2)².',steps:['Parentheses: 6 − 2 = 4.','Exponent: 4² = 16.','Multiply: 4 · 16 = 64.','Add: 3 + 64 = 67.']},
 tr:'Önce parantez, sonra üs, sonra çarpma/bölme, en son toplama/çıkarma. Çarpma toplamadan önce yapılır.'}),
K('m-frac','M',1,'Fractions & Decimals','Kesirler ve Ondalıklar',{
 goal:'Add, multiply and compare fractions without a calculator.',
 body:['To add fractions, first make the denominators equal. To multiply, multiply tops and bottoms.','To divide by a fraction, multiply by its reciprocal.'],
 ex:{q:'Compute 2/3 + 3/4.',steps:['Common denominator: 12.','2/3 = 8/12 and 3/4 = 9/12.','Add: 17/12.']},
 tr:'Toplarken paydaları eşitle. Bölerken ikinci kesri ters çevirip çarp.'}),
K('m-ratio','M',1,'Ratios & Rates','Oran ve Hız',{
 goal:'Use proportions to solve rate problems.',
 body:['A ratio compares two quantities. If a : b = c : d, then a · d = b · c (cross-multiplication).','Rates have units: miles per hour, dollars per item. Keep the units next to the numbers.'],
 ex:{q:'A car travels 150 miles in 3 hours. How far does it go in 5 hours at the same rate?',steps:['Rate = 150 / 3 = 50 miles per hour.','Distance = 50 · 5 = 250 miles.']},
 tr:'Birim oran bul (örneğin saatte kaç mil), sonra istenen miktarla çarp.'}),
K('m-lin1','M',1,'Linear Equations in One Variable','Tek Bilinmeyenli Denklem',{
 goal:'Isolate the variable by undoing operations.',
 body:['Do the same thing to both sides. Undo addition and subtraction first, then multiplication and division.','Always check your answer by substituting it back into the equation.'],
 ex:{q:'Solve 3x + 7 = 25.',steps:['Subtract 7: 3x = 18.','Divide by 3: x = 6.','Check: 3 · 6 + 7 = 25.']},
 tr:'Her işlemin tersini iki tarafa da uygula, sonunda cevabı denklemde dene.'}),
K('r-sv','RW',1,'Subject-Verb Agreement','Özne-Fiil Uyumu',{
 goal:'Make the verb agree with the real subject.',
 body:['Find the true subject. Phrases between commas or starting with "of", "along with", "as well as" do not change it.','Each, every, either, neither and one are singular. With "neither ... nor", the verb agrees with the nearer subject.'],
 ex:{q:'The box of old letters ___ in the attic.',steps:['The subject is "box" (singular), not "letters".','Singular subject takes "is".']},
 tr:'Özneyi bul, araya giren öbekleri çiz. Each/every/one tekildir.'}),
K('r-tense','RW',1,'Verb Tense','Fiil Zamanı',{
 goal:'Choose the tense that fits the time clues.',
 body:['Look for time words: yesterday, last year, in 1998 (past); by next week (future); since 2010 (present perfect).','Keep tenses consistent unless the time really changes.'],
 ex:{q:'By the time we arrived, the movie ___.',steps:['"By the time we arrived" sets a past moment.','Something finished before it: past perfect "had started".']},
 tr:'Zaman zarflarına bak. "since" ile present perfect, "yesterday" ile simple past gelir.'}),
K('r-pron','RW',1,'Pronouns','Zamirler',{
 goal:'Pick the pronoun that matches its noun in number and role.',
 body:['A pronoun must match the noun it replaces in number: singular noun, "it"; plural noun, "they".','Use "who" for people doing an action, "whom" for people receiving it. Its (no apostrophe) shows possession; it\'s means "it is".'],
 ex:{q:'The company announced ___ new policy.',steps:['"Company" is singular.','Possessive for a singular thing: "its".']},
 tr:'Zamir, yerine geçtiği ismin sayısına uyar. its = onun, it\'s = it is.'}),
K('r-punc1','RW',1,'Commas & Apostrophes','Virgül ve Kesme İşareti',{
 goal:'Use commas and apostrophes correctly.',
 body:['Set off extra information with a pair of commas. If you can remove it and the sentence still works, use commas.','Apostrophe shows possession (the dog\'s bone) or contraction (don\'t). Never use it for a simple plural.'],
 ex:{q:'My brother who lives in Ankara is a doctor.',steps:['If the clause is extra info, add commas: "My brother, who lives in Ankara, is a doctor."','Both commas are needed, never just one.']},
 tr:'Çıkarınca cümle bozulmayan bilgi iki virgül arasına girer. Çoğul için kesme işareti kullanma.'}),
/* ============ STAGE 2 ============ */
K('m-lin2','M',2,'Lines & Slope','Doğrular ve Eğim',{
 goal:'Work with slope, intercepts and the equation of a line.',
 body:['Slope m = (y₂ − y₁) / (x₂ − x₁). Slope-intercept form: y = mx + b, where b is the y-intercept.','To find where a line crosses the x-axis, set y = 0. Parallel lines have equal slopes.'],
 ex:{q:'Find the slope through (1, 2) and (3, 8).',steps:['Rise: 8 − 2 = 6.','Run: 3 − 1 = 2.','Slope = 6/2 = 3.']},
 tr:'Eğim = y farkı / x farkı. x eksenini keserken y = 0 yaz.'}),
K('m-sys','M',2,'Systems of Equations','Denklem Sistemleri',{
 goal:'Solve two equations with two unknowns.',
 body:['Elimination: add or subtract the equations so one variable disappears. Substitution: solve one equation for a variable and plug it in.','Desmos shortcut: graph both lines and tap the intersection.'],
 ex:{q:'x + y = 10 and x − y = 2. Find x.',steps:['Add the equations: 2x = 12.','x = 6.','Then y = 4.']},
 tr:'Katsayılar zıt işaretliyse topla. Desmos\'ta iki doğruyu çizip kesişimine tıklayabilirsin.'}),
K('m-ineq','M',2,'Linear Inequalities','Eşitsizlikler',{
 goal:'Solve and interpret inequalities.',
 body:['Solve like an equation, but flip the inequality sign when you multiply or divide by a negative number.','"At least" means ≥, "at most" means ≤, "more than" means >.'],
 ex:{q:'Solve −2x + 5 > 11.',steps:['Subtract 5: −2x > 6.','Divide by −2 and flip: x < −3.']},
 tr:'Negatif sayıyla çarparken ya da bölerken işareti çevir.'}),
K('m-pct','M',2,'Percent Problems','Yüzde Problemleri',{
 goal:'Use multipliers for percent change.',
 body:['A p% increase multiplies by (1 + p/100). A p% decrease multiplies by (1 − p/100).','Successive percent changes multiply; they do not add. The second percent applies to the new amount.'],
 ex:{q:'$80 rises 25%, then drops 20%. Final price?',steps:['80 · 1.25 = 100.','100 · 0.80 = 80.']},
 tr:'Art arda yüzdeler çarpılır, toplanmaz. %25 artış = ×1,25.'}),
K('m-stats','M',2,'Mean, Median & Range','Ortalama, Medyan, Açıklık',{
 goal:'Summarize data sets.',
 body:['Mean = sum / count. Median = middle value after sorting. Range = largest − smallest.','Sum = mean × count. This turns many mean problems into simple arithmetic.'],
 ex:{q:'The mean of 4 numbers is 15. A 5th number, 25, is added. New mean?',steps:['Old sum = 60.','New sum = 85.','New mean = 85 / 5 = 17.']},
 tr:'Toplam = ortalama × adet. Medyan için önce sırala.'}),
K('m-prob','M',2,'Probability','Olasılık',{
 goal:'Compute simple and compound probabilities.',
 body:['Probability = favorable outcomes / total outcomes.','"And" for independent events means multiply. Without replacement, both the top and the bottom of the second fraction shrink by 1.'],
 ex:{q:'A bag has 3 red and 5 blue marbles. Two drawn without replacement. P(both red)?',steps:['First red: 3/8.','Second red: 2/7.','Multiply: 6/56 = 3/28.']},
 tr:'"Geri koymadan" ise ikinci çekilişte pay ve payda birer azalır.'}),
K('m-geo','M',2,'Area, Volume & Circles','Alan, Hacim ve Daire',{
 goal:'Use the standard geometry formulas.',
 body:['Rectangle: A = lw. Triangle: A = ½bh. Circle: A = πr², C = 2πr. Box: V = lwh. Cylinder: V = πr²h.','Scaling lengths by k scales area by k² and volume by k³.'],
 ex:{q:'A circle has radius 5. Area?',steps:['A = πr² = π · 25 = 25π.']},
 tr:'Uzunluk k kat olursa alan k², hacim k³ kat olur. SAT formül sayfası verir ama ezberlemek hız kazandırır.'}),
K('m-tri','M',2,'Right Triangles','Dik Üçgenler',{
 goal:'Use the Pythagorean theorem and special triangles.',
 body:['a² + b² = c², where c is the hypotenuse. Common triples: 3-4-5, 5-12-13, 8-15-17.','45-45-90: sides x, x, x√2. 30-60-90: sides x, x√3, 2x.'],
 ex:{q:'Legs 6 and 8. Hypotenuse?',steps:['36 + 64 = 100.','c = 10.']},
 tr:'Ezber üçlüleri tanı: 3-4-5, 5-12-13 ve katları.'}),
K('r-punc2','RW',2,'Sentence Boundaries','Cümle Sınırları',{
 goal:'Join and separate clauses correctly.',
 body:['Two complete sentences need a period, a semicolon, or a comma plus FANBOYS (for, and, nor, but, or, yet, so).','A comma alone cannot join two complete sentences (comma splice). A colon must follow a complete sentence.'],
 ex:{q:'The test was hard ___ most students passed.',steps:['Both sides are complete sentences.','Use a semicolon, or comma + "but".']},
 tr:'İki tam cümleyi tek virgülle bağlayamazsın. Noktalı virgül ya da virgül + bağlaç kullan.'}),
K('r-trans','RW',2,'Transitions','Geçiş İfadeleri',{
 goal:'Match the transition to the logical relationship.',
 body:['First name the relationship: contrast (however), cause-result (therefore), addition (moreover), example (for instance), similarity (likewise).','Then pick the word that expresses it.'],
 ex:{q:'The plan seemed risky. ___, it worked.',steps:['Risky then worked: contrast.','"However" fits.']},
 tr:'Önce iki cümle arasındaki ilişkiyi adlandır, sonra bağlaca bak.'}),
K('r-vocab','RW',2,'Words in Context','Bağlamda Kelime',{
 goal:'Decide a word\'s meaning from the sentence around it.',
 body:['Find the clue: a contrast word (although, but), an example, or a restatement.','Predict the meaning before reading the choices. Reject words that are only familiar, not fitting.'],
 ex:{q:'The findings were ambiguous, allowing several interpretations. "Ambiguous" means',steps:['Clue: several interpretations.','So: unclear.']},
 tr:'Tahmin et, sonra şıkka bak. Tanıdık gelen kelime her zaman doğru değildir.'}),
K('r-parallel','RW',2,'Parallelism & Modifiers','Paralellik ve Sıfat Öbekleri',{
 goal:'Keep list items parallel and attach modifiers to the right noun.',
 body:['Items in a list must share the same grammatical form: to read, to write, to think.','An opening phrase must describe the subject that follows the comma.'],
 ex:{q:'Walking home, the rain started.',steps:['Who was walking? The phrase wants a person.','Fix: "Walking home, she felt the rain start."']},
 tr:'Liste öğeleri aynı kalıpta olmalı. Virgülden sonraki özne, giriş öbeğini yapan olmalı.'}),
K('r-main','RW',2,'Main Idea & Details','Ana Fikir ve Ayrıntılar',{
 goal:'Identify what a passage is mostly about.',
 body:['The main idea covers the whole passage, not one detail. Wrong choices are often too narrow, too broad, or off-topic.','Read the first and last sentences first, then check the rest against your prediction.'],
 ex:{q:'A passage describes three ways bees find food. Main idea?',steps:['It is about how bees locate food, not a single method.']},
 tr:'Ana fikir tüm parçayı kapsar. Çok dar ya da çok geniş şıkları ele.'}),
/* ============ STAGE 3 ============ */
K('m-quad','M',3,'Quadratics','İkinci Derece',{
 goal:'Factor, find roots and find the vertex.',
 body:['Sum of roots = −b/a. Product of roots = c/a. Vertex x = −b/(2a); plug it in for the minimum or maximum value.','Complete the square: x² + bx + c = (x + b/2)² + c − b²/4.'],
 ex:{q:'Sum of the solutions of x² − 5x + 6 = 0?',steps:['−b/a = 5.','Or factor: (x−2)(x−3), roots 2 and 3, sum 5.']},
 tr:'Kökler toplamı −b/a, çarpımı c/a. Tepe noktası x = −b/(2a).'}),
K('m-exp','M',3,'Exponents & Growth','Üstel İfadeler ve Büyüme',{
 goal:'Handle exponent rules and exponential growth.',
 body:['aᵐ · aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ. To solve 2ˣ = 32, write both sides with the same base.','Doubling every T units: N = N₀ · 2^(t/T).'],
 ex:{q:'Solve 2^(x+1) = 32.',steps:['32 = 2⁵.','x + 1 = 5.','x = 4.']},
 tr:'Tabanları eşitle, sonra üsleri eşitle.'}),
K('m-func','M',3,'Functions','Fonksiyonlar',{
 goal:'Evaluate and interpret function notation.',
 body:['f(3) means: replace every x with 3. Use parentheses when substituting, especially for negatives.','f(g(x)): evaluate the inside function first.'],
 ex:{q:'f(x) = 2x² − 3. Find f(3).',steps:['2 · (3)² − 3.','2 · 9 − 3 = 15.']},
 tr:'x yerine değeri parantezle koy, sonra işlem sırasını izle.'}),
K('m-abs','M',3,'Absolute Value','Mutlak Değer',{
 goal:'Solve equations with absolute value.',
 body:['|A| = k (k > 0) means A = k or A = −k. Always check both cases.','|A| < k means −k < A < k.'],
 ex:{q:'Solve |2x − 5| = 9.',steps:['2x − 5 = 9, so x = 7.','2x − 5 = −9, so x = −2.']},
 tr:'İki durum yaz: pozitif ve negatif.'}),
K('m-circle','M',3,'Circle Equations','Çember Denklemi',{
 goal:'Read center and radius from an equation.',
 body:['(x − h)² + (y − k)² = r² has center (h, k) and radius r.','If the equation is expanded, complete the square separately for x and for y. Add the same numbers to both sides.'],
 ex:{q:'x² + y² − 6x + 4y = 12. Radius?',steps:['(x−3)² + (y+2)² = 12 + 9 + 4 = 25.','r = 5.']},
 tr:'x ve y için ayrı ayrı tam kare yap, eklediklerini sağ tarafa da ekle.'}),
K('m-trig','M',3,'Trigonometry Basics','Trigonometri',{
 goal:'Use SOH-CAH-TOA and the complementary-angle link.',
 body:['sin = opposite / hypotenuse, cos = adjacent / hypotenuse, tan = opposite / adjacent.','For acute angles, sin θ = cos(90° − θ).'],
 ex:{q:'sin θ = 3/5, θ acute. cos θ?',steps:['Sides 3 and 5, so the other leg is 4.','cos θ = 4/5.']},
 tr:'SOH-CAH-TOA. Tümler açılarda sin x = cos(90 − x).'}),
K('r-infer','RW',3,'Inferences','Çıkarım',{
 goal:'Choose the conclusion the text really supports.',
 body:['The right answer is directly supported by the text. Be suspicious of extreme words: all, never, only, every.','Ask: could I point to a sentence that proves this?'],
 ex:{q:'A study finds plants near the window grew faster. Which is best supported?',steps:['Safest: the window position may help growth.','Reject: "all plants grow faster near windows".']},
 tr:'Metinde kanıtı olmayan ve aşırı iddialı şıkları ele.'}),
K('r-tone','RW',3,'Tone & Purpose','Ton ve Amaç',{
 goal:'Name the author\'s attitude and reason for writing.',
 body:['Look at loaded words. Neutral description with no praise or blame suggests a detached or objective tone.','Purpose words: to describe, to argue, to compare, to explain, to challenge.'],
 ex:{q:'An author lists effects of a policy without praising or criticizing. Tone?',steps:['No judgment words: detached.']},
 tr:'Yüklü kelimeleri ara. Hiçbiri yoksa ton genelde tarafsızdır.'}),
K('r-evid','RW',3,'Evidence & Data','Kanıt ve Veri',{
 goal:'Pick evidence that supports or weakens a claim.',
 body:['Evidence must match the claim exactly: same subject, same direction, same scope.','For charts and tables, read the labels and units first, then pick the choice that the numbers actually show.'],
 ex:{q:'Claim: sleep improves memory. Which finding supports it?',steps:['Look for a result linking more sleep to better recall.']},
 tr:'Kanıt iddiayla aynı konu ve aynı yöndeyse güçlüdür. Grafikte önce başlık ve birim.'}),
K('r-struct','RW',3,'Text Structure','Metin Yapısı',{
 goal:'Describe the function of a sentence or paragraph.',
 body:['Ask what the sentence does: introduces a claim, gives an example, offers a counterpoint, sums up.','Wrong answers describe content that is not in the text.'],
 ex:{q:'After a claim, the author writes "For example, ...". Function?',steps:['It illustrates the claim.']},
 tr:'Cümlenin ne yaptığını sor: örnek mi, karşıt görüş mü, sonuç mu.'}),
/* ============ STAGE 4 ============ */
K('m-tangent','M',4,'Discriminant & Tangents','Diskriminant ve Teğet',{
 goal:'Use the discriminant to count solutions.',
 body:['For ax² + bx + c = 0: Δ = b² − 4ac. Δ > 0 two solutions, Δ = 0 one (tangent), Δ < 0 none.','A line is tangent to a parabola when setting them equal gives Δ = 0.'],
 ex:{q:'y = 2x + k is tangent to y = x² + 1. Find k.',steps:['x² − 2x + (1 − k) = 0.','Δ = 4 − 4(1 − k) = 4k = 0.','k = 0.']},
 tr:'Eşitle, ikinci derece kur, Δ = 0 yaz.'}),
K('m-inf','M',4,'Infinite / No Solution Parameters','Sonsuz ve Çözümsüz Durumlar',{
 goal:'Find parameters that make a system dependent or inconsistent.',
 body:['Same slope and same intercept: infinitely many solutions. Same slope, different intercept: no solution.','Match coefficients: a₁/a₂ = b₁/b₂ = c₁/c₂ for infinite solutions.'],
 ex:{q:'3(x + 2) = 3x + k has infinitely many solutions. k?',steps:['3x + 6 = 3x + k.','k = 6.']},
 tr:'Her iki taraf birebir aynı ise sonsuz çözüm vardır.'}),
K('m-rad','M',4,'Radical & Rational Equations','Köklü ve Rasyonel Denklemler',{
 goal:'Solve and check radical and fractional equations.',
 body:['Isolate the radical, then square both sides. Always check the answers: squaring can create extraneous solutions.','For fractions, multiply by the common denominator and exclude values that make a denominator zero.'],
 ex:{q:'Solve √(x + 3) = 5.',steps:['Square: x + 3 = 25.','x = 22.','Check: √25 = 5.']},
 tr:'Kökü yalnız bırak, karesini al, mutlaka kontrol et.'}),
K('m-poly','M',4,'Polynomials & Remainders','Polinomlar ve Kalan',{
 goal:'Use the remainder and factor theorems.',
 body:['Remainder theorem: the remainder of p(x) ÷ (x − a) is p(a). If p(a) = 0, then (x − a) is a factor.','The sum of the roots of a polynomial can be read from its two highest coefficients.'],
 ex:{q:'Remainder of x² + 3x + 1 ÷ (x − 2)?',steps:['p(2) = 4 + 6 + 1 = 11.']},
 tr:'(x − a) ile bölümde kalan p(a)\'dır.'}),
K('r-synth','RW',4,'Synthesis & Rhetorical Goals','Notlardan Amaca Uygun Cümle',{
 goal:'Pick the sentence that uses given notes to achieve a goal.',
 body:['Read the goal first (compare, introduce, emphasize), then pick the choice that uses only the notes that serve that goal.','Do not choose a choice because it has the most details.'],
 ex:{q:'Goal: emphasize the cost difference.',steps:['Choose the sentence that puts the two prices side by side.']},
 tr:'Önce hedefi oku. Notların hepsini kullanan değil, hedefe hizmet eden cümleyi seç.'}),
K('r-cross','RW',4,'Cross-Text Connections','İki Metin Arası İlişki',{
 goal:'Say how one author would respond to another.',
 body:['Summarize each text in one line first. Then decide: agree, disagree, qualify, or extend.','Stay inside what each author actually says.'],
 ex:{q:'Text 1 praises a method. Text 2 says it fails with large samples.',steps:['Text 2 qualifies Text 1.']},
 tr:'Her metni tek cümleyle özetle, sonra katılıyor mu karşı mı karar ver.'}),
K('r-hard','RW',4,'Advanced Vocabulary','İleri Kelimeler',{
 goal:'Handle high-level vocabulary from context.',
 body:['Hard words usually come with a contrast signal. Despite or although reverses the idea in the rest of the sentence.','Learn word families: -ent, -ous, -ive endings often show adjectives.'],
 ex:{q:'Despite the CEO\'s ___ assurances, investors stayed skeptical.',steps:['Despite signals contrast with skeptical.','Needs a strong word: fervent.']},
 tr:'Despite/although zıtlık verir. Tanımadığın kelimeyi çıkar ve kök aile üzerinden tahmin et.'}),
K('r-concise','RW',4,'Concision & Style','Sadelik ve Üslup',{
 goal:'Choose the clearest, most economical wording.',
 body:['If two choices say the same thing, pick the shorter one. Delete repeated ideas (past history, advance planning).','Keep the register consistent: formal text should not use slang.'],
 ex:{q:'"The reason is because ..." vs "The reason is that ..."',steps:['"Because" repeats "reason".','Choose "that".']},
 tr:'Aynı şeyi söyleyen iki şıktan kısa olanı seç, tekrar eden ifadeyi at.'})
];
window.SK={};SKILLS.forEach(s=>SK[s.id]=s);
})();
