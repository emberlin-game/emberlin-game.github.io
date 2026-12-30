// ── 전투 동작: 그림 한 장을 목·앞발·몸통 관절로 움직인다 ──
// 각도는 오른쪽을 보는 그림 기준, +가 앞으로 숙이는 쪽. 거리는 몸 너비가 1
// n 목 중심, d 머리 쪽 방향, r 휘기 시작~끝, xl 왼쪽 경계, cut 꼬리 제외 구역, paw [x,y,반경], px 뒷발 위치
const RIG={
  rat1:{n:[.6,.6],d:[.3,-.95],r:[.02,.16],xl:.2,paw:[.73,.82,.1],px:.35},
  rat2:{n:[.68,.6],d:[.3,-.95],r:[.06,.22],xl:.38,paw:[.93,.88,.14],px:.35},
  snake1:{n:[.62,.72],d:[0,-1],r:[0,.5],cut:[.78,.44],paw:[.92,.5,.13],px:.45},
  snake2:{n:[.62,.72],d:[0,-1],r:[0,.5],cut:[.77,.4],paw:[.88,.44,.14],px:.45},
  turtle1:{n:[.66,.55],d:[.85,-.5],r:[.09,.22],paw:[.9,.82,.15],px:.15},
  turtle2:{n:[.62,.6],d:[.75,-.66],r:[.1,.25],paw:[.87,.85,.15],px:.18},
  boar1:{n:[.62,.55],d:[.9,-.43],r:[.07,.19],paw:[.82,.86,.14],px:.12},
  tail1:{n:[.74,.52],d:[.55,-.83],r:[.02,.2],xl:.55,paw:[.84,.88,.1],px:.38},
  tail2:{n:[.79,.56],d:[.5,-.86],r:[.02,.2],xl:.58,paw:[.87,.88,.1],px:.4},
  spike1:{n:[.68,.52],d:[.95,-.3],r:[.06,.2],paw:[.87,.86,.12],px:.3},
  spike2:{n:[.68,.52],d:[.97,-.24],r:[.06,.2],paw:[.86,.86,.13],px:.27},
  grim1:{n:[.7,.46],d:[.97,-.24],r:[.05,.18],paw:[.83,.88,.12],px:.17}};
// 걷는 다리 [x, 위쪽 끝 y, 반너비, 박자]: 대각선 다리가 함께 움직인다
const PI=Math.PI,LEG={
  rat1:[[.38,.86,.09,0],[.6,.86,.07,PI],[.82,.78,.08,PI],[-9,0,.1,0]],rat2:[[.17,.7,.09,0],[.49,.72,.07,PI],[.64,.74,.09,PI],[.92,.72,.09,0]],
  turtle1:[[.13,.64,.1,0],[-9,0,.1,0],[.44,.66,.135,PI],[.89,.62,.12,PI]],turtle2:[[.14,.7,.1,0],[-9,0,.1,0],[.39,.7,.125,PI],[.87,.68,.125,PI]],
  boar1:[[.1,.7,.08,0],[.33,.72,.07,PI],[.48,.7,.09,PI],[.79,.7,.1,0]],
  tail1:[[.38,.7,.07,0],[.52,.76,.055,PI],[.71,.7,.07,PI],[.84,.7,.06,0]],tail2:[[.4,.7,.07,0],[.55,.76,.055,PI],[.75,.7,.07,PI],[.87,.7,.06,0]],
  spike1:[[.29,.72,.09,0],[.46,.78,.07,PI],[.66,.72,.1,PI],[.87,.72,.09,0]],spike2:[[.27,.74,.09,0],[.46,.8,.07,PI],[.66,.72,.11,PI],[.86,.74,.09,0]],
  grim1:[[.16,.72,.08,0],[.36,.76,.07,PI],[.55,.72,.09,PI],[.82,.72,.08,0]]},NOLEG=[-9,0,.1,0,-9,0,.1,0,-9,0,.1,0,-9,0,.1,0];
const PK=['x','y','b','sq','sh','h','hx','hy','pw','ph'],REST={x:0,y:0,b:0,sq:1,sh:0,h:0,hx:0,hy:0,pw:0,ph:0};
// [시점 0~1, 자세] — .53이 상대에게 닿는 순간
const MO={
  rat:{
    atk:[[0,{}],[.24,{sq:.8,b:-.1,h:-.12,x:-.04}],[.42,{y:-.38,sq:1.12,b:-.2,h:-.1,ph:-.12}],[.53,{y:-.12,b:.38,h:.22,pw:.12,ph:.05,x:.1}],[.68,{sq:.86,b:.1}],[1,{}]],
    gnaw:[[0,{}],[.22,{sq:.86,h:-.3}],[.42,{b:.14,h:.32,hx:.05,x:.08}],[.5,{b:.14,h:-.1,x:.08}],[.57,{b:.16,h:.36,hx:.06,x:.1}],[.65,{b:.14,h:-.08,x:.1}],[.73,{b:.16,h:.34,hx:.05,x:.1}],[1,{}]],
    hurt:[[0,{}],[.2,{y:-.14,b:-.34,h:-.25,sq:1.05}],[.5,{b:-.12,h:.18,sq:.84}],[.72,{h:-.08}],[1,{}]],
    die:[[0,{}],[.18,{y:-.28,b:-.6,h:-.2}],[.42,{b:-2.1,y:-.95,x:.12}],[.56,{b:-3,y:-.76,x:.25,sq:.92}],[.66,{b:-3,y:-.86,x:.25}],[.76,{b:-3,y:-.77,x:.25,sq:.93}],[1,{b:-3,y:-.77,x:.25,sq:.94,h:.12}]]},
  snake:{
    atk:[[0,{}],[.3,{h:-.55,hx:-.1,hy:.06,sh:-.06,pw:.03,ph:-.06}],[.4,{h:-.6,hx:-.12,hy:.08,sh:-.07}],[.53,{h:.55,hx:.18,hy:.1,sh:.1,x:.12}],[.68,{h:.45,hx:.14,hy:.06,sh:.06}],[1,{}]],
    bolt:[[0,{}],[.18,{h:-.25,hy:-.12,sq:1.08,pw:-.03,ph:-.1}],[.25,{h:-.38,hy:-.14,sq:1.1,pw:.04,ph:-.1}],[.32,{h:-.25,hy:-.14,sq:1.1,pw:-.04,ph:-.1}],[.4,{h:-.5,hy:-.12,sq:1.08,pw:.04,ph:-.1}],[.53,{h:.6,hx:.2,hy:.1,sh:.12,x:.14,sq:.96}],[.7,{h:.4,hx:.12,sh:.05}],[1,{}]],
    hurt:[[0,{}],[.22,{h:-.6,hx:-.14,sh:-.08}],[.5,{h:.25,hx:.04,sh:.03}],[.72,{h:-.12}],[1,{}]],
    die:[[0,{}],[.18,{h:-.55,hx:-.12,hy:-.03}],[.36,{h:-.15,sq:.98}],[.58,{h:.95,hx:.06,hy:.27,sq:.84}],[.67,{h:.86,hx:.06,hy:.22,sq:.88}],[.77,{h:1,hx:.06,hy:.29,sq:.82}],[1,{h:1,hx:.06,hy:.3,sq:.8}]]},
  turtle:{
    atk:[[0,{}],[.32,{b:-.2,h:-.14,pw:.04,ph:-.16,sq:1.03}],[.42,{b:-.24,h:-.18,pw:.05,ph:-.2,sq:1.04}],[.53,{b:.07,h:.2,ph:.02,sq:.9,x:.07}],[.66,{b:.03,h:.1,sq:.95}],[1,{}]],
    bash:[[0,{}],[.28,{hx:-.13,hy:.05,h:.12,sq:.86,x:-.12}],[.4,{hx:-.15,hy:.06,h:.14,sq:.84,x:-.16}],[.53,{hx:-.13,hy:.05,b:.17,x:.2,y:-.05,sq:1.02}],[.7,{hx:-.05,b:.04,sq:.92}],[1,{}]],
    hurt:[[0,{}],[.22,{hx:-.14,hy:.06,h:.1,b:-.06,sq:.9}],[.6,{hx:-.12,hy:.05,h:.08,sq:.93}],[1,{}]],
    die:[[0,{}],[.2,{b:-.14,h:-.25}],[.38,{b:.05,h:.12,sq:.9}],[.52,{b:0,h:.16,sq:.95}],[.7,{b:.03,h:.32,hx:-.04,hy:.12,sq:.8}],[.78,{b:.03,h:.3,hx:-.04,hy:.1,sq:.83}],[1,{b:.03,h:.36,hx:-.04,hy:.13,sq:.79}]]},
  boar:{
    atk:[[0,{}],[.14,{h:.22,pw:-.06,ph:-.07,sq:.96}],[.24,{h:.24,pw:.03,ph:0,sq:.94,x:-.05}],[.34,{h:.28,pw:-.06,ph:-.07,sq:.93,x:-.09}],[.5,{h:.3,b:.08,x:.12,sq:.97}],[.6,{h:-.4,hy:-.06,b:-.12,x:.14}],[1,{}]],
    slam:[[0,{}],[.3,{b:-.36,h:-.25,pw:.02,ph:-.12}],[.44,{b:-.42,h:-.32,pw:.02,ph:-.14}],[.53,{b:.06,h:.22,sq:.88}],[.66,{y:-.02,sq:1.02}],[.78,{sq:.95}],[1,{}]],
    hurt:[[0,{}],[.25,{h:-.2,b:-.06,sq:.95}],[.45,{h:.16}],[.62,{h:-.12}],[.8,{h:.06}],[1,{}]],
    die:[[0,{}],[.2,{b:-.28,h:-.35}],[.36,{b:.03,h:.15,sq:.92}],[.5,{b:-.06,h:-.1,sq:.96}],[.7,{b:.13,h:.34,hy:.05,sq:.82}],[.78,{b:.11,h:.28,hy:.04,sq:.85}],[1,{b:.13,h:.38,hy:.06,sq:.8}]]},
  all:{
    roar:[[0,{}],[.2,{h:.1,sq:.93}],[.4,{h:-.28,sq:1.05}],[.48,{h:-.22,sq:1.05}],[.56,{h:-.3,sq:1.05}],[.64,{h:-.22,sq:1.05}],[.74,{h:-.26,sq:1.03}],[1,{}]],
    cast:[[0,{}],[.3,{sq:.92,h:.12}],[.55,{sq:1.07,h:-.22}],[1,{}]],
    dodge:[[0,{}],[.3,{y:-.2,b:-.14,sq:1.08}],[.7,{sq:.86}],[1,{}]],
    hide:[[0,{}],[.35,{sq:.72,h:.15}],[.8,{sq:.78,h:.12}],[1,{}]],
    guard:[[0,{}],[.3,{sq:.84,b:-.04,h:.1}],[.75,{sq:.85,b:-.04,h:.1}],[1,{}]],
    cheer:[[0,{}],[.2,{sq:.86}],[.45,{y:-.16,sq:1.08,h:-.2}],[.68,{sq:.88}],[1,{}]]}};
MO.tail={atk:MO.rat.atk,hurt:MO.rat.hurt,die:MO.boar.die};MO.spike=MO.grim=MO.boar;
const MOD={atk:710,gnaw:710,bolt:710,bash:710,slam:900,hurt:420,die:950,roar:900,cast:750,dodge:420,hide:620,guard:520,cheer:600,throw:700};
const moOf=(s,k)=>(MO[s]&&MO[s][k])||MO.all[k]||(MO[s]&&MO[s].atk)||MO.all.cast;
// a: 크기(1이 기본). 빠른 배속에서는 같은 비율로 빨라진다
function moPlay(u,k,a=1){if(!u.dead||k=='die')u.mo={k,a,t0:performance.now(),d:MOD[k]||700}}
function poseAt(s,k,q,a=1){const L=moOf(s,k);if(q>=1&&k!='die')return REST;q=clamp(q,0,1);let i=1;while(i<L.length-1&&L[i][0]<q)i++;const[A,p]=L[i-1],[Z,z]=L[i];let e=clamp((q-A)/(Z-A),0,1);e=Z>.5&&Z<.56?e*e:e*e*(3-2*e);
  const o={};for(const c of PK){const r=REST[c],f=p[c]??r,t=z[c]??r;o[c]=r+(f+(t-f)*e-r)*a}return o}
function poseOf(u,now,spd=1){const m=u.mo;if(!m)return REST;const q=(now-m.t0)*spd/m.d;m.q=q;if(q>=1&&m.k!='die'){u.mo=null;return REST}return poseAt(u.m.s,m.k,q,m.a)}
function setPose(fk,p,asp){const gl=GL.gl,L=GL.L,R=RIG[fk]||RIG.rat1,c=R.cut||[2,2];gl.uniform4f(L.N,...R.n,...R.d);gl.uniform4f(L.D,R.r[0],R.r[1],R.xl??-1,asp);gl.uniform2f(L.C,...c);gl.uniform3f(L.E,p.h,p.hx,p.hy);gl.uniform3f(L.G,...R.paw);gl.uniform2f(L.Y,p.pw,p.ph);gl.uniform3f(L.M,p.b,p.sh,R.px);gl.uniform3f(L.V,0,0,0)}
// 필드에서 따라다니는 엠버린: 실제로 움직인 거리만큼 발을 굴린다
const PET={x:0,y:0,ph:0,am:0,t:0};
function drawPet(g,m,p,w,t){const k=form(m),im=IMG[k],h=w*im.height/im.width,tx=GL.ok&&tex(k),D=PET,d=Math.hypot(p.lx-D.x,p.ly-D.y),dt=Math.min(.1,Math.max(.001,t-D.t));D.x=p.lx;D.y=p.ly;D.t=t;
  const v=d<90?d/dt:0;D.ph=(D.ph+Math.min(dt*21,(d<90?d:0)/w*7.5))%(PI*2);D.am+=((v>12?1:0)-D.am)*Math.min(1,dt*(v>12?14:7));if(!tx)return false;
  const T=g.getTransform(),s=Math.hypot(T.a,T.b),W=Math.ceil(w*1.6*s),H=Math.ceil(h*1.45*s),gl=GL.gl,L=GL.L,o=gl.canvas;if(o.width<W||o.height<H){o.width=Math.max(o.width,W);o.height=Math.max(o.height,H)}
  const a=D.am,sn=m.s=='snake',c=Math.cos(D.ph*2),ph=t*(m.s=='turtle'?1.9:2.7),bob={rat:.05,turtle:.008,snake:0,boar:.02}[m.s]||.02,po={...REST,y:-Math.abs(Math.sin(D.ph))*bob*a,b:Math.sin(D.ph)*(m.s=='turtle'?.02:sn?0:.03)*a,h:(sn?Math.sin(D.ph)*.1+.06:c*.05)*a};
  gl.viewport(0,o.height-H,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform2f(L.R,W,H);gl.uniform2f(L.P,W/2,H*.9+po.y*w*s);gl.uniform2f(L.Z,w*s,h*s);
  for(const[u,z]of[['T',ph],['F',1],['Q',1+.008*Math.sin(ph)],['O',1],['W',0],['H',m.rare?2.6:0],['K',0]])gl.uniform1f(L[u],z);gl.uniform4fv(L.J,J[k].flatMap(j=>[j[0],j[1],j[2],j[3]]));gl.uniform2fv(L.A,J[k].flatMap(j=>[j[4]*1.25,j[5]*1.25]));
  setPose(k,po,h/w);gl.uniform4fv(L.I,LEG[k]?LEG[k].flat():NOLEG);gl.uniform3f(L.V,D.ph,a,sn?1:0);gl.drawArrays(gl.TRIANGLES,0,GL.n);g.drawImage(o,0,0,W,H,-W/2/s,-H*.9/s,W/s,H/s);return true}
// 카드 상세의 그림을 누르면 울음과 공격 동작을 번갈아 보여준다
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.porc');if(!c||B.on||c.mo)return;const s=c.dataset.k.slice(0,-1),L=['roar','atk',{rat:'gnaw',snake:'bolt',turtle:'bash'}[s]||'atk'],k=L[c.nx=((c.nx??-1)+1)%3];c.mo={k,t0:performance.now(),d:(MOD[k]||700)*1.25};vox({s,ev:c.dataset.k.endsWith('2')},k=='roar'?'cry':'atk',{at:k=='roar'?.2:.1})});
