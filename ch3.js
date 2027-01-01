// ── 3장 정령왕의 시험: 정령의 뜰에서 다섯 왕에게 인정받고, 중급정령 하나를 만난다 ──
// G.d.c3 = 1 뜰에 들어감, 2 정령을 만남, 3 3장 끝. G.d.ks = 인정받은 왕들, G.d.rn3 = 혼자 남은 로안을 만났는지
// 정령왕은 형태가 없다: 평소에는 일렁이는 빛, 시험할 때만 좋아하는 모습을 빌려 입는다. 이기는 것이 아니라 인정받는 것이다
const KPOS={aram: [657, 3968, 809, 4016], neoruk: [1761, 2541, 1551, 2560], ure: [1875, 1332, 1618, 1355], ingeol: [447, 837, 657, 856], yunseul: [491, 1675, 666, 1694]},PILL=[[1142, 2855], [824, 3040], [1458, 3034], [950, 3335], [1340, 3335]],PLAZA=[1142, 3226],STAIR=[1865, 647],DOOR3=[1951, 286];
const KS=['aram','neoruk','ure','ingeol','yunseul'],kOk=k=>(G.d.ks||[]).includes(k),EWK={숲:'불',땅:'숲',번개:'땅',불:'물',물:'번개'};
const KC={aram:['#e6ffc0','#7cc83e'],neoruk:['#fff0c0','#c99a4a'],ure:['#fffbd0','#f2d63a'],ingeol:['#ffe0a0','#ff6a2a'],yunseul:['#e0faff','#4ab8e8']};
const KH={aram:285,neoruk:300,ure:250,ingeol:225,yunseul:240}; // 뜰에 서 있을 때의 키
const RL3=(o)=>o[RC]?[o[RC]]:[]; // 내 종족에게만 해 주는 한마디
const KT={
 aram:{meet:()=>[['','초록빛 덩어리가 일렁이더니, 천천히 사슴이 된다.','morph'],['아람','앉거라. 삼백 년을 기다렸으니 조금 더 기다려도 된다.'],[ME,'정령왕은… 사슴이었어요?'],['아람','허허. 우리에겐 본래 모습이 없단다. 저마다 좋아하는 모습을 빌려 입었을 뿐이지.'],['아람','사슴은 서두르지 않거든. 기다리기엔 이만한 몸이 없지.'],[ME,'제가 정령왕을… 이겨야 하는 거예요?'],['아람','허허, 이긴다라. 이 땅에 내려온 우리는 가진 힘의 삼 할밖에 쓰지 못한다.'],['아람','허나 너를 알아보기에는 삼 할로도 충분하지. 이기려 들지 말고, 너를 보여 다오.']],
  ask:['씨앗을 심었는데 싹이 나지 않는다. 어찌하겠느냐?',['더 기다릴게요','좋구나. 나무는 그런 손을 기억한다.'],['흙을 파 볼게요','허허. 성급하지만, 걱정할 줄 아는 손이구나.']],
  ok:()=>[['아람','그만. 이만하면 되었다. 네 뿌리가 얕지 않구나.'],['아람','그 밤의 이야기를 하나 주마. 바람은 한 점도 불지 않았다.'],[ME,'바람이 없었는데… 그 큰 나무가 쓰러졌다고요?'],['아람','나는 본 것만 말한다.'],...RL3({e:['아람','너희는 버림받았다 여기더구나. 나무는 마지막까지 너희 이름을 불렀다.']})],lose:'겨울이 한 번 왔을 뿐이다. 다시 오너라.'},
 neoruk:{meet:()=>[['','산인 줄 알았던 것이 눈을 떴다.','morph'],['너럭','…작다.'],[ME,'작아도 안 물러나요. 그런데 왜 산을 지고 있어요?'],['너럭','…산이 좋았다. 두고 올 수 없어서, 지고 다닌다.']],
  ask:['무거운 것을 졌다. 내려놓겠느냐, 나누겠느냐?',['내려놓을게요','…쉬는 법을 아는군. 드문 일이다.'],['나눌게요','…나눌 이가 있다는 말이군. 부럽다.']],
  ok:()=>[['너럭','…됐다. 한 걸음 물러났다. 내가. 충분하다.'],['너럭','그 밤, 나는 들었다. 나무로 걸어가는 발소리. 넷.'],[ME,'넷? 누구였는데요?'],['너럭','걸음마다 무게가 달랐다. 모두 다른 종족이었다.'],...RL3({b:['너럭','너희는 못 지켰다 하더군. 늦게 온 발소리가 하나 더 있었다. 맨발로, 막으려고 뛰어왔다.']})],lose:'…또 와라. 나는 어디 안 간다.'},
 ure:{meet:()=>[['','하늘이 하얗게 번쩍였다. 눈을 떴을 때는 이미 코앞이었다.','morph'],['우레','늦어! 셋 셀 동안 정해. 싸울 거야, 도망갈 거야?'],[ME,'싸울 거예요!'],['우레','둘도 안 셌는데. 마음에 들어!'],[ME,'왜 하필 매예요?'],['우레','제일 빠르잖아! 사람 모습도 해 봤는데, 걷다가 답답해서 관뒀어.']],
  ask:['두 길이 있어. 하나는 빠르고, 하나는 안전해. 자, 지금!',['빠른 길이요','그렇지! 넘어지면 일어나면 돼!'],['안전한 길이요','바로 대답했으니 됐어! 망설이는 게 제일 나빠!']],
  ok:()=>[['우레','거기까지! 합격! 삼 할이라도 나를 따라온 건 네가 오랜만이야!'],['우레','나도 하나 말해 줄게. 그날 밤, 벼락은 안 쳤어. 한 번도. 하늘이 얼마나 맑았는데.'],[ME,'그럼 벼락에 쓰러졌다는 건…'],['우레','누가 나한테 뒤집어씌운 거지.'],...RL3({h:['우레','너희 마을에서 시작된 소문이야. 촌장네 집안 말이야. 가서 물어봐.']})],lose:'난 두 번 기다려 주는 성격이야. 세 번이던가?'},
 ingeol:{meet:()=>[['','사그라들던 불씨가 솟구치더니, 갑옷 입은 사람이 된다.','morph'],['잉걸','가까이 오지 마라. 나는 화가 나 있다.'],[ME,'저한테요?'],['잉걸','아니. 삼백 년 전부터, 나 자신에게.'],[ME,'그 모습은… 누구예요?'],['잉걸','오래전 내 불 앞에서 울던 사람이다. 그 얼굴을 잊지 않으려고 입고 있다.']],
  ask:['네가 믿던 이가 너를 속였다. 어찌하겠느냐?',['화를 낼 거예요','옳다. 참기만 한 불은 안에서부터 집을 태운다.'],['이유를 물을 거예요','…나는 그러지 못했다. 그래서 아직도 타고 있지.']],
  ok:()=>[['잉걸','거두어라. 네 불이 거짓이 아님을 보았다.'],['잉걸','시원하구나. 이렇게 타 본 것이 얼마 만인지.'],['잉걸','그 일이 있기 전, 밤새 쇠 벼리는 소리가 났다. 내 불을 빌려 간 자가 있었다.'],[ME,'무엇을 만들었는데요?'],['잉걸','묻지 않았다. 그것이 내 죄다.'],...RL3({d:['잉걸','너희 걸작은 도둑맞지 않았다. 주문한 이에게 제값을 받고 건넸지.']})],lose:'재 속에도 불씨는 남는다. 식기 전에 다시 오라.'},
 yunseul:{meet:()=>[['','수면에 내 얼굴이 비친다. 그런데 물속의 내가 먼저 입을 열었다.','morph'],['윤슬','너는 그 카드가 누구의 것인지 아느냐.'],[ME,'빈 카드였어요. 원래부터 제 손에 있었고요.'],['윤슬','거짓은 아니구나. 모르는 것뿐이지.'],[ME,'…얼굴이 없네요.'],['윤슬','나는 고르지 못했다. 그래서 비워 두었지. 보는 이가 저마다 제 얼굴을 보도록.']],
  ask:['알면 돌이킬 수 없는 진실이 있다. 그래도 듣겠느냐?',['들을게요','그래. 그 사람도 너처럼 대답했더라면.'],['…무서워요','무섭다고 말하는 것도 진실이다. 자격은 충분하다.']],
  ok:()=>[['윤슬','멈추어라. 물결이 답했다. 너는 자격이 있다.'],['윤슬','그 밤, 수액이 강처럼 흘렀다. 사흘을 흘러 호수가 되었다.'],['윤슬','저절로 쓰러진 나무는 그렇게 피 흘리지 않는다.'],['윤슬','그리고 그 카드를 들고 도망친 사람이 있었다. 물에 비친 얼굴이, 너와 닮았더구나.']],lose:'물은 상처를 남기지 않는다. 일어나거라.'}};
const GATE3=()=>[['정령의 문','…그들이 너를 보겠다고 한다.'],['','푸른 막이 물처럼 갈라진다. 안에서 두드리던 소리가 뚝 멎는다.'],['이끼 할멈','여기까지다. 나는 들어갈 수 없단다.'],[ME,'왜요?'],['이끼 할멈','…저 안에서는 아무도 거짓말을 못 하거든.']];
const COME3=()=>[['','돌기둥 다섯 개가 둥글게 서 있다. 모두 불이 꺼져 있다.'],['로안','또 늦었네. 난 벌써 하나 끝냈어.'],[ME,'누구랑 싸운 거야?'],['로안','싸운 게 아니라 혼난 거야. 가 보면 알아.'],['','등 뒤에서 작은 발소리가 났다. 돌아보니 안개뿐이다. 똑, 똑.']];
const ROAN3=()=>[['','로안이 꺼진 돌기둥에 기대앉아 있다. 물에 흠뻑 젖어 있다.'],[ME,'졌어?'],['로안','싸우지도 못했어. 물의 왕이 그러더라. 거짓말하는 사람하고는 안 싸운대.'],[ME,'무슨 거짓말을 했는데?'],['로안','부적, 주운 거라고 했거든.'],['로안','우리 아버지도 여기 왔었대. 다섯 왕한테 다 인정받았대. 그런데 왜 안 돌아왔을까.'],['로안','…먼저 가. 이번엔 진짜로 쉬는 거야.']];
const FIVE3=()=>[['아람','바람은 없었다.'],['너럭','발소리는 넷이었다.'],['우레','벼락은 안 쳤어.'],['잉걸','밤새 쇠를 벼렸다.'],['윤슬','그리고 수액이 강처럼 흘렀다.'],['정령의 문','성인식의 마지막이다. 네 입으로 말해라. 그 밤에 무슨 일이 있었느냐.'],[ME,'…쓰러진 게 아니에요. 누가, 벤 거예요.'],['','다섯 빛이 한꺼번에 흔들렸다. 아무도 아니라고 말하지 않았다.'],['아람','어른이 되었구나. 헌데 아까부터 네 뒤에 숨은 아이가 있다.'],['','똑, 똑. 안개 속에서 작은 손이 내 카드를 두드린다.'],[ME,'너였구나. 문 두드리던 거.'],['','안개가 걷힌다.','spirit'],['우레','우리가 고른 거 아냐. 쟤가 고른 거지.'],['우레','왜 꼬맹이 모습이냐고? 문틈으로 너를 훔쳐보다가 따라 한 거야.']];
const HI3={saeum:'네 발소리, 문 너머에서도 좋았어.',dodam:'…무거울까 봐 걱정했어. 안 무거워?',chalna:'왜 이렇게 늦었어! 백 번은 두드렸잖아!',modak:'손 시리지? 내가 옆에 있을게.',yeoul:'울 것 같은 얼굴이네. 괜찮아, 아무한테도 말 안 할게.'};
// 네 번째 시험: 마지막으로 남은 정령이 외로워서 따라온다 [혼자 남은 말, 정령왕이 거드는 말, 부탁]
const LONE3={saeum:['다들 가고 나니까… 잎이 한 장도 안 돋아.',['아람','그 아이는 네가 떠난 길목에 매일 씨앗을 심어 두더구나.'],'나도… 네 옆에서 자라도 돼?'],
  dodam:['…혼자는, 조금 무거웠어.',['너럭','저 아이가 짐을 무겁다 한 것은 처음이다.'],'…나도, 따라가도 돼?'],
  chalna:['아무도 없으니까… 뛰어갈 데가 없더라.',['우레','쟤가 사흘을 가만히 앉아 있었다니까? 쟤가!'],'나, 나도 가면 안 돼? 이번엔 기다릴게. 진짜로!'],
  modak:['장갑을 꼈는데도… 손이 시렸어. 이상하지?',['잉걸','불은 곁에 누가 있어야 오래 타는 법이지.'],'나도 네 손 잡아도 돼? 안 뜨겁게 할게.'],
  yeoul:['다들 가 버려서… 문 안이 너무 조용해졌어.',['윤슬','저 아이의 소라 껍데기에는, 요즘 제 울음만 담기더구나.'],'나도… 따라가도 돼?']};
const ITEM3={h:'나무 자루',b:'손자국 찍힌 가죽',e:'은빛 끈',d:'무뎌지지 않는 쇳조각'};
const LAST3=()=>[['정령의 문','네가 품은 물건을 꺼내 보아라.'],['',`${iga(ITEM3[RC]||ITEM3.h)} 떨린다. 멀리서 똑같은 떨림이 세 번 돌아온다.`],['정령의 문','그것은 넷 가운데 하나다. 나머지 셋도 지금 깨어났다.'],['','길을 막은 뿌리가 풀린다. 문 너머에 이끼 할멈이 서 있다.','open'],[ME,'할머니는 알고 있었죠. 나무가 베였다는 거.'],['이끼 할멈','나는 거기 있었느니. 막지도, 말하지도 못했지.'],['','할멈의 눈에서 처음으로 눈물이 떨어졌다. 떨어진 자리에 결정이 맺혔다.']];
const END3=()=>`<div class="qp"><div class="qst" style="background-image:url(${SPIRITBG});background-position:50% 22%"></div><h3>베인 나무</h3><p>세계수는 쓰러진 것이 아니라 베였다.</p><p>네 종족의 발소리가 그 밤 그 자리에 있었다.</p><p>그리고 나와 닮은 얼굴 하나가, 이 카드를 들고 도망쳤다.</p><div class="sum" style="display:block"><b>4장</b>은 준비 중이에요. 그동안 정령의 뜰을 지나 <b>다른 종족의 땅</b>에서 새 엠버린을 만나 봐요!</div></div>`,SPIRITBG='img/battle_s.webp';
// ── 퀘스트 ──
const kq=(k,go)=>({id:'k_'+k,ch:3,n:`${KSP[k].king} ${KSP[k].n}에게 인정받기`,need:1,ring:15,gold:1500,gc:2,go:()=>goKing(k),h:()=>'',ok:()=>kOk(k),
 t:()=>`<div class="qst" style="background-image:url(${SPIRITBG});background-position:50% 22%"></div><table class="qt"><tr><th>속성</th><td>${KSP[k].el} (${EWK[KSP[k].el]}에 약해요)</td></tr><tr><th>조심</th><td>${{aram:'다치면 숨을 골라 회복해요',neoruk:'바위 등이 피해를 되돌려줘요',ure:'아주 빨라서 잘 피해요',ingeol:'절반이 남으면 훨씬 뜨거워져요',yunseul:'안개 속에서는 잘 안 맞아요'}[k]}</td></tr></table><p>쓰러뜨리는 싸움이 아니에요. <b>나를 보여 주는</b> 시험이에요.</p>`,how:'정령의 뜰에서 <b>일렁이는 빛</b>을 찾아가요. 져도 잃는 건 없어요'});
const CH3=[
 {id:'gate3',ch:3,n:'열린 문으로 들어가기',need:1,ring:20,gold:1000,go:()=>goGate3(),h:()=>'',ok:()=>spOpen(),t:()=>`<div class="qst" style="background-image:url(${MAPS.high.bg});background-position:50% 12%"></div><p>안에서 두드리던 소리가 커졌어요.<br><b>정령의 문</b>이 나를 기다려요.</p>`,get how(){return`${HIGHS[RC].n} <b>맨 끝</b>의 정령의 문으로 가요`}},
 kq('aram'),kq('neoruk'),kq('ure'),
 {id:'roan3',ch:3,n:'혼자 남은 로안 찾아가기',need:1,ring:10,gold:800,go:()=>goRoan3(),h:()=>'',ok:()=>!!G.d.rn3,t:()=>`<p>돌기둥 옆에 로안이 <b>혼자</b> 앉아 있어요.</p>`,how:'정령의 뜰 <b>가운데</b>로 가요'},
 kq('ingeol'),kq('yunseul'),
 {id:'five3',ch:3,n:'다섯 빛 한가운데 서기',need:1,gold:5000,gc:5,go:()=>goFive3(),h:()=>'',ok:()=>(G.d.c3||0)>=2,t:()=>`<div class="qst" style="background-image:url(${SPIRITBG});background-position:50% 22%"></div><p>돌기둥 다섯 개에 모두 불이 켜졌어요.<br>누군가 <b>등 뒤에서</b> 따라오고 있어요.</p>`,how:'돌기둥 <b>한가운데</b>에 서요'},
 {id:'last3',ch:3,n:'새로 열린 길로 나가기',need:1,ring:30,gold:5000,go:()=>goLast3(),h:()=>'',ok:()=>(G.d.c3||0)>=3,t:()=>`<p>뿌리에 막혀 있던 <b>돌계단</b>이 흔들려요.</p>`,how:'정령의 뜰 <b>북동쪽 돌계단</b>으로 가요'}];
const TALK3={};
// ── 움직임 ──
const off3=()=>{if(G.d.auto.on)stopAuto();sheet()};
const goGate3=()=>{off3();goTo('high',...HIGHS[RC].doorAt,gateScene)},goKing=k=>{off3();goTo('s',KPOS[k][2],KPOS[k][3],()=>kingScene(k))},goRoan3=()=>{off3();goTo('s',PILL[2][0]-95,PILL[2][1]+178,roan3)},goFive3=()=>{off3();goTo('s',...PLAZA,five3)},goLast3=()=>{off3();goTo('s',...STAIR,last3)};
const hush=(n,s)=>{TQ=[];talkShow([n,s]);TT=setTimeout(talkNext,4500)};
// 대화 중간에 연출을 끼운다: 줄의 세 번째 칸에 이름을 적으면 그 줄이 뜰 때 on[이름]을 한다
function chat3(L,on={}){const f=x=>{if(x&&x[2]&&on[x[2]])on[x[2]]()};return new Promise(res=>{G.busy=1;G.p.path=[];TQ=[];clearTimeout(TT);let i=0;const e=$('talk'),nx=()=>{if(++i>=L.length){e.classList.add('hide');e.classList.remove('ct');e.onclick=talkNext;G.chat=null;G.busy=0;res()}else{talkShow(L[i]);f(L[i])}};e.classList.add('ct');e.onclick=nx;G.chat=nx;talkShow(L[0]);f(L[0])})}
// 정령왕의 물음: 둘 중 하나를 고른다. 틀린 답은 없다
document.head.insertAdjacentHTML('beforeend','<style>.abg{display:inline-block;background:#fff8e2;border-radius:9px;padding:2px 10px;margin:0 0 6px}#ask{position:fixed;inset:0;z-index:45;display:flex;align-items:flex-end;justify-content:center;padding:0 3vw calc(170px + env(safe-area-inset-bottom));background:linear-gradient(#0b171300,#0b1713aa)}#ask>div{width:min(94vw,560px);background:var(--cream);border:3px solid var(--ink);border-radius:14px;padding:14px;display:grid;gap:10px}#ask b{color:var(--teal)}#ask p{margin:0;font-weight:700;font-size:calc(19px*var(--fs));line-height:1.45;word-break:keep-all}#ask button{min-height:52px;font-size:calc(18px*var(--fs))}</style>');
const ask3=(who,q,o)=>new Promise(res=>{G.busy=1;const e=document.createElement('div');e.id='ask';e.innerHTML=`<div role="dialog" aria-label="${who}">${who?`<b>${who}</b>`:''}<p>${q}</p>${o.map((x,i)=>`<button class="${i?'':'go'}" data-i="${i}">${x}</button>`).join('')}</div>`;document.body.append(e);const t0=performance.now();for(const b of e.querySelectorAll('button'))b.onclick=()=>{if(performance.now()-t0<250)return;e.remove();G.busy=0;res(+b.dataset.i)}});
// 모습 빌려 입기: v 0 일렁이는 빛, 1 빌린 모습
const MF={k:0,to:0,t0:0};const morph=(k,to)=>{MF.k=k;MF.to=to;MF.t0=performance.now();sfx('charge')},mfV=k=>{if(MF.k!=k)return 0;const q=clamp((performance.now()-MF.t0)/1500,0,1),e=q*q*(3-2*q);return MF.to?e:1-e};
async function gateScene(){if(G.busy||B.on)return;if(!Q.is('gate3'))return spOpen()?null:hush('정령의 문','…아직 때가 아니다.');
  G.p.up=true;sfx('charge');await chat3(GATE3());G.d.c3=1;setPos('s',...SG[RC].arr);sfx('boom');toast('정령의 뜰');G.save();await chat3(COME3());hud()}
const makeKing=k=>{const m=newMon(k,30);m.st=[...SPEC[k].st];m.rare=false;return m};
async function kingScene(k){if(G.busy||B.on||kOk(k))return;const K=KT[k],P=KPOS[k],nm3=KSP[k].n;if(!Q.is('k_'+k))return hush('','빛 덩어리가 말없이 일렁인다. 아직 나를 볼 차례가 아닌 듯하다.');
  G.look=[P[0],P[1]-KH[k]*.4];G.p.up=false;G.p.dir=G.p.ldir=P[0]>G.p.x?1:-1;G.p.lx=G.p.x-G.p.dir*(G.lead()&&big(G.lead())?104:64)*mapS();G.p.ly=G.p.y-4;const see=(G.d.kt||[]).includes(k); /* 한 번 만난 왕은 이야기를 되풀이하지 않는다 */
  if(!see){await chat3(K.meet(),{morph:()=>morph(k,1)});const i=await ask3(nm3,K.ask[0],[K.ask[1][0],K.ask[2][0]]);await chat3([[nm3,K.ask[i+1][1]]]);(G.d.kt=G.d.kt||[]).push(k);G.save()}else{morph(k,1);await chat3([[nm3,{aram:'왔구나. 앉거라.',neoruk:'…왔군.',ure:'이번엔 안 늦었네!',ingeol:'다시 왔구나. 그 눈이 마음에 든다.',yunseul:'물결이 네가 올 것을 알고 있었다.'}[k]]])}
  for(;;){G.busy=1;heal();const r=await battle([makeKing(k)],{auto:true});await settle(r);heal();G.busy=0;G.rest=performance.now()+600;G.save();hud();
    if(r.win)break;await chat3([[nm3,K.lose]]);if(await ask3('','다시 시험을 받을까요?',['다시 도전하기','조금 더 키우고 올게요'])){morph(k,0);G.look=null;return}}
  await chat3(K.ok());morph(k,0);G.busy=1;await new Promise(r=>setTimeout(r,1300));(G.d.ks=G.d.ks||[]).push(k);MF.k=0;LIT={k,t0:performance.now()};sfx('evo');toast(`${KSP[k].king}의 돌기둥에 불이 켜졌어요`);G.look=null;G.busy=0;G.save()}
let LIT=null,FV=0,SPV=null,OP3=0;
async function roan3(){if(G.busy||B.on)return;if(!Q.is('roan3'))return hush('로안',G.d.rn3?'…먼저 가라니까.':'정답 같은 건 없어. 그냥 솔직하면 돼.');await chat3(ROAN3());G.d.rn3=1;G.save()}
// 다섯 정령 가운데 아직 카드북에 없는 하나가 따라온다
const pickSpr=()=>{const L=SPR.filter(s=>!(G.d.book[s]||{}).n);return L.length==2?shuf2(L):[pick(L.length?L:SPR)]},shuf2=L=>Math.random()<.5?[L[0],L[1]]:[L[1],L[0]];
async function five3(){if(G.busy||B.on||!Q.is('five3'))return;const[s,s2]=pickSpr();FV=performance.now();sfx('charge');G.p.up=false;
  await chat3(FIVE3(),{spirit:()=>{SPV={s,t0:performance.now()};sfx('seal')}});G.busy=1;vox({s},'cry',{at:.2});await scene({img:s+1,t:`${iga(SPEC[s].n)} 카드 안으로 들어갔다!`,s:`${SPEC[s].el} 속성 중급정령 · 스스로 나를 골랐어요`});G.busy=0;
  await chat3([[SPEC[s].n,HI3[s]]]);SPV=null;
  if(s2){const L=LONE3[s2],n=SPEC[s2].n;await chat3([['','…똑.'],[ME,'…하나 더 있어?'],['',`안개 속에 ${iga(n)} 혼자 서 있다.`,'spirit'],[n,L[0]],L[1],[n,L[2]]],{spirit:()=>{SPV={s:s2,t0:performance.now()};sfx('seal')}});
    G.busy=1;vox({s:s2},'cry',{at:.2});await scene({img:s2+1,t:`${iga(n)} 카드 안으로 들어갔다!`,s:`${SPEC[s2].el} 속성 중급정령 · 이제 혼자가 아니에요`});G.busy=0;SPV=null;await chat3([['아람','이제 다섯이 다 모였구나. 사이좋게 지내거라.']])}
  FV=0;G.d.c3=2;G.d.spr=s;G.busy=1;for(const x of s2?[s,s2]:[s]){const m=newMon(x,1,roll(RULE.reP));m.lock=true;await addMon(m)}G.busy=0;G.save();hud()}
async function last3(){if(G.busy||B.on)return;if(!Q.is('last3'))return hush('',(G.d.c3||0)>=3?'계단 너머로 바람이 분다. 다음 땅은 아직 준비 중이다.':'굵은 뿌리가 돌문을 단단히 막고 있다.');
  G.p.up=true;await chat3(LAST3(),{open:()=>{OP3=performance.now();sfx('boom')}});G.d.c3=3;G.save();sheet('3장 끝',END3())}
// ── 뜰에 그리는 것: 문과 자리 이름, 일렁이는 빛, 불이 켜진 돌기둥 ──
const DOTS=(()=>{const O={};return c=>O[c]||(O[c]=(()=>{const v=document.createElement('canvas');v.width=v.height=96;const g=v.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,c+'ff');r.addColorStop(.3,c+'e0');r.addColorStop(.6,c+'55');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(0,0,96,96);return v})())})();
const dot=(g,c,x,y,r)=>g.drawImage(DOTS(c),x-r,y-r,r*2,r*2);
function spiritFx(g,t){g.globalCompositeOperation='lighter';KS.forEach((k,i)=>{if(!kOk(k))return;const[x,y]=PILL[i],q=LIT&&LIT.k==k?Math.min(1,(performance.now()-LIT.t0)/900):1,r=(46+7*Math.sin(t*2.4+i))*q;g.globalAlpha=.75;dot(g,KC[k][1],x,y-4,r*1.25);g.globalAlpha=.8;dot(g,KC[k][0],x,y-10,r*.42)});
  if((G.d.c3||0)>=3||OP3){const q=OP3?Math.min(1,(performance.now()-OP3)/1600):1;g.globalAlpha=q*(.8+.1*Math.sin(t*1.7));dot(g,'#bfeaff',...DOOR3,120);dot(g,'#fff4c0',DOOR3[0],DOOR3[1]+10,70)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function spiritLab(lab){for(const r in SG){const[x,y]=SG[r].at;lab(HIGHS[r].n,x,r=='h'?y+118:r=='d'?y-215:y-205)}lab((G.d.c3||0)>=3?'새로 열린 길':'뿌리에 막힌 길',DOOR3[0]-20,DOOR3[1]-110)}
// 일렁이는 빛 덩어리와 빌려 입은 모습. 모습은 물결치며 잡히고, 물결치며 풀린다
function kingDraw(g,o,t){const k=o.kg,v=o.v,i=o.img,h=o.th,w=i.width?h*i.width/i.height:h;shadow(g,o.x,o.y-3,(w*.3)*(.55+.45*v));
  if(v<1){g.save();g.globalAlpha=(1-v)*.62;const R=66+4*Math.sin(t*2);for(let j=0;j<4;j++){const a=t*(.9+j*.17)+j*1.7;dot(g,KC[k][1],o.x+Math.cos(a)*16*(1+v*2),o.y-72+Math.sin(a*1.3)*13-v*h*.2,R*(1+v*.9))}g.globalAlpha=(1-v)*.9;dot(g,KC[k][0],o.x,o.y-72-v*h*.2,27+4*Math.sin(t*3.1));for(let j=0;j<7;j++){const a=t*.7+j*.9,q=(t*.35+j/7)%1;g.globalAlpha=(1-v)*(1-q);dot(g,KC[k][0],o.x+Math.sin(a*2)*44,o.y-30-q*120,6)}g.restore()}
  if(v>0&&i.width){g.save();g.globalAlpha=v;if(KPOS[k][2]<KPOS[k][0]){/* 내 오른쪽에 서는 왕은 왼쪽(나)을 본다 */g.translate(o.x*2,0);g.scale(-1,1)}const n=v<1?90:1,s=i.height/n,H=h/n;for(let j=0;j<n;j++){const d=v<1?Math.sin(j*.18+t*7)*(1-v)*w*.28:0,z=v<1?1+Math.sin(j*.13+t*5)*(1-v)*.3:1+.006*Math.sin(t*1.8);g.drawImage(i,0,j*s,i.width,s,o.x-w*z/2+d,o.y-h+j*H,w*z,H+.6)}g.restore()}}
function npcList3(){const L=[],c=G.d.c3||0,D={kd:1};if(FV){KS.forEach((k,i)=>{const[x,y]=PILL[i],a=i==0?0:0;L.push({kg:k,v:0,n:SPV?'':KSP[k].n,img:IMG[k+1],x:x+(PLAZA[0]-x)*.5,y:y+(PLAZA[1]-y)*.5+(i>2?35:75),h:150,th:KH[k],go(){}})})}
  else for(const k of KS)if(!kOk(k)){const v=mfV(k),[x,y]=KPOS[k];L.push({kg:k,v,n:v>.5?KSP[k].n:'일렁이는 빛',img:IMG[k+1],x,y,h:v>.5?KH[k]:150,th:KH[k],go:()=>goKing(k)})}
  if(c<2&&!FV)L.push({k:'roan',n:'로안',img:NIMG.roan,x:PILL[2][0]-(kOk('ure')?35:120),y:PILL[2][1]+(kOk('ure')?145:178),h:120,go:goRoan3});
  if(SPV)L.push({k:'sp',n:SPEC[SPV.s].n,img:IMG[SPV.s+1],x:PLAZA[0]+88,y:PLAZA[1]+14,h:96,al:clamp((performance.now()-SPV.t0)/1200,0,1),go(){}});return L}
// ── 원기 흡수: 정령은 진화하지 않고, Lv.40에 속성의 원기를 들이마신다 ──
function absorbScene(m,auto){return new Promise(res=>{
  const e=$('scene'),S=SPEC[m.s],E=ESS[S.el],A=IMG[form(m)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,T=3.4,gr=growth(m);
  e.innerHTML=`<canvas id="evc"></canvas><div id="evt" class="on"><h2>${eul(E.n)}<br>흡수하는 중이다!</h2><p>&nbsp;</p></div>`;e.classList.remove('hide');
  const c=$('evc'),g=c.getContext('2d'),d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight,cx=w/2,cy=h*.42,R=Math.min(w*.36,h*.22),qh=R*2/A.height,Aw=A.width*qh,neck=[cx+Aw*.04,cy+R*.95-R*2*.52];c.width=w*d;c.height=h*d;
  const P=[],r=rng(m.id%1e6|0);let t0=performance.now()-(calm?T*1000:0),done=false,over=false,last=t0;
  const bolt=(x0,y0,x1,y1)=>{for(const[q,col]of[[9,E.c[1]+'44'],[3.5,E.c[1]],[1.4,'#fff']]){g.strokeStyle=col;g.lineWidth=q;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<=8;i++){const k=i/8,j=i<8?Math.sin(i*2.6+x0+Math.floor(performance.now()/80)*7.7)*16:0;g.lineTo(x0+(x1-x0)*k+j,y0+(y1-y0)*k+j*.5)}g.stroke()}};
  const piece=p=>{g.beginPath();const z=p.z;if(S.el=='숲'){if(p.b)g.arc(0,0,z*.45,0,7);else{g.moveTo(-z*1.7,0);g.quadraticCurveTo(0,-z*1.1,z*1.7,0);g.quadraticCurveTo(0,z*1.1,-z*1.7,0)}}else if(S.el=='땅'){if(p.b)g.arc(0,0,z*.4,0,7);else{g.moveTo(-z,z*.4);g.lineTo(-z*.5,-z*.8);g.lineTo(z*.7,-z*.6);g.lineTo(z,z*.5);g.lineTo(0,z*.9)}}else if(S.el=='물'){g.moveTo(z*1.8,0);g.quadraticCurveTo(0,-z*1.1,-z*.7,0);g.quadraticCurveTo(0,z*1.1,z*1.8,0)}else if(S.el=='번개'){g.moveTo(-z*1.6,-z*.2);g.lineTo(z*.1,-z*.7);g.lineTo(-z*.1,-z*.1);g.lineTo(z*1.6,z*.1);g.lineTo(-z*.1,z*.7);g.lineTo(z*.1,z*.1)}else g.arc(0,0,z*(.5+.3*Math.sin(p.a*3)),0,7);g.closePath();g.fill()};
  sfx('charge');
  function frame(now){if(over)return;const t=(now-t0)/1000,dt=Math.min(.04,(now-last)/1000);last=now;g.setTransform(d,0,0,d,0,0);g.fillStyle='#0b1713';g.fillRect(0,0,w,h);const u=t-T,q=clamp(t/T,0,1);
    /* 어두워진 화면 가운데로 은은한 빛 */{const G2=g.createRadialGradient(cx,cy,0,cx,cy,R*(2+q));G2.addColorStop(0,E.c[1]+(u>0?'88':'44'));G2.addColorStop(1,E.c[1]+'00');g.fillStyle=G2;g.fillRect(0,0,w,h)}
    if(!calm&&u<-.35)for(let i=0;i<3+q*4;i++){const a=r()*6.283,k=Math.max(w,h)*(.42+r()*.25);P.push({x:cx+Math.cos(a)*k,y:cy+Math.sin(a)*k,s:a,l:0,m:.9+r()*.7,z:4+r()*7,b:r()<.4,a:r()*6,c:E.c[r()*3|0],o:(r()-.5)*1.6,k})}
    const br=1+.018*Math.sin(t*(5+q*8))*(u>0?.4:1);g.save();g.translate(cx,cy+R*.95);g.scale(br,2-br);if(m.rare)g.filter='hue-rotate(150deg)';g.drawImage(A,-Aw/2,-R*2,Aw,R*2);g.filter='none';g.restore();
    /* 원기는 소용돌이치며 가슴의 결정으로 빨려 든다 */for(let i=P.length;i--;){const p=P[i];p.l+=dt/p.m;if(p.l>=1){P.splice(i,1);continue}const v=1-p.l*p.l,a=p.s+p.o*p.l*1.8,x=neck[0]+Math.cos(a)*p.k*v,y=neck[1]+18+Math.sin(a)*p.k*v;g.save();g.translate(x,y);g.rotate(a+Math.PI+(S.el=='숲'||S.el=='땅'?p.l*5:0));g.globalAlpha=Math.min(1,p.l*5)*(1-p.l**6);g.fillStyle=p.c;if(S.el!='땅'||p.b)g.globalCompositeOperation='lighter';piece(p);g.restore()}
    if(S.el=='번개'&&!calm&&u<0&&Math.sin(t*9)>.2)for(let i=0;i<2;i++){const a=Math.floor(t*6)*1.9+i*2.6;bolt(cx+Math.cos(a)*w*.55,cy+Math.sin(a)*h*.4,...neck)}
    g.save();g.globalCompositeOperation='lighter';/* 안개 목도리가 빛난다 */const gl=u>0?.42+.1*Math.sin(t*3):q*.32;g.globalAlpha=gl;g.translate(...neck);g.scale(1.6,.55);dot(g,E.c[1],0,10,R*.66);dot(g,E.c[0],0,14,R*.3);g.restore();
    if(u>0&&!done){done=true;sfx('boom');vox(m,'cry',{at:.4,v:1.1});$('evt').innerHTML=`<h2>흡수를 마쳤다!</h2><p>${gr&&!isWild(m)?`성장 급수 <span class="abg">${gg2(gr)}</span><br>`:''}능력치 ${RULE.evoPt}포인트를 나눌 수 있어요</p>`;if(auto)setTimeout(end,3600)}
    if(u>0&&u<1.1&&!calm){for(let i=0;i<2;i++){const k=u*1.1-i*.18;if(k<=0||k>=1)continue;g.globalAlpha=1-k;g.strokeStyle=E.c[i];g.lineWidth=12*(1-k)+2;g.beginPath();g.arc(...neck,k*w*.9,0,7);g.stroke()}g.globalAlpha=Math.max(0,1-u*2);g.fillStyle='#fffdf0';g.fillRect(0,0,w,h);g.globalAlpha=1}
    requestAnimationFrame(frame)}
  function end(){if(over)return;over=true;e.classList.add('hide');e.onclick=null;e.innerHTML='';res()}
  e.onclick=()=>{const t=(performance.now()-t0)/1000;if(t<.4)return;if(t<T)t0=performance.now()-T*1000;else if(t>T+.7)end()};requestAnimationFrame(frame)})}
