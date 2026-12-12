// Misha'nın replikleri. Her anahtar için 3 sertlik seviyesi: [0] Yumuşak, [1] Sert, [2] Acımasız.
// Kural: Sert olan Misha'nın davranışa ve sonuca çıkışması serbest (“dersi yapmadın”, “bu yanlıştı”).
// Kişiyi aşağılamak (zekâ, görünüş, aile vb.) yasak. Yeni replik eklerken buna uy.
// Yer tutucular: {n} ad, {uni} üniversite, {target} hedef puan, {skill} beceri, {streak} seri,
// {days} gün, {xp} XP, {h} saat, {due} tekrar sayısı, {combo} üst üste doğru, {left} {weeks} {goal} {list}
window.TONES=[
  {k:'Yumuşak',d:'Arkadaşın gibi. Nazik ve destekleyici.',ex:'Aferin, tam isabet.'},
  {k:'Sert',d:'Antrenör gibi. Dobra, taviz yok.',ex:'Doğru. Beklenen buydu.'},
  {k:'Acımasız',d:'Hesap verirsin. Övgü zor kazanılır.',ex:'Doğru. Bunu bilmen gerekiyordu.'}
];
window.LINES={
  late:[
    ['Bu saatte beyin de yorulur. Uyu, yarın devam edelim.','Geç oldu {n}. Uyku da hazırlığın parçası.'],
    ['Saat {h}. Ekranı bırak, yat. Uykusuz beyin soruyu da kaçırır.','{n}, bu saatte ders çözülmez, uyunur. Git.'],
    ['Saat {h} ve hâlâ buradasın. Yarın dersi kaçıracağın bir gece olmasın. Yat.','Gece yarısı çalışıp sabah uyanamayan çok gördüm. Uyu {n}.']
  ],
  rem:[
    ['{skill} konusunda son sorularda zorlandın. Yoluna kısa bir tekrar ünitesi koydum, önce onu toparlayalım.'],
    ['{skill} yine yanlış. Tekrar ünitesini yoluna koydum. Bitirmeden ilerlemek yok.'],
    ['{skill} seni yendi. Tekrar ünitesi yolunda. Bitirmeden başka yere bakma bile.']
  ],
  soft:[
    ['Son derslerin zor geçti. Bugün seni zorlamayacağım. Küçük bir ders yapalım.'],
    ['Son derslerin kötüydü. Bir süre sakin gidiyorum. Ama bırakmak yok, küçük bir ders.'],
    ['Son derslerin kötüydü. Biraz yumuşuyorum, bunu bir kere söylüyorum. Kolay bir ders yap, toparlan.']
  ],
  done:[
    ['Bugünlük tamam {n}. {uni} yolunda bir adım daha.','Seri güvende. İstersen bir ders daha yapabiliriz.','Bugün {xp} XP topladın. İyi gidiyorsun.'],
    ['Bugünlük tamam. Ama {uni} tek dersle kazanılmaz.','Günlük hedef bitti. Bir ders daha yaparsan kimse kızmaz.','{xp} XP. İdare eder. Yarın da aynısı.'],
    ['Bugünlük bu kadar mı? Tamam, hak ettin. Yarın daha fazlasını isteyeceğim.','{xp} XP. Başlangıç için yeter. {target} daha uzakta.']
  ],
  respect:[
    ['{streak} gün üst üste. Seninle gurur duyuyorum.'],
    ['{streak} gün seri. Saygı duyuyorum. Devam.'],
    ['{streak} gün üst üste. Hmm. Fena değil. Sakın gevşeme.']
  ],
  risk:[
    ['Saat {h}:00 ve hâlâ ders yok. {streak} günlük serin tehlikede.','Serini kaybedersek bir ayı kadar küserim.'],
    ['Saat {h}. {streak} günlük serin ölmek üzere. Tek ders, hadi.','Seriyi kaybedersen bir hafta yüzüne bakmam. Şaka değil.'],
    ['{streak} günlük emek bu akşam çöpe gidebilir. Sen bilirsin, ben seyrediyorum.','Saat {h}, ders yok. Seriyi kurtarmak 5 dakika sürer. Kaybetmek senin seçimin.']
  ],
  due:[
    ['{due} konu tekrar zamanı gelmiş. Günlük tekrar dersi bunlar için.'],
    ['{due} konu unutulmaya yüz tuttu. Günlük tekrar dersine, şimdi.'],
    ['{due} konuyu unutmak üzeresin. Öğrenip bırakmak öğrenmek değildir. Tekrar dersi, hemen.']
  ],
  lost:[
    ['Serin sıfırlandı. Üzülme, bugün yenisini başlatırız.','Seni özledim. Bir ders yapalım mı?'],
    ['Serin sıfırlandı. Olur. Bugün yenisini başlatıyoruz, tartışma yok.','Ara verdin, bedelini ödedin. Şimdi geri dön.'],
    ['Seri sıfır. Hatırlatayım: sıfırdan başlamak bedava, vazgeçmek pahalı.','Seri gitti. Sınav senin yokluğunu fark etmeyecek, ben ettim. Başla.']
  ],
  comeback:[
    ['{days} gündür yoktun, hoş geldin. Kaldığımız yerden devam edelim.'],
    ['{days} gün ortada yoktun. Ayı bekledi. Şimdi toparlanıyoruz.'],
    ['{days} gün! O kadar sürede kutup ayısı kış uykusuna yatar. Sen de mi uyudun? Kalk, ders.']
  ],
  idle:[
    ['Hadi bir ders yapalım.'],
    ['Hadi bir ders. {uni} kendiliğinden gelmez.','Düşünmeyi sorularda yap. Başla.','Bugünkü ders hâlâ yapılmadı. Ayı sabırsızlanıyor.','{n}, ekrana bakmak puan getirmez. Çöz.'],
    ['{uni} için rakiplerin şu an çalışıyor. Sen ne yapıyorsun {n}?','Hedef {target}. Bugünkü ders yok. Bu iki cümle yan yana durmaz.','Motivasyon bekleme, gelmez. Ders başlat, o gelir.','Seni {target} yapacağım ama sen önce bir soruyu çöz.']
  ],
  good:[
    ['Aferin.','Tam isabet.','Harika.','Böyle devam.'],
    ['Doğru. Beklenen buydu.','İyi. Sonrakine bak.','Tamam, bunu biliyormuşsun.'],
    ['Doğru. Bunu bilmen gerekiyordu, övgü yok.','Tamam. Kimse alkışlamıyor, devam.','Bir tane doğru bir şey değil. Sonraki.']
  ],
  combo:[
    ['{combo} üst üste. Durdurulamıyorsun.','Makine gibisin.'],
    ['{combo} üst üste. Böyle devam, durma.','{combo} doğru. Şimdi sakın dikkatin dağılmasın.'],
    ['{combo} üst üste. Şans mı bilgi mi? Sonrakinde göreceğiz.','{combo} doğru. Hmm. Fena değil. Devam et.']
  ],
  bad:[
    ['Olsun, bu tuzağa herkes düşer. Açıklamaya bak.','Hata defterine ekledim, tekrar karşına çıkacak.','SAT tam da buna tuzak kurar. Şimdi öğrendin.'],
    ['Yanlış. Açıklamayı oku, atlama.','Bu tuzağa düşmemen gerekiyordu. Not al.','Hata defterine yazdım, karşına çıkacak.'],
    ['Yanlış. SAT bunu görünce sevinir. Açıklamayı oku.','Dikkatsizlik mi, bilgisizlik mi? İkisi de düzelir. Açıklamaya bak.','Hata defterine yazdım. Orada seni bekliyorum.']
  ],
  badrep:[
    ['Bu konuda ikinci yanlış. Kuralı bir daha oku, hemen toparlarız.'],
    ['Aynı konuda ikinci yanlış. Kuralı yeniden oku.'],
    ['Aynı konu, aynı hata. Kuralı oku, bu sefer gerçekten oku.']
  ],
  rPerfect:[
    ['Hatasız. Çok iyi.','Mükemmel. {uni} kapıları aralanıyor.'],
    ['Hatasız. Böyle devam, ama bu sadece bir ders.'],
    ['Hatasız. Şaşırdım, söylemem gerekirse. Bir sonrakinde de yapabilecek misin?']
  ],
  rGood:[
    ['İyi iş. Yanlışlara bir göz at.','Güzel gidiyor, bir sonraki derste daha iyisi.'],
    ['Fena değil. Yanlışlara bak, puan orada.'],
    ['İdare eder. {target} idare edenlere gelmez. Yanlışlarını çöz.']
  ],
  rBad:[
    ['Zor bir dersti. Hata defterini çalış, tekrar deneyelim.'],
    ['Kötü bir ders. Yanlışlarını çalış, sonra tekrar gel.'],
    ['Bu ders kötüydü. Ama kötü dersten öğrenilir. Hata defterini aç, şimdi.']
  ],
  nag:[
    ['Misha dışarıda üşüyor. Dersini yapmadın.','{uni} hayali beklemez. Bir ders yap.','Serin tehlikede. Sadece 5 dakika yeter.','{target} kendiliğinden gelmez. Hadi bir ders.','Bugün hâlâ ders yok. Misha bekliyor.'],
    ['Dersini yapmadın. Ayı bunu not aldı.','{uni} hayali ders yapmadan gerçekleşmez. 5 dakika.','Telefonu zaten elindeyse bir ders çöz.','Bugün ders yok. Bu hoşuma gitmedi.'],
    ['Hâlâ ders yok. Ayı sabrının sonuna geliyor.','Bu bildirimi susturmanın tek yolu bir ders çözmek.','{uni} bunu görse bir şey demezdi, çünkü seni hiç görmemiş olurdu. Ders yap.','Ben buradayım, sen yoksun. Hesap sorulacak.']
  ],
  nagRem:[
    ['{skill} konusunda zorlanıyorsun. Kısa bir tekrar dersi hazır.'],
    ['{skill} konusunda tekrar dersi bekliyor. Geç kalma.'],
    ['{skill} hâlâ çözülmedi. Tekrar dersi yolunda duruyor.']
  ],
  nagRisk:[
    ['{streak} günlük serin tehlikede. Hemen bir ders yap.'],
    ['{streak} günlük serin bitmek üzere. Tek ders.'],
    ['{streak} gün emek, birkaç saat sonra gidecek. Kurtar.']
  ],
  vHigh:[
    ['Sağlam bir temelin var. Eksiklerini kapatıp seni yukarı taşıyacağım.'],
    ['İyi. Temelin sağlam. Ama {target} için “iyi” yetmez, eksikleri kapatacağız.'],
    ['Beklediğimden iyi. Ama kimse kutlama yapmıyor. Çıta {target}, yolumuz uzun.']
  ],
  vMid:[
    ['Fena değil, ama boşluklar var. Birlikte kapatacağız.'],
    ['Orta. Bildiklerin var ama boşluklar da var. İlk işimiz onlar.'],
    ['Ortalama bir sonuç. Ortada kalarak {target} olmaz. Boşlukları kapatmadan ilerlemek yok.']
  ],
  vLow:[
    ['Başlangıç noktan burası. Sorun değil, herkes bir yerden başlıyor. Temelden sağlam kuracağız.'],
    ['Durum zayıf, dürüst olayım. Ama kötü başlangıç, kötü bitiş demek değil. Temelden kuruyoruz.'],
    ['Sonuç kötü. Yalan söylemeyeceğim: önünde ciddi iş var. İyi haber: ben buradayım ve bırakmıyorum.']
  ],
  vIdk:[
    ['“Bilmiyorum” demen çok iyi, tahmin etmedin. Bu konulardan sıfırdan başlıyoruz: {list}.'],
    ['“Bilmiyorum” dedin ve bunu seviyorum, dürüstsün. Şu konular sıfırdan: {list}.'],
    ['Tahmin edip şanslı çıkanı değil, “bilmiyorum” diyeni tercih ederim. Sıfırdan öğreneceğin konular: {list}.']
  ],
  vStrong:[
    ['Bunlarda iyisin. Yoluna koymadım, birkaç gün sonra kısa bir kontrol göreceksin.'],
    ['Bunları atladım. Ama şans eseri doğru yapmış olabilirsin, birkaç gün sonra sınayacağım.'],
    ['Bunları bildiğini iddia ediyorsun. Birkaç gün sonra kontrol edeceğim. Bakalım gerçek mi.']
  ],
  vPlan:[
    ['Yolunda {left} konu var. Günde {goal} XP ile kabaca {weeks} hafta sürer. Acele yok, düzenli gidelim.'],
    ['Yolunda {left} konu var. Günde {goal} XP ile kabaca {weeks} hafta. Kısaltmak istiyorsan günlük hedefi artır.'],
    ['Yolunda {left} konu var. Günde {goal} XP ile kabaca {weeks} hafta. Daha hızlı istiyorsan günlük hedefini yükselt, bahane işe yaramaz.']
  ],
  tutIntro:[
    ['Gel, birlikte çalışalım. Konuyu sen seç ya da ben seçeyim.'],
    ['Özel ders mi istiyorsun? İyi. Konuyu sen seç ya da ben seçeyim. Ama ciddi çalışacağız.'],
    ['Özel ders. Demek ki bir yerde tıkandın. Konuyu seç, oyalanmayalım.']
  ],
  tutNoWeak:[
    ['Şu an zayıf bir konun görünmüyor. Yine de istediğin konuyu çalışabiliriz.'],
    ['Zayıf konu görünmüyor. Yeterince denemedin de demek olabilir. Konuyu sen seç.'],
    ['Zayıf konu yok mu? Ya çok iyisin ya da yeterince denemedin. Konu seç, bakalım.']
  ],
  tutPick:[
    ['Bence {skill} ile başlayalım. {why}.'],
    ['{skill}. {why}. Oradan başlıyoruz.'],
    ['{skill}. {why}. Tartışma yok.']
  ],
  tutTeach:[
    ['Önce kuralı birlikte okuyalım. Acele yok.'],
    ['Kuralı oku. Atlama, çünkü sorular buradan çıkıyor.'],
    ['Önce kural. Okumadan soruya geçmeye kalkma, fark ederim.']
  ],
  tutExample:[
    ['Şimdi bir örneği adım adım çözeyim. Her adıma bak.'],
    ['Bir örnek çözüyorum. Adımları takip et.'],
    ['Bir örnek çözüyorum. Adım atlamadan izle.']
  ],
  tutTrap:[
    ['Önce bu soruyu kendin dene, sonra çözümü aç. Aşağıda herkesin düştüğü tuzaklar var.'],
    ['Soruyu dene, sonra çözümü aç. Şu tuzaklara herkes düşer. Sen düşme.'],
    ['Soruyu dene, sonra çözümü aç. Bu tuzaklara düşenleri çok gördüm.']
  ],
  tutStart:[
    ['Kolay başlıyoruz, doğru yaptıkça zorlaşacak.'],
    ['Kolay başlıyoruz. İki doğru, bir üst seviye. Yanlış, bir alt seviye.'],
    ['Kolay başlıyoruz. İki doğru yapınca zorlaşır. Yanlış yapınca aynı kalıptan bir tane daha gelir.']
  ],
  tutUp:[
    ['Güzel! Seviyeyi yükseltiyorum: {lv}.'],
    ['İki doğru. {lv} seviyesine çıkıyoruz.'],
    ['İki doğru. Şimdi {lv}. Rahat olma.']
  ],
  tutRedo:[
    ['Sorun değil. Aynı kalıptan, farklı sayılarla bir tane daha deneyelim.'],
    ['Aynı kalıptan bir tane daha. Çözümü okuduğunu göster.'],
    ['Aynı kalıp, yeni sayılar. Çözümü okuduysan bunu yaparsın.']
  ],
  tutDoneHigh:[
    ['Çok iyi gitti! Bu konuda sağlamsın. Birkaç gün sonra kısa bir tekrar göreceksin.'],
    ['İyi. Bu konuda toparlandın. Birkaç gün sonra tekrar kontrol edeceğim.'],
    ['Fena değil. Bu konuyu toparlamışsın gibi. Birkaç gün sonra sınayacağım, bakalım kalıcı mı.']
  ],
  tutDoneMid:[
    ['Gelişme var, ama biraz daha pekiştirelim. Bir tur daha ister misin?'],
    ['Yarı yoldasın. Bir tur daha çalış, tam oturur.'],
    ['Yetmedi. Bir tur daha. Bu konu seni bırakmayacak, ben de bırakmayacağım.']
  ],
  tutDoneLow:[
    ['Bu konu zor geldi, olur. Kuralı tekrar okuyup bir tur daha deneyelim.'],
    ['Bu tur zayıftı. Kuralı tekrar oku, sonra bir tur daha.'],
    ['Bu tur kötüydü. Kuralı tekrar oku, sonra bir tur daha. Pes etmek yok.']
  ],
  tutMastery:[
    ['Zor seviyede üst üste üç doğru: ustalaştın!'],
    ['Zor seviyede üç doğru. Ustalık bu.'],
    ['Zor seviyede üç üst üste. Tamam, saygı duydum.']
  ],
  vSlow:[
    ['Süren biraz uzun, ama sorun değil. Çalıştıkça hızlanırsın.'],
    ['Yavaşsın. Gerçek sınavda süre bitiyor, hız da çalışılır.'],
    ['Çok yavaşsın. Doğru bilsen bile süre yetmezse puan gitmez mi? Hız ayrı çalışılır.']
  ]
};

// Şakalar (sertlikten bağımsız)
window.JOKES={
 rus:['Rusya’da sen soru çözmezsin, soru seni çözer. Burada tersini yapalım.','Moskova’da -30 derece. Sen sıcak odada “canım istemiyor” diyorsun.','Uşankamı ders çalışırken çıkarmam. Bilgi kulaklardan kaçmasın.','Matruşka gibi soru: içinden bir denklem, onun içinden bir denklem daha.','Babuşkam diyor ki: önce çorba, sonra gramer.','Sibirya’da internet yavaş ama bahanen kadar değil.','Ayıyım, kışın uyumam lazım. Senin {target} puanın yüzünden ayaktayım.'],
 uni:['{uni} kampüsünde ayı yasakmış. Sen gir, beni çantada sokarsın.','{uni} mektubu gelince ağlamayacağım. Gözüme uşanka tüyü kaçacak.','{uni} yurdunda semaver serbest mi? Önemli bir soru bu.','{n}, {uni} sweatshirt’ü bana XXL olsun. Peşin söylüyorum.'],
 by:{MIT:'MIT’de robot yapacaksın. İlk görevi: beni kaşımak.',Harvard:'Harvard’a gidince “Boston’da hava soğuk” deme. Gülerim.',Yale:'Yale kütüphanesi şato gibi. Ayıya da taht isterim.',Stanford:'Stanford’da herkes bisiklete biniyor. Sirkten tecrübem var.',Princeton:'Princeton’ın maskotu kaplan. Onunla ben konuşurum.',Caltech:'Caltech’te uyku teorik bir kavram.',Columbia:'New York’ta bir ayı. Kimse dönüp bakmaz bile.',Cornell:'Cornell’in maskotu da ayı. Torpil hazır.',Brown:'Brown. Rengim zaten uyuyor.'}
};

// Duruma göre şakalar. M = Misha (Rus ayı, sert ama şakacı), P = Pamuk (Van kedisi, Türk, sıcak).
// Anahtarlar: good combo bad badrep perfect okay poor risk late done idle lost comeback due rem place mock
// Yer tutucular: {n} {uni} {target} {skill} {streak} {combo} {xp} {h} {days} {due}. Yer tutucudan sonra Türkçe ek yazma.
window.JK={
M:{
 good:['Doğru. Sibirya soğuğu gibi net.','Matruşka gibi: içinden bir doğru daha çıkacak mı?','Doğru! Uşankam yerinden oynadı.','Doğru. Pamuk’a anlat, çaydanlığı bırakıp ders çalışsın.','Doğru. Ayı onayı aldın.'],
 combo:['{combo} üst üste! Kar fırtınası gibi geliyorsun.','{combo} doğru. Trans-Sibirya Ekspresi gibi durmuyorsun.','{combo} seri! Pamuk bile kuyruğunu dikti.'],
 bad:['Yanlış. Ama Moskova bir günde kurulmadı.','Yanlış. Bu şık seni donmuş göle çekti.','Olsun, ayı da balık tutarken ilk seferde kaçırır. Açıklamaya bak.','Yanlış. Pamuk görürse miyavlayarak gülecek, hemen düzelt.','Yanlış. Bu sorunun uşankası kafana kaymış.'],
 badrep:['{skill} yine kaçtı. Matruşka gibi katman katman öğreneceğiz.','Aynı tuzak, aynı ayı. Kuralı oku.'],
 perfect:['Hatasız ders. Kremlin’de bayrak çekilir bunun için.','Tam puan. Uşankamı çıkarıp selam veriyorum.'],
 okay:['İyi ders. Çay molası hak ettin, ama Pamuk’unki değil, semaver.','Fena değil. Kış gelmeden biraz daha ısınmalıyız.'],
 poor:['Bu ders buz tuttu. Eritmek için hata defterini aç.','Zor ders. Sibirya’da da bazı günler fırtına olur. Yarın yine çıkıyoruz.'],
 risk:['Saat {h}. Serin kar altında kalmak üzere, kürek al.','{streak} günlük seri var. Kaybedersen kış uykusuna yatarım.','Saat {h}, ders yok. Uşankamı çıkarıp bekliyorum.'],
 late:['Saat {h}. Ayılar bile bu saatte uyur, sen neden uyumuyorsun?','Bu saatte çalışan tek canlı sensin, bir de ben. Benim mazeretim var, ayıyım. Yat.'],
 done:['Bugünlük tamam. Pamuk’a söyleme ama gurur duydum.','{xp} XP. Bir bardak çay hak ettin, semaverden.','Bugün {uni} yolunda bir adım attın, Moskova metrosu kadar düzenli.'],
 idle:['Pamuk çay içiyor, sen soru çözüyorsun. Doğru taraftasın.','{uni} için bugün bir ders. Kar küremek gibi: başlayınca gerisi gelir.','{n}, matruşkayı açmadan içindekini bilemezsin. Dersi aç.','Hedef {target}. Ayı hazır, soru hazır, sen?','Pamuk Desmos taktiği biliyormuş, ben ise ayı gücü. İkisini birleştir.'],
 lost:['Seri sıfırlandı. Kar yağdı, izler silindi. Yeni iz açalım.','Seri gitti. Ayı kış uykusuna yattı sandın, ben seni bekledim.'],
 comeback:['{days} gün yoktun. Pamuk seni arıyordu, ben buzu kırıyordum.','{days} gün! Ben kış uykusuna yatarım, sen neden yattın?'],
 due:['{due} konu tekrar bekliyor. Yazın hazırlanan kışı rahat geçirir.','{due} konu unutulmak üzere. Tekrar, ayının kürkü gibi: kış geçirir.'],
 rem:['{skill} tekrar bekliyor. Matruşkayı açıp içine bakalım.','{skill} seni bekliyor. Pamuk bile “git” diyor.']
},
P:{
 good:['Aferin! Bu doğruya bir çay ısmarlarım.','Süper. Mavi gözüm de sarı gözüm de gördü.','Doğru! Simit gibi tam, çıtır çıtır.','Doğru. Misha’ya söylemem, kıskanır.','Doğru. Kuyruğum memnun.'],
 combo:['{combo} üst üste! Baklava gibi kat kat başarı.','{combo} doğru. Misha’nın uşankası uçtu bile.','{combo} seri! Kuyruğum dimdik.'],
 bad:['Olmadı, olsun. Çay demle, açıklamaya bak.','Yanlış. Kedi de bazen sıçrayıp kaçırır, tekrar deneriz.','Bu soru Van Gölü gibi derinmiş. Açıklamayı oku, yüzeyi geç.','Yanlış. Desmos açık olsaydı belki… Sonrakinde dene!','Yanlış. Dokuz canımız var, bir tane harcadık.'],
 badrep:['{skill} bir daha. Misha olsa bağırırdı, ben mırlıyorum: kuralı oku.','Aynı yer yine. Bir de grafiğe çizmeyi dene.'],
 perfect:['Hatasız! Kapadokya’da balon uçurulur bunun için.','Mükemmel. Baklava hak ettin.'],
 okay:['İyi ders. Yarın daha iyisi, çaylar benden.','Güzel. Bir simit molası ver, sonra devam.'],
 poor:['Zor ders oldu, olur. Çay iç, yanlışlara birlikte bakalım.','Bu sefer olmadı. Kedinin dokuz canı var, senin de dokuz denemen.'],
 place:['Karne geldi. Misha sert olur ama ben sana bakıyorum: yalnız değilsin.','Tanı sınavı bitti. Şimdi çay, sonra plan.'],
 mock:['Deneme bitti, nefes al. Çay hazır.','Puan kaba bir tahmin. Önemli olan yanlışlardan öğrenmek.'],
 idle:['Misha’ya semaver yetmiyor, benim çaydanlığım da var. Rekabet bu.','Simit ve peynir ders çalışırken olmaz diyenlere inanma.','Van Gölü kadar sakin ol. Ama süre tut.','Kapadokya’da balon uçar, senin puanın da uçsun.','Baklava gibi: katman katman çalışırsan tatlı olur.','{uni} için bugün küçük bir adım yeter.','Desmos’u çalışmayı unutma. Taktik sekmesinde bekliyorum.']
}};
JK.M.idle=JK.M.idle.concat(JOKES.rus,JOKES.uni);

// Motivasyon cümlesi ({dream}) ve kişisel çalışma saati ('prime') replikleri
JK.M.idle.push('{dream}: unutma. Bugün bir ders buna yaklaştırır.','{dream} için çalışıyorsun. Kar küreği eline, ders başlasın.');
JK.P.idle.push('{dream}… Düşün, sonra bir ders çöz. Çay hazır.');
JK.M.prime=['Senin saatin geldi, {n}. Bir ders yeter.','Tam çalışma saatin. Ayı hazır, soru hazır.'];
JK.P.prime=['Çalışma saatin geldi, çay demlendi.','Tam zamanı, {n}. Bir ders, bir yudum çay.'];
