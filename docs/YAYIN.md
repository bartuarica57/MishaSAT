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

## 6) Çeviri (EN/RU), API'siz
Arayüz (menüler, düğmeler) `data/i18n.js`'te hazır. Kalan metinler (soru açıklamaları, beceri anlatımları, Desmos, rozetler, replikler) parça parça çevrilir:
```bash
node tools/translate.js                  # durum: kaç metin çevrildi?
node tools/translate.js todo en 150      # sıradaki 150 metni tools/i18n-cache/en.todo.json'a yazar
# dosyadaki boş değerleri çevir ({n}, {uni}, {=c-b} gibi yer tutucuları aynen koru)
node tools/translate.js build            # doldurulanları alır, yer tutucuları denetler, data/i18n_content.js üretir
npm test
```
Çeviriyi bir insan (PR), ya da sohbette Claude yapabilir. Çevrilmemiş metin Türkçe görünmeye devam eder, hiçbir şey bozulmaz. Düzeltmek için `tools/i18n-cache/en.json` ve `ru.json` dosyalarını elle düzenleyip `build` çalıştırman yeter. Kelime sözlüğü çevrimdışıdır ve Türkçedir (`data/dict.js`); uygulama hiçbir sunucuya istek göndermez.

## 7) Sürüm çıkarma
`package.json` ve `sw.js` içindeki `CACHE` sürümünü artır, `git tag v0.9.1 && git push --tags`.
