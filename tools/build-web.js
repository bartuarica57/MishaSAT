// Web dosyalarını www/ klasörüne kopyalar (GitHub Pages ve Capacitor aynı klasörü kullanır).
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),W=path.join(R,'www');
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W);
['index.html','manifest.webmanifest','sw.js','icon.svg','icons','css','js','data'].forEach(f=>fs.cpSync(path.join(R,f),path.join(W,f),{recursive:true}));
fs.mkdirSync(path.join(W,'img'));['home','lesson','tactics','target'].forEach(n=>fs.copyFileSync(path.join(R,'docs/img',n+'.png'),path.join(W,'img',n+'.png')));   // PWA ekran görüntüleri
fs.copyFileSync(path.join(R,'docs/img/social-preview.png'),path.join(W,'og.png'));   // link önizleme görseli
console.log('www/ hazır');
