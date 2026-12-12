# Yayın rehberi: GitHub, web, Android, iOS, çeviri

## 1) GitHub'a yükle
```bash
git init && git add . && git commit -m "Misha SAT v0.9"
git branch -M main
git remote add origin https://github.com/<kullanici>/misha-sat.git   # önce GitHub'da boş repo aç
git push -u origin main
```
`package-lock.json` repoda kalmalı (CI `npm ci` kullanır). `www/`, `android/`, `ios/`, `node_modules/` .gitignore'da; CI üretir.

## 2) Web sürümü (GitHub Pages)
1. Repo > Settings > Pages > Source: **GitHub Actions**.
2. `main`'e her push, `Web (GitHub Pages)` iş akışını çalıştırır: testler geçerse yayınlanır.
3. Adres: `https://<kullanici>.github.io/misha-sat/`. Uygulama göreli yollar kullanır, alt klasörde sorunsuz çalışır. Telefonda "Ana ekrana ekle" ile PWA gibi kurulur.

## 3) Android
**Hazır APK (kurulum gerektirmez):** Actions > `Android APK` > Run workflow. Bitince "Artifacts" altından debug APK'yı indir. `v0.9.0` gibi bir etiket (tag) atarsan APK Releases'e de eklenir.
**Kendi bilgisayarında:** Node 24+, Android Studio (JDK 21) kur, sonra:
```bash
npm ci && npx cap add android
npx capacitor-assets generate --android   # assets/ klasöründeki ikon ve açılış ekranı
npm run android                            # Android Studio açılır, Run'a bas
```
**Google Play:** (1) `capacitor.config.json` içindeki `appId` değerini kendi benzersiz kimliğinle değiştir (ör. `io.github.kullanici.mishasat`); Play'e yüklendikten sonra değişmez. (2) Android Studio > Build > Generate Signed Bundle (AAB) ile kendi keystore'unla imzala; keystore dosyasını ve şifresini **repoya koyma, yedekle**. (3) Play Console hesabı tek seferlik 25 USD; gizlilik politikası olarak `docs/PRIVACY.md`'nin Pages adresini ver.

## 4) iOS
Mac, Xcode ve Apple Developer hesabı (yıllık 99 USD) gerekir. `npx cap add ios && npm run ios`, Xcode'da Signing ekibini seç, cihazda dene, sonra App Store Connect'e yükle. Mac yoksa önce Android ve web ile yayına çık.

## 5) Bildirimler (mobil)
Uygulama kapalıyken de çalışır: yerel bildirimler önümüzdeki 5 gün için planlanır (en fazla 60) ve uygulama her açıldığında ya da ders bitince yenilenir. Bugünkü ders bittiyse bugünün bildirimleri iptal edilir. Android 13+ izin ister (Ayarlar > Bildirimleri aç).

## 6) Tam çeviri (EN/RU)
Elle yazılmış sözlük (arayüz) `data/i18n.js`'te. Kalan ~2.800 metin (açıklamalar, beceri anlatımları, Desmos, rozetler, replikler) Claude API ile çevrilir:
```bash
node tools/i18n-extract.js                        # kaç metin var?
ANTHROPIC_API_KEY=sk-... npm run translate        # en+ru, yaklaşık 110 istek/dil, önbelleğe alınır
npm test                                          # yer tutucular bozulmuş mu kontrol eder
```
Çıktı `data/i18n_content.js` (repoya koy). Çevirileri `tools/i18n-cache/en.json` ve `ru.json` içinde düzeltebilirsin; yeniden çalıştırınca elle düzeltmeler korunur, sadece yeni metinler çevrilir. Rusça ve İngilizce konuşan birine gözden geçirt. Model: `MODEL=...` ile değiştirilebilir. Yeni Türkçe metin eklediğinde komutu tekrar çalıştırman yeter.

## 7) Sürüm çıkarma
`package.json` ve `sw.js` içindeki `CACHE` sürümünü artır, `git tag v0.9.1 && git push --tags`.
