// ── 1장(인간): 덩굴뿔 바우를 되찾고 가시덩굴 앞까지. G.d.c1 = 0 시작, 1 바우 구출, 2 촌장과 이야기, 3 1장 끝 ──
const NIMG={};for(const k of['roan','moss','maru']){NIMG[k]=new Image;NIMG[k].src=`img/n_${k}.webp`}
const c1=()=>G.d.c1||0,human=()=>!G.d.hero||G.d.hero.r=='h',teamLv=n=>G.party().length>2&&G.party().every(m=>m.lv>=n);
const CH1=[
 {id:'lv10',ch:1,n:'팀 셋 모두 Lv.10 만들기',need:1,ring:10,go:()=>huntTab(),h:()=>G.d.auto.on?'':!SH.open?'#nCatch':inS('사냥')?`[data-a="hunt"][data-v="${teamLv(6)?'grass':'rat'}"]`:'',ok:()=>teamLv(10)||c1()>0,
  t:()=>`<div class="qst" style="background-image:url(img/s_h2.webp)"></div><p>바우의 발자국은 앞마당 북쪽, <b>가시덩굴</b>로 이어져요. 하지만 지금 바우는 우리를 알아보지 못해요.</p><p>팀 셋이 모두 <b>Lv.10</b>이 되면 바우 앞에 설 수 있을 거예요.</p>`,how:'<b>사냥</b> → 높은 풀숲에서 레벨을 올려요'},
 {id:'boar',ch:1,n:'덩굴뿔 바우 되찾기',need:1,ring:20,gold:300,go:()=>goBoar(),ok:()=>c1()>=1,
  t:()=>`<div class="qim"><div style="width:190px"><div class="im" style="height:150px;background:linear-gradient(135deg,#a6d17c 50%,#d3ab78 50%)"><img src="${ART.boar1}" alt="덩굴뿔 바우"></div></div></div><p>드디어 찾았어요. 덩굴에 휘감긴 바우는 <b>숲과 땅, 두 속성</b>을 가진 <b>우두머리</b>예요. 카드에 봉인할 수 없으니 싸워서 덩굴을 떨쳐내야 해요.</p><p>숲의 <b>이끼거북</b>은 땅에 강하고, <b>번개독사</b>의 번개는 땅에 약해요. 체력이 절반 아래로 떨어지면 더 사나워지니 조심하세요.</p>`,how:'<b>하러 가기</b>를 누르면 가시덩굴 앞으로 가요. 져도 잃는 건 없어요'},
 {id:'maru',ch:1,n:'촌장 마루에게 자루 보여주기',need:1,gold:200,go:()=>goMaru(),ok:()=>c1()>=2,
  t:()=>`<div class="qim"><div><div class="im" style="background:#f3e7c6"><img src="${ART.handle}" alt="나무 자루"></div></div><div><div class="im" style="background:#e6cf8a"><img src="img/n_maru.webp" alt="촌장 마루"></div></div></div><p>바우가 땅을 파헤친 자리에서 <b>하나도 썩지 않은 나무 자루</b>가 나왔어요. 촌장님은 뭔가 알고 계실지도 몰라요.</p>`,how:'마을 제단 옆 <b>촌장 마루</b>를 만나요'},
 {id:'thorn',ch:1,n:'가시덩굴 앞으로 가기',need:1,ring:20,gold:500,go:()=>goThorn(),ok:()=>c1()>=3,
  t:()=>`<p>누가, 왜 길을 막았을까요? 바우가 달아나려던 곳도, 발자국이 끊긴 곳도 모두 <b>가시덩굴</b>이었어요.</p><p>덩굴 앞에 누군가 서 있어요.</p>`,how:'앞마당 북쪽 끝 <b>가시덩굴</b>로 가요'}];
// 한 줄씩 눌러서 넘기는 대화
function chat(L){return new Promise(res=>{G.busy=1;G.p.path=[];TQ=[];clearTimeout(TT);let i=0;const e=$('talk'),nx=()=>{if(++i>=L.length){e.classList.add('hide');e.classList.remove('ct');e.onclick=talkNext;G.chat=null;G.busy=0;res()}else talkShow(L[i])};e.classList.add('ct');e.onclick=nx;G.chat=nx;talkShow(L[0])})}
const goBoar=()=>{if(G.d.auto.on)stopAuto();goTo('field',965,600,boarScene)},goMaru=()=>{if(G.d.auto.on)stopAuto();goTo('town',875,1262,maruScene)},goThorn=()=>{if(G.d.auto.on)stopAuto();goTo('field',965,560,thornScene)};
function makeBoar(){const m=newMon('boar',12);m.st=[...SPEC.boar.st];m.rare=false;return m}
async function boarScene(){if(G.busy||B.on)return;if(c1()>0||!Q.is('boar'))return;G.p.up=true;
  await chat([[ME,'바우야, 나야. …나를 못 알아보는구나.'],['','덩굴이 바우의 뿔을 더 세게 조인다. 붉은 눈이 이쪽을 노려본다.'],[ME,'조금만 참아. 내가 꼭 풀어 줄게!']]);
  G.busy=1;heal();const r=await battle([makeBoar()],{auto:true});await settle(r);G.busy=0;G.rest=performance.now()+600;
  if(!r.win){heal();if(r.lost)setPos('town',1240,930);G.save();hud();await chat(r.lost?[['촌장 마루','다친 데는 없고? 국 끓여 놨다. 바우도 분명 널 기다릴 게다.'],[ME,'레벨을 조금 더 올리고, 이끼거북을 앞줄에 세워 보자.']]:[[ME,'일단 물러나자. 다시 올게, 바우야.']]);return}
  G.d.c1=1;heal();G.save();sfx('boom');vox({s:'boar'},'cry',{r:1.2,v:.7,at:1.2});
  await chat([['','뿔에 감긴 덩굴이 툭, 하고 끊어졌다. 붉은빛이 눈에서 천천히 걷힌다.'],['바우','…꿀? 꾸울!'],[ME,'그래, 나야! 이제 집에 가자, 바우.']]);
  G.busy=1;sfx('evo');await scene({img:'handle',t:'나무 자루를 얻었다',s:'바우가 파헤친 자리에 묻혀 있었다.<br>아주 오래된 것 같은데 하나도 썩지 않았다.'});G.busy=0;G.save()}
async function maruScene(){if(G.busy||B.on)return;if(!Q.is('maru')){TQ=[];talkShow(['촌장 마루',c1()>=3?'바우 녀석, 오늘 아침에도 코를 어찌나 골던지. 허허.':c1()?'잘 데려왔다. 정말 잘했어.':'바우가 없으니 아침이 너무 조용하구나.']);TT=setTimeout(talkNext,5000);return}
  await chat([['촌장 마루','바우! 이 녀석, 얼마나 걱정했는지 아느냐. 우리도 고쳐 놨다.'],[ME,'촌장님, 바우가 땅을 파다가 이걸 찾았어요.'],['촌장 마루','그건…'],['','촌장의 웃음이 잠깐 사라졌다.'],['촌장 마루','아니다. 잘 가지고 있거라. 잃어버리면 안 된다.'],['','자루를 본 바우가 처음으로 뒷걸음질 쳤다.']]);G.d.c1=2;G.save()}
async function thornScene(){if(G.busy||B.on)return;if(!Q.is('thorn')){TQ=[];talkShow(['이끼 할멈','길은 열릴 게다. 조금만 더 기다리거라.']);TT=setTimeout(talkNext,5000);return}
  G.p.up=true;await chat([['로안','산돼지 한 마리 때문에 여기까지 왔다고?'],['로안','…나쁘지 않네. 난 로안. 이 덩굴은 내가 먼저 넘을 거야.'],['이끼 할멈','둘 다 물러서거라. 이 덩굴은 아무나 넘으라고 친 게 아니야.'],[ME,'할머니가 길을 막은 거예요?'],['이끼 할멈','막은 게 아니라 지킨 게지. 저 너머엔 잠 못 이루는 것들뿐이란다.'],['이끼 할멈','헌데 식구를 데리러 온 아이는 오랜만이구나. 네 카드를 보여다오.'],['','할멈의 호박색 눈이 카드에 닿자, 덩굴무늬가 희미하게 빛났다.'],['이끼 할멈','이 문양은…'],['이끼 할멈','아니다. 늙으면 헛것이 보이는 법이지.'],['로안','…잠깐. 그 무늬, 어디서 봤더라.'],['','로안이 목에 건 낡은 부적을 꽉 쥐었다.'],['이끼 할멈','가거라. 네 카드가 길 잃은 계절을 부르고 있구나.']]);
  G.d.c1=3;G.save();sheet('1장 끝',`<div class="qp"><div class="qst" style="background-image:url(img/s_c3.webp)"></div><h3>돌아온 바우</h3><p>바우는 집으로 돌아왔고, 손에는 정체 모를 나무 자루가 남았다.</p><p>촌장은 왜 웃음을 거뒀을까. 할멈은 카드에서 무엇을 보았을까.</p><div class="sum" style="display:block">가시덩굴 너머 <b>2장</b>은 준비 중이에요. 그동안 SS급을 찾아 팀을 키워 주세요!</div></div>`)}
// 지도에 서 있는 인물
function npcList(){if(!human())return[];const L=[];if(G.map=='town')L.push({k:'maru',n:'촌장 마루',img:NIMG.maru,x:832,y:1268,h:114,go:goMaru});
  else{if(c1()==0&&Q.is('boar'))L.push({k:'boar',n:'덩굴뿔 바우',img:IMG.boar1,x:965,y:488,h:178,red:1,go:goBoar});if(c1()>=2)L.push({k:'roan',n:'로안',img:NIMG.roan,x:900,y:478,h:112,go:goThorn},{k:'moss',n:'이끼 할멈',img:NIMG.moss,x:1032,y:484,h:112,go:goThorn})}return L}
function npcDraw(g,o,t){const i=o.img;if(!i.width)return;const w=o.h*i.width/i.height;shadow(g,o.x,o.y-3,w*.36);g.save();g.translate(o.x,o.y);g.scale(1,1+.012*Math.sin(t*2.1+o.x));g.drawImage(i,-w/2,-o.h,w,o.h);g.restore()}
const npcAt=(x,y)=>npcList().find(o=>{const w=o.img.width?o.h*o.img.width/o.img.height:80;return Math.abs(x-o.x)<w/2+8&&y>o.y-o.h-8&&y<o.y+12});
