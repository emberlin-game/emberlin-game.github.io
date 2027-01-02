// ── 캐릭터 고르기: 게임을 켤 때마다 네 칸을 보여준다. 고른 칸은 하던 곳부터, 빈 칸은 새 캐릭터와 프롤로그부터 ──
const pkRead=n=>{try{const s=JSON.parse(localStorage.getItem(keyOf(n)));return s&&s.v===SAVEV&&s.hero&&s.mons&&s.mons.length?s:null}catch(e){return null}};
const pkAt=s=>{const l=s.land||s.hero.r;return s.map=='town'||!MAPS[s.map]?RACE[s.hero.r].home:s.map=='field'?FNAME[l]:s.map=='high'?HIGHS[l].n:MAPS[s.map].n};
// 꺼둔 사냥은 마지막에 하던 한 캐릭터만: 다른 칸을 고르면 그때까지의 시간(offMs)만 남긴다. 그 칸을 다시 고르면 그만큼 받고 사냥을 이어 간다
function pkHold(n){const now=Date.now();let last=0;try{last=+localStorage.getItem(SLK)||0}catch(e){}for(const k of SLOTS){const s=pkRead(k);if(!s||!s.auto||s.offMs!=null||k==n&&(k==last||s.auto.on))continue;/* 마지막 캐릭터가 아닌데 자동사냥도 꺼져 있었으면 센 시간이 없다 */s.offMs=k==last||s.auto.on?Math.max(0,now-(s.t||now)):0;try{localStorage.setItem(keyOf(k),JSON.stringify(s))}catch(e){}}}
function pickScreen(){const e=$('pick');G.pk=1;let last=0;try{last=+localStorage.getItem(SLK)||0}catch(x){}
  e.innerHTML=`<div class="pkin"><h1>엠버린</h1><p>누구로 떠날까요?</p><div class="pkg">${SLOTS.map(n=>{const s=pkRead(n);return s?`<button class="pkc ${n==last?'on':''}" data-n="${n}">${n==last?'<span class="pkl">마지막에 한 캐릭터</span>':''}<canvas data-h="${n}"></canvas><b></b><span>${RACE[s.hero.r].n} Lv.${s.hs?s.hs.lv:1}</span><small>${pkAt(s)}</small></button>`:`<button class="pkc em" data-n="${n}"><i>+</i><b>새 캐릭터</b><small>프롤로그부터 시작해요</small></button>`}).join('')}</div><p class="pkn">카드북은 모두 함께 써요</p></div>`;
  for(const c of e.querySelectorAll('canvas')){const s=pkRead(c.dataset.h);c.nextElementSibling.textContent=s.hero.name;heroSheet(s.hero).then(i=>{const w=Math.floor(i.width/6);c.width=w;c.height=i.height;c.getContext('2d').drawImage(i,0,0,w,i.height,0,0,w,i.height)}).catch(()=>{})}
  e.classList.remove('hide');e.scrollTop=0;e.onclick=v=>{const b=v.target.closest('[data-n]');if(!b||!G.pk)return;const n=+b.dataset.n;pkHold(n);SLOT=n;KEY=keyOf(n);sfx('seal');e.onclick=null;e.classList.add('hide');e.innerHTML='';sheet();TQ=[];$('talk').classList.add('hide');G.task=null;G.run=null;G.loss=0;F={};MPIC={};G.pk=0;startGame()}}
// 설정의 캐릭터 바꾸기: 지금 캐릭터를 저장하고 고르는 화면으로
Object.assign(A,{slots(){if(G.busy||B.on||G.chat||G.pk)return toast('지금은 바꿀 수 없어요');G.d.offMs=0;G.save();sheet();pickScreen()}});
setTimeout(()=>{pickScreen();requestAnimationFrame(tick)});
