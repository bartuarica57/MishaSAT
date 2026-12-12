// Derin kişiselleştirme: puan yolculuğu, çalışma saati penceresi, motivasyon cümlesi
const WINS={morning:[7,30,11,30],noon:[11,30,15,30],evening:[16,30,21,0],night:[20,0,23,30]};   // [başlangıç sa,dk, bitiş sa,dk]
const winOf=()=>WINS[S.studyAt]||[9,30,22,30];
function inWin(){
  if(!S.studyAt)return false;
  const w=winOf(),d=new Date(),m=d.getHours()*60+d.getMinutes();
  return m>=w[0]*60+w[1]&&m<=w[2]*60+w[3];
}
function nowScore(){   // son deneme tahmininin ortası; deneme yoksa kullanıcının girdiği puan
  const m=(S.mocks||[]).filter(x=>x.total).slice(-1)[0];
  if(m)return{v:Math.round((m.total[0]+m.total[1])/20)*10,mock:true};
  return S.cur?{v:S.cur,mock:false}:null;
}
function scoreCard(){
  const U=uni(),n=nowScore(),d=daysLeft(),dream=S.dream?`<p class="mut mt">“${esc(S.dream)}”</p>`:'';
  if(!n)return S.dream?`<div class="card">${dream}</div>`:'';
  const gap=U.target-n.v,wk=d!==null?Math.max(1,Math.ceil(d/7)):0,start=S.cur&&S.cur<=n.v?S.cur:n.v;
  const pct=gap<=0?100:clamp(Math.round((n.v-start)/Math.max(1,U.target-start)*100),0,100);
  return `<div class="card"><div class="row"><h3>Puan yolculuğun</h3><span class="sm">${n.mock?'son deneme tahmini':'girdiğin puan'}</span></div>
  <p class="mt"><b>≈ ${n.v}</b> → hedef <b>${U.target}</b></p><div class="bar mt"><i style="width:${pct}%"></i></div>
  <p class="sm mt">${gap>0?`Hedefe ${gap} puan var.`:'Hedef puanına ulaştın. Şimdi bunu sağlamlaştır.'}</p>${gap>0&&wk?`<p class="sm">Sınava kadar haftada yaklaşık ${Math.ceil(gap/wk)} puan artış yeterli.</p>`:''}${dream}</div>`;
}
