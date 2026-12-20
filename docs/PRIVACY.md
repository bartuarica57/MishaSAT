# Gizlilik / Privacy
- Hesap yok, sunucu yok, reklam yok, analiz yok. Uygulama hiçbir sunucuya veri göndermez ve çalışmak için internete ihtiyaç duymaz.
- İlerleme, ayarlar ve kelime defteri sadece cihazında (localStorage) durur. Yedeği sen indirir ya da paylaşırsın.
- Bildirimler cihazda yerel olarak planlanır, hiçbir sunucudan gelmez.
- Bilmediğin kelimede "Google Translate'te aç" bağlantısına sen dokunursan tarayıcında Google'ın sayfası açılır. Bu isteğe bağlıdır.
- İsteğe bağlı sayaç: geliştirici `js/stats.js` içinde bir GoatCounter kodu girerse (varsayılan boş, yani kapalı), cihaz başına günde bir kimliksiz ziyaret sayılır ve Ayarlar'dan kapatılabilir. Kişisel veri, çerez ya da cihaz kimliği gönderilmez. Bu sayaç açıksa bu madde geçerlidir; kapalıyken hiçbir istek gitmez.
- Android uygulamasında otomatik güncelleme açıkken (Ayarlar'dan kapatılır) uygulama açılırken GitHub'a (GitHub Pages ve Releases) sürüm numarası sorulur; yeni sürüm varsa web dosyaları arka planda indirilir. Hiçbir kişisel veri gönderilmez. Kapalıyken yalnızca "Güncellemeleri denetle" düğmesine dokunduğunda istek gider.
- **Telefonunu bağla (deneme sınavı eş cihazı):** deneme bilgisayarda çözülür. Sadece sen "QR kodu göster" ya da "Bağlan" dediğinde çalışır. İki cihaz doğrudan (WebRTC) bağlanır; sınav durumu (modül, soru sayısı, kalan süre) ve sonuç cihazlar arasında gider. Cihazların birbirini bulması için herkese açık PeerJS sunucusu (0.peerjs.com) ve Google'ın STUN sunucusu kullanılır; bunlar rastgele oturum kodunu ve IP adreslerini görür, sınav içeriğini görmez. Doğrudan bağlantı kurulamazsa PeerJS'in herkese açık TURN sunucusu şifreli trafiği aktarır (içeriği okuyamaz). Sınav bitince ya da ekranı kapatınca bağlantı kapanır. Kendi sunucunu kullanmak için `js/remote.js` başındaki `RX_CFG` ayarını değiştir. Paylaşım bağlantıları (meydan okuma, plan) ad ya da ilerleme içermez.
- Sorular için: GitHub Issues.

No accounts, servers, ads or analytics. The app sends no data anywhere and works fully offline. Progress stays on your device. Notifications are scheduled locally. The optional "open in Google Translate" link only opens when you tap it.

Android app: with automatic updates on (switch in Settings), the app asks GitHub (Pages and Releases) for the version number when it starts and downloads new web files in the background. No personal data is sent. "Connect your phone" (companion for the mock test, which is solved on a computer): only runs when you tap "Show QR code" or "Connect". The two devices connect directly (WebRTC), so exam status and results travel between your devices. To let them find each other, the public PeerJS broker (0.peerjs.com) and a Google STUN server see a random session code and IP addresses, never the exam content. To use your own server, change `RX_CFG` at the top of `js/remote.js`.

Optional counter: if the maintainer enters a GoatCounter code in `js/stats.js` (empty by default, so off), one anonymous visit per device per day is counted, and users can switch it off in Settings. No personal data, cookies or device IDs are sent.

Tapping "Check for updates" in the Android app asks GitHub for the latest version number; nothing is sent otherwise. Share links (challenge, plan) contain no name or progress.
