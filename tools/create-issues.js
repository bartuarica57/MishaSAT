// docs/good-first-issues.md içindeki görevleri GitHub issue olarak açar (gh gerekir; Actions'ta hazır).
// Kullanım: node tools/create-issues.js --dry   (sadece listeler)   |   node tools/create-issues.js   (açar; bir kez çalıştır)
const fs=require('fs'),{spawnSync}=require('child_process');
const dry=process.argv.includes('--dry'),md=fs.readFileSync(__dirname+'/../docs/good-first-issues.md','utf8');
const items=[...md.matchAll(/^\d+\.\s+\*\*(.+?)\*\*\s*(.*)$/gm)].map(m=>({title:m[1].replace(/\.$/,''),body:m[2]}));
for(const it of items){
  if(dry){console.log('-',it.title,'|',it.body.slice(0,60));continue}
  const r=spawnSync('gh',['issue','create','--title',it.title,'--body',it.body+'\n\nSee CONTRIBUTING.md for setup. Comment here if you want to take it.','--label','good first issue'],{stdio:'inherit'});
  if(r.status)process.exit(r.status);
}
console.log(items.length+' görev'+(dry?' bulundu (deneme)':' açıldı'));
