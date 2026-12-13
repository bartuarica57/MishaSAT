// Kolay (d=1) Reading & Writing soruları: bankada kolay sorusu olmayan beceriler için. Metinler bu proje için özgün yazıldı.
// Biçim q_rw2.js ile aynı: [beceri, zorluk, paragraf, soru, DOĞRU şık, [yanlış şıklar], açıklama, [4 neden, ilki doğru şık için boş]]
(function(){
const STD='Which choice completes the text so that it conforms to the conventions of Standard English?';
const SYN='Which choice most effectively uses relevant information from the notes to accomplish this goal?';
const A=[
['r-punc2',1,'Maya practiced the piano every morning ___ her performance at the recital was flawless.',STD,
 '; as a result,',[', as a result','as a result,',': as a result,'],
 'İki bağımsız cümle noktalı virgülle ayrılır; “as a result” geçiş ifadesinden sonra virgül gelir.',
 ['','Virgül tek başına iki bağımsız cümleyi bağlayamaz (comma splice) ve ifadeden sonra virgül eksik.','Cümleler arasında noktalama yok (run-on).','İki nokta üst üste burada açıklama ya da liste başlatmıyor.']],
['r-punc2',1,'The storm knocked out power across the whole town ___ the school stayed closed for two days.',STD,
 ', so',['so','; so',': so'],
 'İki bağımsız cümleyi “so” bağlacıyla birleştirirken bağlacın önüne virgül konur.',
 ['','Noktalama yok: iki cümle birbirine yapışmış (run-on).','Noktalı virgül bağlaçla birlikte kullanılmaz.','İki nokta üst üste bir açıklama ya da liste için kullanılır.']],
['r-struct',1,'Many people think that bats are blind. In fact, most bat species can see quite well, and some see better than humans in dim light. The belief probably comes from the fact that bats rely on echolocation to hunt at night.',
 'Which choice best describes the function of the second sentence in the text as a whole?',
 'It corrects a common misconception introduced in the first sentence.',
 ['It introduces a new topic that is unrelated to the first sentence.','It gives the author’s personal opinion about bats.','It summarizes the entire text in one statement.'],
 'İkinci cümle (“In fact, …”) birinci cümledeki yaygın yanlış inanışı düzeltir.',
 ['','Konu aynı: yarasaların görme yeteneği. Yeni bir konu açılmıyor.','Cümle kişisel görüş değil, bilgi veriyor.','Bu cümle metnin tamamını özetlemiyor; yalnızca bir noktayı düzeltiyor.']],
['r-struct',1,'Last spring, the city planted two hundred maple trees along Delaney Street. Residents had asked for shade for years. Within a month, the street was noticeably cooler, and more people began walking to the nearby market.',
 'Which choice best describes the overall structure of the text?',
 'It describes an action, explains why it was taken, and reports what followed.',
 ['It presents two competing explanations and then chooses one.','It states a rule and then lists exceptions to it.','It defines a term and then gives examples of it.'],
 'Metin önce bir eylemi (ağaç dikme), sonra nedenini (sakinlerin isteği), en sonda sonucunu anlatır.',
 ['','Metinde iki rakip açıklama yok.','Metinde kural ya da istisna yok.','Metinde tanımlanan bir terim yok.']],
['r-synth',1,'• The red-crowned crane is a large bird native to East Asia. • It stands about 1.5 meters tall. • Its wingspan can reach 2.5 meters. • About 3,000 of them live in the wild.',
 'The student wants to emphasize the size of the red-crowned crane. '+SYN,
 'Standing about 1.5 meters tall, with a wingspan that can reach 2.5 meters, the red-crowned crane is a very large bird.',
 ['The red-crowned crane is native to East Asia, and about 3,000 of them live in the wild.','The red-crowned crane is a bird that lives in East Asia.','Only about 3,000 red-crowned cranes live in the wild, which is not very many.'],
 'Amaç kuşun boyutunu vurgulamak: boy (1,5 m) ve kanat açıklığı (2,5 m) bilgileri gerekir.',
 ['','Yaşadığı yer ve nüfus var, boyut yok.','Genel bir cümle; boyut bilgisi yok.','Nüfus bilgisi amaca uymuyor.']],
['r-synth',1,'• The Eastside Library opened in 1998. • It holds about 40,000 books. • Last year it started a free coding club for teenagers. • The club meets every Thursday at 4 p.m.',
 'The student wants to invite teenagers to the new coding club. '+SYN,
 'Teenagers can join the Eastside Library’s free coding club, which meets every Thursday at 4 p.m.',
 ['The Eastside Library, which opened in 1998, holds about 40,000 books.','The Eastside Library started a club last year.','Opened in 1998, the Eastside Library has books and a coding club.'],
 'Davet için kulübün ücretsiz olduğu, kimler için olduğu ve ne zaman toplandığı gerekir.',
 ['','Kütüphanenin geçmişi ve kitap sayısı davetle ilgisiz.','Kulüp var ama ücret, hedef kitle ve saat yok.','Genel ve eksik: kulüp hakkında kullanışlı bilgi yok.']],
['r-cross',1,'Text 1: Some people argue that homework should be abolished because students are already tired after a full school day. Text 2: A teacher notes that short, focused assignments help students remember what they learned in class, and that the benefit disappears only when assignments become very long.',
 'Based on the texts, how would the author of Text 2 most likely respond to the argument in Text 1?',
 'By acknowledging that very long assignments can be a problem while maintaining that short ones are useful.',
 ['By agreeing that homework should be abolished entirely.','By arguing that students are never tired after school.','By claiming that the argument is irrelevant because teachers choose the homework.'],
 'Metin 2 uzun ödevlerin sorun olabileceğini kabul eder ama kısa ödevlerin yararlı olduğunu savunur.',
 ['','Metin 2 ödevin tamamen kaldırılmasını savunmuyor.','Metin 2 öğrencilerin yorgun olmadığını söylemiyor.','Metin 2 argümanı alakasız saymıyor; ona ayrıntıyla karşılık veriyor.']],
['r-cross',1,'Text 1: A scientist claims that city pigeons are a nuisance and should be removed from public squares. Text 2: A second scientist, who has studied pigeons for ten years, reports that they eat seeds and insects that would otherwise spread, and that removing them can allow rats to take their place.',
 'Which choice best describes a relationship between the texts?',
 'Text 2 offers a reason to doubt the solution proposed in Text 1.',
 ['Text 2 repeats the claim in Text 1 with additional examples.','Text 2 provides data that supports the conclusion in Text 1.','Text 2 changes the topic from pigeons to rats.'],
 'Metin 2, güvercinleri kaldırmanın fare sorununa yol açabileceğini söyleyerek Metin 1’deki çözümden şüphe etmek için bir neden verir.',
 ['','Metin 2 aynı iddiayı tekrarlamıyor, ona karşı çıkıyor.','Metin 2 Metin 1’i destekleyen veri vermiyor.','Konu değişmiyor; fareler güvercinlerin kaldırılmasının sonucu olarak geliyor.']]
];
window.QS=window.QS||[];
let n=0;
A.forEach(a=>{
  const sk=window.SK[a[0]];
  if(!sk)throw new Error('beceri yok: '+a[0]);
  const o=[a[4]].concat(a[5]);
  if(new Set(o).size!==4||a[7].length!==4)throw new Error('şık/neden sayısı hatalı: '+a[3]);
  window.QS.push({id:'Q'+(n++),skill:a[0],c:'RW',d:a[1],p:a[2],q:a[3],o,a:0,e:a[6],w:a[7],r:sk.learn.tr});
});
})();
