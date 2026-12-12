# Misha SAT

SAT'ta 1550+ hedefleyen, Duolingo tarzı çalışma uygulaması. Maskot: uşanka takan Misha.
Sıfır bilgiden başlayıp tam puana kadar götürmeyi hedefler. Tek başına çalışan statik web uygulaması (PWA), sunucu gerekmez.

## Özellikler (v0.4)
- **Seviye tespit sınavı** (16 soru) ya da sıfırdan başlama. Bildiğin konular atlanır.
- **4 aşamalı müfredat** (Temel, Çekirdek, İleri, Zirve), 39 beceri: Math 22, Reading & Writing 17. Her beceri: anlatım kartı, alıştırmalar, beceri sınavı.
- **Misha seni toparlıyor:** Bir konuda son cevapların zayıfsa yoluna o konunun tekrar ünitesi (yeniden anlatım, rehberli alıştırma, kontrol sınavı) otomatik eklenir. Aralıklı tekrar ve günlük tekrar dersi var.
- **Hedef üniversite programları** (MIT, Harvard, Yale, Stanford, Princeton, Genel): konu sırası ve Math/R&W dengesi değişir.
- **Detaylı yanlış analizi:** doğru cevap, seçtiğin şıkkın neden olmadığı, adım adım çözüm, konu kuralı. İpucu butonu.
- **Sorular İngilizce.** Bilmediğin kelimeye dokununca Türkçe anlamı çıkar, kelime defterine eklenir, kelime turu yapılır.
- **Mini deneme:** 4 süreli modül, ikinci modülün zorluğu ilk modüle göre değişir, sonunda kaba puan aralığı.
- Seri, seri dondurma, XP, günlük hedef, hata defteri, haftalık etkinlik grafiği.
- Bildirimler (sessiz saatler ve sıklık ayarlı), telefona/PC'ye yüklenebilir (PWA). PC'de klavye: 1-4 şık, Enter.

## Çalıştırma
Yerelde: bu klasörde `python -m http.server 8000`, sonra http://localhost:8000
(`index.html`'e çift tıklamak da çalışır, ama bildirim ve PWA kurulumu için sunucu gerekir.)
GitHub Pages: repo, Settings, Pages, branch `main` / root.

## Klasör yapısı
- `index.html`, `css/style.css`
- `js/` motor (`engine.js`), ekranlar (`views.js`, `flow.js`), yardımcılar, ikonlar, maskot
- `data/skills.js` beceri ağacı ve anlatımlar
- `data/gen_a.js`, `data/gen_b.js` Math için soru üreteçleri (cevabı kodla hesaplar, sınırsız soru)
- `data/q_rw.js`, `data/q_legacy.js` elle yazılmış sorular
- `data/dict.js`, `data/dict2.js` sözlük, `data/unis.js` üniversite programları

## Yeni soru eklemek
`data/q_rw.js` içindeki listeye bir satır ekle:
`['r-sv', zorluk(1-3), 'soru', ['A','B','C','D'], doğruİndeks, 'açıklama', ['A neden olmaz','','C neden olmaz','D neden olmaz']]`
Doğru şıkkın neden-olmaz alanı boş kalır. Beceri kimlikleri `data/skills.js` içinde.

## Bilinen sınırlar
- Reading & Writing becerilerinin çoğunda şimdilik 2-5 soru var; ders içinde tekrar görürsün. Bu, bir sonraki büyük iş.
- Soruların hepsi özgündür, College Board'un gerçek sorusu değildir. Zor sorularda çözümleri yine de kendin kontrol et.
- Deneme puanı kısa bir testten çıkan kaba tahmindir, gerçek SAT puanı değildir.
- Hedef doğruluk yüzdeleri kendi çalışma hedefindir, üniversitelerin resmî şartı değildir.
- Web sürümünde bildirimler uygulama/sekme açıkken çalışır. Ana ekran widget'ı ve kapalıyken bildirim için yerel mobil uygulama gerekir.
- Sözlükte olmayan kelime için internetten çeviri denenir, her zaman tam doğru olmayabilir.

## Misha'nın sertlik seviyesi

Replikler `data/lines.js` içinde. Her anahtar için 3 seviye var: Yumuşak, Sert, Acımasız. Seviye `S.tone` (0-2) ile tutulur, onboarding'de ve Ayarlar'da seçilir.

- Yeni replik eklerken ilgili anahtarın üç dizisine de ekle. Boş bırakırsan Yumuşak seviyedeki replik kullanılır.
- Kural: Misha davranışa ve sonuca sert çıkabilir ("dersi yapmadın", "bu yanlıştı"), kişiyi aşağılayamaz (zekâ, görünüş, aile vb.). Kullanıcılar 9-12. sınıf, bunu koru.
- Son 3 dersin ortalaması %40'ın altındaysa `etone()` sertliği otomatik bir kademe düşürür.
- Replik çekmek için `say('anahtar',{degisken})` kullan.

## Tanı sınavı (js/engine.js, "tanı sınavı" bölümü)

- Her beceriden 1 soru: en fazla 39 soru (Math 22, R&W 17). İki bölüm sırayla ilerler.
- Zorluk, bölümdeki son iki cevaba göre ayarlanır. Bir aşamada doğruluk %40'ın altına düşerse o bölümde üst aşamalar sorulmaz.
- "Bilmiyorum" seçeneği var. Doğru bilinen konular atlanır, birkaç gün sonra kısa tekrar kontrolüne girer. Yanlış ya da bilinmeyenler yola eklenir.
- Sonuç `S.diag` içinde saklanır, Misha'nın karnesi (`placeres`) ve Hedef sekmesinden tekrar açılır.

## Soru şeması

Bir soru nesnesi: `{id, skill, c:'M'|'RW', d:1-3, q, o:[4 şık], a:doğruİndex, e:açıklama, w:[şık başına neden], r:ipucu}`. İsteğe bağlı alanlar:

- `p`: soru metninin üstünde gösterilen paragraf (`\n` satır atlar). Cross-text için "Text 1 / Text 2" aynı alanda.
- `t:'fill'` ve `ans:[...]`: cevabı kendin yazdığın soru (grid-in). `1/2` ile `0.5` eşit sayılır (`fillOk`). Math üreteç sorularının yaklaşık %22'si sayısal cevaplıysa otomatik fill'e dönüştürülür (`toFill`, tanı sınavında dönüştürülmez).

## Yeni soru eklemek

- **Paragraflı R&W:** `data/q_rw2.js` içindeki diziye bir satır ekle: `[beceri, zorluk, paragraf, soru, DOĞRU şık, [3 yanlış şık], açıklama, [4 neden: doğru için '']]`. Yükleyici doğru şıkkı başa koyar, uygulama karıştırır. Hatalı satır olursa sayfa açılırken hata verir, bu istenen davranış.
- **Şablonlu R&W:** `data/gen_c.js` (zaman, zamir, kesme/virgül, cümle sınırları, paralellik, sadelik). Yeni şablon: `g('beceri-id',d=>mc(soru,doğru,[[yanlış,neden],...],açıklama))`.
- **Math:** `data/gen_a.js` ve `gen_b.js`.
- Metinleri kendin yaz ya da tamamen özgün olsun. Telifli SAT sorusu ya da College Board metni repoya koyma.
- Yeni `.js` dosyası eklersen `index.html` ve `sw.js` listesine ekle, `CACHE` sürümünü artır.

## Diğer

- **Rütbe ve rozetler:** `rankOf()`, `BADGES` (js/engine.js). XP ile rütbe artar, 20 rozet var. Yeni rozet: `BADGES` dizisine bir satır.
- **Deneme boyutları:** Mini (8 soru), Orta (12-14), Tam (27+27 R&W, 22+22 Math, 134 dk). `MOCK_PLANS`.
- **Yedek:** Ayarlar > Yedeği indir / yükle (JSON). İlerleme `localStorage`'da.
- **Soru bildirimi:** "Soru hatalı mı?" butonu `S.reports`'a yazar, Ayarlar'dan kopyalanır.
- **Tema ve ses:** otomatik/açık/koyu, ses ve titreşim ayarları.

## Kalıp (şablon) sistemi: 500 nitelikli + 500 kolay hedefi

Soru sayısını büyüten şey sayı değişimi değil **kalıp çeşitliliğidir**. Bir kalıp, SAT'ta sık çıkan bir soru tipini kısa bir tanımla yazar; sayılar, isimler ve konular her seferinde değişir.

```js
T({s:'m-lin1', d:1,                              // beceri, zorluk (1 kolay, 2 orta, 3 zor)
   q:'If {*a}x{+b} = {c}, what is the value of x?',
   v:{a:'2..9', x:'-6..12!0', b:'-9..9!0', c:'a*x+b'},   // değişkenler
   a:'x',                                         // doğru cevap
   w:[['(c+b)/a','İşareti ters taşımışsın.'], ...],     // çeldiriciler: [ifade, neden]
   e:'{*a}x = {=c-b}. x = {x}.'});                // açıklama
```

- Dosyalar: `data/tpl_m1..m3.js` (Math), `data/tpl_r1..r2.js` (R&W). Motor: `data/tpl.js` (söz dizimi en üstteki yorumda).
- Paragraflı soru için `p:'...'` ekle. Sabit liste gerekirse `tn:"['a','b']"` (düz dizi yazarsan motor ondan birini seçer).
- Her çeldirici, doğru cevabın bozulmuş bir hâli olmalı ve kendi nedeni yazılmalı.
- **Telif:** Kalıp SAT'taki soru *tipini* alır. Gerçek bir SAT sorusunu ya da College Board metnini kopyalayıp sayısını değiştirme.
- Yer tutucudan sonra Türkçe ek yazma (`{a}’nın` yanlış), `audit` bunu yakalar.

### Araçlar

```
node tools/audit.js              # tüm kalıpları dener, hedefe ilerlemeyi gösterir (hata varsa çıkış kodu 1)
node tools/audit.js m-lin1 --samples   # bir becerinin örnek sorularını yazdırır: matematiği gözle kontrol et
node tools/build-bank.js --per 40      # bank/ klasörünü üretir (stabil kimlikli soru listesi + istatistik)
```

- **Kimlik:** `g:<beceri>:<zorluk>:<tohum>`. Aynı kimlik her zaman aynı soruyu verir (`regenById`). "Soru hatalı mı?" bildirimindeki kimlikten soruyu bulup düzeltebilirsin.
- `bank/` uygulama için gerekli değil, doğrulama ve gözden geçirme içindir. İstersen repoya koy, istersen CI'da üret.
- **Yeni kalıp eklemeden önce** `node tools/audit.js` çalıştır, çıktı 0 hatalı şablon göstermeli.

## Misha'dan özel ders (js/tutor.js)

Ana sayfadaki “Misha’dan özel ders iste” düğmesi, konu ekranındaki “Misha’dan özel ders iste” düğmesi ve zayıf konu satırlarındaki “Özel ders” düğmesi ile açılır. Düşük puanlı bir dersin sonunda da önerilir.

1. **Kural:** konunun özeti (`SKILLS[...].learn`).
2. **Misha çözüyor:** örnek, adım adım açılır.
3. **Benzer soru + tuzaklar:** şablondan üretilen bir soru; çözüm açılınca her yanlış şıkkın hangi hatadan geldiği gösterilir (çeldirici nedenleri `w` alanından).
4. **Seviye ayarlı alıştırma (en fazla 8 soru):** iki doğru → bir üst seviye, yanlış → bir alt seviye ve **aynı kalıptan yeni sayılarla** bir soru daha (`genTplSeeded`). Zor seviyede üç doğru → ustalık.
5. **Sonuç:** Misha'nın yorumu (sertlik seviyene göre), XP, rozet. Konu birkaç gün sonra günlük tekrara girer.

Misha "Misha seçsin" için sırayla şunlara bakar: son sorularda zorlanılan konu, hâkimiyeti düşük konular, tanı sınavında eksik çıkanlar, yoldaki sıradaki konu (`tutorSuggest`). Replikler `data/lines.js` içinde `tut*` anahtarlarıdır.

## Testler

```
node tools/audit.js     # kalıpları dener, bölüm bazında hedefe ilerlemeyi gösterir
node tools/e2e.js       # tarayıcısız uçtan uca test: 39 beceri dersi, tanı sınavı, tam deneme, özel ders, ekranlar
node tools/build-bank.js --per 40
```

## Özgünlük ve telif

Bu repodaki tüm soru metinleri, sayılar, çeldiriciler ve açıklamalar bu proje için yazılmıştır. Hiçbir soru College Board'un ya da başka bir yayıncının sorusundan kopyalanmamıştır. Kalıplar SAT'ta sık görülen soru *tiplerinden* esinlenir (ör. "iki denklemden x'i bul", "kalan teoremi", "dangling modifier"); soru tipi telif konusu değildir, ama tip aynı olduğu için bazı soruların resmî sorulara benzemesi mümkündür.

Yayımlamadan önce öneri: rastgele 20-30 soru seçip (`node tools/audit.js <beceri> --samples`) hem doğruluğunu hem benzerliğini gözle kontrol et. Paragraflardaki gerçek bilgiler (Eiffel Kulesi, bambu, "robot" sözcüğü vb.) herkesin bildiği kamu bilgisidir; metinler özgündür. Bir sorunun hatalı olduğunu görürsen kimliğinden (`g:…`) `regenById` ile bulup ilgili kalıbı düzelt.

## Güncel sayılar

464 kalıp: Math 263, R&W 201 (kolay 162, orta/zor 302). `bank/` içinde 4.700+ benzersiz soru. Pool tabanlı R&W kalıplarının (ton, yapı, cross-text, ileri kelime) her biri 2-5 örnekli küçük havuzdur; bunlar parametrik (sayısı değişen) kalıplar kadar çeşitli değildir.

## v0.5
- Kişiselleştirme: hedef SAT puanı, sınav tarihi, zorlanılan bölüm, 2. ve 3. üniversite tercihi, kişisel haftalık plan.
- 12 yeni üniversite (`data/unis.js`), Misha şakaları (`JOKES`, `data/lines.js`), siyah-beyaz-mor tema, yeni maskot.
- v0.6: Taktik sekmesi (9 Desmos dersi, 18 taktik, `data/tactics.js`), Pamuk (Van kedisi, Türkiye’yi temsil eder, `cat()` in js/mascot.js), ana sayfada günün ipucu.
- v0.7: Durum bazlı şakalar (`JK` in data/lines.js, ~90 replik, Misha ve Pamuk). Soru geri bildiriminde Pamuk bazen Misha’nın yerine konuşur; ana ekran Misha’da kalır.
- v0.8: Çok dilli arayüz (tr/en/ru). `js/i18n.js` çeviri motoru, `data/i18n.js` sözlük ([tr,en,ru] satırları), `LINES_L`/`JK_L` repliklerin EN/RU sürümü. Çevirisi olmayan metin Türkçe görünür. Kontrol: `node tools/i18n-check.js`.
