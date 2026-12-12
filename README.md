# Misha SAT 🐻🐱

**TR:** Misha (Rus ayı koç) ve Pamuk (Van kedisi) ile oyunlaştırılmış SAT hazırlık uygulaması. Hedef üniversiteye ve puana göre kişisel yol, Desmos dersleri, taktikler, tanı sınavı ve denemeler. Framework yok, sunucu yok: tarayıcıda çalışır, Capacitor ile Android/iOS'a paketlenir. Türkçe, English, Русский.

**EN:** A gamified SAT prep app coached by Misha (a strict Russian bear) and Pamuk (a Turkish Van cat). Personalised path by target university and score, Desmos lessons, test-taking tactics, diagnostic and mock tests. No framework, no backend: runs in the browser and ships to Android/iOS with Capacitor. Turkish, English, Russian.

## Çalıştır / Run
```bash
npm ci
npm test            # e2e + soru denetimi + çeviri kontrolü
npx serve .         # ya da index.html'i herhangi bir statik sunucuyla aç
```
Mobil, yayın ve çeviri: [docs/YAYIN.md](docs/YAYIN.md) · Mimari: [docs/DEVELOPER.tr.md](docs/DEVELOPER.tr.md) · Gizlilik: [docs/PRIVACY.md](docs/PRIVACY.md)

## Katkı / Contributing
Yeni soru, şablon, replik, çeviri ya da hata düzeltmesi için PR aç. Her PR'dan önce `npm test`.

## Uyarı / Disclaimer
Bu proje College Board ile bağlantılı değildir; "SAT" College Board'un tescilli markasıdır. Sorular özgündür, gerçek sınav sorusu değildir. Puan tahminleri kabaca bir göstergedir. / Not affiliated with or endorsed by College Board. Questions are original. Score estimates are rough.

MIT License.
