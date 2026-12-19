// Web dosyalarını www/ klasörüne kopyalar (GitHub Pages ve Capacitor aynı klasörü kullanır).
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),W=path.join(R,'www');
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W);
['index.html','manifest.webmanifest','sw.js','icon.svg','icons','css','js','data','vendor'].forEach(f=>fs.cpSync(path.join(R,f),path.join(W,f),{recursive:true}));
fs.mkdirSync(path.join(W,'img'));['home','lesson','tactics','target'].forEach(n=>fs.copyFileSync(path.join(R,'docs/img',n+'.png'),path.join(W,'img',n+'.png')));   // PWA ekran görüntüleri
fs.copyFileSync(path.join(R,'docs/img/social-preview.png'),path.join(W,'og.png'));   // link önizleme görseli
// build.json: mobil uygulamanın uzaktan güncellemesi bunu okur (bkz. sw.js).
//  b: derleme zamanı (daha büyük = daha yeni), v: sürüm, native: Capacitor eklentilerinin özeti (değişirse APK güncellemesi gerekir)
const crypto=require('crypto'),pkg=require(path.join(R,'package.json'));
const walk=(d,b='')=>fs.readdirSync(path.join(d,b),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d,b+e.name+'/'):[b+e.name]);
const files=walk(W).filter(f=>f!=='sw.js'&&f!=='build.json'&&f!=='og.png'&&!f.startsWith('img/')).sort();
const native=crypto.createHash('sha1').update(JSON.stringify(Object.entries(pkg.dependencies).filter(([k])=>k.startsWith('@capacitor/')).sort())).digest('hex').slice(0,8);
const v=(fs.readFileSync(path.join(R,'js/about.js'),'utf8').match(/APP_V='([^']+)'/)||[])[1]||pkg.version;
fs.writeFileSync(path.join(W,'build.json'),JSON.stringify({b:Math.floor(Date.now()/1000),v,native,files}));
console.log('www/ hazır, build.json: '+files.length+' dosya');
