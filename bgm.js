// ── 배경음악: 장소에 따라 곡을 바꾸고, 싸울 때는 살짝 줄인다 ──
// morning 마을의 아침 / memory 마을의 추억 (둘 다 사장님이 만든 곡)
const BGM={morning:{f:'snd/morning.mp3'},memory:{f:'snd/memory.mp3'}},BGMV=.34; // BGMV 기본 크기
let bgmOn=false;
const bgmWant=()=>!$('story').classList.contains('hide')?'memory':!$('maker').classList.contains('hide')||G.map=='town'?'morning':'memory';
// 첫 터치 때 두 곡을 모두 깨워 둔다 (휴대폰은 터치한 순간에만 소리를 허락한다)
function bgmWake(){if(!AC||AC.state!='running'&&!bgmOn&&AC.resume)try{AC&&AC.resume()}catch(e){}if(!AC||bgmOn)return bgmTick();
  for(const k in BGM){const t=BGM[k],a=t.a=new Audio(t.f);a.loop=true;a.preload='auto';t.g=AC.createGain();t.g.gain.value=0;AC.createMediaElementSource(a).connect(t.g).connect(AC.destination);const p=a.play();if(p)p.then(()=>{t.ok=1;if(bgmWant()!=k)a.pause();bgmTick()}).catch(()=>{t.ok=0})}bgmOn=true;bgmTick()}
function bgmTick(){if(!bgmOn)return;const v=document.hidden?0:(G.d.bgm??2)/2,w=bgmWant(),now=AC.currentTime;for(const k in BGM){const t=BGM[k],on=k==w&&v>0,to=on?BGMV*v*(B.on?.6:1):0;
  if(on){t.off=0;if(t.a.paused)t.a.play().catch(()=>{})}else{t.off=t.off||now;if(!t.a.paused&&(document.hidden||now-t.off>2.5))t.a.pause()}
  if(t.to!==to){t.to=to;t.g.gain.cancelScheduledValues(now);t.g.gain.setTargetAtTime(to,now,document.hidden?.02:on?.7:.45)}}}
for(const e of['pointerup','click','keydown'])addEventListener(e,bgmWake);
document.addEventListener('visibilitychange',bgmTick);setInterval(bgmTick,300);
