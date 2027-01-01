// ── 캐릭터: 종족, 성별, 머리(털) 색, 옷 색 ──
const OPEN_RACE=['h','d','e','b']; // 지금 고를 수 있는 종족
const RACE={
  h:{n:'인간',st:0,bn:'체력',home:'들녘 마을',pet:'야수류',g:['m','f'],gn:['남자','여자'],hair:'머리 색',cloth:'망토 색',H:112,d:'밀밭 사이 작은 마을에서 짐승들과 식구처럼 사는 이들. 끈기가 남다르다.'},
  d:{n:'드워프',st:2,bn:'방어',home:'뿌리 마을',pet:'골렘과 화로의 정령',g:['m','f'],gn:['남자','여자'],hair:'머리 색',cloth:'가죽옷 색',H:98,d:'땅속 깊은 뿌리에 굴을 판 대장장이들. 웬만해선 물러서지 않는다.'},
  e:{n:'엘프',st:3,bn:'순발력',home:'잎새 마을',pet:'정령류',g:['m','f'],gn:['남자','여자'],hair:'머리 색',cloth:'옷 색',H:113,d:'깊은 숲속에서 정령의 속삭임을 듣고 사는 이들. 바람처럼 빠르다.'},
  b:{n:'수인',st:1,bn:'공격',home:'그루터기 마을',pet:'마수류',g:['m','f'],gn:['늑대','여우'],hair:'털 색',cloth:'바지 색',H:117,d:'그날 밤 결정의 힘을 몸으로 받아들인 부족. 거친 녀석들과 말이 통한다.'}
};
const RACEB=1.05;
// 색: [어두운 곳, 중간, 밝은 곳]
const DYE={
  black:{n:'검정',c:['#14151a','#33353f','#7a7f92']},brown:{n:'갈색',c:['#33201a','#7a4c30','#c08a5c']},blond:{n:'금발',c:['#8a5f2a','#e3b95a','#fff0b8']},white:{n:'은색',c:['#6d7486','#c9d0da','#ffffff']},
  red:{n:'빨강',c:['#4f1210','#b8322a','#f28a6a']},orange:{n:'주황',c:['#6b2a0c','#dc7424','#ffc27a']},green:{n:'초록',c:['#173a22','#3f8a48','#a6dd85']},blue:{n:'파랑',c:['#14264f','#3468b8','#93c8f5']},pink:{n:'분홍',c:['#75304d','#dd7ba0','#ffd3df']},violet:{n:'보라',c:['#2f1d52','#7550b0','#c9aaf0']}
};
const HAIRS=['black','brown','blond','white','red','orange','green','blue','pink','violet'],CLOTHS=['red','orange','blond','green','blue','violet','black','white'];
const heroKey=h=>h.r+h.g,HW={};
const heroLoad=k=>new Promise((ok,no)=>{if(window.HERO&&HERO[k])return ok(HERO[k]);const s=document.createElement('script');s.src=`hero/${k}.js`;s.onload=()=>ok(HERO[k]);s.onerror=no;document.head.append(s)});
const imgOf=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
async function heroBase(k){if(HW[k])return HW[k];const d=await heroLoad(k),[s,m]=await Promise.all([imgOf(d.s),imgOf(d.m)]),mk=i=>{const c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,s.width,s.height);return g.getImageData(0,0,s.width,s.height).data};
  const a=mk(s),b=mk(m),R=[0,1].map(q=>{const v=[];for(let i=0;i<a.length;i+=4*5)if(b[i+q]>200&&a[i+3]>200)v.push(a[i]*.3+a[i+1]*.59+a[i+2]*.11);v.sort((x,y)=>x-y);const p=t=>v[Math.floor(v.length*t)]||0;return[p(.04),p(.5),Math.max(p(.985),p(.5)+12)]});
  return HW[k]={a,b,R,w:s.width,h:s.height}}
// 명암은 그대로 두고 색만 갈아입힌다
async function heroSheet(h){const B=await heroBase(heroKey(h)),c=document.createElement('canvas');c.width=B.w;c.height=B.h;const g=c.getContext('2d'),o=new Uint8ClampedArray(B.a);
  [h.h,h.c].forEach((n,q)=>{if(!DYE[n])return;const C=DYE[n].c.map(hex),[l,m,t]=B.R[q];for(let i=0;i<o.length;i+=4){const k=B.b[i+q]/255;if(k<.04||!o[i+3])continue;const L=B.a[i]*.3+B.a[i+1]*.59+B.a[i+2]*.11,u=L<l?0:L<m?(L-l)/(m-l||1):Math.min(1,(L-m)/(t-m)),lo=L<m?C[0]:C[1],hi=L<m?C[1]:C[2],f=L<l?Math.max(.25,L/(l||1)):1;for(let j=0;j<3;j++)o[i+j]=B.a[i+j]*(1-k)+(lo[j]+(hi[j]-lo[j])*u)*f*k}});
  g.putImageData(new ImageData(o,B.w,B.h),0,0);return c}
const HS={img:null};
async function wearHero(){const h=G.d.hero;if(!h)return;HS.img=await heroSheet(h);const i=HS.img,w=i.width/6,c=document.createElement('canvas');c.width=c.height=170;const s=Math.min(w*.92,i.height*.5);c.getContext('2d').drawImage(i,w*.54-s/2,0,s,s,0,0,170,170);HS.face=c.toDataURL();$('nMeF').src=HS.face;for(const[k,n]of[['hero1',0],['hero2',2],['hero3',2]]){const f=document.createElement('canvas');f.width=Math.floor(w);f.height=i.height;f.getContext('2d').drawImage(i,Math.round(n*w),0,f.width,i.height,0,0,f.width,i.height);if(k=='hero3'){const F=(FIST[heroKey(h)]||FIST.hm)[1],g=f.getContext('2d'),W=f.width,H=f.height;g.clearRect((F[0]-.085)*W,(F[1]+.004)*H,W,H*.075)}ART[k]=f.toDataURL();IMG[k]=f;if(GL.tex[k]){GL.gl.deleteTexture(GL.tex[k]);delete GL.tex[k]}}if(useTown()&&G.map=='town')setPos('town',...near(MAPS.town,G.p.x,G.p.y))}
// ── 싸우는 캐릭터: G.d.hs = {lv,xp,sp:[체,공,방,속에 준 스탯],pt:남은 스탯,hp,pos}. 모습(G.d.hero)과 따로 저장한다 ──
IMG.hero1=new Image;ART.hero1='';J.hero1=[[.62,.18,.28,-.6,.012,-.012],[.2,.24,.12,1.6,-.03,.01],[.2,.66,.18,1.2,-.03,.004],[.5,.42,.26,0,0,-.012],[.8,.62,.1,.4,.008,-.006],[.35,.62,.12,.2,-.006,-.008]];
RIG.hero1={n:[.55,.36],d:[.05,-1],r:[-.02,.08],paw:[.83,.6,.13],px:.5};
// hero2: 창·방패·지팡이를 쥐는 자세(앞으로 내딛는 그림). 손은 무기와 함께 따로 그리므로 휘지 않게 둔다
IMG.hero2=new Image;ART.hero2='';J.hero2=[[.6,.2,.28,-.6,.012,-.012],[.2,.26,.12,1.6,-.03,.01],[.1,.72,.1,1.2,-.02,.004],[.5,.42,.2,0,0,-.008],[.5,.42,.2,0,0,0],[.5,.42,.2,0,0,0]];RIG.hero2={n:[.55,.4],d:[.05,-1],r:[-.02,.08],paw:[9,9,.1],px:.5};
IMG.hero3=new Image;ART.hero3='';J.hero3=J.hero2;RIG.hero3=RIG.hero2; // hero3: 창을 받치는 앞손이 창대 뒤로 숨은 그림
const poseK=()=>gAt('w').k=='spear'?'hero3':'hero2';
const stance=()=>{const x=gAt('w');return !!x&&!!FIST[heroKey(G.d.hero)]};
MO.hero={
  atk:[[0,{}],[.3,{b:-.16,h:-.08,sq:.95,pw:-.1,ph:-.04,x:-.08}],[.42,{b:-.2,h:-.1,sq:.95,pw:-.12,ph:-.06,x:-.1}],[.53,{b:.24,h:.1,pw:.16,ph:-.03,x:.24}],[.68,{b:.14,h:.05,pw:.08,x:.14}],[1,{}]],
  throw:[[0,{}],[.35,{b:-.2,h:-.1,pw:-.06,ph:-.22,sq:.97}],[.5,{b:-.24,h:-.12,pw:-.08,ph:-.26}],[.62,{b:.2,h:.12,pw:.2,ph:-.08,x:.1}],[1,{}]],
  hurt:[[0,{}],[.22,{b:-.2,h:-.14,x:-.08}],[.55,{b:.07,h:.08,sq:.95}],[1,{}]],
  die:[[0,{}],[.2,{b:-.18,h:-.12}],[.4,{b:.1,h:.2,sq:.86}],[.66,{b:-1.42,y:-.1,x:.3}],[.76,{b:-1.34,y:-.14,x:.3}],[1,{b:-1.42,y:-.1,x:.3}]]};
const heroSt=sp=>[0,1,2,3].map(j=>Math.floor(sp.reduce((a,v,i)=>a+(v+RULE.hero0[i])*RULE.heroMx[i][j],0)+1e-6)); // 찍은 스탯 → 능력치 (장비 빼고)
const hsSync=m=>{const g=gSum(),b=heroSt(m.sp);m.st=b.map((v,i)=>v+g[i]);return m},hsSum=m=>m.sp.reduce((a,b)=>a+b,0);
const heroM=()=>{const m=G.d.hs||(G.d.hs={s:'hero',id:'hero',lv:1,cl:1,xp:0,sp:[0,0,0,0],pt:RULE.heroPt,pos:2});hsSync(m);m.hp??=maxHp(m);return m};
// 추천 비율에 가장 모자란 곳부터 1씩 n포인트를 나눈 값
function hsRec(sp,n){const Z=RULE.hero0,o=sp.map((v,i)=>v+Z[i]),R=RULE.heroRec;while(n-->0){let k=0;for(let i=1;i<4;i++)if(o[i]/R[i]<o[k]/R[k]-1e-9)k=i;o[k]++}return o.map((v,i)=>v-sp[i]-Z[i])}
function hsPut(add){const m=heroM(),b=maxHp(m);add.forEach((v,i)=>{m.sp[i]+=v;m.pt-=v});hsSync(m);if(m.hp>0)m.hp=Math.min(maxHp(m),m.hp+Math.max(0,maxHp(m)-b))}
const raceOf=()=>RACE[G.d.hero?G.d.hero.r:'h'];
// ── 캐릭터 만들기 화면 ──
let MK=null;
const ready=h=>G.d.hero?G.d.hero.r==h.r:OPEN_RACE.includes(h.r); // 이미 시작한 캐릭터는 종족을 바꿀 수 없다
function makeHero(first){return new Promise(res=>{const e=$('maker'),o=G.d.hero,h=MK={r:'h',g:'m',h:'',c:'',name:'',...(o||{})};let back=false,tk=0,sheetC=null,job=0,alive=true;e.classList.remove('hide');e.scrollTop=0;
  const sw=(k,list)=>`<div class="sws"><button data-k="${k}" data-v="" class="sw or ${h[k]?'':'on'}" aria-label="원래 색">원래</button>${list.map(n=>`<button data-k="${k}" data-v="${n}" class="sw ${h[k]==n?'on':''}" style="background:linear-gradient(135deg,${DYE[n].c[2]},${DYE[n].c[1]} 45%,${DYE[n].c[0]})" aria-label="${DYE[n].n}"></button>`).join('')}</div>`;
  const draw=()=>{const R=RACE[h.r],nm=$('mkName')?$('mkName').value:h.name;e.innerHTML=`<div class="mkin">${o?'':'<button data-k="bk" class="mkb">뒤로</button>'}<h1>${o?'캐릭터 꾸미기':'당신은 누구인가요?'}</h1><div class="rc" ${o?'style="display:none"':''}>${Object.keys(RACE).map(k=>`<button data-k="r" data-v="${k}" class="${h.r==k?'on':''}">${RACE[k].n}<small>팀 ${RACE[k].bn}<br>+5%</small></button>`).join('')}</div>
    <div class="mkm"><div class="pv"><canvas id="mkc"></canvas><button data-k="turn" class="turn">${back?'앞모습':'뒷모습'}</button></div><div class="mko"><p class="mkd">${R.d}<br><b>나와 엠버린 모두 ${R.bn} +5%</b></p><div class="seg2">${R.g.map((g,i)=>`<button data-k="g" data-v="${g}" class="${h.g==g?'on':''}">${R.gn[i]}</button>`).join('')}</div><label>${R.hair}</label>${sw('h',HAIRS)}<label>${R.cloth}</label>${sw('c',CLOTHS)}</div></div>
    <div class="mkf"><input id="mkName" maxlength="8" placeholder="이름 (8자까지)" autocomplete="off" aria-label="이름"><button class="go" data-k="ok" ${ready(h)?'':'disabled'}>${ready(h)?(o?'이 모습으로':'시작하기'):'준비 중'}</button></div>${ready(h)?'':`<p class="mkn">${R.n} 이야기는 준비 중이에요. 고향 <b>${R.home}</b>과 <b>${R.pet}</b> 엠버린을 만드는 동안, 모습을 먼저 만나 보세요!</p>`}</div>`;$('mkName').value=nm;load()};
  const load=async()=>{const j=++job,c=await heroSheet(h);if(j==job)sheetC=c};
  const anim=t=>{if(!alive)return;const c=$('mkc');if(c&&sheetC){const d=Math.min(devicePixelRatio||1,2),W=c.clientWidth*d,H=c.clientHeight*d;if(c.width!=W||c.height!=H){c.width=W;c.height=H}const g=c.getContext('2d'),f=(back?3:0)+[0,1,0,2][Math.floor(t/260)%4],fw=sheetC.width/6,s=Math.min(H*.86*RACE[h.r].H/117/sheetC.height,W*.98/fw);g.clearRect(0,0,W,H);g.fillStyle='#1c262044';g.beginPath();g.ellipse(W/2,H*.945,W*.24,H*.026,0,0,7);g.fill();const b=Math.abs(Math.sin(t/260*Math.PI/2))*H*.008;g.drawImage(sheetC,f*fw,0,fw,sheetC.height,W/2-fw*s/2,H*.95-sheetC.height*s-b,fw*s,sheetC.height*s)}requestAnimationFrame(anim)};
  e.onclick=async v=>{const b=v.target.closest('[data-k]');if(!b||b.disabled)return;const{k,v:x}=b.dataset;if(k=='turn'){back=!back;b.textContent=back?'앞모습':'뒷모습';return}
    if(k=='bk'){alive=false;e.classList.add('hide');e.innerHTML='';G.d=fresh();return pickScreen()} /* 만들기 전에 캐릭터 고르기로 돌아간다 */
    if(k=='ok'){if(!ready(h))return;h.name=$('mkName').value.trim()||'이름 없는 후예';G.d.hero={r:h.r,g:h.g,h:h.h,c:h.c,name:h.name};alive=false;await wearHero();G.save();e.classList.add('hide');e.innerHTML='';sfx('seal');return res()}
    if(k=='r'&&x!=h.r){h.h=h.c='';sheetC=null}if(k=='g'&&x!=h.g)sheetC=null;h[k]=x;draw()};
  draw();$('mkName').value=o?o.name:'';requestAnimationFrame(anim)})}
