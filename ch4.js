// ── 4장 호박빛 해안: 등대지기, 난파선, 병 속의 편지 ──
// G.d.c4 = 1 해안에 옴, 2 난파선 이야기를 들음, 3 문지기에게 인정받음, 4 편지를 읽음(병 공터와 물의 동굴이 열림), 5 4장 끝
// G.d.kp = 등대지기를 만남, G.d.ky = 찾은 열쇠 조각들
const KEEP='등대지기',WRK='난파갑';
const COME4=()=>[['','돌계단을 다 오르자, 짠 바람이 얼굴을 때렸다.'],[ME,'…바다다. 이야기로만 들었는데, 끝이 없네.'],['','모래도, 절벽도, 부서진 돌 하나까지도 모두 호박빛이다.'],[ME,'이 빛깔, 물의 왕이 말한 그 수액이야. 사흘을 흘러서… 여기까지 온 거야.'],['','멀리 등대 하나가 한낮에도 불을 켜고 있다. 누군가 아직, 돌아올 배를 기다리는 것처럼.']];
const KEEP1=()=>[['','등대 문은 안에서 잠겨 있다. 문을 두드리자 한참 만에 쉰 목소리가 새어 나온다.'],[KEEP,'돌아가게. 여기는 살아 있는 사람이 올 곳이 못 돼.'],[ME,'불이 켜져 있어서요. 누구를 기다리시는 거예요?'],[KEEP,'…삼백 년 동안, 그걸 물어본 사람은 자네가 처음이군.'],[KEEP,'우리 집안은 대대로 이 불을 지켰네. 돌아오지 않을 배 한 척 때문에.'],[ME,'돌아오지 않을 걸 아는데, 왜요?'],[KEEP,'불이 꺼지면, 그 배가 정말로 가라앉은 것이 되니까.'],['','문틈으로 늙은 눈 하나가 내 카드를 오래 바라보았다.'],[KEEP,'마을은 편히 쓰게. 허나 그 카드는… 밤에는 꺼내지 말게나.']];
const KEEP2=()=>[['','문이 처음으로 한 뼘쯤 열렸다. 얼굴은 보이지 않는다.'],[KEEP,'자네, 그 카드를 어디서 얻었나.'],[ME,'처음부터 제 손에 있었어요. 아무것도 그려지지 않은 채로.'],[KEEP,'할아버지의 할아버지가 본 것을 들려주지. 세계수가 쓰러지던 밤, 배 한 척이 불도 켜지 않고 이 만을 떠나려 했네.'],[KEEP,'갑판에는 한 사람뿐이었어. 짐도 없이, 카드 한 장과 수많은 빈 병만 안고서.'],[ME,'빈 병이요?'],[KEEP,'그 사람은 쫓아오는 폭풍을 하나씩 병에 담아 가두며 나아갔다고 하네. 마지막 폭풍이, 배보다 컸을 뿐이지.'],[KEEP,'배는 저 만에 누워 있네. 선장실 문은 그날 이후 한 번도 열리지 않았고.'],[KEEP,'열쇠는 셋으로 부러져 배 안에 흩어졌다더군. …조심하게. 그 문 앞에는 아직도 지키는 것이 있어.']];
const IN4=()=>[['','배 안으로 들어서자 바깥의 파도 소리가 거짓말처럼 사라졌다.'],[ME,'삼백 년이나 됐는데… 등불이 켜져 있어.'],['','타닥. 타닥. 어둠 속에서 무언가 단단한 것이 나무 바닥을 두드린다.'],[ME,'…거기 누구 있어요?'],['','소리가 멈췄다. 대답은 없다. 다만, 모든 것이 이쪽을 보고 있다.']];
// 열쇠 조각 셋 [x, y(반짝이는 곳), 서는 곳, 이야기]
const KEY4={hold:{x:600,y:1235,at:[560,1310],t:()=>[['','물에 잠긴 금화 더미 속에서 녹슨 쇳조각이 손끝에 걸렸다.'],[ME,'금화가 이렇게 많은데… 하나도 건드리지 않았네.'],['','상자마다 같은 글씨가 적혀 있다. ‘돌려줄 것.’']]},
 crew:{x:1560,y:1275,at:[1500,1290],t:()=>[['','찢어진 그물 침대 밑에서 쇳조각을 찾았다. 그 옆에 작은 나무 인형 하나가 놓여 있다.'],[ME,'선원은 없었다고 했는데. 이 침대들은 누구 거지?'],['','침대는 모두 넷. 먼지가 쌓이지 않은 것은, 하나도 없다.']]},
 deck:{x:470,y:600,at:[500,680],t:()=>[['','부러진 닻 아래에 쇳조각이 박혀 있다. 힘껏 잡아당기자 뽑혀 나온다.'],[ME,'대포가 전부 안쪽을 보고 있어.'],['','바깥의 적을 막으려던 배가 아니었다. 안에 있는 것을, 나가지 못하게 하려던 배였다.']]}};
const BOSS4=()=>[['','조각 셋을 맞추자 열쇠가 저절로 붙었다. 그 순간, 바닥이 천천히 일어선다.'],['','난파선 조각을 등에 진 거대한 소라게가 문 앞을 가로막았다. 작은 항아리 둘이 그 곁에 선다.'],[ME,'네가… 지금까지 이 문을 지킨 거야?'],[WRK,'……'],['','집게가 들린다. 물러서라는 뜻이다. 하지만 그 눈은 화난 눈이 아니라, 오래 울지 못한 눈이다.'],[ME,'나는 훔치러 온 게 아니야. 들으러 왔어. 그러니까… 비켜 줘.']];
const WIN4=()=>[['','닻이 바닥에 내려앉는다. 난파갑이 내 손에 들린 카드를 가만히 들여다본다.'],[WRK,'…주인. 냄새.'],[ME,'이 카드 주인을 알아?'],[WRK,'기다리라고. 했다. 기다렸다.'],['','난파갑이 나를 마주 본 채 옆걸음으로 천천히 비켜선다. 삼백 년 만에, 문 앞이 비었다.'],[ME,'고마워. 이제 쉬어도 돼.']];
const LOSE4=[['','정신을 차려 보니 치유의 샘가였다. 누군가 문밖까지 밀어내 준 모양이다.'],[ME,'업집이부터 쓰러뜨리면 난파갑이 더 사나워져. 난파갑의 앞뒤로 서지 않는 게 좋겠어.']];
const LET4=()=>[['','열쇠를 돌린다. 삼백 년 동안 잠겨 있던 문이, 기다렸다는 듯 소리 없이 열린다.','look'],['','한 줄기 빛 아래 책상이 있고, 그 위에 마개가 봉해진 병 하나가 서 있다.'],[ME,'안에… 편지가 들어 있어.'],['','마개를 뽑자, 오래전의 숨소리가 먼저 새어 나왔다.']];
const LETTER=()=>`<div class="qp"><h3>병 속의 편지</h3><div class="ltr"><p>이 글을 읽는 이에게.</p><p>나는 이 배의 선장이자, 카드에 이름을 새기던 마지막 봉인술사다. 나무가 쓰러진 밤, 나는 그 자리에 있었고, 막으려 했으며, 끝내 막지 못하였다.</p><p>네 사람이 저마다 한 가지씩을 내놓아 도끼를 만들었다. 자루와, 가죽과, 끈과, 날. 누구도 악하지 않았다. 저마다 살려야 할 것이 있었을 뿐이다. 그래서 나는 아직도 누구를 미워해야 하는지 알지 못한다.</p><p>쓰러지는 나무가 마지막으로 내게 이것을 쥐여 주었다. 아무것도 그려지지 않은 카드 한 장. 사람들은 내가 나무의 심장을 훔쳐 달아났다고 말할 것이다. 폭풍이 뱃전까지 쫓아왔으니 변명할 시간은 없다.</p><p>그러니 이 한마디만 병에 담아 둔다.</p><p>나는 훔친 것이 아니라,</p></div><p class="mut">글은 여기서 끊겨 있다. 마지막 획이 길게 아래로 그어져 있다.</p></div>`;
const LET4B=()=>[[ME,'…훔친 게 아니라. 그다음은 뭐예요. 뭐라고 쓰려고 했어요.'],['','빈 병이 내 손안에서 아주 작게 떨렸다. 창밖, 절벽 아래에서 똑같은 떨림이 수없이 대답한다.'],[ME,'폭풍을 가둔 병들이야. 아직도 저기 남아 있어.'],['','절벽 아래를 덮고 있던 먹구름이 천천히 물러난다.'],[ME,'네 사람이 만든 도끼. 그중 하나가… 지금 내 품에 있는 이거야.']];
const CAVE4=()=>[['','거대한 조개가 천천히 숨을 쉰다. 빛이 부풀었다가, 가라앉는다.'],['','물 위에 내 얼굴이 비쳤다. 그리고 그 뒤로, 똑같이 생긴 얼굴 하나가 더 비쳤다.'],[ME,'…!'],['','돌아보았지만 아무도 없다. 물속의 얼굴만 남아서, 입 모양으로 천천히 말한다.'],['','‘더. 깊이.’'],[ME,'바닷속에… 그 사람이 남긴 게 더 있는 거야.'],['','수면이 다시 잠잠해졌다. 조개 안쪽에는 누군가 오래 앉아 있었던 자리가 비어 있다.']];
const END4=()=>`<div class="qp"><div class="qst" style="background-image:url(img/battle_c.webp);background-position:50% 14%"></div><h3>끊긴 편지</h3><p>카드를 들고 도망친 사람은 도둑이 아니었다.</p><p>네 종족은 저마다 한 가지씩 내놓아 도끼를 만들었다.</p><p>그는 무엇을 쓰다가 펜을 놓쳤을까. 물속의 얼굴은 누구였을까.</p><div class="sum" style="display:block">해안 동쪽 돌문이 열렸어요!<br><b>뿌리 사막</b>에서 새 엠버린 여덟 쌍을 만나 봐요. <b>5장</b>은 준비 중이에요.</div></div>`;
document.head.insertAdjacentHTML('beforeend','<style>.ltr{background:#fbf1d3;border:2px solid #b9975a;border-radius:6px;padding:16px 18px;text-align:left;line-height:1.75;word-break:keep-all}.ltr p{margin:0 0 .8em}.ltr p:last-child{margin:0}</style>');
// ── 퀘스트 ──
const cKind=()=>COP.filter(gotI).length,qst4=(p='50% 14%',b='battle_c')=>`<div class="qst" style="background-image:url(img/${b}.webp);background-position:${p}"></div>`;
const wq4=(id,k,o)=>({id,ch:4,z:()=>k,n:SPOT[k].n+'에서 5번 이기기',need:5,at:()=>k,go:()=>huntTab(),h:()=>huntH(k)(),ok:q=>q.c>=5,how:`<b>사냥</b> → ${SPOT[k].n} <b>가기</b>`,...o});
const lq4=(id,n,k,o)=>({id,ch:4,n:`엠버린 둘 모두 Lv.${n} 만들기`,need:1,at:()=>k,go:()=>huntTab(),h:()=>huntH(k)(),pg:()=>lvN(G.party(),n),ok:()=>teamLv(n),how:`<b>사냥</b> → ${SPOT[k].n} <b>가기</b>`,...o});
const CH4=[
 {id:'in4',ch:4,n:'돌계단 너머로 가기',need:1,ring:20,gold:2000,go:()=>goCoast(),h:()=>'',ok:()=>c4()>=1,t:()=>`${qst4()}<p>정령의 뜰 <b>북동쪽 돌계단</b>에서<br>짠 바람이 불어와요.</p>`,how:'정령의 뜰 <b>호박빛 해안으로</b>'},
 {id:'keep4',ch:4,n:'등대의 불빛 따라가기',need:1,ring:20,gold:2000,go:()=>goKeep(),h:()=>'',ok:()=>!!G.d.kp,t:()=>`<p>한낮에도 꺼지지 않는 <b>등대</b>가 있어요.<br>누가 불을 지키고 있을까요?</p><table class="qt"><tr><th>등대 마을</th><td>상점 · 치유의 샘 · 보관소</td></tr><tr><th>귀환</th><td>이제 <b>두 마을</b> 중에 골라요</td></tr></table>`,how:'해안 <b>왼쪽 나무문</b> → 등대 마을 → 등대'},
 {id:'one4',ch:4,n:'해안에서 Lv.1 봉인하기',need:1,ring:20,gold:1500,at:()=>'crab',go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>'crab')(),pg:()=>[Math.min(1,cKind()),1],ok:()=>cKind()>0,t:()=>`${imgs('crab1','sandy1')}<p><b>노란 이름</b>의 자리에서 어린 녀석들이 나와요.</p>`,how:'<b>포획</b> → 꼬집게 → <b>잡으러 가기</b>'},
 wq4('w41','co1',{ring:20,gold:2000,t:()=>`${imgs('crab1','sandy1')}<table class="qt"><tr><th>꼬집게</th><td>방어를 깎아요</td></tr><tr><th>토닥이</th><td>쓰러져도 <b>한 번 일어나요</b></td></tr></table>`}),
 lq4('l41',43,'co1',{ring:20,gold:2500,t:()=>`<p>다음은 <b>등대 곶</b>이에요.<br>Lv.43~47 엠버린이 나와요.</p>`}),
 wq4('w42','co2',{ring:20,gold:2500,t:()=>`${imgs('pelly1','snaily1')}<table class="qt"><tr><th>부리통</th><td>물폭탄이 모두에게 튀어요</td></tr><tr><th>초롱팽이</th><td>모두의 명중을 올려요</td></tr></table>`}),
 {id:'keep4b',ch:4,n:'등대지기에게 난파선 이야기 듣기',need:1,ring:10,gold:1500,go:()=>goKeep(),h:()=>'',ok:()=>c4()>=2,t:()=>`<p>등대 문이 <b>조금 열려</b> 있어요.</p>`,how:'등대 마을 <b>등대</b>로 가요'},
 {id:'in4s',ch:4,n:'난파선 안으로 들어가기',need:1,ring:10,gold:1500,go:()=>goShip(),h:()=>'',ok:()=>!!G.d.sh4,t:()=>`${qst4('50% 20%','battle_cs')}<p>부서진 옆구리로 들어갈 수 있어요.<br>안에서 <b>무언가</b> 바닥을 두드려요.</p>`,how:'난파선 만의 <b>난파선</b>으로 가요'},
 {id:'key4',ch:4,n:'녹슨 열쇠 조각 모으기',need:3,ring:20,gold:3000,go:()=>goKey(),h:()=>'',pg:()=>[(G.d.ky||[]).length,3],ok:()=>(G.d.ky||[]).length>=3,t:()=>`<p><b>반짝이는 곳</b> 세 군데를 살펴봐요.</p><table class="qt"><tr><th>보물 짐칸</th><td>물에 잠긴 금화</td></tr><tr><th>선원 방</th><td>찢어진 그물 침대</td></tr><tr><th>뱃머리 갑판</th><td>부러진 닻</td></tr></table>`,how:'난파선 안을 <b>둘러봐요</b>'},
 wq4('w43','co3',{ring:20,gold:3000,t:()=>`${imgs('chesty1','kelp1')}<p>문지기는 만만치 않아요.<br><b>난파선 만</b>에서 몸을 풀어요.</p><table class="qt"><tr><th>꿀꺽함</th><td>공격을 대신 맞아요. Lv.1은 <b>보물 짐칸</b>에 있어요</td></tr><tr><th>미역이</th><td>동료를 회복해요</td></tr></table>`}),
 {id:'boss4',ch:4,n:'선장실 문지기에게 인정받기',need:1,ring:30,gold:8000,gc:3,go:()=>goWreck(),h:()=>'',ok:()=>c4()>=3,t:()=>`<div class="qim"><div style="width:230px"><div class="im" style="height:170px;background:#c9a06a"><img src="${ART.wreck1}" alt="난파갑"></div></div></div><p>난파갑과 업집이 둘이 함께 싸워요. <b>봉인은 안 돼요.</b></p><table class="qt"><tr><th>속성</th><td>땅 (숲에 약해요)</td></tr><tr><th>업집이</th><td>쓰러질 때마다 난파갑의 공격 <b>+20%</b></td></tr><tr><th>체력 절반</th><td>배 속에 숨어 잘 안 다쳐요</td></tr><tr><th>권장</th><td>팀 <b>Lv.49</b></td></tr></table>`,how:'난파선 안 <b>선장실 문</b> 앞으로. 져도 잃는 건 없어요'},
 {id:'let4',ch:4,n:'선장실에 들어가기',need:1,ring:20,gold:5000,go:()=>goLetter(),h:()=>'',ok:()=>c4()>=4,t:()=>`<p>삼백 년 동안 닫혀 있던 문이에요.</p>`,how:'<b>선장실 문</b>을 열어요'},
 wq4('w44','co4',{ring:20,gold:4000,t:()=>`${imgs('phoca1','jar1')}<p>먹구름이 걷히고 <b>병 공터</b>가 열렸어요.<br>폭풍이 담긴 병, <b class="rkn">병둥이</b>가 아주 가끔 나타나요.</p>`}),
 {id:'cave4',ch:4,n:'물의 동굴 들여다보기',need:1,ring:30,gold:10000,gc:5,go:()=>goCave(),h:()=>'',ok:()=>c4()>=5,t:()=>`<p>호수 한가운데 동굴에서<br><b>숨 쉬는 소리</b>가 들려요.</p>`,how:'호수 아래쪽 <b>징검다리</b>를 건너요'}];
// ── 움직임 ──
const go4=(m,x,y,f)=>{off3();if(isCo(m)&&!isCo(G.map)&&G.d.c4){if(ctOn())setPos('ct',...MAPS.ct.start);else setPos('c',...MAPS.c.start)}goTo(m,x,y,f)};
const goCoast=()=>go4('c',MAPS.c.start[0]+30,MAPS.c.start[1]),goKeep=()=>go4('ct',940,352,keepScene),goShip=()=>go4('cs',960,1700),goCave=()=>go4('cv',970,625,caveScene),goWreck=()=>go4('cs',970,990,wreckScene),goLetter=()=>go4('cs',970,715,letterScene);
const goKey=()=>{const k=Object.keys(KEY4).find(k=>!(G.d.ky||[]).includes(k));k?goK(k):goShip()},goK=k=>go4('cs',...KEY4[k].at,()=>keyScene(k));
async function coastIn(){if(c4()>=1)return;G.d.c4=1;G.task=null;G.save();await chat3(COME4());hud()}
// 사막에 처음 들어설 때
const DS4=()=>[['','문을 넘어서자 바다 냄새가 뚝 끊기고, 발목까지 차오르는 마른 모래가 걸음을 붙잡는다.','look'],['','언덕보다 굵은 뿌리들이 모래를 뚫고 솟아, 하늘을 떠받치다 그대로 굳어 버린 것처럼 지평선 끝까지 누워 있다.'],[ME,'이게 전부… 그 나무의 뿌리야?'],['','돌처럼 식은 껍질에 손을 얹자, 아주 깊은 곳에서 한 번, 두근, 하고 울린 것만 같았다.'],[ME,'쓰러진 지 삼백 년인데. 아직도 물을 찾고 있는 거야.']];
async function dsIn(){if(G.d.ds0)return;G.d.ds0=1;G.save();await chat3(DS4());hud()}
async function keepScene(){if(G.busy||B.on)return;G.p.up=true;
  if(!G.d.kp){await chat3(KEEP1());G.d.kp=1;G.save();toast('이제 등대 마을로도 귀환할 수 있어요');return hud()}
  if(Q.is('keep4b')&&c4()<2){await chat3(KEEP2());G.d.c4=2;G.save();return hud()}
  hush(KEEP,c4()>=4?'편지를 읽었나. …그럼 이제 이 불은, 기다리는 불이 아니라 배웅하는 불이군.':c4()>=2?'그 배에서는 등불이 꺼지거든 바로 나오게.':'밤에는 그 카드를 꺼내지 말게.')}
async function shipIn(){if(G.d.sh4||G.busy)return;G.d.sh4=1;G.task=null;G.save();await chat3(IN4());hud()}
async function keyScene(k){const D=G.d;if(G.busy||B.on||(D.ky||[]).includes(k))return;G.p.up=true;await chat3(KEY4[k].t());(D.ky=D.ky||[]).push(k);sfx('seal');toast(`녹슨 열쇠 조각 ${D.ky.length} / 3`);G.save();hud()}
const makeWreck=()=>['urn','urn','wreck'].map(s=>{const m=newMon(s,s=='urn'?47:50);m.st=[...SPEC[s].st];m.rare=false;return m});
async function wreckScene(){if(G.busy||B.on||c4()>=3)return;if(!Q.is('boss4'))return hush('',(G.d.ky||[]).length>=3?'문 너머에서 무언가 천천히 돌아눕는다. 아직은 이길 수 없을 것 같다.':'굳게 잠긴 문이다. 열쇠 구멍이 셋으로 갈라져 있다.');
  G.p.up=true;G.look=[970,700];if(!G.d.wk4){await chat3(BOSS4());G.d.wk4=1;G.save()}
  for(;;){G.busy=1;heal();const r=await battle(makeWreck(),{auto:true});await settle(r);heal();G.busy=0;G.rest=performance.now()+600;G.save();hud();if(r.win)break;
    G.look=null;if(r.lost)setPos('ct',1235,1320);await chat3(r.lost?LOSE4:[[ME,'일단 물러나자. 저 눈, 따라오지는 않을 거야.']]);return}
  await chat3(WIN4());G.look=null;G.d.c4=3;WK4=performance.now();sfx('boom');G.save();hud()}
let WK4=0;
async function letterScene(){if(G.busy||B.on)return;if(!Q.is('let4')||c4()!=3)return hush('',c4()>=4?'책상 위에 빈 병이 그대로 놓여 있다.':'굳게 잠긴 문이다.');
  G.p.up=true;await chat3(LET4(),{look(){sfx('seal');G.look=[970,260]}});
  await new Promise(r=>{G.busy=1;sheet('선장실',LETTER()+'<div class="row"><button class="go" data-a="close">편지를 접는다</button></div>');const t=setInterval(()=>{if(!SH.open){clearInterval(t);G.busy=0;r()}},120)});
  await chat3(LET4B());G.look=null;G.d.c4=4;lateCo();sfx('evo');toast('병 공터와 물의 동굴이 열렸어요');G.save();hud()}
async function caveScene(){if(G.busy||B.on)return;if(!Q.is('cave4'))return hush('',c4()>=5?'조개가 천천히 숨을 쉰다. 아직은 더 깊이 내려갈 방법이 없다.':'조개 안에서 빛이 부풀었다가 가라앉는다.');
  G.p.up=true;G.look=[970,360];await chat3(CAVE4());G.look=null;G.d.c4=5;G.save();sheet('4장 끝',END4())}
// 막힌 길 앞에서 한 번씩 말한다
const SAY4={ds:[[1770,2240,150,()=>'뿌리 밑으로 어두운 굴이 입을 벌리고 있다. 안에서 모래가 거꾸로, 위로 흘러오른다. 지금은 들어갈 수 없다.'],[3080,530,140,()=>'문 너머에서 눈보라가 운다. 빛은 도는데 문은 아직 열리지 않는다.']],c:[[3330,1790,170,()=>c4()>=5?'':'빛은 도는데 문은 열리지 않는다. 마른 모래 냄새가 새어 나온다.'],[1850,160,170,()=>'길이 바닷속으로 이어진다. 숨을 쉴 방법이 없이는 갈 수 없다.'],[1965,3085,110,()=>c4()>=4?'':'먹구름이 길을 막고 있다. 구름 속에서 유리 부딪치는 소리가 난다.'],[2610,620,130,()=>c4()>=2?'':'부서진 배다. 안쪽이 너무 어두워 들어갈 엄두가 나지 않는다.'],[1762,1830,110,()=>c4()>=4?'':'동굴 안에서 숨 쉬는 소리가 들린다. 지금은 돌아가는 게 좋겠다.']]};
let SD4='';function coastSay(m,p){if(m.k=='cs')return void shipIn();const L=SAY4[m.k]||[],i=L.findIndex(s=>Math.hypot(p.x-s[0],p.y-s[1])<s[2]);if(i<0){SD4='';return}if(SD4==m.k+i||G.d.auto.on||G.task&&G.task.then)return;SD4=m.k+i;const t=L[i][3]();if(t)hush('',t)}
// ── 지도에 그리는 것 ──
function coastFx(g,t){if(G.map=='c'&&c4()<4){/* 병 공터를 덮은 먹구름 */const C=[[1990,3080,120],[2130,3060,150],[2290,3110,170],[2460,3120,150],[2240,3220,160],[2420,3250,140],[2600,3200,120],[2080,3180,110]];C.forEach(([x,y,r],i)=>{const a=t*.25+i*1.7;g.globalAlpha=.9;dot(g,'#4b4a63',x+Math.cos(a)*16,y+Math.sin(a*1.3)*10,r*1.25);g.globalAlpha=.5;dot(g,'#85839c',x+Math.cos(a)*16-20,y-34+Math.sin(a)*8,r*.7)});
    const z=t*.7%1;if(z<.07){g.globalCompositeOperation='lighter';g.globalAlpha=.75;dot(g,'#ffe89a',2130+((t*.7|0)*173%420),3130,190);g.globalCompositeOperation='source-over'}g.globalAlpha=1}}
function coastLab(lab){if(G.map=='c'){lab(c4()>=5?'뿌리 사막으로':'뿌리 사막으로 (닫힘)',3370,1440,c4()>=5?'':'#c9c4b0');lab('바닷속으로 (닫힘)',1870,130,'#c9c4b0');lab('등대 마을로',330,1470);if(c4()>=2)lab('난파선 안으로',2640,470);lab('물의 동굴',1790,1470,c4()>=4?'':'#c9c4b0');if(c4()<4)lab('병 공터 (막힘)',2330,2960,'#c9c4b0')}
  if(G.map=='ds'){lab('눈 덮인 산맥으로 (닫힘)',3090,130,'#c9c4b0');lab('땅의 동굴 (닫힘)',1770,1830,'#c9c4b0')}
  if(G.map=='cs')lab('선장실',970,415);if(G.map=='cv')lab('숨 쉬는 조개',970,90)}
function sparkDraw(g,o,t){const r=34+7*Math.sin(t*3.2);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.85;dot(g,'#ffcf5a',o.x,o.y-20,r);g.globalAlpha=1;dot(g,'#fffbe0',o.x,o.y-20,r*.36);g.strokeStyle='#fff6c8';g.lineWidth=3;for(let i=0;i<4;i++){const a=t*.8+i*Math.PI/2,q=r*(.9+.25*Math.sin(t*4+i));g.beginPath();g.moveTo(o.x+Math.cos(a)*8,o.y-20+Math.sin(a)*8);g.lineTo(o.x+Math.cos(a)*q,o.y-20+Math.sin(a)*q);g.stroke()}g.restore()}
function npcList4(){const L=[],D=G.d,sp={width:0};if(G.map!='cs')return L;
  if(Q.is('key4'))for(const k in KEY4)if(!(D.ky||[]).includes(k)){const o=KEY4[k];L.push({sp:1,n:'반짝이는 것',img:sp,x:o.x,y:o.y,h:60,go:()=>goK(k)})}
  /* 문지기는 늘 나를 마주 본다. 비켜설 때도 나를 보며 옆걸음으로 물러난다 */const q=c4()>=3?WK4?clamp((performance.now()-WK4)/2600,0,1):1:0,e=q*q*(3-2*q);
  if((D.ky||[]).length>=3){const h=262;L.push({k:'wreck',n:WRK,face:1,red:c4()<3,img:IMG.wreck1,x:970-400*e,y:745+30*e+(q>0&&q<1?Math.abs(Math.sin(q*22))*-8:0),h,go:c4()<3?goWreck:()=>hush(WRK,'…잘. 쉰다.')});
    for(const s of[-1,1])L.push({k:'urn',face:1,img:IMG.urn1,x:970-400*e+(s<0?-165:165)*(1-.15*e),y:800+30*e,h:118,go:c4()<3?goWreck:()=>hush('업집이','(작은 집게를 흔든다)')})}
  return L}

