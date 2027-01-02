// ── 카드 연출: 꺼내기(summon), 던져서 봉인하기(card), 성공(sealed), 실패(shard) ──
const FXC={무:['#ffd27a','#fff3cf'],불:['#ff7a3c','#ffe08a'],숲:['#8fd44a','#efffb8'],땅:['#d99a52','#ffe6b8'],번개:['#ffe14a','#fffde0'],물:['#5cc4f2','#e0f8ff'],빛:['#fff0a0','#ffffff'],어둠:['#a767e0','#f0d0ff']};
const CKC={1:['#f3e7c6','#c98f1d','#ffe58a'],2:['#e9f0f6','#7f93a6','#d8ecff'],3:['#ffe28a','#b87800','#ffd23c']}; // 카드 바탕, 테두리, 빛
const TAU=Math.PI*2,ez=x=>1-(1-x)**3,seg01=(q,a,b)=>clamp((q-a)/(b-a),0,1);
function glow(f,x,y,r,c,a){if(r<=0||a<=0)return;const g=f.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');f.globalAlpha=a;f.fillStyle=g;f.beginPath();f.arc(x,y,r,0,TAU);f.fill()}
const CKI=[0,1,2,3].map(n=>{const i=new Image;i.src=`img/ck${n}.webp`;return i}); // 0 뒷면, 1 빈, 2 은빛, 3 금빛
function flipCard(f,x,y,s,rot,turn,ck,lit,c){s*=1.25;const w=Math.cos(turn),C=CKC[ck]||CKC[1];f.save();f.globalAlpha=1;f.translate(x,y);f.rotate(rot);f.scale(Math.abs(w)<.08?.08:w,1);if(lit){f.shadowColor=c||C[2];f.shadowBlur=22*lit}
  const h=s*1.4,I=CKI[w<0?0:ck]||CKI[1];if(I.width){f.drawImage(I,-s/2,-h/2,s,h);f.shadowBlur=0;if(lit){f.globalAlpha=lit*.4;f.fillStyle='#fffbe8';f.beginPath();f.roundRect(-s/2,-h/2,s,h,4);f.fill()}f.restore();return}
  f.fillStyle='#1c2620';f.beginPath();f.roundRect(-s/2-3,-h/2-3,s+6,h+6,6);f.fill();f.shadowBlur=0;f.fillStyle=w<0?C[1]:C[0];f.beginPath();f.roundRect(-s/2,-h/2,s,h,4);f.fill();f.strokeStyle=w<0?C[0]:C[1];f.lineWidth=2;f.strokeRect(-s/2+4,-h/2+4,s-8,h-8);
  f.strokeStyle=lit?(c||'#e8a91e'):C[1];f.lineWidth=2.5;f.beginPath();f.arc(0,0,s*.24,0,TAU);f.moveTo(0,-s*.24);f.lineTo(s*.2,s*.12);f.lineTo(-s*.2,s*.12);f.closePath();f.stroke();if(lit){f.globalAlpha=lit*.75;f.fillStyle='#fffbe8';f.beginPath();f.roundRect(-s/2,-h/2,s,h,4);f.fill()}f.restore()}
// 바닥 마법진: 두 겹 고리, 도는 별, 룬 점
function circle(f,x,y,r,a,rot,c,c2){if(a<=0||r<=1)return;f.save();f.translate(x,y);f.scale(1,.32);f.globalAlpha=a;glow(f,0,0,r*1.15,c,a*.55);f.globalAlpha=a;f.strokeStyle=c;f.lineWidth=4;f.beginPath();f.arc(0,0,r,0,TAU);f.stroke();f.strokeStyle=c2;f.lineWidth=2;f.beginPath();f.arc(0,0,r*.82,0,TAU);f.stroke();f.rotate(rot);f.lineWidth=2.5;
  for(const o of[0,Math.PI/3]){f.beginPath();for(let i=0;i<3;i++){const t=o+i*TAU/3;f[i?'lineTo':'moveTo'](Math.cos(t)*r*.82,Math.sin(t)*r*.82)}f.closePath();f.stroke()}f.fillStyle=c2;for(let i=0;i<12;i++){const t=-rot*2+i*TAU/12;f.beginPath();f.arc(Math.cos(t)*r*.91,Math.sin(t)*r*.91,i%3?3:5.5,0,TAU);f.fill()}f.restore()}
function rays(f,x,y,r0,r,n,rot,c,a){f.globalAlpha=a;f.fillStyle=c;for(let i=0;i<n;i++){const t=rot+i*TAU/n,w=.07+(i%2)*.05;f.beginPath();f.moveTo(x+Math.cos(t)*r0,y+Math.sin(t)*r0);f.lineTo(x+Math.cos(t-w)*r,y+Math.sin(t-w)*r);f.lineTo(x+Math.cos(t+w)*r,y+Math.sin(t+w)*r);f.closePath();f.fill()}}
const spark=(f,x,y,s,c)=>{f.fillStyle=c;f.beginPath();for(let i=0;i<8;i++){const t=i*Math.PI/4,l=i%2?s*.28:s;f[i?'lineTo':'moveTo'](x+Math.cos(t)*l,y+Math.sin(t)*l)}f.closePath();f.fill()};
const rain=i=>`hsl(${i*47%360} 95% 72%)`;
const BORN=.46; // 이 시점에 엠버린이 나타난다
function drawSummon(f,e,q){const[c,c2]=FXC[e.el]||FXC.무,cB=e.el2?FXC[e.el2][0]:c2,gy=e.y+e.r*.42,cy=e.y-e.r*.12,r=rng(e.seed),big=e.g>=3,ss=e.g>=5||e.rare;
  const op=ez(seg01(q,.2,.46)),end=1-seg01(q,.72,1);circle(f,e.x,gy,e.r*.62*op,op*end,q*5,c,cB);
  if(q<.44){const u=seg01(q,0,.3),k=ez(u),X=e.x0+(e.x-e.x0)*k,Y=e.y0+(cy-e.y0)*k-Math.sin(k*3.14)*e.r*.5;
    if(u<1)for(let i=1;i<11;i++){const j=ez(Math.max(0,u-i*.035)),x=e.x0+(e.x-e.x0)*j,y=e.y0+(cy-e.y0)*j-Math.sin(j*3.14)*e.r*.5;f.globalAlpha=(1-i/11)*.75;spark(f,x+(r()-.5)*12,y+(r()-.5)*12,(11-i)*1.1,ss?rain(i):i%2?c:c2)}
    const l=seg01(q,.26,.44);glow(f,X,Y,34+l*70,c,.35+l*.5);flipCard(f,X,Y+Math.sin(q*30)*l*2,30+l*12,(1-k)*-1.2,u*TAU*2,1,l,c)}
  if(q>.4){const u=seg01(q,.4,.8),a=Math.sin(Math.min(1,u*1.15)*Math.PI);
    // 빛기둥
    const w=e.r*(.16+.3*ez(u)),H=e.r*1.9,g=f.createLinearGradient(0,gy,0,gy-H);g.addColorStop(0,c2);g.addColorStop(.35,c);g.addColorStop(1,c+'00');f.globalAlpha=a*.6;f.fillStyle=g;f.beginPath();f.moveTo(e.x-w,gy);f.lineTo(e.x-w*.75,gy-H);f.lineTo(e.x+w*.75,gy-H);f.lineTo(e.x+w,gy);f.ellipse(e.x,gy,w,w*.3,0,0,Math.PI);f.fill();
    if(u<.7)rays(f,e.x,cy,e.r*.1,e.r*(.5+u*(big?1.1:.7)),big?16:10,q*2,big?'#ffe58a':c2,(1-u/.7)*(big?.5:.35));
    glow(f,e.x,cy,e.r*(.35+u*.5),c2,(1-u)*.9);
    const v=seg01(q,.45,.8);if(v>0&&v<1){f.globalAlpha=(1-v)*.95;f.strokeStyle=c2;f.lineWidth=7*(1-v)+1;f.beginPath();f.ellipse(e.x,gy,e.r*(.3+ez(v)*.9),e.r*(.1+ez(v)*.3),0,0,TAU);f.stroke()}
    // 카드 조각과 속성 빛
    const z=seg01(q,.42,1),n=big?30:20;for(let i=0;i<n;i++){const t=r()*TAU,d=r(),sp=e.r*(.35+d*.75),x=e.x+Math.cos(t)*sp*ez(z),y=cy+Math.sin(t)*sp*.6*ez(z)-z*e.r*.35*r();f.globalAlpha=(1-z)*(.6+.4*Math.sin(q*40+i));const s=(3+d*7)*(1-z*.5);if(i%4==0){f.save();f.translate(x,y);f.rotate(t+z*8);f.fillStyle='#fff7d6';f.fillRect(-s*.6,-s*.8,s*1.2,s*1.6);f.restore()}else spark(f,x,y,s,ss?rain(i):i%2?c:cB)}}}
// 던져서 봉인: 날아가기 → 빛이 카드로 빨려 들어감 → 세 번 흔들림
function drawThrow(f,e,q){const z=e.fly,C=CKC[e.ck]||CKC[1],r=rng(e.seed);if(q<z){const pt=u=>[e.x0+(e.x-e.x0)*u,e.y0+(e.y-e.y0)*u-Math.sin(u*3.14)*90],u=q/z;for(let i=1;i<13;i++){const[x,y]=pt(Math.max(0,u-i*.04));f.globalAlpha=(1-i/13)*.8;spark(f,x+(r()-.5)*10,y+(r()-.5)*10,(13-i)*(.8+e.ck*.15),i%2?C[2]:'#fffbe8')}const[x,y]=pt(u);glow(f,x,y,44,C[2],.6);flipCard(f,x,y,32,u*3,u*TAU*2,e.ck,.25);return}
  const u=(q-z)/(1-z),s=seg01(u,0,.34);circle(f,e.x,e.y+44,64*ez(seg01(u,0,.2)),(1-seg01(u,.85,1))*.9,u*4,C[2],'#fffbe8');
  if(s<1){for(let i=0;i<34;i++){const t0=r()*.4,v=seg01(s,t0,t0+.6);if(v<=0||v>=1)continue;const a=r()*TAU+v*5,d=(1-v)**1.4*(70+r()*80);f.globalAlpha=Math.min(1,v*3)*.95;spark(f,e.x+Math.cos(a)*d,e.y+Math.sin(a)*d*.8,3+r()*6,i%3?C[2]:'#fff')}glow(f,e.x,e.y,120*(1-s)+30,C[2],.7*(1-s)+.2)}
  const k=seg01(u,.34,1),b=k*3%1,sh=k>0&&k<1?Math.sin(b*TAU)*(1-b):0;if(k>0&&k<1){f.globalAlpha=(1-b)*.75;f.strokeStyle=C[2];f.lineWidth=5*(1-b)+1;f.beginPath();f.arc(e.x,e.y+8,28+b*58,0,TAU);f.stroke()}glow(f,e.x,e.y+8,62,C[2],.3+.35*(1-b));flipCard(f,e.x,e.y+8-Math.abs(sh)*7,42,sh*.42,0,e.ck,s<1?1-s*.6:.15+.3*(1-b))}
function drawSealed(f,e,q){const C=CKC[e.ck]||CKC[1],r=rng(e.seed),a=1-seg01(q,.6,1),y=e.y+8-ez(q)*46;rays(f,e.x,y,10,70+ez(q)*120,14,q*1.6,C[2],a*.45);glow(f,e.x,y,60+q*60,'#fff3bf',a*.8);for(const d of[0,.14]){const v=seg01(q,d,d+.55);if(v>0&&v<1){f.globalAlpha=1-v;f.strokeStyle=d?'#fffbe8':C[2];f.lineWidth=8*(1-v)+1;f.beginPath();f.arc(e.x,e.y+8,24+ez(v)*120,0,TAU);f.stroke()}}
  for(let i=0;i<28;i++){const t=r()*TAU,d=(50+r()*110)*ez(q);f.globalAlpha=(1-q)*.95;spark(f,e.x+Math.cos(t)*d,y+Math.sin(t)*d+q*q*50,(4+r()*8)*(1-q*.4),e.rare?rain(i):i%3?C[2]:'#fff')}f.globalAlpha=1;if(a>0)flipCard(f,e.x,y,42*(1+.14*Math.sin(Math.min(1,q*2.5)*3.14)),0,ez(q)*TAU,e.ck,a*.3)}
function drawShard(f,e,q){const C=CKC[e.ck]||CKC[1],r=rng(e.seed);glow(f,e.x,e.y,90*(1-q),'#ffb27a',(1-q)*.8);for(let i=0;i<16;i++){const t=r()*TAU,d=(40+r()*90)*ez(q),s=6+r()*9;f.save();f.globalAlpha=1-q;f.translate(e.x+Math.cos(t)*d,e.y+Math.sin(t)*d+q*q*90);f.rotate(t+q*9);f.fillStyle=i%3?C[0]:C[1];f.strokeStyle=INK;f.lineWidth=1.5;f.beginPath();f.moveTo(-s*.6,-s*.5);f.lineTo(s*.7,-s*.2);f.lineTo(-s*.1,s*.7);f.closePath();f.fill();f.stroke();f.restore()}}
