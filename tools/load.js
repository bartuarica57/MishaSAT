// Node ortamında data/ dosyalarını yükler (index.html'deki sıraya göre). Ayrı bir bağımlılık gerekmez.
const fs=require('fs'),path=require('path');
module.exports=function load(){
  const root=path.join(__dirname,'..');
  global.window=global;
  global.document={querySelector(){return null}};
  global.localStorage={getItem(){return null},setItem(){}};
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const files=[...html.matchAll(/src="(data\/[^"]+)"/g)].map(m=>m[1]);
  let src='';files.forEach(f=>src+=fs.readFileSync(path.join(root,f),'utf8')+'\n;\n');
  (0,eval)(src);
  return {files};
};
