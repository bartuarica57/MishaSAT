# Misha SAT

<img src="docs/img/banner.png" alt="Misha SAT ekran görüntüleri" width="100%">

Dijital SAT'a hazırlanmak için ücretsiz bir uygulama. Tarayıcıda ve Android'de çalışır, internetsiz de açılır. Hesap, reklam ya da takip yok.

Hedef üniversiteni ve puanını seçiyorsun, uygulama çalışma yolunu buna göre kuruyor. Sana iki karakter eşlik ediyor: koçun Misha (sert bir Rus ayısı) ve Desmos derslerine, sınav taktiklerine bakan Pamuk (Türkiye'den bir Van kedisi). Bir gün çalışmazsan serin üzerinden şaka da yaparlar.

**Dene:** https://bartuarica57.github.io/MishaSAT/
**Android:** Actions sekmesinden "Android APK"yı çalıştırıp çıkan dosyayı indir (etiketli sürümler Releases'e de düşer).

<table>
<tr>
<td><img src="docs/img/home.png" alt="Yol" width="200"></td>
<td><img src="docs/img/lesson.png" alt="Ders" width="200"></td>
<td><img src="docs/img/tactics.png" alt="Desmos dersleri" width="200"></td>
<td><img src="docs/img/target.png" alt="Hedef ekranı" width="200"></td>
</tr>
</table>

## Ne yapıyor

Dört aşamada 39 beceri var, Math ve Reading & Writing hedefine göre karışık geliyor. Her becerinin kısa bir anlatımı, sonra alıştırması var. Yeterince doğru yapmadan sonraki konuya geçemiyorsun, sürekli kaçırdığın konuya yoluna bir tekrar ünitesi ekleniyor. Baştaki tanı sınavı bildiklerini atlatıyor. Sonra gerçek sınavın iki modüllü formatını izleyen süreli denemeler, hata defteri, kelime defteri (İngilizce kelimeye dokun) ve Misha'nın bir örneği adım adım çözdüğü özel dersler var.

Taktik sekmesinde dokuz Desmos dersi ve sınav taktikleri duruyor. Her şey cihazında saklanıyor.

## Durum

Türkçe tam. İngilizce kısmen çevrildi, Rusçada şimdilik sadece menüler var, bu yüzden bazı açıklamalar hâlâ Türkçe görünüyor. En büyük açık iş çeviri, bkz. [CONTRIBUTING.md](CONTRIBUTING.md).

Sorular özgün, gerçek SAT sorusu değil ve birkaçı büyük ihtimalle hatalı. Puan tahminleri kaba bir fikir verir, tahmin değildir. Hatalı soru bulursan issue aç. Proje College Board ile bağlantılı değil; SAT onların markası, Desmos da Desmos Studio'nun.

## Kendi bilgisayarında çalıştır

```bash
npm ci
npm test            # tüm dersleri oynatır, soru bankasını ve çevirileri denetler
npx serve .         # herhangi bir statik sunucu olur; index.html'i doğrudan açarsan service worker çalışmaz
```

## Nasıl yapıldı

Web sürümünde framework de derleme adımı da yok: `index.html` sırayla düz JavaScript dosyalarını yüklüyor, durum tek bir nesnede `localStorage`'da tutuluyor. Sorular elle yazılmış bankalar ve `data/` içindeki küçük şablon üreteçlerinden geliyor. Android uygulaması aynı dosyaların Capacitor ile paketlenmiş hâli. Daha uzun anlatım [docs/DEVELOPER.tr.md](docs/DEVELOPER.tr.md) içinde, yayın notları [docs/YAYIN.md](docs/YAYIN.md) içinde.

## Yardım lazım

İngilizce ve Rusça çeviri, hatalı soru avı, üniversite profilleri, yeni Desmos dersleri, bir de iOS sürümü (Mac gerekiyor). Küçük pull request'leri incelemek daha kolay.

## Lisans

MIT. [LICENSE](LICENSE) ve [docs/PRIVACY.md](docs/PRIVACY.md).

English: [README.md](README.md)
