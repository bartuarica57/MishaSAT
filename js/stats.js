// İsteğe bağlı, anonim ziyaret sayacı. VARSAYILAN KAPALI: STATS_SITE boşken hiçbir istek gitmez.
// Açmak için GoatCounter'da (çerezsiz, açık kaynak) bir site kodu al, aşağıya yaz ve docs/PRIVACY.md'deki sayaç notunu doğru olduğundan emin ol.
const STATS_SITE='';   // örn. 'misha-sat' -> https://misha-sat.goatcounter.com
function pingStats(){   // cihaz başına günde en fazla bir kez, kimliksiz
  if(!STATS_SITE||S.noStats||typeof Image==='undefined')return;
  const t=dk();if(S.statsDay===t)return;S.statsDay=t;save();
  new Image().src='https://'+STATS_SITE+'.goatcounter.com/count?p='+encodeURIComponent('/'+(NATIVE?'android':'web'))+'&t=Misha%20SAT&r='+Math.random().toString(36).slice(2);
}
function statsToggle(){
  if(!STATS_SITE)return '';
  return `<h3 class="mt">Anonim kullanım sayacı</h3><p class="sm mt">Günde bir kez, kimliksiz bir ziyaret sayılır. Kişisel veri, çerez ya da cihaz kimliği yok.</p><button class="btn sec" onclick="S.noStats=!S.noStats;save();render()">${S.noStats?'Sayaç kapalı':'Sayaç açık'}</button>`;
}
