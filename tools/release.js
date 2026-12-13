// Prepares a release: node tools/release.js 0.9.2 [--dry]
// Moves the "Unreleased" changelog section under the new version, bumps package.json, the in-app version, the service worker cache,
// and refreshes the "Latest release" block in both READMEs. It does not commit, tag or push.
const fs=require('fs'),path=require('path'),R=p=>path.join(__dirname,'..',p);
const v=process.argv[2],dry=process.argv.includes('--dry');
if(!/^\d+\.\d+\.\d+$/.test(v||'')){console.error('usage: node tools/release.js 0.9.2 [--dry]');process.exit(1)}
const today=new Date().toISOString().slice(0,10),log=fs.readFileSync(R('CHANGELOG.md'),'utf8');
const m=log.match(/## Unreleased\n([\s\S]*?)(?=\n## )/);
if(!m||!m[1].trim()){console.error('CHANGELOG.md: the "Unreleased" section is empty');process.exit(1)}
const bullets=m[1].split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2).replace(/\*\*/g,'')),top=bullets.slice(0,6);
const out={};
out['CHANGELOG.md']=log.replace('## Unreleased\n','## Unreleased\n\n## '+v+' ('+today+')\n');
const link=`https://github.com/bartuarica57/MishaSAT/releases/tag/v${v}`;
for(const [f,head] of [['README.md','Latest release'],['README.tr.md','Son sürüm (English notes)']]){
  const block=`<!-- latest:start -->\n**${head}: [v${v}](${link})** (${today})\n\n${top.map(b=>'- '+b).join('\n')}\n\nFull list: [CHANGELOG.md](CHANGELOG.md)\n<!-- latest:end -->`;
  out[f]=fs.readFileSync(R(f),'utf8').replace(/<!-- latest:start -->[\s\S]*?<!-- latest:end -->/,block);
}
const pj=JSON.parse(fs.readFileSync(R('package.json'),'utf8'));pj.version=v;out['package.json']=JSON.stringify(pj,null,2)+'\n';
if(fs.existsSync(R('package-lock.json'))){const pl=JSON.parse(fs.readFileSync(R('package-lock.json'),'utf8'));pl.version=v;if(pl.packages&&pl.packages[''])pl.packages[''].version=v;out['package-lock.json']=JSON.stringify(pl,null,2)+'\n'}
let ab=fs.readFileSync(R('js/about.js'),'utf8').replace(/const APP_V='[^']*'/,`const APP_V='${v}'`);
ab=ab.replace('const WHATSNEW={',`const WHATSNEW={${JSON.stringify(v)}:${JSON.stringify(top.slice(0,3))},`);out['js/about.js']=ab;
out['sw.js']=fs.readFileSync(R('sw.js'),'utf8').replace(/misha-v(\d+)/,(_,n)=>'misha-v'+(+n+1));
for(const f in out){if(!dry)fs.writeFileSync(R(f),out[f]);console.log((dry?'would update ':'updated ')+f)}
console.log(`\nNext:\n  npm test\n  git add -A\n  git commit -m "Release v${v}"\n  git tag v${v}\n  git push && git push origin v${v}\n`);
