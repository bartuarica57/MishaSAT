# Misha SAT

[![Web](https://github.com/bartuarica57/MishaSAT/actions/workflows/pages.yml/badge.svg)](https://github.com/bartuarica57/MishaSAT/actions/workflows/pages.yml) [![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-7c3aed.svg)](LICENSE) [![Yıldız](https://img.shields.io/github/stars/bartuarica57/MishaSAT?color=7c3aed)](https://github.com/bartuarica57/MishaSAT/stargazers)

<img src="docs/img/banner.png" alt="Misha SAT ekran görüntüleri" width="100%">

Dijital SAT'a hazırlanmak için ücretsiz bir uygulama. Tarayıcıda ve Android'de çalışır, internetsiz de açılır. Hesap, reklam ya da takip yok.

Hedef üniversiteni ve puanını seçiyorsun, uygulama çalışma yolunu buna göre kuruyor. Sana iki karakter eşlik ediyor: koçun Misha (sert bir Rus ayısı) ve Desmos derslerine, sınav taktiklerine bakan Pamuk (Türkiye'den bir Van kedisi). Bir gün çalışmazsan serin üzerinden seni iğnelerler.

<!-- latest:start -->
**Son sürüm (English notes): [v0.9.4](https://github.com/bartuarica57/MishaSAT/releases/tag/v0.9.4)** (2026-12-31)

- Winter theme (New Year and Orthodox Christmas), on from 1 December to 14 January, can be switched off in settings
- Universities: Johns Hopkins, Northwestern, Vanderbilt, Rice, USC, Notre Dame
- More questions: new Text Structure, Tone, Cross-Text, Vocabulary and Concision questions, and a larger question bank
- Keyboard: A–D keys pick an answer; up/down arrows move between choices in lessons
- Math is shown like real math. Fractions are stacked (numerator over denominator), exponents are real superscripts, square roots get a bar, and `×` `÷` `−` `≤` `≥` `π` replace `*`, `/`, `-`, `<=`, `>=`, `pi`. Applies to questions, answer choices, explanations, worked examples and the mock test review. Plain text like “and/or” or “km/h” is left alone. Desmos lessons now show both what to type and how it looks on screen

Full list: [CHANGELOG.md](CHANGELOG.md)
<!-- latest:end -->

**Dene:** https://bartuarica57.github.io/MishaSAT/
**Android:** [APK'yı indir](https://github.com/bartuarica57/MishaSAT/releases/download/apk-latest/Misha-SAT.apk) (her push'ta yeniden derlenir; Android bilinmeyen kaynak izni isteyebilir).

<table>
<tr>
<td><img src="docs/img/home.png" alt="Yol" width="200"></td>
<td><img src="docs/img/lesson.png" alt="Ders" width="200"></td>
<td><img src="docs/img/tactics.png" alt="Desmos dersleri" width="200"></td>
<td><img src="docs/img/target.png" alt="Hedef ekranı" width="200"></td>
</tr>
</table>

## Ne yapıyor

Dört aşamada 39 beceri var, Math ve Reading & Writing hedefine göre karışık geliyor. Her becerinin kısa bir anlatımı, sonra alıştırması var. Yeterince doğru yapmadan sonraki konuya geçemiyorsun, sürekli kaçırdığın konuya yoluna bir tekrar ünitesi ekleniyor. Baştaki tanı sınavı bildiklerini atlatıyor. Sonra gerçek sınavın iki modüllü formatını izleyen, gerçek sınavdaki gibi bilgisayarda çözülen süreli denemeler (telefonun eş cihaz olarak canlı durumu izleyebilir), hata defteri, kelime defteri (İngilizce kelimeye dokun) ve Misha'nın bir örneği adım adım çözdüğü özel dersler var.

Taktik sekmesinde dokuz Desmos dersi ve sınav taktikleri duruyor. Her şey cihazında saklanıyor.

## Durum

Türkçe ve İngilizce tam. Rusçada şimdilik menüler, maskot replikleri ve derslerin yaklaşık onda biri var, bu yüzden bazı açıklamalar hâlâ Türkçe görünüyor. En büyük açık iş çeviri, bkz. [CONTRIBUTING.md](CONTRIBUTING.md).

Sorular özgün, gerçek SAT sorusu değil ve birkaçı büyük ihtimalle hatalı. Puan tahminleri kaba bir fikir verir, tahmin değildir. Hatalı soru bulursan issue aç. Proje College Board ile bağlantılı değil; SAT onların markası, Desmos da Desmos Studio'nun.

## Öğretmenler için

Plan bağlantısı, gönderilebilir ilerleme raporu, meydan okuma bağlantıları ve takvim dışa aktarma: [docs/for-teachers.md](docs/for-teachers.md) (İngilizce).

## Kendi bilgisayarında çalıştır

```bash
npm ci
npm test            # tüm dersleri oynatır, soru bankasını ve çevirileri denetler
npx serve .         # herhangi bir statik sunucu olur; index.html'i doğrudan açarsan service worker çalışmaz
```

## Nasıl yapıldı

Web sürümünde framework de derleme adımı da yok: `index.html` sırayla düz JavaScript dosyalarını yüklüyor, durum tek bir nesnede `localStorage`'da tutuluyor. Sorular elle yazılmış bankalar ve `data/` içindeki küçük şablon üreteçlerinden geliyor. Android uygulaması aynı dosyaların Capacitor ile paketlenmiş hâli. Daha uzun anlatım [docs/DEVELOPER.tr.md](docs/DEVELOPER.tr.md) içinde, yayın notları [docs/YAYIN.md](docs/YAYIN.md) içinde.

## Yol haritası

Rusça çevirinin bitmesi, çevrimdışı Rusça kelime listesi, hata defteri için aralıklı tekrar, iOS sürümü. Başlangıç görevlerinin listesi [docs/good-first-issues.md](docs/good-first-issues.md) içinde.

## Yardım lazım

Rusça çeviri, hatalı soru avı, üniversite profilleri, yeni Desmos dersleri, bir de iOS sürümü (Mac gerekiyor). Küçük pull request'leri incelemek daha kolay.

## Teşekkürler

<a href="https://github.com/bartuarica57/MishaSAT/graphs/contributors"><img src="https://contrib.rocks/image?repo=bartuarica57/MishaSAT" alt="Katkıda bulunanlar"></a>

[![Yıldız geçmişi](https://api.star-history.com/svg?repos=bartuarica57/MishaSAT&type=Date)](https://star-history.com/#bartuarica57/MishaSAT&Date)

## Lisans

MIT. [LICENSE](LICENSE) ve [docs/PRIVACY.md](docs/PRIVACY.md).

English: [README.md](README.md)
