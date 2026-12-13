// Prints the changelog section of one version (used by the release workflow): node tools/release-notes.js 0.9.2
const fs=require('fs'),v=process.argv[2]||'',log=fs.readFileSync(__dirname+'/../CHANGELOG.md','utf8');
const m=log.match(new RegExp('## '+v.replace(/\./g,'\\.')+'[^\\n]*\\n([\\s\\S]*?)(?=\\n## |$)'));
console.log(m&&m[1].trim()?m[1].trim():'See [CHANGELOG.md](https://github.com/bartuarica57/MishaSAT/blob/main/CHANGELOG.md).');
