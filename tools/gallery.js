// Maskot galerisi: tüm ifadeleri SVG olarak yazar (tools/gallery/ ve docs/maskotlar.html). Kullanım: node tools/gallery.js [çıktı-klasörü]
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),out=process.argv[2]||path.join(root,'tools/gallery');
const M=new Function(fs.readFileSync(path.join(root,'js/mascot.js'),'utf8')+';return {bear,cat,BEAR_MOODS,CAT_MOODS}')(),{bear,cat}=M,BM=M.BEAR_MOODS,CM=M.CAT_MOODS;
fs.mkdirSync(out,{recursive:true});
const files=[];
BM.forEach(m=>{const f=path.join(out,'misha-'+m+'.svg');fs.writeFileSync(f,bear(m,200));files.push(f)});
CM.forEach(m=>{const f=path.join(out,'pamuk-'+m+'.svg');fs.writeFileSync(f,cat(m,200));files.push(f)});
const card=(n,svg)=>`<figure><div>${svg}</div><figcaption>${n}</figcaption></figure>`;
const html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Maskot galerisi</title>
<style>body{font:15px system-ui;margin:0;padding:24px;background:#f6f3ff;color:#2a1f4d}h1{margin:0 0 16px}h2{margin:28px 0 10px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}figure{margin:0;background:#fff;border-radius:16px;padding:10px;text-align:center;box-shadow:0 2px 8px #0001}figure svg{width:100%;height:auto}figcaption{font-size:13px;color:#6b5fa0}
.blink{transform-box:fill-box;transform-origin:center;animation:blink 5.5s infinite}@keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}</style>
<h1>Maskot galerisi</h1><p>Bu sayfayı <code>node tools/gallery.js</code> üretir. Yeni ifade eklemek için <code>js/mascot.js</code> dosyasına bak.</p>
<h2>Misha</h2><div class="g">${BM.map(m=>card(m,bear(m,200,0))).join('')}</div>
<h2>Misha rütbeleri (0–6)</h2><div class="g">${[0,1,2,3,4,5,6].map(r=>card('rütbe '+r,bear('happy',200,r))).join('')}</div>
<h2>Pamuk</h2><div class="g">${CM.map(m=>card(m,cat(m,200))).join('')}</div>`;
fs.writeFileSync(path.join(root,'docs/maskotlar.html'),html);
console.log(files.length+' SVG yazıldı: '+out);
