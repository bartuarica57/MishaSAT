window.UNI={
 "MIT": {
  "n": "MIT",
  "target": 1560,
  "accM": 95,
  "accR": 88,
  "bias": 1,
  "mix": 0.7,
  "prog": "MIT Matematik Yolu",
  "desc": "Math ağırlıklı (≈%70) ve bir üst seviyeden zor sorular. Matematikte hata payı çok dar.",
  "weekly": [
   "Math’te her yanlışı 24 saat içinde hata defterinden tekrar çöz",
   "Math sorusu başına en fazla 75 sn hedefle",
   "Cumartesi: sadece zor Math turu",
   "Reading & Writing’i %88’in altına düşürme"
  ],
  "lines": [
   "MIT matematiği sever, hadi bir ders",
   "Hata payı küçük, o yüzden her soru önemli!",
   "Önce mantığı kur, sonra hesapla. MIT böyle düşünür."
  ]
 },
 "Harvard": {
  "n": "Harvard",
  "target": 1550,
  "accM": 90,
  "accR": 92,
  "bias": 1,
  "mix": 0.5,
  "prog": "Harvard Dengeli Yol",
  "desc": "Math ve Reading & Writing dengeli (%50/%50), bir üst seviyeden sorular. İki bölümde de istikrar.",
  "weekly": [
   "Her gün 1 Math + 1 R&W bloğu yap",
   "Okuma sorularında önce soruyu oku, sonra parçayı",
   "Haftada bir hata defteri turu",
   "İki bölüm arasındaki farkı 30 puanın altında tut"
  ],
  "lines": [
   "Harvard dengeli profil sever: Math da R&W de!",
   "İstikrar her şeyin önünde. Bugünkü dersini yap",
   "Güçlü olduğun bölüme değil, zayıf olduğuna yüklen."
  ]
 },
 "Yale": {
  "n": "Yale",
  "target": 1540,
  "accM": 88,
  "accR": 93,
  "bias": 1,
  "mix": 0.4,
  "prog": "Yale Okuma-Yazma Yolu",
  "desc": "Reading & Writing ağırlıklı (≈%60). Gramer kuralları, kelime ve çıkarımda hata istemez.",
  "weekly": [
   "Gramer kurallarını (özne-fiil, noktalama, paralel yapı) ezberle",
   "Her gün 5 yeni SAT kelimesi",
   "Çıkarım sorularında “aşırı iddialı” şıkları ele",
   "Math’i %88’in altına düşürme"
  ],
  "lines": [
   "Yale kelimeleri ve cümleleri sever",
   "Bir kelimeyi bağlamdan çözmek bir sanattır!",
   "Gramer kuralları SAT’ın en güvenli puanlarıdır."
  ]
 },
 "Stanford": {
  "n": "Stanford",
  "target": 1550,
  "accM": 92,
  "accR": 90,
  "bias": 1,
  "mix": 0.55,
  "prog": "Stanford Karma Yol",
  "desc": "Math’e hafif ağırlık (≈%55), bir üst seviyeden sorular. Hız ve doğruluk birlikte.",
  "weekly": [
   "Haftada 2 süreli tur (soru başı 70 sn)",
   "Yanlışları konuya göre grupla",
   "Math’te 2 çözüm yolu dene (cebirsel ve Desmos)",
   "Hata defterini hafta sonu boşalt"
  ],
  "lines": [
   "Stanford hız ve yaratıcılık ister",
   "Süreyi tut, sakin kal, işlemleri temiz yaz.",
   "Bir soruyu iki farklı yoldan çözmeyi dene!"
  ]
 },
 "Princeton": {
  "n": "Princeton",
  "target": 1550,
  "accM": 93,
  "accR": 90,
  "bias": 1,
  "mix": 0.6,
  "prog": "Princeton Analitik Yol",
  "desc": "Math’e ağırlık (%60), bir üst seviyeden sorular. Mantık ve titizlik.",
  "weekly": [
   "Her hatada hatanın türünü yaz (hesap, dikkat, bilgi)",
   "Math’te işlem sırasını yazarak çöz",
   "R&W’da şıkları tek tek ele",
   "Hata defterinden haftalık tur"
  ],
  "lines": [
   "Princeton titizlik ister",
   "Dikkat hatası da hatadır. Yavaş ve doğru!",
   "Her yanlışın nedenini bil, tekrarlama."
  ]
 },
 "Genel": {
  "n": "1550+",
  "target": 1550,
  "accM": 90,
  "accR": 90,
  "bias": 0,
  "mix": 0.5,
  "prog": "Genel 1550+ Yolu",
  "desc": "Seviyene uygun, dengeli (%50/%50) çalışma.",
  "weekly": [
   "Her gün en az 1 ders",
   "Hata defterini sık boşalt",
   "Haftada bir tam deneme sınavı çöz",
   "Zayıf konuya öncelik ver"
  ],
  "lines": [
   "1550 küçük adımlarla gelir",
   "Bugün bir ders, yarın bir ders. Seri kazanır!",
   "Sabır ve istikrar."
  ]
 }
};

// Ek üniversiteler: [ad, hedef puan, math ağırlığı]. Hedefler çalışma hedefidir, resmî şart değil.
[['Caltech',1560,.7],['CMU',1540,.65],['Columbia',1540,.5],['Penn',1540,.55],['UChicago',1540,.5],['Duke',1530,.5],['Dartmouth',1520,.5],['Brown',1520,.45],['Cornell',1510,.55],['NYU',1500,.5],['Georgia Tech',1470,.65],['Michigan',1450,.5],['Johns Hopkins',1540,.55],['Northwestern',1540,.5],['Vanderbilt',1540,.5],['Rice',1530,.6],['USC',1500,.5],['Notre Dame',1500,.5]].forEach(([n,t,m])=>{
 const a=m>.55?'Math ağırlıklı':m<.5?'Reading & Writing ağırlıklı':'Dengeli';
 UNI[n]={n,target:t,mix:m,bias:1,accM:Math.round(90+(m-.5)*20),accR:Math.round(90-(m-.5)*20),prog:n+' Yolu',desc:a+' çalışma programı.',weekly:['Hata defterini haftada bir boşalt','Süreli en az bir tur çöz'],lines:[n+' seni bekliyor. Bir ders!']};
});
{const g=UNI.Genel;delete UNI.Genel;UNI.Genel=g}
