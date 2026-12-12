// Web dosyalarını www/ klasörüne kopyalar (GitHub Pages ve Capacitor aynı klasörü kullanır).
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),W=path.join(R,'www');
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W);
['index.html','manifest.webmanifest','sw.js','icon.svg','css','js','data'].forEach(f=>fs.cpSync(path.join(R,f),path.join(W,f),{recursive:true}));
console.log('www/ hazır');
