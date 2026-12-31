// ── 수치와 규칙: 밸런스를 바꿀 때는 이 파일만 고치면 됩니다 ──
const GR=['D','C','B','A','S','S+']; // 코드 안의 SS는 모두 S+를 뜻한다
const SPEC={
  // sk: 고유 기술 2개 (c = 엠버 게이지 소모량. 효과가 클수록 많이 쓴다)
  // ss: 1레벨 SS급 초기치 [체력,공격,방어,속도] / gr: SS급 성장률 (총성장률 = 체력/4+공격+방어+속도)
  // 분배도 급을 나눈다: 앞마당은 주력 능력치에 55% 안팎만 몰리고, 다음 지역 60~65%, 귀한 엠버린 70%, 퓨전 75%로 갈수록 또렷해진다
  rat:{n:'들쥐',el:'무',ss:[25,6,4,6],gr:[8.6,1.35,1.1,1.3],note:'결정의 힘을 받지 않은 겁 많은 친구. 빛과 악 앞에서도 흔들리지 않는다.',
    sk:[{n:'갉아먹기',t:'gnaw',p:.8,c:1},{n:'재빨리 숨기',t:'hide',c:2}]},
  turtle:{n:'이끼거북',el:'숲',ss:[45,6,10,3],gr:[10.1923,1.5288,1.7,1.2231],note:'등껍질 틈의 결정이 자라면 숲의 수호신이 된다고 전해진다.',
    sk:[{n:'이끼 회복',t:'heal',p:.18,c:3},{n:'등껍질 박치기',t:'hit',p:1.3,c:2,fx:'leaf'}]},
  snake:{n:'번개독사',el:'번개',ss:[33,10,5,7],gr:[9.1593,2.0354,1.4248,1.55],note:'폭풍이 치는 밤, 그을린 땅에서만 알을 깬다.',
    sk:[{n:'맹독 물기',t:'poison',p:.6,c:2},{n:'번개 송곳니',t:'hit',p:1.5,c:3,fx:'bolt'}]},
  spike:{n:'돌송곳',el:'땅',ss:[41,8,9,3],gr:[9.5741,1.8333,1.6,1.2731],note:'화가 나면 말보다 땅부터 판다. 뿔이 다 자라면 절벽도 비켜선다고 한다.',
    sk:[{n:'바위 뿔',t:'hit',p:1.3,c:2,fx:'rock'},{n:'가시 바위',t:'thorn',p:.35,n1:3,c:3}]},
  tail:{n:'불씨꼬리',el:'불',ss:[33,10,4,8],gr:[8.9709,1.95,1.4272,1.5801],note:'꼬리를 숨기면 거짓말하는 중이다. 다 자라면 더는 숨기지 않는다.',
    sk:[{n:'꼬리 숨기기',t:'hide',c:2},{n:'불꼬리 후리기',t:'hit',p:1.5,c:3,fx:'fire'}]},
  golem:{n:'찌르르골',el:'번개',ss:[41,7,10,3],gr:[9.7699,1.6283,1.6792,1.25],note:'돌덩이들이 자석 힘으로 붙어 있다. 겁이 나면 온몸이 찌르르 떨린다.',
    sk:[{n:'끌어당기기',t:'pull',p:.5,q:.2,c:2},{n:'쇳조각 방전',t:'hit',p:1.4,c:3,fx:'bolt'}]},
  coal:{n:'숯불이',el:'불',ss:[33,11,4,7],gr:[9.1765,2.1,1.4275,1.4784],note:'화로 속에 사는 장난꾸러기 정령. 불이 뜨거워질수록 푸르게 타오른다.',
    sk:[{n:'달군 주먹',t:'hit',p:1.3,c:2,fx:'fire'},{n:'불티 뿌리기',t:'all',p:.6,c:3,fx:'fire'}]},
  dew:{n:'이슬방울이',el:'물',ss:[43,7,9,3.5],gr:[10,1.5341,1.6875,1.2784],note:'잎 끝에 매달려 사는 물의 정령. 놀라면 몸이 출렁인다.',
    sk:[{n:'이슬 막',t:'ward',ally:1,h:.1,p:.05,n1:3,c:3},{n:'물주먹',t:'hit',p:1.3,c:2,fx:'water'}]},
  pine:{n:'솔바람이',el:'숲',ss:[33,10,4,8],gr:[9.3586,1.9328,1.4,1.6276],note:'솔방울에서 태어난 바람의 정령. 졸리면 다시 솔방울이 된다.',
    sk:[{n:'솔잎 베기',t:'hit',p:1.3,c:2,fx:'leaf'},{n:'솔바람 꿰기',t:'pierce',p:.95,c:3}]},
  // 메아리 고원 (인간 10~30). en: 성체가 되면 바뀌는 이름
  mole:{n:'두디움',en:'그란두움',el:'땅',ss:[45,7,10,2],gr:[10.2,1.428,1.9,1.122],note:'발톱으로 땅을 갈라 길을 낸다. 고집이 세서 바위를 만나도 돌아가지 않는다.',
    sk:[{n:'흙 파헤치기',t:'gnaw',p:.8,c:2,fx:'rock'},{n:'바위 발톱',t:'hit',p:1.4,c:3,fx:'rock'}]},
  otter:{n:'물결달',en:'파도달',el:'물',ss:[45,7,4,8],gr:[9.6,1.7362,1.3787,1.6851],note:'개울이 불어나는 날을 하루 먼저 안다. 등 무늬가 물결처럼 흐르기 때문이다.',
    sk:[{n:'물살 타기',t:'hide',c:2},{n:'물보라',t:'all',p:.6,c:3,fx:'water'}]},
  cock:{n:'불볏이',en:'화관꼬',el:'불',ss:[33,11,3,8],gr:[9.1765,2.1,1.2235,1.6824],note:'작다고 놀리면 볏이 먼저 달아오른다. 다 자라면 아무도 놀리지 못한다.',
    sk:[{n:'불쪼기',t:'hit',p:1.3,c:2,fx:'fire'},{n:'연속 쪼기',t:'multi',p:.5,n1:3,c:3,fx:'fire'}]},
  deer:{n:'사슴싹',en:'신목령',el:'숲',ss:[45,6,9,4],gr:[10.3907,1.4771,1.65,1.3752],note:'뿔에 핀 꽃 한 송이가 숲이 된다. 신목령이 지나간 자리에는 겨울에도 싹이 튼다.',
    sk:[{n:'뿔 받기',t:'hit',p:1.3,c:2,fx:'leaf'},{n:'새순 나눔',t:'heal',p:.18,c:3}]},
  bear:{n:'달구마',en:'산악구마',el:'땅',ss:[49,7,10,1],gr:[11.2075,1.6302,1.6,0.9679],note:'등에 앉은 이끼가 한 해에 한 겹씩 쌓인다. 산만큼 자라면 정말로 산이 된다.',
    sk:[{n:'묵직한 앞발',t:'hit',p:1.3,c:2,fx:'rock'},{n:'산가죽',t:'ward',p:.08,n1:3,c:3}]},
  wolf:{n:'스파랑',en:'볼트캉',el:'번개',rk:1,eg:3,ss:[33,11,3,8],gr:[10.37,2.1858,1.3217,1.6],note:'벼락 맞은 언덕에만 산다. 천둥이 치면 짖지 않고 하늘을 올려다본다.',
    sk:[{n:'번개 물기',t:'hit',p:1.4,c:2,fx:'bolt'},{n:'뇌우',t:'all',p:1.1,c:5,fx:'bolt'}]}
};
// 기술 설명은 실제 값에서 만든다. 짧은 것은 전투 단추, 긴 것은 카드 상세
const pc=v=>Math.round(v*100)+'%';
const skD=(s,long)=>({multi:long?`한 적에게 ${s.p}배 피해를 ${s.n1}번`:`${s.p}배 ${s.n1}번`,hit:long?`공격력의 ${s.p}배 피해`:`${s.p}배 공격`,all:long?`적 모두에게 ${s.p}배 피해`:`모두 ${s.p}배`,
  gnaw:long?`${s.p}배 피해 · ${RULE.lowN}턴 방어 -${pc(RULE.lowD)}`:`${s.p}배 · 방어 -${pc(RULE.lowD)}`,poison:long?`${s.p}배 피해 · ${RULE.psnN}턴 독 (턴마다 체력 ${pc(RULE.psnD)}, 우두머리는 공격력의 ${RULE.psnB}배)`:`${s.p}배 · ${RULE.psnN}턴 독`,
  volley:long?`${s.p}배 화살을 2~3번. 처음은 고른 적, 다음부터는 아무 적에게나 (같은 적은 피해 ${pc(s.dr?.[1])} → ${pc(s.dr?.[2])})`:`${s.p}배 2~3번`,
  ward:s.ally?long?`가장 다친 동료의 체력을 채우고 (내 최대 체력의 ${pc(s.h)}), ${s.n1}턴 동안 차례마다 보호막 (${pc(s.p)})`:`다친 동료 회복 + 막`:long?`${s.n1}턴 동안 차례마다 최대 체력 ${pc(s.p)}의 보호막 (쌓이지 않음${s.free?' · 차례를 쓰지 않아요':''})`:`${s.n1}턴 · ${pc(s.p)}씩`,thorn:long?`${s.n1}턴 동안 받은 피해의 ${pc(s.p)}를 되돌려줌${s.free?' (차례를 쓰지 않아요)':''}`:`${s.n1}턴 · ${pc(s.p)}`,
  pierce:long?`고른 적과 그 앞뒤의 적에게 ${s.p}배 피해`:`앞뒤 ${s.p}배`,pull:long?`다음 차례까지 적의 공격을 ${pc(s.p)} 확률로 나에게 끌어오고, 받는 피해 -${pc(s.q)}`:`대신 맞기 ${pc(s.p)}`,taunt:long?`고른 적이 ${s.n1}턴 동안 나만 공격 ${s.nb<s.n1?` (우두머리는 ${s.nb}턴)`:''}`:`${s.n1}턴 나만 공격`,
  heal:s.mix?long?`고른 동료를 회복: 동료 최대 체력의 ${pc(s.mix[0])} + 내 최대 체력의 ${pc(s.mix[1])}`:'고른 동료 회복':long?`가장 다친 동료 체력 ${pc(s.p)} 회복`:`체력 ${pc(s.p)} 회복`,hide:`${RULE.hideN}턴 회피 +${pc(RULE.hideEv)}`})[s.t];
// ── 장비: 능력치는 모두 절대값 [체력,공격,방어,속도]. 상점에서는 세 단계만 판다 (고급부터는 필드와 레이드) ──
const GT=[{n:'낡은',lv:1},{n:'튼튼한',lv:15},{n:'정교한',lv:30}],SLOTN={w:'무기',h:'투구',a:'갑옷',n:'목걸이',r:'반지'};
// sk.T: 단계별 계수 [낡은, 튼튼한, 정교한 | 고급, 희귀, 영웅, 전설]. 상점은 앞의 셋만 쓴다. free = 차례를 쓰지 않는 주술
const GEAR={
  bow:{s:'w',n:'활',at:'쏘기',st:[[0,4,-1,0],[0,12,-3,0],[0,20,-5,0]],c:[300,3000,12000],sk:{n:'난사',t:'volley',c:3,dr:[1,.7,.5],T:{p:[.55,.58,.62,.66,.7,.76,.85]}}},
  spear:{s:'w',n:'창',at:'찌르기',st:[[0,5,0,-1],[0,16,0,-3],[0,28,0,-6]],c:[300,3000,12000],sk:{n:'꿰뚫기',t:'pierce',c:3,T:{p:[.75,.8,.85,.95,1.05,1.2,1.35]}}},
  shield:{s:'w',n:'방패',at:'밀치기',push:[.7,.6],st:[[4,0,4,-1],[12,0,11,-3],[24,0,20,-6]],c:[300,3000,12000],sk:{n:'도발',t:'taunt',c:4,nb:1,T:{n1:[1,1,1,2,2,2,3]}}},
  staff:{s:'w',n:'지팡이',at:'축복의 빛',leech:[.08,.1,.12,.14,.16,.2,.25],st:[[16,-2,0,0],[40,-5,0,0],[72,-9,0,0]],c:[300,3000,12000],sk:{n:'치유의 손길',t:'heal',c:3,T:{mix:[[.04,.07],[.05,.08],[.06,.09],[.065,.1],[.075,.115],[.09,.135],[.11,.16]]}}},
  hheavy:{s:'h',n:'중갑 투구',st:[[0,0,2,0],[0,0,5,-1],[0,0,9,-2]],c:[150,1500,6000]},
  hlight:{s:'h',n:'경갑 투구',st:[[0,0,1,1],[0,0,2,2],[0,0,4,3]],c:[150,1500,6000]},
  hrobe:{s:'h',n:'천 두건',st:[[4,0,1,0],[12,0,1,0],[16,0,3,0]],c:[150,1500,6000]},
  aheavy:{s:'a',n:'중갑옷',st:[[0,0,4,-1],[0,0,9,-2],[0,0,16,-4]],c:[250,2500,10000]},
  alight:{s:'a',n:'경갑옷',st:[[0,0,2,1],[0,0,4,3],[0,0,7,5]],c:[250,2500,10000]},
  arobe:{s:'a',n:'로브',st:[[8,0,1,0],[16,0,3,0],[28,0,5,0]],c:[250,2500,10000]},
  ward:{s:'n',n:'보호막 목걸이',c:[500,4000,15000],sk:{n:'보호막',t:'ward',c:2,n1:3,free:1,T:{p:[.02,.03,.04,.05,.065,.09,.12]}}},
  thorn:{s:'r',n:'반사 반지',c:[500,4000,15000],sk:{n:'반사',t:'thorn',c:2,n1:3,free:1,T:{p:[.06,.08,.1,.13,.17,.23,.3]}}}
};
// G.d.inv = [{id,k:종류,t:단계,eg?:차례마다 엠버 추가}], G.d.eq = {w,h,a,n,r: 장비 id}
const gInv=()=>G.d.inv||(G.d.inv=[]),gEq=()=>{const E=G.d.eq||(G.d.eq={});for(const s of['x1','x2'])if(E[s]){const x=gInv().find(o=>o.id==E[s]);if(x&&!E[GEAR[x.k].s])E[GEAR[x.k].s]=x.id;delete E[s]}return E}, /* 예전의 액세서리 두 칸을 목걸이와 반지로 옮긴다 */gAt=s=>gInv().find(x=>x.id==gEq()[s]),gOn=()=>Object.keys(SLOTN).map(gAt).filter(Boolean),gName=x=>`${GT[x.t].n} ${GEAR[x.k].n}`;
// 주운 장비의 편차 x.d: 오르는 능력마다 따로 -1·0·+1 (체력은 2씩). 단점과 기술, 상점 장비는 그대로
const GVAR={lo:.3,hi:.2,n:[2,1,1,1]},gBase=x=>GEAR[x.k].st?GEAR[x.k].st[x.t]:[0,0,0,0],gSt=x=>gBase(x).map((v,i)=>v+(x.d?x.d[i]:0)),gRoll=x=>{const d=gBase(x).map((v,i)=>{if(v<=0)return 0;const r=Math.random();return(r<GVAR.lo?-1:r>=1-GVAR.hi?1:0)*GVAR.n[i]});if(d.some(v=>v))x.d=d;if(x.d&&gSt(x).every(v=>v<=0)){delete x.d;return gRoll(x)}return x},gBest=x=>!!x.d&&gBase(x).every((v,i)=>v<=0||x.d[i]>0);
const gSum=()=>gOn().reduce((a,x)=>gSt(x).map((v,i)=>v+a[i]),[0,0,0,0]),gW=()=>{const x=gAt('w');return x&&GEAR[x.k]},gSk=x=>{const s=GEAR[x.k].sk;if(!s)return null;const o={...s};for(const k in s.T||{})o[k]=s.T[k][x.t];return o};
// 기술 위력 기준 (일반 공격 = 1). 흔함(턴당 2): 2코 1.3, 3코 1.5 / 귀함(턴당 3): 4코 1.8, 5코 2.05, 6코 2.3, 7코 2.6
// 여러 마리를 때리거나 독이 있으면 이 위력을 나눠 담는다. 귀함이 같은 턴 수에 흔함보다 1.25배쯤 세지는 값
const egOf=s=>SPEC[s].eg||RULE.eg;
const tier=c=>c>=RULE.midC?'중급':'초급',ecB=c=>`<i class="ec${c>=RULE.midC?' mid':''}">${c}</i>`; // 기술 등급과 소모량 표시
const RULE={
  team:2,                                          // 전투에 나가는 엠버린 수 (캐릭터 1명은 따로 늘 함께 싸운다)
  heroPt:10, heroUp:3, heroXp:.75, heroRe:100,     // 캐릭터: 처음 스탯, 레벨업마다 스탯, 엠버린 대비 경험치, 스탯 초기화 값(레벨당 골드)
  hero0:[5,5,5,5],                                 // 누구나 갖고 시작하는 기본 스탯. 초기화해도 남는다
  heroRec:[5,6,4,5],                               // 추천으로 나누는 비율 [체력,공격,방어,속도]. 체력은 1포인트에 4
  gMin:[8,1.3,1,.3], // 모든 엠버린의 성장 바닥 [체력,공격,방어,속도]: 아무리 몰빵형이라도 이 값을 넘는다. 모자란 만큼은 넉넉한 능력치에서 옮겨 와 총성장률(급수)은 그대로다
  hpMin:8,                                         // 모든 엠버린의 체력 성장은 이 값을 넘는다. 모자라면 총성장률은 그대로 두고 공방속에서 옮겨 온다
  lowD:.35, lowN:2, psnD:.08, psnN:3, psnB:.3,    // 방어 낮춤: 세기와 턴 / 독: 턴마다 최대 체력의 비율과 턴. 우두머리는 체력이 높으니 비율 대신 건 엠버린 공격력의 psnB배
  reCost:[500,1000,2000,4000,8000],               // 다시 태어나기(초기치·성장률 다시 뽑기) 값 (한 마리에 5번)
  bookR:{i:1000, g:3000, is:1000, gs:3000},       // 카드북 인연 포인트: 초기 / 성장 급수 D~S 완성, SS 왕관(초기 is / 성장 gs)
  bookP:[[.002,.0005],[.0025,.00066],[.003,.00085]], // Lv.1 초기 [S, SS] 확률: 기본 / 초기 급수 D~A 채움 / D~S 채움. 늘린 만큼 C에서 뺀다
  defK:1.5, dmgK:2.19, // 피해 = 공격² ÷ (공격 + 방어×defK) × dmgK. defK가 클수록 방어의 값이 크다. dmgK는 방어가 공격의 3/4일 때 피해가 그대로이도록 맞춘 값
  longT:12, longUp:.12,                           // 회복만 하다 끝나지 않는 싸움 막기: 12바퀴 뒤부터 바퀴마다 피해 +12%
  evB:.05, evS:3.47, evP:3, hideEv:.2, hideN:3, hitMin:.15, // 명중 = 95% - 347% x (속도 차 / 속도 합)의 세제곱. 상대가 1.5배 92%, 2배 82%, 3배 52%, 4배 20%. 내가 빠르면 100%까지. 숨기는 3턴 -20%, 방어형에게 명중 보너스는 주지 않는다 (역할은 앞줄에서 대신 맞기, 중급부터 도발과 피해 감소). 무엇이 겹쳐도 15%는 맞는다
  midC:4,                                         // 이 소모량부터 중급 기술
  eg:2, egMax:10,                                 // 엠버 게이지: 턴마다 쌓이는 양(흔함 2, 귀함·보스 3, 퓨전 4 예정 — SPEC의 eg로 따로 정함)과 한계. 기술의 c가 소모량 (1~3 초급 기술, 4 이상 중급 기술. 초급 엠버린은 1~3만 쓴다)
  initP:[.2375,.545,.20,.015,.002,.0005],           // 1레벨 초기 급수 확률 D C B A S SS
  growP:{                                          // 초기 급수별 성장 급수 확률 D C B A S SS
    D:[.40,.45,.14,.01,0,0], C:[.268,.45,.25,.03,.002,0], B:[.17,.3955,.35,.07,.01,.0045],
    A:[.05,.14,.30,.22,.09,.20], S:[0,.02,.13,.25,.20,.40], 'S+':[0,0,.04,.14,.22,.60]},
  // S+/S+가 Lv.1 800마리에 하나 나오게 맞춘 값: 공방속 S+ 약 200마리에 하나 x 그 가운데 체력도 S+ 25%(hpT). 공방속이 S+인 녀석은 체력도 잘 타고난다
  hpT:[.04,.12,.22,.20,.17,.25], hpTR:[0,.05,.15,.22,.23,.35], // 공방속이 S+일 때 체력 급수 / 이로치
  hpP:[.08,.24,.35,.20,.08,.05], hpR:[0,.10,.30,.33,.19,.08], // 체력 성장 급수 확률 D C B A S S+ (초기 급수와 상관없음) / 이로치
  // 성장 급수 구간: 최고 총성장률(SPEC gr 합, 보통 7.0)에서 몇 백분의 일 모자란가. SS 0~19(7.00~6.81), S ~30(6.80~6.70), A ~40(6.60), B ~55(6.45), C ~75(6.25), D ~100(6.00)
  band:[100,75,55,40,30,19], ssHi:.2, /* SS 가운데 S 대비 +11~+20이 나올 확률. 나머지는 +1~+10 */ sCut:.2, wildGap:2.6, // S 기준 = 최고 - sCut(6.8). 화면의 +와 -는 이 기준과 비교한다 / 야생(2레벨 이상)은 최고보다 2.6 낮음
  back:.2,                                         // 레벨업 운이 한쪽으로 쌓이지 않게 되돌리는 힘. Lv.100에도 정해진 성장에서 2포인트쯤만 벗어난다
  noise:.22,                                       // 레벨업마다 흔들리는 폭(능력치별)
  knowLv:40, evoLv:40, fuseLv:100, maxLv:140, evoPt:15, evoCap:5, // 진화하면 능력치 포인트 15개를 직접 나눠 준다. 한 곳에 최대 5개, 체력은 1포인트에 4. 급수와 상관없이 모두 같아서 차이가 벌어지지 않는다
  encField:.002, encWalkZone:.005, encZone:.16,   // 직접 걸을 때(길·Lv.1 자리) / 자동사냥
  lv1Rate:.2,lv1Rare:.05, // 싸움마다 Lv.1이 있을 기본 확률. 배우는 곳인 앞마당만 SPOT의 l1:[여럿, 혼자]로 후하게. 향수는 두 배(최대 95%)
  rareI:[0,.10,.50,.32,.06,.02],                  // 희귀 색 Lv.1의 초기 급수 확률 D C B A S SS
  rareG:{                                         // 희귀 색 Lv.1: 초기 급수별 성장 급수 확률. 어느 초기 급수든 일반보다 좋아야 한다
    D:[0,.15,.50,.27,.06,.02], C:[0,.15,.50,.27,.06,.02], B:[0,.15,.50,.27,.06,.02],
    A:[.02,.09,.27,.27,.10,.25], S:[0,.01,.10,.22,.20,.47], 'S+':[0,0,.02,.11,.20,.67]},
  rare:.003, // lv1Solo: 혼자일 때는 1레벨이 더 자주
  frontHit:3, rowBonus:1.05,                       // 앞줄이 노려질 비중(뒷줄 1) / 앞줄은 체력·방어, 뒷줄은 공격·속도 보너스
  foeW:[15,20,22,20,14,9], // 사냥터에서 1~6마리가 나올 확률(%). 떼로 나오는 건 가끔
  foes:6,                                          // 사냥터에서 한 번에 나오는 최대 엠버린 수(1~6). 자리(SPOT)나 맵에 foes가 있으면 그 값을 따른다
  cardCost:8, bag:20, wh:200, offRate:.5, offMaxH:12, offSec:13
};
// 그림 안에서 움직이는 관절: [x,y,범위,위상,가로폭,세로폭], 5번째는 꼬리
const J={
  turtle1:[[.38,.32,.34,0,0,-.022],[.8,.22,.2,-.9,.012,-.026],[.44,.72,.13,.4,-.008,-.008],[.86,.7,.14,.4,.01,-.008],[.02,.58,.09,1.6,-.014,.008],[.12,.74,.12,.4,-.006,-.006]],
  turtle2:[[.33,.42,.34,0,0,-.016],[.78,.34,.2,-.9,.010,-.02],[.7,.1,.26,-.9,.012,-.014],[.76,.52,.13,-1.5,.014,.004],[.04,.69,.09,1.6,-.012,.006],[.5,.6,.16,.3,-.006,-.01]],
  snake1:[[.62,.19,.24,-.8,.024,-.014],[.5,.43,.18,-.3,.012,-.006],[.18,.78,.2,.5,-.008,-.012],[.85,.84,.16,1.1,.006,-.008],[.91,.48,.12,2.2,.03,-.01],[.35,.33,.1,-1.3,-.014,.004]],
  snake2:[[.65,.26,.2,-.8,.018,-.012],[.3,.28,.18,-1.4,-.018,.004],[.5,.06,.2,-.8,.02,-.008],[.15,.74,.2,.5,-.007,-.011],[.9,.42,.15,2.2,.022,-.01],[.6,.55,.2,.1,.004,-.008]],
  rat1:[[.4,.7,.28,0,-.004,-.018],[.77,.35,.22,-.7,.010,-.02],[.48,.2,.13,-1.3,-.012,-.008],[.9,.16,.11,-1.1,.012,-.006],[.06,.32,.17,2,.034,.01],[.67,.78,.1,.5,.008,-.012]],
  rat2:[[.4,.55,.28,0,0,-.018],[.78,.36,.2,-.7,.010,-.018],[.58,.18,.13,-1.3,-.008,-.01],[.48,.32,.11,-1.9,-.02,.006],[.08,.13,.17,2,.034,.01],[.62,.6,.14,.4,.004,-.01]]
};
Object.assign(J,{
  mole1:[[.36,.5,.32,0,0,-.018],[.8,.26,.2,-.9,.01,-.02],[.78,.1,.16,-.8,.008,-.01],[.9,.76,.14,.4,.012,-.008],[.05,.47,.1,1.8,-.014,.01],[.6,.8,.14,.3,.004,-.008]],
  mole2:[[.4,.4,.32,0,0,-.014],[.76,.24,.18,-.9,.008,-.016],[.7,.06,.2,-.8,.008,-.008],[.89,.72,.14,.4,.01,-.006],[.05,.72,.1,1.8,-.016,.008],[.38,.76,.15,.3,.004,-.006]],
  otter1:[[.45,.46,.28,0,0,-.026],[.87,.2,.16,-.8,.01,-.022],[.72,.13,.1,-1.2,-.01,-.008],[.83,.55,.12,.3,.006,-.012],[.07,.55,.16,2,-.012,.045],[.25,.66,.14,1.3,0,.02]],
  otter2:[[.45,.6,.28,0,0,-.014],[.84,.22,.18,-.8,.012,-.014],[.68,.18,.14,-1.2,-.014,-.006],[.82,.55,.14,.3,.006,-.01],[.22,.18,.22,2,.03,-.01],[.06,.5,.16,1.3,-.012,.006]],
  cock1:[[.6,.68,.3,0,0,-.016],[.72,.36,.24,-.7,.008,-.018],[.68,.1,.2,-1.4,.026,-.02],[.38,.66,.16,.5,-.008,-.012],[.12,.4,.22,2.2,-.026,-.014],[.8,.64,.14,.2,.008,-.008]],
  cock2:[[.65,.6,.28,0,0,-.012],[.82,.24,.18,-.7,.01,-.012],[.76,.07,.16,-1.4,.022,-.014],[.52,.58,.16,.5,-.006,-.01],[.14,.3,.24,2.2,-.022,.01],[.18,.66,.2,1.5,-.016,.012]],
  deer1:[[.35,.5,.28,0,0,-.012],[.76,.28,.2,-.8,.01,-.014],[.42,.16,.14,-1.4,-.012,.004],[.9,.13,.14,-1.1,.01,.002],[.06,.42,.1,2,-.016,-.008],[.7,.56,.16,.2,.004,-.01]],
  deer2:[[.35,.56,.28,0,0,-.01],[.7,.36,.16,-.8,.008,-.01],[.28,.16,.22,-1.2,-.01,-.006],[.8,.12,.22,-1,.01,-.006],[.05,.54,.08,2,-.012,.004],[.68,.58,.16,.2,.004,-.01]],
  bear1:[[.34,.5,.34,0,0,-.016],[.84,.2,.2,-.8,.01,-.018],[.36,.08,.26,-.3,0,-.014],[.72,.52,.18,.3,.004,-.01],[.02,.42,.1,1.8,-.01,.006],[.2,.7,.16,.4,-.004,-.006]],
  bear2:[[.34,.56,.32,0,0,-.012],[.84,.28,.18,-.8,.008,-.014],[.38,.12,.24,-.3,0,-.01],[.56,.6,.18,.3,.004,-.008],[.02,.52,.1,1.8,-.01,.006],[.55,.12,.12,1.2,.008,0]],
  wolf1:[[.45,.5,.28,0,0,-.016],[.88,.2,.18,-.8,.01,-.018],[.72,.18,.16,-1.4,-.014,-.008],[.86,.42,.14,.3,.006,-.012],[.07,.58,.18,2,-.014,.024],[.25,.6,.14,1.2,0,.01]],
  wolf2:[[.45,.6,.28,0,0,-.013],[.86,.28,.18,-.8,.01,-.014],[.65,.14,.2,-1.4,-.018,-.01],[.84,.5,.14,.3,.006,-.01],[.16,.24,.24,2,-.024,-.008],[.1,.5,.14,1.2,-.012,.01]]});
J.boar1=[[.36,.5,.32,0,0,-.014],[.8,.42,.22,-.8,.010,-.018],[.72,.16,.2,-.8,.012,-.012],[.93,.16,.14,-.9,.012,-.010],[.06,.6,.12,1.8,.022,.008],[.62,.66,.14,-.4,.008,-.008]];
const SZ={mole1:.95,mole2:1.24,otter1:1.05,otter2:1.24,cock1:.68,cock2:1.04,deer1:.86,deer2:1.16,bear1:1.02,bear2:1.34,wolf1:1.08,wolf2:1.3,hero1:.54,hero2:.54,hero3:.54,boar1:1.95,turtle1:.92,turtle2:1.18,snake1:.88,snake2:1.16,rat1:.7,rat2:.94};
const LIGHT=['빛','악'];
// 속성 배율: 무속성은 다섯 속성에 90%, 빛·악에 110%. 다섯 속성은 빛·악에 90%, 무속성에 110%. 빛↔악은 서로 125%. 다섯 속성은 불>숲>땅>번개>물>불 순서로 이긴다(125%/75%)
const CYC=['불','숲','땅','번개','물'];
function elem(a,b){if(a==b)return 1;const la=LIGHT.includes(a),lb=LIGHT.includes(b);if(la&&lb)return 1.25;if(a=='무')return lb?1.1:.9;if(b=='무')return la?1:1.1;if(lb)return .9;if(la)return 1;const i=CYC.indexOf(a),j=CYC.indexOf(b);return[1,1.25,1,1,.75][(j-i+5)%5]}
// 두 속성: 모든 짝의 +와 -를 더한다 (50~150%)
const els=s=>SPEC[s].el2?[SPEC[s].el,SPEC[s].el2]:[SPEC[s].el];
// 캐릭터도 무속성 규칙을 그대로 받는다: 장비·환생으로 세질 것을 미리 누르고, 빛·악을 잡는 역할을 맡긴다
function elemS(a,b){let v=1;for(const x of els(a))for(const y of els(b))v+=elem(x,y)-1;return clamp(v,.5,1.5)}
// 캐릭터: 엠버린과 같은 방식으로 싸우지만 기술이 없고 봉인을 맡는다
Object.defineProperty(SPEC,'hero',{value:{get n(){return G.d.hero?G.d.hero.name:'조련사'},el:'무',get sk(){return ['w','n','r'].map(gAt).filter(Boolean).map(gSk).filter(Boolean)},get eg(){return RULE.eg+gOn().reduce((a,x)=>a+(x.eg||0),0)}}});
// 우두머리: 도감과 포획 목록에 나오지 않게 숨겨서 둔다
Object.defineProperty(SPEC,'boar',{value:{n:'덩굴뿔 바우',el:'숲',el2:'땅',boss:1,eg:3,ss:[60,12,10,4],gr:[20,2.2,2,.9],st:[232,34,24,15],sk:[{n:'덩굴 돌진',t:'hit',p:1.45,c:3,fx:'leaf'},{n:'땅 울리기',t:'all',p:.62,c:6}],rage:'덩굴이 바우를 더 세게 조인다! 바우가 울부짖는다',cap:'덩굴이 카드를 튕겨 냈다!'}});
J.tail1=[[.5,.45,.28,0,0,-.016],[.84,.25,.2,-.8,.010,-.02],[.06,.62,.12,1.9,.03,.012],[.2,.72,.14,1.5,.014,.01],[.74,.6,.14,-.3,.006,-.01],[.05,.42,.1,2.4,.035,-.015]];
J.tail2=[[.55,.5,.28,0,0,-.014],[.89,.28,.2,-.8,.010,-.018],[.08,.62,.14,1.9,.028,.012],[.24,.76,.14,1.5,.012,.008],[.76,.2,.16,-1.4,.018,-.014],[.1,.36,.12,2.4,.035,-.016]];
J.spike1=[[.42,.42,.3,0,0,-.016],[.82,.42,.2,-.8,.010,-.018],[.06,.62,.12,1.8,.022,.008],[.6,.6,.16,-.4,.006,-.008],[.9,.14,.12,-.9,.012,-.01],[.3,.62,.15,.4,0,-.006]];
J.spike2=[[.42,.4,.32,0,0,-.013],[.84,.47,.2,-.8,.010,-.016],[.07,.62,.12,1.8,.02,.008],[.58,.56,.16,-.4,.005,-.008],[.94,.22,.12,-.9,.010,-.008],[.28,.62,.16,.4,0,-.006]];
J.grim1=[[.4,.42,.32,0,0,-.013],[.86,.42,.2,-.8,.010,-.016],[.06,.62,.12,1.8,.02,.008],[.64,.6,.14,-.4,.006,-.010],[.9,.16,.16,-.9,.010,-.010],[.5,.16,.18,0,0,-.012]];
J.golem1=[[.5,.4,.3,0,0,-.008],[.54,.12,.2,-.8,.006,-.014],[.12,.55,.16,1.2,-.010,.008],[.9,.55,.15,-1.2,.010,.008],[.5,.6,.18,.3,0,-.006],[.2,.2,.14,.5,-.006,-.008]];
J.golem2=[[.5,.4,.32,0,0,-.008],[.56,.13,.14,-.8,.005,-.012],[.12,.55,.17,1.2,-.010,.008],[.9,.55,.16,-1.2,.010,.008],[.18,.16,.17,.5,-.008,-.010],[.82,.18,.15,-.5,.008,-.010]];
J.coal1=[[.5,.12,.2,-.6,.012,-.014],[.3,.2,.2,.7,-.010,-.010],[.78,.18,.16,-.7,.010,-.012],[.08,.62,.16,.9,-.008,-.008],[.93,.6,.16,-.9,.008,-.008],[.5,.55,.2,0,0,-.008]];
J.coal2=[[.5,.09,.18,-.6,.014,-.014],[.32,.15,.18,.7,-.012,-.010],[.74,.13,.15,-.7,.012,-.012],[.08,.56,.16,.9,-.008,-.008],[.92,.53,.16,-.9,.008,-.008],[.5,.45,.2,0,0,-.008]];
J.anvil1=[[.45,.35,.35,0,0,-.010],[.66,.22,.18,-.8,.006,-.010],[.18,.72,.2,1.2,-.012,.006],[.72,.5,.18,-.9,.008,-.010],[.7,.44,.1,.5,.010,-.016],[.45,.72,.16,0,.010,0]];
J.dew1=[[.5,.6,.36,.4,.004,-.014],[.5,.12,.24,-.7,.010,-.008],[.3,.6,.14,1,.004,-.012],[.88,.58,.14,-1,-.004,-.012],[.5,.92,.14,.6,.016,0]];
J.dew2=[[.5,.45,.3,0,0,-.010],[.58,.15,.18,-.7,.008,-.010],[.2,.65,.18,1,-.010,.008],[.9,.62,.16,-1,.010,.008],[.5,.92,.3,.5,.012,0]];
J.pine1=[[.6,.14,.22,-.6,.010,-.012],[.12,.25,.2,.8,-.012,-.016],[.92,.28,.16,-.8,.012,-.016],[.25,.6,.15,.9,-.008,-.006],[.9,.62,.15,-.9,.008,-.006],[.55,.52,.2,0,0,-.008]];
J.pine2=[[.6,.2,.16,-.6,.008,-.010],[.15,.2,.24,.8,-.012,-.022],[.88,.2,.2,-.8,.012,-.022],[.3,.7,.13,.9,-.008,-.006],[.85,.65,.13,-.9,.008,-.006],[.58,.5,.16,0,0,-.008]];
J.gale1=[[.66,.55,.16,0,0,-.012],[.67,.12,.13,-.8,.010,-.012],[.25,.18,.24,.8,-.008,-.034],[.92,.2,.16,-.8,.008,-.034],[.12,.75,.2,1.2,-.016,.016]];
Object.assign(SZ,{dew1:.56,dew2:.88,pine1:.6,pine2:1.14,gale1:2.2,anvil1:1.5,coal1:.36,coal2:.42,golem1:.66,golem2:.9,tail1:1.04,tail2:1.36,spike1:.98,spike2:1.3,grim1:2});
// 망치 골렘 쿵쇠: 드워프 1장의 우두머리
Object.defineProperty(SPEC,'anvil',{value:{n:'망치 골렘 쿵쇠',sn:'쿵쇠',el:'땅',el2:'불',boss:1,eg:3,ss:[60,12,10,4],gr:[20,2.2,2,.9],st:[224,33,24,15],sk:[{n:'망치 내려치기',t:'hit',p:1.45,c:3,fx:'rock'},{n:'용광로 숨결',t:'all',p:.62,c:6,fx:'fire'}],rage:'쿵쇠의 망치질이 빨라진다! 쿵! 쿵! 쿵!',cap:'뜨거운 쇠가 카드를 튕겨냈다!'}});
// 바람 정령 소소리: 엘프 1장의 우두머리
Object.defineProperty(SPEC,'gale',{value:{n:'바람 정령 소소리',sn:'소소리',el:'숲',el2:'번개',boss:1,eg:3,ss:[60,12,10,4],gr:[20,2.2,2,.9],st:[224,33,24,15],sk:[{n:'번개 깃',t:'hit',p:1.45,c:3,fx:'bolt'},{n:'삼킨 바람',t:'all',p:.62,c:6,fx:'leaf'}],rage:'소소리의 목이 부풀어 오른다! 바람이 울부짖는다!',cap:'세찬 바람이 카드를 날려 버렸다!'}});
// 큰뿔 마수 그믐: 수인 1장의 우두머리
Object.defineProperty(SPEC,'grim',{value:{n:'큰뿔 마수 그믐',sn:'그믐',el:'땅',el2:'악',boss:1,eg:3,ss:[60,12,10,4],gr:[20,2.2,2,.9],st:[224,33,24,15],sk:[{n:'결정 돌진',t:'hit',p:1.45,c:3,fx:'dark'},{n:'검은 심장',t:'all',p:.62,c:6,fx:'dark'}],rage:'그믐의 심장이 빨라진다! 쿵, 쿵, 쿵!',cap:'검은빛이 카드를 밀어냈다!'}});
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const gauss=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return(s-3)*1.414};
const roll=p=>{let r=Math.random();for(let i=p.length-1;i>=0;i--){if(r<p[i])return i;r-=p[i]}return 0};
const NM=m=>m.s!='hero'&&m.ev&&SPEC[m.s].en||SPEC[m.s].n,ro=w=>{const j=(w.charCodeAt(w.length-1)-44032)%28;return w+(j&&j!=8?'으로':'로')}; // 이름: 성체는 en. ro: 으로/로
const eul=w=>w+((w.charCodeAt(w.length-1)-44032)%28?'을':'를'),iga=w=>w+((w.charCodeAt(w.length-1)-44032)%28?'이':'가');
const tot=a=>a[0]/4+a[1]+a[2]+a[3];
// 희귀도(rk): 없음 일반, 1 희귀, 2 퓨전·복권. 카드에는 보석, 이름에는 색으로 보인다. 급수(테두리)나 이로치(색이 다름, m.rare)와는 다른 것
// 화면에 보이는 합은 공격+방어+속도뿐이다(보이는 숫자 그대로 더한다). 급수는 체력/4까지 넣은 tot으로 따로 매기고, 그 식은 화면에 쓰지 않는다
const t3=a=>+[1,2,3].reduce((s,i)=>s+ +(+a[i]).toFixed(2),0).toFixed(2);
const RKN=['','희귀','특급'],rkOf=s=>SPEC[s]&&SPEC[s].rk||0,rkC=s=>rkOf(s)?' rk'+rkOf(s):'',GEM='<svg viewBox="0 0 20 22"><path class="ga" d="M10 1L18 7L10 21L2 7Z"/><path class="gb" d="M10 1L13.500 7L10 21L6.500 7Z"/><path class="gc" d="M2 7H18"/></svg>';
const gem=s=>rkOf(s)?`<span class="gem g-rk${rkOf(s)}" role="img" aria-label="${RKN[rkOf(s)]}">${GEM.repeat(rkOf(s))}</span>`:'',rkB=s=>rkOf(s)?`<span class="rkb rb${rkOf(s)}">${GEM}${RKN[rkOf(s)]}</span>`:'',rkNm=(s,t)=>rkOf(s)?`<b class="rkn${rkC(s)}">${t}</b>`:t;
const form=m=>m.s=='hero'?(B.on&&stance()?poseK():'hero1'):m.s+(m.ev?2:1);
const STN=['체력','공격','방어','속도'],evoGot=m=>Array.isArray(m.evp)?m.evp.reduce((a,b)=>a+b,0):0,evoWait=m=>!!m.ev&&evoGot(m)<RULE.evoPt; // 진화했지만 아직 다 나누지 않음. 10포인트이던 때 진화한 엠버린은 모자란 만큼만 더 받는다 (m.evp: 체공방속에 준 포인트)
const lack=m=>tot(SPEC[m.s].ss)-tot(m.i0);           // 최고(SS) 초기치 총합과의 차이. S 기준은 최고보다 1포인트(체력 4) 낮다
function initG(m){const d=lack(m);return d<.4?5:d<1.2?4:d<1.9?3:d<3.9?2:d<5.2?1:0}
function rollInit(s,g){const d=[pick([5.5,6,6.5]),pick([4,4.5,5]),pick([2,2.5,3]),1.5,1,0][g],a=[...SPEC[s].ss];let r=d;
  while(r>.01){if(r>=1&&Math.random()<.5){const i=ri(1,3);if(a[i]>1){a[i]--;r--;continue}}a[0]-=2;r-=.5}
  for(let k=ri(0,2);k--;){const i=ri(0,3),j=ri(0,3);if(i!=j&&a[i]>(i?1:8)){a[i]-=i?1:4;a[j]+=j?1:4}}return a}
let uid=Date.now();
const ssT=s=>{const v=((G.d&&G.d.book||{})[s]||{}).i||0;return(v&31)==31?2:(v&15)==15?1:0},initPof=s=>{const[S,W]=RULE.bookP[ssT(s)],P=[...RULE.initP];P[1]-=S-P[4]+W-P[5];P[4]=S;P[5]=W;return P};
// 성장 바닥(gMin) 지키기: 모자란 능력치를 바닥 바로 위로 올리고, 그만큼을 바닥에서 여유가 있는 능력치에서 비율대로 덜어 온다
function floorG(a){const F=RULE.gMin,h=i=>i?1:.25,b=a.map((v,i)=>v>F[i]+.01?v:F[i]+(i?.01+Math.random()*.04:.02));let d=tot(b)-tot(a);if(d<1e-9)return a;const R=b.map((v,i)=>(v-Math.max(F[i]+.01,b[i]==a[i]?0:v))*h(i)),S=R.reduce((x,y)=>x+y,0);return S>d?b.map((v,i)=>v-R[i]*d/S/h(i)):a}
// 이미 키운 엠버린에 바닥을 적용한다: 총성장률과 급수는 그대로
function floorFix(m,O){if(O)resplit(m,O);const n=m.lv-m.cl,r=m.hp/maxHp(m);m.g=floorG(m.g);if(n>0){const a=m.st.map((v,i)=>(v-m.c0[i])/n),b=floorG(a);if(b!==a){m.st=b.map((v,i)=>m.c0[i]+v*n);m.nd=[0,0,0,0];m.hp=m.hp>0?Math.max(1,Math.round(maxHp(m)*Math.min(1,r))):0}}}
// 체력 위주로 다시 나누기 전의 분배(속성 빼고). 예전 저장을 옮길 때만 쓴다
const GR2={rat:[7,1.35,0.8,1.6],turtle:[8,1.9,1.9,1.2],snake:[7.2,1.95,1.45,1.8],spike:[7.8,2.1,1.9,1.05],tail:[7,1.85,1.45,1.95],golem:[8,1.8,2,1.2],coal:[7,1.95,1.4,1.9],dew:[8.2,1.8,1.95,1.2],pine:[7,1.9,1.35,2],mole:[8.8,1.6,2.25,0.95],otter:[8.4,1.7,1,2.2],cock:[6.8,2.22,0.95,2.13],deer:[8.4,1.45,2.05,1.4],bear:[9.2,1.7,2.2,0.8],wolf:[6.7,2.33,0.82,2.175]};
const GR1={wolf:[6.68,2.5,.48,2.35],deer:[8.6,1.3,2.15,1.4],cock:[6.8,2.25,.9,2.15]}; // 바닥 규칙 전의 분배(속성 빼고)
// 성장 급수는 둘로 나뉜다: 체력 / 공방속(공격+방어+속도의 합). 따로 뽑고 따로 매긴다. 뒤의 공방속 급수가 테두리·카드북·인연을 정한다
// 급수 구간은 RULE.band를 그 종류의 총성장률에서 공방속·체력이 차지하는 만큼으로 나눈 것. 체력은 바닥(gMin) 위에 여섯 급수가 모두 들어가게 좁힌다
const ab3=a=>a[1]+a[2]+a[3],r2=v=>Math.round(v*100)/100,GB={};
const bands=s=>{if(GB[s])return GB[s];const g=SPEC[s].gr,T=tot(g),A=r2(ab3(g)),H=r2(g[0]),k=Math.min(1,(H-RULE.gMin[0]-.03)/(H*RULE.band[0]/100/T));return GB[s]={A,H,a:RULE.band.map(b=>r2(b/100*A/T)),h:RULE.band.map(b=>r2(b/100*H/T*k))}};
const gradeIn=(d,B)=>{for(let q=5;q>0;q--)if(d<=B[q]+1e-9)return q;return 0},gradeA=(s,a)=>gradeIn(r2(bands(s).A-r2(ab3(a))),bands(s).a),gradeH=(s,a)=>gradeIn(r2(bands(s).H-r2(a[0])),bands(s).h);
const rollIn=(q,B)=>{const c=B.map(b=>Math.round(b*100)),h=c[5]>>1;return(q==5?Math.random()<RULE.ssHi?ri(0,h-1):ri(h,c[5]):ri(c[q+1]+1,c[q]))/100}; // 0.01 단위로 뽑아서 확정된 뒤 급수가 흔들리지 않는다
function floorA(a){const F=RULE.gMin,b=a.map((v,i)=>!i||v>F[i]+.01?v:F[i]+.01+Math.random()*.04),d=ab3(b)-ab3(a);if(d<1e-9)return a;const R=b.map((v,i)=>i&&b[i]==a[i]?v-F[i]-.01:0),S=ab3(R);return S>d?b.map((v,i)=>v-R[i]*d/S):a}
function newMon(s,lv,ig,gg,r0){const S=SPEC[s],rr=r0??Math.random()<RULE.rare,g=lv>1?roll([.5,.5]):ig??roll(rr?RULE.rareI:initPof(s)),i0=rollInit(s,g),q=gg??roll(rr&&lv==1?RULE.rareG[GR[g]]:RULE.growP[GR[g]]),T=tot(S.gr),
    t=lv>1?T-RULE.wildGap+rnd(.15,-.15):T-(q==5?(Math.random()<RULE.ssHi?ri(0,9):ri(10,RULE.band[5])):ri(RULE.band[q+1]+1,RULE.band[q]))/100+(q==5?.002:0),jit=S.gr.map(()=>1+gauss()*.05),jt=tot(S.gr.map((v,i)=>v*jit[i]));
  const m={id:++uid,s,lv,cl:lv,xp:0,i0,g:S.gr.map((v,i)=>v*jit[i]*t/jt),st:[...i0],rare:rr};const hf=RULE.hpMin+rnd(.6,.06);if(m.g[0]<hf){const k=(t-hf/4)/(t-m.g[0]/4);m.g=m.g.map((v,i)=>i?v*k:hf)}m.g=floorG(m.g);
  if(lv==1){const B=bands(s),h=roll(q==5?rr?RULE.hpTR:RULE.hpT:rr?RULE.hpR:RULE.hpP),A=B.A-rollIn(q,B.a),j=ab3(m.g);m.g=floorA([B.H-rollIn(h,B.h),m.g[1]*A/j,m.g[2]*A/j,m.g[3]*A/j])}
  for(let i=1;i<lv;i++)m.st=m.st.map((v,k)=>v+m.g[k]);m.c0=[...m.st];return m}
const evAdd=(m,i)=>m.ev&&Array.isArray(m.evp)?m.evp[i]*(i?1:4):0; // 진화 포인트로 더한 값
const stat=(m,i)=>Math.max(1,Math.floor(m.st[i]+evAdd(m,i)+1e-6)),stat0=(m,i)=>stat(m,i)-evAdd(m,i); // stat0: 추가분을 뺀 타고난 능력치. SS와 비교할 때 쓴다
// S 기준: 초기치는 최고에서 체력 4를 뺀 값, 성장률은 최고의 6.8/7.0
const sIni=s=>SPEC[s].ss.map((v,i)=>i?v:v-4),sGr=s=>{const g=SPEC[s].gr,B=bands(s);return g.map((v,i)=>i?v*(B.A-B.a[5]-.005)/ab3(g):B.H-B.h[5]-.005)};
// 급수 구간을 좁히며 옮긴 저장: 예전 구간에서의 급수와 순서를 지키도록 새 구간으로 끌어올린다. 능력치는 내려가지 않는다
function reband(m,v){if(m.cl!=1)return;const O=v>1?[190,150,110,70,30,19]:[210,170,130,90,50,19],B=RULE.band,T=tot(SPEC[m.s].gr),t=tot(m.g),d=Math.min(O[0],Math.round((T-t)*100));let q=0;for(let k=5;k>0;k--)if(d<=O[k]){q=k;break}if(q==5)return;
  const nd=B[q+1]+1+(d-O[q+1]-1)*(B[q]-B[q+1]-1)/(O[q]-O[q+1]-1),up=T-nd/100-t;if(up<=.0001)return;const n=m.lv-1,k=(t+up)/t;m.g=m.g.map(v=>v*k);if(n>0){const r=m.hp/maxHp(m),a=m.st.map((v,i)=>(v-m.c0[i])/n),z=tot(a),j=(z+up)/z;m.st=a.map((v,i)=>m.c0[i]+v*j*n);m.hp=Math.round(maxHp(m)*r)}}
// 앞마당 분배를 고르게 바꾼 저장: 총성장률과 급수는 그대로 두고, 타고난 치우침(개성)도 비율로 지킨다
// 속성의 색깔: 숲·땅은 방어, 불은 공격, 물은 체력, 번개는 속도가 아주 조금 높다. 총성장률은 그대로 두고 나머지 셋에서 비율대로 덜어 온다. SPEC에는 속성을 뺀 분배만 적으면 새 엠버린에도 저절로 붙는다
const ELG={물:0,불:1,숲:2,땅:2,번개:3},ELUP=.1;
const elGr=(g,el)=>{const i=ELG[el];if(i==null)return g;const h=k=>k?1:.25,R=tot(g)-g[i]*h(i);return g.map((v,k)=>k==i?v+ELUP/h(k):v*(1-ELUP/R))};
for(const S of Object.values(SPEC)){S.gb=[...S.gr];S.gr=elGr(S.gr,S.el)}
const GR0={turtle:[9.2,1.5,2.5,.7],snake:[7.2,2.15,.95,2.1],spike:[8.4,1.9,2.2,.8],tail:[6.8,2.15,.85,2.3]};
// 저장이 언제 것이냐에 따라 그때 쓰던 분배를 돌려준다
const GRW={2:[11.7933,1.9825,1.1692,1.6],3:[11.3867,2.1858,1.0675,1.6]}; // 스파랑 분배가 바뀌어 온 값 (저장의 fl 번호별, 속성 빼고)
const oldGr=(m,s)=>s.fl>1?elGr(GRW[s.fl],SPEC[m.s].el):!s.gd?GR0[m.s]||GR2[m.s]:!s.eg?GR2[m.s]:elGr(!s.fl&&GR1[m.s]||GR2[m.s],SPEC[m.s].el);
function resplit(m,O=GR0[m.s]){if(!O)return;const N=SPEC[m.s].gr,up=tot(N)-tot(O),f=a=>{const t=tot(a)+up,b=a.map((v,i)=>v*N[i]/O[i]),k=t/(tot(b)||1);return b.map(v=>v*k)},n=m.lv-m.cl,r=m.hp/maxHp(m);m.g=f(m.g);if(n>0)m.st=f(m.st.map((v,i)=>(v-m.c0[i])/n)).map((v,i)=>m.c0[i]+v*n);m.nd=[0,0,0,0];hpFix(m);m.hp=m.hp>0?Math.max(1,Math.round(maxHp(m)*Math.min(1,r))):0}
// 최고(7.0)를 넘는 성장은 없다: 예전 한계 돌파 엠버린을 최고로 맞춘다
function capTop(m){if(!m.bt)return;delete m.bt;delete m.btS;const T=tot(SPEC[m.s].gr)+.002,sc=g=>{const t=tot(g);return t>T?g.map(v=>v*T/t):g},n=m.lv-1;m.g=sc(m.g);if(n>0){const r=m.hp/maxHp(m);m.st=sc(m.st.map((v,i)=>(v-m.c0[i])/n)).map((v,i)=>m.c0[i]+v*n);m.hp=Math.max(m.hp>0?1:0,Math.round(maxHp(m)*Math.min(1,r)))}}
const maxHp=m=>stat(m,0);
// nd: 정해진 성장에서 벗어난 만큼. 운은 레벨마다 있지만 멀리 가면 되돌아온다
// 예전 엠버린을 체력 성장 6.5 규칙으로 바꾼다. 총성장률(급수)은 지키고 공방속에서 체력으로 옮긴다
function hpFix(m){const n=m.lv-m.cl,hf=RULE.hpMin+rnd(.6,.06),shift=(a,h)=>{const T=tot(a),k=(T-h/4)/(T-a[0]/4);return k>.2?a.map((v,i)=>i?v*k:h):null},g0=m.g[0];if(g0<hf)m.g=shift(m.g,hf)||m.g;
  if(n>0){const r=m.hp/maxHp(m),a=m.st.map((v,i)=>(v-m.c0[i])/n),h=Math.max(hf,a[0]+m.g[0]-g0);if(a[0]<h-.001){const b=shift(a,h)||m.g;m.st=b.map((v,i)=>m.c0[i]+v*n);m.nd=[0,0,0,0]}m.hp=Math.round(maxHp(m)*r)}}
// 총합의 운은 확정 레벨(knowLv)에 다가갈수록 줄어 그때부터는 타고난 총성장률과 같아진다. 그래서 확정된 급수가 흔들리지 않는다 (체력은 두고 공방속으로 맞춘다)
function fixTot(m,p){if(m.cl!=1||m.lv<RULE.knowLv-6)return;const n=m.lv-1,lim=Math.max(0,RULE.knowLv-m.lv)*.4,dh=m.st[0]-m.c0[0]-m.g[0]*n,ch=dh-clamp(dh,-lim*4,lim*4);m.st[0]-=ch;m.nd[0]-=ch;
  const a=m.st.map((v,i)=>v-p[i]),dv=ab3(m.st)-ab3(m.c0)-ab3(m.g)*n,cut=dv-clamp(dv,-lim,lim),R=a.map((v,i)=>i?cut>0?Math.max(0,p[i]+v-m.c0[i]-(RULE.gMin[i]+.005)*n):v:0),s=ab3(R);if(Math.abs(cut)<1e-6||s<1e-6)return;const k=Math.min(1,cut/s);m.st=a.map((v,i)=>p[i]+v-R[i]*k);m.nd=m.nd.map((d,i)=>d-R[i]*k)}
// 예전 저장: SS였던 엠버린은 7.00(종마다 SS 기준) 이상으로 올리고, 나머지는 실제로 자란 만큼을 그대로 굳힌다. 능력치는 내려가지 않는다
function ssFix(m){if(m.cl!=1)return;const T=tot(SPEC[m.s].gr),n=m.lv-1,G0=tot(m.g),sc=(g,t)=>{const k=(t-g[0]/4)/(tot(g)-g[0]/4);return g.map((v,i)=>i?v*k:v)},a=n?m.st.map((v,i)=>(v-m.c0[i])/n):null,t0=a?tot(a):0,sure=m.lv>=RULE.knowLv;
  let t=sure?t0:G0;const ss=t>=T-.2;if(ss)t=Math.max(t,G0,T+.002);else if(sure)t=Math.min(t,T-.01);
  m.g=sc(m.g,t);if(!a)return;const up=sure?t-t0:ss?t-G0:0;if(up>0){const b=sc(a,t0+up);m.st=b.map((v,i)=>m.c0[i]+v*n)}}
function levelUp(m){if(m.s=='hero'){m.lv++;m.pt+=RULE.heroUp;return}const b=maxHp(m),p0=m.st,D=m.nd=m.nd||[0,0,0,0];m.lv++;m.st=m.st.map((v,i)=>{const a=Math.max(0,m.g[i]+gauss()*RULE.noise*(i?1:4)-D[i]*RULE.back,m.g[i]>RULE.gMin[i]?m.c0[i]+(RULE.gMin[i]+.005)*(m.lv-m.cl)-v:0);D[i]=+(D[i]+a-m.g[i]).toFixed(4);return v+a});fixTot(m,p0);if(m.hp>0)m.hp+=maxHp(m)-b}
// 지금까지 실제로 오른 수치의 평균
// 성장 급수: 둘째 자리까지 반올림해 S 기준(6.80)을 넘으면(6.81부터) SS. Lv.100이면 S 기준보다 1포인트(체력 4)는 높은 셈이다
function growth(m){const n=m.lv-m.cl;if(!n)return null;const a=m.st.map((v,i)=>(v-m.c0[i])/n),t=tot(a);return{a,t,s:t3(a),g:gradeA(m.s,a),h:gradeH(m.s,a),sure:m.lv>=RULE.knowLv}}
// 급수를 하나로 매기던 때의 엠버린: 이미 확정된 녀석은 실제로 자란 만큼을 타고난 값으로 굳힌다. 능력치는 그대로다
function splitFix(m){const n=m.lv-m.cl;if(m.cl==1&&m.lv>=RULE.knowLv-6){m.g=m.st.map((v,i)=>(v-m.c0[i])/n);m.nd=[0,0,0,0]}}
const isWild=m=>m.cl>1;
const xpNeed=l=>Math.round(12*Math.pow(l,1.5));
// 인연 포인트: 잡은 뒤 함께 올린 레벨만큼. 3레벨 이하로 키운 녀석은 0, 급수가 확정되면(knowLv) 성장 급수도 반영
function bondOf(m){const L=m.lv-m.cl-(m.fd||0); /* 먹이로 올린 레벨은 빼고 */if(L<4)return 0;const g=growth(m),k=!isWild(m)&&g&&m.lv>=RULE.knowLv?[1,1.1,1.25,1.5,2,3][g.g]:1;return Math.round((L*.8+L*L*.055)*k*(m.rare?1.5:1)+(m.ev?30:0))}
const xpOf=(m,foes)=>{let g=0;for(const f of foes)g+=(8+4*f.lv)*clamp(1-(m.lv-f.lv-3)*.06,.15,1);return Math.round(g*(m.s=='hero'?RULE.heroXp:1))};
function gainXp(m,foes){m.xp+=xpOf(m,foes);let u=0;while(m.lv<RULE.maxLv&&m.xp>=xpNeed(m.lv)){m.xp-=xpNeed(m.lv);levelUp(m);u++}return u}
const goldOf=f=>f.reduce((a,m)=>a+3+m.lv,0);
// 사냥 장소 (x, y는 그림 좌표)
const SPOT={
  snake:{n:'그을린 땅',x:1400,y:1120,r:150,s:'snake',lv:[2,3],one:1,l1:[.35,.6]},
  turtle:{n:'이끼 연못',x:640,y:1140,r:140,s:'turtle',lv:[2,3],one:1,l1:[.35,.6]},
  rat:{n:'들쥐 굴',x:960,y:1560,r:190,s:'rat',lv:[2,3]},
  grass:{n:'높은 풀숲',x:960,y:600,r:230,foes:3,lv:[5,5]},
  ash:{n:'잿빛 바위틈',x:1690,y:1085,r:130,foes:3,lv:[10,10]},
  mid:{n:'산들바람 들판',lv:[2,4]},
  // 메아리 고원: ps 흔한 두 마리, rs 귀한 엠버린과 한 싸움에 섞여 나올 확률.
  hi1:{n:'두더지 개울',m:'high',x:698,y:2957,r:223,lv:[10,15],foes:4,ps:['mole','otter']},
  hi2:{n:'붉은 갈대밭',m:'high',x:1624,y:2500,r:279,lv:[15,25],foes:4,ps:['cock','deer']},
  hi3:{n:'벼락 맞은 언덕',m:'high',x:944,y:929,r:223,lv:[25,30],foes:6,ps:['bear'],rs:['wolf',.1]},
  hmid:{n:'메아리 고원',m:'high',lv:[10,14],foes:2,ps:['mole','otter']},
  // Lv.1 자리(cp): 사냥터와 떨어져 있고, 적이 약하고 적어서 경험치·골드는 사냥터보다 훨씬 적다. Lv.1은 여기서만 나온다
  cp1:{n:'볕 드는 풀밭',m:'high',x:1430,y:3110,r:165,lv:[6,8],foes:3,one:1,cp:1,ps:['mole','otter']},
  cp2:{n:'억새 둔덕',m:'high',x:800,y:2230,r:165,lv:[10,13],foes:3,one:1,cp:1,ps:['cock','deer']},
  cp3:{n:'바람 잔 능선',m:'high',x:1560,y:1040,r:165,lv:[16,20],foes:3,one:1,cp:1,ps:['bear'],rs:['wolf',.1]}
};
// 포획 화면에서 고르는 엠버린: 저마다 제 Lv.1 자리(g)로 간다
for(const g of['cp1','cp2','cp3']){const Z=SPOT[g];for(const s of[...Z.ps,...Z.rs?[Z.rs[0]]:[]])SPOT[s]={n:Z.n,m:Z.m,g,hid:1,x:Z.x,y:Z.y,r:Z.r,s,lv:Z.lv,foes:Z.foes,one:1}}
// 얻는 방법: zone(1레벨 출현지) / start(시작 엠버린) / quest(퀘스트, at이 있으면 바로 가기)
//   퀘스트 예: {t:'quest',n:'퀘스트 이름',d:'설명',at:['field',960,600]}
const GET={rat:[{t:'start'}],turtle:[{t:'zone',k:'turtle'}],snake:[{t:'zone',k:'snake'}],spike:[{t:'zone',k:'turtle'}],tail:[{t:'zone',k:'snake'}],golem:[{t:'zone',k:'turtle'}],coal:[{t:'zone',k:'snake'}],dew:[{t:'zone',k:'turtle'}],pine:[{t:'zone',k:'snake'}]};
const HIP=['mole','otter','cock','deer','bear','wolf'];for(const s of HIP)GET[s]=[{t:'zone',k:s}];
// 종족마다 앞마당 엠버린이 다르다. [버티는 쪽(왼쪽 자리), 때리는 쪽(오른쪽 자리)].
const PETS={h:['turtle','snake'],b:['spike','tail'],d:['golem','coal'],e:['dew','pine']},ZNAME={h:['이끼 연못','그을린 땅'],b:['파헤친 돌밭','불씨 땅'],d:['자석 구덩이','용암 틈'],e:['이슬 연못','솔잎 마당']};
const pT=()=>SPOT.turtle.s,pS=()=>SPOT.snake.s,spOf=k=>k=='turtle'?pT():k=='snake'?pS():k,snT=s=>({turtle:'거북',snake:'독사'})[s]||SPEC[s].n;
// 마을 앞 첫 사냥 지역의 이름
const FNAME={h:'산들바람 들판',d:'잿불 협곡',e:'속삭임 숲',b:'달그늘 골짜기'},fName=()=>SPOT.mid.n;
function setRace(r){SPOT.mid.n=FNAME[r]||FNAME.h;const P=PETS[r]||PETS.h,Z=ZNAME[r]||ZNAME.h;SPOT.turtle.s=P[0];SPOT.snake.s=SPOT.ash.s=P[1];SPOT.turtle.n=Z[0];SPOT.snake.n=Z[1];SPOT.grass.n={d:'푸른 버섯밭',e:'은빛 풀숲'}[r]||'높은 풀숲'}
const spOn=()=>Object.keys(SPEC).filter(s=>s=='rat'||s==pT()||s==pS()||highOn()&&HIP.includes(s)||G.d.book[s]); // 카드북에 보이는 종류
const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-44032)%28?a:b); // 받침에 따라 은/는, 과/와
const spotAt=(x,y)=>{for(const k in SPOT)if(SPOT[k].x&&!SPOT[k].hid&&smap(k)==G.map&&Math.hypot(SPOT[k].x-x,SPOT[k].y-y)<=SPOT[k].r)return k;return G.map=='high'?'hmid':y>1330&&x>650?'rat':'mid'};
const lvT=k=>{const[a,b]=SPOT[k].lv;return a==b?a:a+'~'+b};
function wildHigh(S,n){const Z=S.g?SPOT[S.g]:S,rs=Z.rs,a=[];for(let i=0;i<n;i++)a.push(newMon(Z.ps.includes(S.s)&&Math.random()<.7?S.s:pick(Z.ps),ri(...S.lv)));if(rs&&Math.random()<rs[1])a[a.length-1]=newMon(rs[0],ri(...S.lv));
  const sc=S.one&&G.d.scent>0;if(sc)G.d.scent--;const q=Math.random()/(sc?2:1),s=S.s||(rs&&q<RULE.lv1Rare?rs[0]:pick(Z.ps));if(S.one&&q<(rs&&s==rs[0]?RULE.lv1Rare:RULE.lv1Rate))a[0]=newMon(s,1);return a}
function wildGroup(k,n){const S=SPOT[k],a=[];if(S.m=='high')return wildHigh(S,n);if(k=='rat')n=Math.min(n,2);for(let i=0;i<n;i++)a.push(newMon(S.s&&(k=='rat'||Math.random()<.7)?S.s:pick([pT(),pS()]),ri(...S.lv)));const sc=S.one&&G.d.scent>0;if(sc)G.d.scent--;if(S.one&&Math.random()<Math.min(.95,(S.l1?S.l1[n==1?1:0]:RULE.lv1Rate)*(sc?2:1)))a[0]=newMon(S.s,1);return a}

// ── 글씨체: t는 제목, b는 본문 (Google Fonts) ──
const FONTS={
  jua:{n:'둥글둥글',t:"'Jua'",b:"'Jua'",u:'Jua'},
  gaegu:{n:'손글씨 동화',t:"'Gaegu'",b:"'Gaegu'",u:'Gaegu:wght@700',w:700,s:1.24,ls:'-.03em'},
  dodum:{n:'깔끔하게',t:"'Do Hyeon'",b:"'Gowun Dodum'",u:'Do+Hyeon&family=Gowun+Dodum'},
  bold:{n:'굵고 힘있게',t:"'Black Han Sans'",b:"'Gothic A1'",u:'Black+Han+Sans&family=Gothic+A1:wght@500;700;800'}
};
const FKEY='masu-font2';let FNT='jua';
const FT=()=>FONTS[FNT].t+',sans-serif',FB=()=>FONTS[FNT].b+',sans-serif';
function setFont(k){if(!FONTS[k])k='jua';FNT=k;const f=FONTS[k],r=document.documentElement.style;fontLink(k);r.setProperty('--ft',FT());r.setProperty('--fb',FB());r.setProperty('--fs',f.s||1);r.setProperty('--ls',f.ls||0);document.documentElement.classList.toggle('w7',!!f.w);try{localStorage.setItem(FKEY,k)}catch(e){}}
function fontLink(k){const id='f-'+k;if(k=='gaegu'||document.getElementById(id))return;const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${FONTS[k].u}&display=swap`;document.head.append(l)}
if(typeof document!='undefined'){let k;try{k=localStorage.getItem(FKEY)}catch(e){}setFont(k||'jua')}
// 아직 안 본 새 장비의 id. 그 칸을 열어 보면 지워진다
const gNew=()=>{const W=G.d.gnew;if(!W)return[];const L=gInv().filter(x=>!Object.values(gEq()).includes(x.id)&&(!Array.isArray(W)||W.includes(x.id))).map(x=>x.id);G.d.gnew=L.length?L:0;return L},gNewIn=s=>gNew().filter(id=>GEAR[gInv().find(x=>x.id==id).k].s==s);
