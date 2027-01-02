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
const END4=()=>`<div class="qp"><div class="qst" style="background-image:url(img/battle_c.webp);background-position:50% 14%"></div><h3>끊긴 편지</h3><p>카드를 들고 도망친 사람은 도둑이 아니었다.</p><p>네 종족은 저마다 한 가지씩 내놓아 도끼를 만들었다.</p><p>그는 무엇을 쓰다가 펜을 놓쳤을까. 물속의 얼굴은 누구였을까.</p><div class="sum" style="display:block">해안 동쪽 돌문이 열렸어요!<br><b>뿌리 사막</b>에서 새 엠버린 여덟 쌍을 만나 봐요. 물속의 얼굴은 <b>5장</b>에서 기다려요.</div></div>`;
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
// ── 5장: 물속의 얼굴 ── 뒤에 퀘스트를 이어 붙인다
const sKind=()=>SEP.filter(gotI).length;
const CH5=[
 {id:'mir5',ch:5,n:'물에 비친 나와 마주하기',need:1,ring:30,gold:10000,gc:5,go:()=>goCave(),h:()=>'',ok:()=>c4()>=6,t:()=>`<p>물속의 얼굴이 <b>나와 똑같은 팀</b>으로 싸워요.</p><table class="qt"><tr><th>상대</th><td>지금 내 캐릭터와 엠버린 그대로</td></tr><tr><th>비결</th><td>팀이나 <b>줄</b>을 바꿔 봐요</td></tr><tr><th>받는 것</th><td><b>수중공기소라</b> ${CONCH.n}판</td></tr></table>`,how:'해안 호수의 <b>물의 동굴</b>로. 져도 잃는 건 없어요'},
 {id:'in5',ch:5,n:'가라앉은 숲으로 내려가기',need:1,ring:20,gold:3000,go:()=>goDeep(),h:()=>'',ok:()=>!!G.d.dw0,t:()=>`${qst4('50% 12%','battle_dw')}<table class="qt"><tr><th>수중공기소라</th><td>하나로 <b>${CONCH.n}판</b> · ${CONCH.c.toLocaleString()}골드</td></tr><tr><th>바닷속</th><td>경험치 <b>110%</b></td></tr></table>`,how:'해안 <b>북쪽 물가</b>의 문으로 가요'},
 wq4('w51','sb1',{ch:5,ring:20,gold:4000,t:()=>`${imgs('horse1','clam1')}<table class="qt"><tr><th>산호마</th><td>먼저 움직이면 <b>한 번 더</b> 들이받아요</td></tr><tr><th>진주꼭</th><td>다친 동료에게 보호막을 줘요</td></tr></table>`}),
 {id:'one5',ch:5,n:'바닷속에서 Lv.1 봉인하기',need:1,ring:30,gold:5000,at:()=>'horse',go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>'horse')(),pg:()=>[Math.min(1,sKind()),1],ok:()=>sKind()>0,t:()=>`${imgs('horse1','clam1')}<p>심해 절벽 아래에는 별을 품은 <b class="rkn">꼬마별</b>이 산대요.</p>`,how:'<b>포획</b> → 산호마 → <b>잡으러 가기</b>'},
 {id:'in6',ch:5,n:'눈 덮인 산맥으로 올라가기',need:1,ring:30,gold:5000,go:()=>go4('ic',460,2580),h:()=>'',ok:()=>!!G.d.ic0,t:()=>`${qst4('50% 12%','battle_ic')}<table class="qt"><tr><th>서리 등줄기</th><td>Lv.70~85 · 새 엠버린 여덟 쌍</td></tr></table>`,how:'<b>뿌리 사막</b> 북쪽 끝의 문으로 가요'},
 {id:'one6',ch:5,n:'서리 등줄기에서 Lv.1 봉인하기',need:1,ring:30,gold:6000,at:()=>'peng',go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>'peng')(),pg:()=>[Math.min(1,ICP.filter(gotI).length),1],ok:()=>hoOn(),t:()=>`${imgs('peng1','hare1')}<p>하나만 봉인하면 <b>북쪽 문</b>이 열려요.</p>`,how:'<b>포획</b> → 뒤뚱이 → <b>잡으러 가기</b>'},
 {id:'in7',ch:5,n:'나무 속으로 들어가기',need:1,ring:30,gold:6000,go:()=>go4('ho',1740,3390),h:()=>'',ok:()=>!!G.d.ho0,t:()=>`${qst4('50% 12%','battle_ho')}<table class="qt"><tr><th>속 빈 줄기</th><td>Lv.85~100 · 새 엠버린 여덟 쌍</td></tr></table>`,how:'<b>서리 등줄기</b> 북쪽 끝의 문으로 가요'},
 {id:'town7',ch:5,n:'그루터기 마을 찾아가기',need:1,ring:20,gold:4000,go:()=>go4('ht',1180,1080),h:()=>'',ok:()=>!!G.d.ht0,t:()=>`${qst4('50% 50%','town_st')}<p>나무 속에 <b>마을</b>이 있대요.<br>가 보면 언제든 귀환할 수 있어요.</p>`,how:'속 빈 줄기 왼쪽의 <b>나무 문</b>으로 가요'},
 {id:'one7',ch:5,n:'속 빈 줄기에서 Lv.1 봉인하기',need:1,ring:30,gold:7000,at:()=>'geck',go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>'geck')(),pg:()=>[Math.min(1,HOP.filter(gotI).length),1],ok:()=>wiOn(),t:()=>`${imgs('geck1','squi1')}<p>하나만 봉인하면 <b>오른쪽 문</b>이 열려요.</p>`,how:'<b>포획</b> → 도마갓 → <b>잡으러 가기</b>'},
 {id:'in8',ch:5,n:'시든 잎의 숲으로 들어가기',need:1,ring:30,gold:7000,go:()=>go4('wi',700,1890),h:()=>'',ok:()=>!!G.d.wi0,t:()=>`${qst4('50% 20%','withered')}<table class="qt"><tr><th>시든 잎의 숲</th><td>Lv.100~120 · 새 엠버린 여덟 쌍</td></tr><tr><th>어둠 속성</th><td>빛과 부딪치면 서로 더 아파요</td></tr></table>`,how:'<b>속 빈 줄기</b> 오른쪽 끝의 문으로 가요'},
 {id:'one8',ch:5,n:'시든 잎의 숲에서 Lv.1 봉인하기',need:1,ring:30,gold:8000,at:()=>'lion',go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>'lion')(),pg:()=>[Math.min(1,WIP.filter(gotI).length),1],ok:()=>skOn(),t:()=>`${imgs('lion1','crow1')}<p>하나만 봉인하면 <b>나무 꼭대기로 가는 문</b>이 열려요.</p>`,how:'<b>포획</b> → 바스락 → <b>잡으러 가기</b>'},
 {id:'in9',ch:5,n:'별 걸린 우듬지로 올라가기',need:1,ring:30,gold:8000,go:()=>go4('sk',1800,3060),h:()=>'',ok:()=>!!G.d.sk0,t:()=>`${qst4('50% 40%','canopy')}<table class="qt"><tr><th>별 걸린 우듬지</th><td>Lv.120~140 · 새 엠버린 여덟 쌍</td></tr><tr><th>빛 속성</th><td>어둠과 부딪치면 서로 더 아파요</td></tr></table>`,how:'<b>속 빈 줄기</b> 위쪽 문으로 가요'}];
// ── 움직임 ──
const go4=(m,x,y,f)=>{off3();if(isCo(m))hubGo(m);goTo(m,x,y,f)};
const goCoast=()=>go4('c',MAPS.c.start[0]+30,MAPS.c.start[1]),goKeep=()=>go4('ct',940,352,keepScene),goShip=()=>go4('cs',960,1700),goCave=()=>go4('cv',970,625,caveScene),goDeep=()=>conchOk()?go4('dw',880,2900):toast('수중공기소라가 필요해요. 조개 상점에서 팔아요'),goWreck=()=>go4('cs',970,990,wreckScene),goLetter=()=>go4('cs',970,715,letterScene);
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
// ── 물에 비친 나 ── 지금 팀을 그대로 따라 한다. 세기는 진짜의 MIRK배
const MIR='물에 비친 나',MIRK=1,makeMirror=()=>G.team().filter(m=>maxHp(m)>0).sort((a,b)=>(a.pos<3)-(b.pos<3)).map((m,i)=>({...m,id:'mir'+i,mir:1,rare:0,nk:m.s=='hero'?MIR:'비친 '+NM(m),st:m.st.map(v=>v*MIRK),pos:undefined,c0:undefined})).map(m=>(m.hp=maxHp(m),m));
const MIR5=()=>[['','물 위에 손을 얹자, 물속의 얼굴도 똑같이 손을 얹는다. 차갑지 않다. 그것이 더 이상했다.'],[ME,'너는… 누구야?'],[MIR,'‘너.’'],['','수면이 천천히 일어서더니, 내 걸음으로 걷고 내 숨으로 숨 쉬는 사람 하나가 물 밖으로 걸어 나온다. 그 뒤로 내 엠버린들과 똑같은 그림자가 하나씩 따라 선다.'],[MIR,'‘삼백 년 전에도 한 사람이 여기까지 왔다. 그는 제 얼굴을 이기지 못하고 돌아섰지. 너는, 무엇을 두려워하고 있지?’'],[ME,'…모르겠어. 그러니까 보러 온 거야.']];
const WIN5=()=>[[MIR,'‘…그렇군. 너는 돌아서지 않는구나.’'],['','물의 얼굴이 처음으로 나와 다른 표정을 짓는다. 웃고 있었다.'],[MIR,'‘숨을 나누어 주마. 숲이 가라앉은 곳, 그가 마지막으로 내려간 곳까지.’'],['','거대한 조개가 입을 열고, 손바닥만 한 소라 하나를 물결에 실어 내보낸다. 귀에 대자 아주 먼 숲의 바람 소리가 들린다.'],[ME,'바다 밑에서… 나뭇잎 소리가 나.']];
const LOSE5=[['','정신을 차려 보니 동굴 바닥이다. 수면에는 숨을 고르는 내 얼굴만 비치고 있다.'],[ME,'나보다 나를 더 잘 알고 있었어. 그래도 엠버린을 바꾸고 줄을 바꾸면, 한 번은 어긋날 거야.']];
async function mirrorScene(){G.p.up=true;G.look=[970,360];if(!G.d.wk5){await chat3(MIR5());G.d.wk5=1;G.save()}
  G.busy=1;heal();const r=await battle(makeMirror(),{auto:true,say:MIR});await settle(r);heal();G.busy=0;G.rest=performance.now()+600;G.look=null;G.save();hud();
  if(!r.win)return chat3(r.lost?LOSE5:[[ME,'일단 물러나자. 저 얼굴, 아직 이쪽을 보고 있어.']]);
  await chat3(WIN5());G.d.c4=6;G.d.cch=(G.d.cch||0)+CONCH.n;sfx('evo');toast(`수중공기소라를 얻었어요 (${CONCH.n}판)`);G.save();hud()}
const DW5=()=>[['','소라를 입에 물자 짠물 대신 오래된 숲의 공기가 가슴으로 밀려든다. 그대로 한 걸음, 물속으로 걸어 내려간다.'],['','발밑에 숲이 있었다. 잎 대신 해초가 흔들리고, 새 대신 물고기가 가지 사이를 난다.'],[ME,'여기도 전부 그 나무의 숲이었구나.'],['','가장 깊은 곳, 속이 빈 그루터기 하나가 푸르게 빛난다. 누군가 불을 켜 두고 떠난 창문처럼.']];
async function dwIn(){if(G.d.dw0)return;G.d.dw0=1;G.save();await chat3(DW5());hud()}
const IC5=()=>[['','문을 넘자 숨이 하얗게 얼어붙는다. 발밑에서 눈이 우는 소리가 난다.'],['','산맥인 줄 알았던 것은 나무껍질이었다. 쓰러진 거목의 등줄기가, 눈을 뒤집어쓴 채 지평선 끝까지 누워 있다.'],[ME,'이렇게 큰 나무가… 어떻게 쓰러진 거지.'],['','바람이 껍질 틈을 지날 때마다 낮고 긴 소리가 난다. 삼백 년째 그치지 않는, 누군가의 한숨처럼.']];
const HO5=()=>[['','문을 넘자 바람이 뚝 그쳤다. 눈보라 대신, 오래된 책을 펼친 것 같은 나무 냄새가 온몸을 감싼다.'],['','고개를 들자 벽이 하늘까지 둥글게 말려 올라가 있다. 나무의 속이다. 삼백 년 전에 비어 버린 가슴 속.'],[ME,'속이 이렇게 비었는데… 어떻게 아직도 따뜻하지.'],['','벽을 타고 호박빛 수액이 한 방울, 느리게 흘러내린다. 쓰러진 나무는 아직 울음을 그치지 않았다.']];
const WI5=()=>[['','문을 넘자 발밑에서 바스락, 하고 삼백 년 전의 가을이 부서진다.'],['','거목의 잎이 떨어져 쌓인 곳이다. 붉게 물든 잎과 검게 물든 잎이 뒤섞여, 어디까지가 땅이고 어디부터가 슬픔인지 알 수 없다.'],[ME,'검은 잎은… 썩은 게 아니야. 차가운데, 숨을 쉬고 있어.'],['','잎 사이에서 보랏빛 눈 하나가 이쪽을 본다. 어둠은 적의가 없었다. 다만 오래도록, 아무도 이름을 불러 주지 않았을 뿐이었다.']];
const SK5=()=>[['','마지막 문을 넘자 바람 소리가 멎고, 발아래로 구름이 강처럼 흐른다.'],['','쓰러진 나무의 가장 높은 가지 끝이었다. 삼백 년 전 떨어지던 별들이 가지마다 걸린 채, 아직도 꺼지지 않고 매달려 있다.'],[ME,'이 나무… 쓰러지면서도 별을 놓지 않은 거야.'],['','손을 뻗으면 닿을 만큼 가까운 별 하나가 조용히 흔들린다. 오래 기다린 사람을 이제야 만났다는 듯이.']];
async function skIn(){if(G.d.sk0)return;G.d.sk0=1;G.save();await chat3(SK5());hud()}
async function wiIn(){if(G.d.wi0)return;G.d.wi0=1;G.save();await chat3(WI5());hud()}
async function hoIn(){if(G.d.ho0)return;G.d.ho0=1;G.save();await chat3(HO5());hud()}
const HT5=()=>[['','모닥불 냄새가 난다. 그루터기마다 불 켜진 창이 있고, 누군가 막 데운 물을 내려놓은 듯 김이 오른다.'],['','문마다 같은 글이 새겨져 있다. 나무가 쓰러지던 날, 그 품으로 달려 들어온 이들이 남긴 것이다.'],['','‘떠나지 않은 것이 아니다. 곁에 남기로 한 것이다.’']];
async function htIn(){if(G.d.ht0)return;G.d.ht0=1;heal();G.save();await chat3(HT5());toast('이제 그루터기 마을로도 귀환할 수 있어요');hud()}
async function icIn(){if(G.d.ic0)return;G.d.ic0=1;G.save();await chat3(IC5());hud()}
// 소라가 떨어지면 해안으로 올라온다. 자동사냥이었으면 해안에서 이어간다
function surface(){const a=G.d.auto,on=a.on,hunt=!SPOT[a.k].one;G.task=null;G.p.path=[];setPos('c',1910,420);toast('수중공기소라가 떨어져 해안으로 올라왔어요');if(on){if(hunt)startAuto('co4');else stopAuto()}G.save();hud()}
async function caveScene(){if(G.busy||B.on)return;if(Q.is('mir5')&&c4()==5)return mirrorScene();if(!Q.is('cave4'))return hush('',c4()>=6?'수면에 내 얼굴이 비친다. 이번에는 내가 웃자, 조금 늦게 따라 웃는다.':c4()>=5?'조개가 천천히 숨을 쉰다. 물속의 얼굴이 이쪽을 보고 있다.':'조개 안에서 빛이 부풀었다가 가라앉는다.');
  G.p.up=true;G.look=[970,360];await chat3(CAVE4());G.look=null;G.d.c4=5;G.save();sheet('4장 끝',END4())}
// 막힌 길 앞에서 한 번씩 말한다
const SAY4={sk:[[1800,1620,130,()=>'동굴 안에서 따뜻한 빛이 흘러나온다. 눈이 부신데도 눈을 감고 싶지 않다. 아직은, 그 빛이 나를 먼저 알아보지 못하는 것 같다.']],wi:[[1800,1950,140,()=>'동굴 안쪽이 숨을 죽인다. 누군가 먼저 말을 걸어 주기를, 아주 오래 기다린 것 같은 고요다. 아직은 들어갈 수 없다.'],[1810,540,130,()=>skOn()?'':'문 너머로 아주 높은 바람이 분다. 빛은 도는데 문은 아직 열리지 않는다.']],ho:[[1810,1950,140,()=>'벼락이 지나간 자리가 아직도 식지 않았다. 나무 속에서 번개가 길을 잃고 맴돈다. 손을 대기에는 이르다.'],[3340,1810,150,()=>wiOn()?'':'문 너머에서 마른 잎 부서지는 소리가 난다. 빛은 도는데 문은 아직 열리지 않는다.'],[2130,560,130,()=>skOn()?'':'문 너머로 아주 높은 바람이 분다. 빛은 도는데 문은 아직 열리지 않는다.']],ic:[[1810,1980,150,()=>'눈밭 한가운데에서 더운 바람이 분다. 굴 안에서 누군가 불을 지피고 있다. 아직은 들어오라 하지 않는다.'],[2330,370,130,()=>hoOn()?'':'문 너머는 캄캄한데, 나무 냄새가 난다. 빛은 도는데 문은 아직 열리지 않는다.'],[2450,3390,110,()=>conchOk()?'':'수중공기소라가 없다. 등대 마을 조개 상점에서 살 수 있다.']],dw:[[1800,2010,150,()=>'속이 빈 나무 안에서 푸른 빛이 숨 쉬듯 밝아졌다 어두워진다. 들어서려 하자 물이 부드럽게 등을 떠민다.'],[3330,960,140,()=>icOn()?'':'문 너머는 물이 얼어 있다. 빛은 도는데 문은 아직 열리지 않는다.']],ds:[[1770,2240,150,()=>'뿌리 밑으로 어두운 굴이 입을 벌리고 있다. 안에서 모래가 거꾸로, 위로 흘러오른다. 지금은 들어갈 수 없다.'],[3080,530,140,()=>icOn()?'':'문 너머에서 눈보라가 운다. 빛은 도는데 문은 아직 열리지 않는다.']],c:[[3330,1790,170,()=>c4()>=5?'':'빛은 도는데 문은 열리지 않는다. 마른 모래 냄새가 새어 나온다.'],[1850,160,170,()=>dwOn()?conchOk()?'':'수중공기소라가 없다. 등대 마을 조개 상점에서 살 수 있다.':'길이 바닷속으로 이어진다. 숨을 쉴 방법이 없이는 갈 수 없다.'],[1965,3085,110,()=>c4()>=4?'':'먹구름이 길을 막고 있다. 구름 속에서 유리 부딪치는 소리가 난다.'],[2610,620,130,()=>c4()>=2?'':'부서진 배다. 안쪽이 너무 어두워 들어갈 엄두가 나지 않는다.'],[1762,1830,110,()=>c4()>=4?'':'동굴 안에서 숨 쉬는 소리가 들린다. 지금은 돌아가는 게 좋겠다.']]};
let SD4='';function coastSay(m,p){if(m.k=='cs')return void shipIn();const L=SAY4[m.k]||[],i=L.findIndex(s=>Math.hypot(p.x-s[0],p.y-s[1])<s[2]);if(i<0){SD4='';return}if(SD4==m.k+i||G.d.auto.on||G.task&&G.task.then)return;SD4=m.k+i;const t=L[i][3]();if(t)hush('',t)}
// ── 지도에 그리는 것 ──
function coastFx(g,t){if(G.map=='c'&&c4()<4){/* 병 공터를 덮은 먹구름 */const C=[[1990,3080,120],[2130,3060,150],[2290,3110,170],[2460,3120,150],[2240,3220,160],[2420,3250,140],[2600,3200,120],[2080,3180,110]];C.forEach(([x,y,r],i)=>{const a=t*.25+i*1.7;g.globalAlpha=.9;dot(g,'#4b4a63',x+Math.cos(a)*16,y+Math.sin(a*1.3)*10,r*1.25);g.globalAlpha=.5;dot(g,'#85839c',x+Math.cos(a)*16-20,y-34+Math.sin(a)*8,r*.7)});
    const z=t*.7%1;if(z<.07){g.globalCompositeOperation='lighter';g.globalAlpha=.75;dot(g,'#ffe89a',2130+((t*.7|0)*173%420),3130,190);g.globalCompositeOperation='source-over'}g.globalAlpha=1}}
function coastLab(lab){if(G.map=='c'){lab(c4()>=5?'뿌리 사막으로':'뿌리 사막으로 (닫힘)',3370,1440,c4()>=5?'':'#c9c4b0');lab(dwOn()?'가라앉은 숲으로':'바닷속으로 (닫힘)',1870,130,dwOn()?'':'#c9c4b0');lab('등대 마을로',330,1470);if(c4()>=2)lab('난파선 안으로',2640,470);lab('물의 동굴',1790,1470,c4()>=4?'':'#c9c4b0');if(c4()<4)lab('병 공터 (막힘)',2330,2960,'#c9c4b0')}
  if(G.map=='sk'){lab('시든 잎의 숲으로',3390,1440);lab('빛의 동굴 (닫힘)',1800,1290,'#c9c4b0')}
  if(G.map=='wi'){lab('어둠의 동굴 (닫힘)',1800,1650,'#c9c4b0');lab(skOn()?'별 걸린 우듬지로':'나무 꼭대기로 (닫힘)',1800,110,skOn()?'':'#c9c4b0')}
  if(G.map=='ho'){lab('그루터기 마을로',420,1450);lab('번개의 동굴 (닫힘)',1810,1640,'#c9c4b0');lab(wiOn()?'시든 잎의 숲으로':'시든 숲으로 (닫힘)',3350,1480,wiOn()?'':'#c9c4b0');lab(skOn()?'별 걸린 우듬지로':'나무 꼭대기로 (닫힘)',2130,190,skOn()?'':'#c9c4b0')}
  if(G.map=='ic'){lab('가라앉은 숲으로',2450,3130);lab(hoOn()?'속 빈 줄기로':'나무 속으로 (닫힘)',2340,60,hoOn()?'':'#c9c4b0');lab('불의 동굴 (닫힘)',1800,1590,'#c9c4b0')}
  if(G.map=='dw'){lab(icOn()?'서리 등줄기로':'눈 덮인 산맥으로 (닫힘)',3310,520,icOn()?'':'#c9c4b0');lab('숲의 동굴 (닫힘)',1800,1480,'#c9c4b0')}
  if(G.map=='ds'){lab(icOn()?'서리 등줄기로':'눈 덮인 산맥으로 (닫힘)',3090,130,icOn()?'':'#c9c4b0');lab('땅의 동굴 (닫힘)',1770,1830,'#c9c4b0')}
  if(G.map=='cs')lab('선장실',970,415);if(G.map=='cv')lab('숨 쉬는 조개',970,90)}
function sparkDraw(g,o,t){const r=34+7*Math.sin(t*3.2);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.85;dot(g,'#ffcf5a',o.x,o.y-20,r);g.globalAlpha=1;dot(g,'#fffbe0',o.x,o.y-20,r*.36);g.strokeStyle='#fff6c8';g.lineWidth=3;for(let i=0;i<4;i++){const a=t*.8+i*Math.PI/2,q=r*(.9+.25*Math.sin(t*4+i));g.beginPath();g.moveTo(o.x+Math.cos(a)*8,o.y-20+Math.sin(a)*8);g.lineTo(o.x+Math.cos(a)*q,o.y-20+Math.sin(a)*q);g.stroke()}g.restore()}
function npcList4(){const L=[],D=G.d,sp={width:0};if(G.map!='cs')return L;
  if(Q.is('key4'))for(const k in KEY4)if(!(D.ky||[]).includes(k)){const o=KEY4[k];L.push({sp:1,n:'반짝이는 것',img:sp,x:o.x,y:o.y,h:60,go:()=>goK(k)})}
  /* 문지기는 늘 나를 마주 본다. 비켜설 때도 나를 보며 옆걸음으로 물러난다 */const q=c4()>=3?WK4?clamp((performance.now()-WK4)/2600,0,1):1:0,e=q*q*(3-2*q);
  if((D.ky||[]).length>=3){const h=262;L.push({k:'wreck',n:WRK,face:1,red:c4()<3,img:IMG.wreck1,x:970-400*e,y:745+30*e+(q>0&&q<1?Math.abs(Math.sin(q*22))*-8:0),h,go:c4()<3?goWreck:()=>hush(WRK,'…잘. 쉰다.')});
    for(const s of[-1,1])L.push({k:'urn',face:1,img:IMG.urn1,x:970-400*e+(s<0?-165:165)*(1-.15*e),y:800+30*e,h:118,go:c4()<3?goWreck:()=>hush('업집이','(작은 집게를 흔든다)')})}
  return L}

