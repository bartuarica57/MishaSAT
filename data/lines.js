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

// Gönderme ve iğneleme (sertlikten bağımsız). Kural: iğneleme davranışa ve sonuca gider ("dersi yapmadın", "bu yanlıştı").
// Kişinin zekâsına, görünüşüne, ailesine ya da kökenine asla. Gönderme: SAT ve öğrenci hayatı, uygulama ve dizi kültürü (kısa, isim vermeden).
window.JOKES={
 rus:['Not defteri kapalıyken puan açılmıyor.','Telefonda bildirimleri temizlemek, konuları temizlemek sayılmıyor.','“Son 5 dakikada çalışırım” planı, son 5 dakikada çalışmaz.','Sınav günü kimse “ben aslında biliyordum” diye puan vermiyor.','Bir sekme daha açmak, bir konu daha kapatmak demek değil.'],
 uni:['{uni} kabul ofisi bahaneleri okumuyor, puanı okuyor.','{n}, {uni} hayalini ekran görüntüsüne almak yetmiyor, ders gerek.','{uni} için “sonra” diye bir kontenjan yok.','{uni} yurdunda da “bir bölüm daha” diyecek misin?'],
 by:{MIT:'MIT’de “problem set” kültürü var. Alışmak için tam zamanı.',Harvard:'Harvard’da heykelin ayağını şans için ovuyorlar. Sen puanı şansa bırakma.',Yale:'Yale kütüphanesi gotik bir şato gibi. Güzel manzara masa yerine geçmez.',Stanford:'Stanford’da ana ulaşım bisiklet. Seninki şu an düzenli ders.',Princeton:'Princeton’ın turuncu-siyah renkleri güzel. Ama kabul renkten değil puandan çıkar.',Caltech:'Caltech’te uyku teorik bir kavram diyorlar. Sen uykunu koru, puan oradan çıkar.',Columbia:'Columbia’da herkes çekirdek müfredatı okur. Sen de önce temelleri bitir.',Cornell:'Cornell’de yokuşlar dik. Başlangıç da öyle: zor ama çıkınca manzara var.',Brown:'Brown’da dersleri sen seçersin. Burada seçim yok: bugünkü ders.'}
};

// Duruma göre replikler. M = Misha (sert, kuru iğneleme), P = Pamuk (sıcak, ince gönderme). İngilizce ve Rusça: data/i18n.js içindeki JK_L.
// Anahtarlar: good combo bad badrep perfect okay poor risk late done idle lost comeback due rem place mock
// Yer tutucular: {n} {uni} {target} {skill} {streak} {combo} {xp} {h} {days} {due} {dream}. Yer tutucudan sonra Türkçe ek yazma.
window.JK={
M:{good:['Doğru. Bu sefer şansa değil bilgiye yazdım.','Doğru. Görüyorsun, istediğinde oluyor.','Doğru. Şıkları okumak işe yarıyormuş, kim bilirdi.','Doğru. Bunu sınav günü de yap, söz mü?','Doğru. Not defterime yazdım, bir kerelik.'],combo:['{combo} üst üste. “Bir bölüm daha” der gibi çözüyorsun, bu sefer iyi anlamda.','{combo} doğru. Dur demeyeceğim, bozulmasın.','{combo} üst üste. Şans diyenlere haber ver: bu sistem.'],bad:['Yanlış. Şıkkı okumadan işaretlemek strateji değil, kumar.','Yanlış. Açıklama ekranda duruyor, kaydırmadan bile okunuyor.','Yanlış. “Bunu biliyordum” puana yazılmıyor.','Yanlış. Hata defterinde yer var, oraya gidiyor.','Yanlış. Neyse ki sınav bugün değil. Bugün bu ders var.'],badrep:['{skill} yine. Aynı tuzağa üçüncü gelişin artık tuzağın suçu değil.','{skill} aynı yerden yanlış. Kuralı okumak bedava.','Aynı hata, aynı yer. Bu sadakat başka yerde lazımdı.'],perfect:['Hatasız. Şaşırdım. Bunu yüzüne bir daha söylemeyeceğim.','Tam puan, {n}. Sınav günü de aynısı, olur mu?','Hatasız ders. Burada yapıyorsun, bir de sınavda yap.'],okay:['İyi ders. Efsane değil ama sınav sabahı bunun için pişman olmazsın.','Fena değil. “Fena değil” bugün yeter, sınavda yetmez.','İyi bir ders. Yarın da aynısı, tesadüf olmasın.'],poor:['Bu ders zor geçti. Hata defteri açık, kendini ona anlat.','Zor ders. Bu da bir veri: nerede zorlandığını artık biliyoruz.','Kötü ders, ama hiç ders yapmamaktan iyidir. Bunu kanıtlamam gerekmiyor.'],risk:['Saat {h}. {streak} günlük seri, 5 dakikalık dersle kurtulur. Ama “birazdan” demek tabii daha rahat.','Seri tehlikede. Ders kısa, bahaneler uzun. Hangisi kazanacak?','{streak} gün emek, “yapamadım” ile bitmesin. Tek ders.','Saat {h}. Takvim seni beklemiyor, ben de fazla beklemem.'],late:['Saat {h}. Sınav sabahı “keşke” demenin en erken provası bu.','Saat {h}. Uykusuz beyin soruyu da şıkkı da yanlış okur. Yat.','Bu saatte çalışmak azim değil, kötü planlama. Yat, yarın yap.'],done:['Bugünlük tamam. Yarın da aynısı: düzen, motivasyondan uzun yaşar.','{xp} XP. Güzel. Ama {uni} bunu tek günde görmüyor.','Bitti. “Bu hafta başlarım” diyenler hâlâ başlayamadı. Sen başladın.'],idle:['{n}, “bu hafta başlarım” cümlesi geçen hafta da geçerliydi. Başla.','Hedef {target}. Telefondaki diğer her şey seni oraya götürmüyor.','Bir bölüm daha mı, bir ders daha mı? Bu seçimi hep ilkine bırakıyoruz.','Yeşil baykuşun serisini tutuyorsun, buradakini unuttun mu?','Bluebook’u sınav sabahı ilk kez açmak, acı bir sürpriz olur.','Desmos kapalı, sen açıksın. Şimdi tersi olsun.','Sınav sabahı panik mi, bugün ders mi? İkisinden biri seçilecek.','Telefon elinde. Ders açmak için aynı hareket yeter.','Gece 3’te “son bir soru” diyen sen, gündüz neredesin?','Kaydırmak da bir spor ama SAT’ta puan vermiyor.'],lost:['Seri sıfırlandı. Takvim bunu sildi, ben silmedim.','Seri gitti. Sınav tarihi hâlâ yerinde. Farkı düşün.','Seri sıfır. Sıfırdan başlamak bedava, bahane bulmak zaman alıyor.'],comeback:['{days} gün yoktun. Sınav tarihi bu sürede ara vermedi.','{days} gün sonra döndün. Hoş geldin, hesap hâlâ açık.','{days} gün. Güzel tatildi herhalde. Şimdi bir ders.'],due:['{due} konu unutulmak üzere. Öğrenip bırakmak, öğrenmemekle aynı sonuç.','{due} konu tekrar bekliyor. “Bunu görmüştüm” demek, çözmek değil.'],rem:['{skill} tekrar bekliyor. Atlayarak ilerlemek, dosyayı kaydetmeden kapatmaya benziyor.','{skill} seni bekliyor. İlk seferde anlamamak normal, üçüncü seferde atlamak seçim.']},
P:{good:['Aferin! Bunu bir çaya değer buluyorum.','Doğru. Bu hızla sınav sabahı bile sakin geçer.','Doğru! İşte bu, “yarın başlarım”ın tam tersi.','Doğru. Misha’ya söylemem, kıskanır.'],combo:['{combo} üst üste. “Bir bölüm daha” diyenler bile bu kadar tutarlı değil.','{combo} doğru. Seri bozulmasa yeşil baykuş bile imrenir.','{combo} üst üste. Kuyruğum bile saymayı bıraktı, sen bırakma.'],bad:['Olmadı. Açıklamayı oku, yanlışlar bedava ders veriyor.','Yanlış. “Bunu biliyordum” sınavda puan getirmiyor, kuralı oku.','Yanlış ama hata defterinde yer var. Birlikte bakalım.','Yanlış. Şıkları sonuna kadar okumak, ilk ikna edici olana kapılmaktan iyi.'],badrep:['{skill} yine. Aynı yer, aynı şık. Bir de grafiğe çizmeyi dene.','{skill} bir daha. Nazikçe söylüyorum: kuralı oku.'],perfect:['Hatasız! Bugün çay da gurur da sende.','Mükemmel. Misha “idare eder” derdi, ama ben görüyorum.'],okay:['İyi ders. Yarın aynısı, ortasında bir mola.','Güzel. Mola ver ama “bir bölüm” maratonuna dönüşmesin.'],poor:['Zor ders oldu. Çay iç, yanlışlara birlikte bakalım.','Bu sefer olmadı. Kötü bir ders, hiç yapılmayan dersten iyidir.'],place:['Karne geldi. Misha sert olur ama ben sana bakıyorum: yalnız değilsin.','Tanı sınavı bitti. Şimdi çay, sonra plan. Plan kısmını atlama.'],mock:['Deneme bitti, nefes al. Puan kaba bir tahmin, yanlışlar asıl hazine.','Sınav sabahı panik değil, bu deneme hatırlanacak.'],idle:['Misha sert, ben yumuşağım. İkimiz de aynısını söylüyoruz: bir ders.','Desmos’u unutma. Taktik sekmesinde bekliyorum, tıklamak da bedava.','{uni} için bugün küçük bir adım yeter. “Küçük”, “hiç” demek değil.','“Bir bölüm daha” deyip üç bölüm izleyenleri bilirim. Dersle de aynı mantık: birini başlat.','Bluebook’u sınavdan önce bir kez açmak iyi fikir. Bugün başlamak daha iyi.','Yarın başlarım, dün de aynısını demiştin. Sevgiyle söylüyorum.']}
};
JK.M.idle=JK.M.idle.concat(JOKES.rus,JOKES.uni);
JK.M.idle.push('{dream}: bunu sen yazdın. Şimdi bir dersle sadık kal.','{dream} hedefin. Eksik olan tek şey: ders.');
JK.P.idle.push('{dream}… Bunu yazan sendin. Şimdi bir ders, bir de çay.');
JK.M.prime=['Senin saatin geldi, {n}. “Birazdan” demek için artık geç.','Çalışma saatin. Bahane listeni sonra yazarsın.'];
JK.P.prime=['Çalışma saatin geldi, çay demlendi. “Birazdan”lar bitti.','Tam zamanı, {n}. Bir ders, bir yudum çay.'];
