// ── 전투: 관절 메시(WebGL) + 이펙트 + 턴 진행 ──
const $=i=>document.getElementById(i);
const GL={ok:false,tex:{}};
function initGL(){const c=$('bgl'),gl=GL.gl=c.getContext('webgl',{premultipliedAlpha:true,antialias:true});if(!gl)return;
  const vs=`attribute vec2 a;uniform vec2 R,P,Z;uniform float T,F,Q;uniform vec4 J[6];uniform vec2 A[6];uniform vec4 N,D;uniform vec3 E,G,M;uniform vec2 C,Y;uniform vec4 I[4];uniform vec3 V;varying vec2 v;
  void main(){v=a;vec2 p=a;float pin=smoothstep(1.,.84,a.y);for(int i=0;i<6;i++){vec2 d=a-J[i].xy;float w=exp(-dot(d,d)/(J[i].z*J[i].z));p+=A[i]*w*sin(T+J[i].w)*(i==4?1.:pin);}
  if(V.y>.001){for(int i=0;i<4;i++){float lw=smoothstep(I[i].y,I[i].y+.2,a.y)*(1.-smoothstep(I[i].z*.8,I[i].z*1.5,abs(a.x-I[i].x))),lp=V.x+I[i].w;p.x+=.062*sin(lp)*lw*V.y;p.y-=.075*max(0.,cos(lp))*lw*V.y;}
    p.x+=V.z*.035*sin(V.x+a.y*6.)*(1.-a.y*.6)*V.y;p.y+=V.z*.022*sin(V.x+a.x*10.)*smoothstep(.55,.75,a.y)*V.y;}
  vec2 gd=a-G.xy;p+=Y*exp(-dot(gd,gd)/(G.z*G.z));
  float wh=smoothstep(D.x,D.y,dot(a-N.xy,N.zw))*smoothstep(D.z,D.z+.1,a.x)*(1.-smoothstep(C.x,C.x+.06,a.x)*smoothstep(C.y-.06,C.y,a.y));
  vec2 hd=(p-N.xy)*vec2(1.,D.w);float ha=E.x*wh,hs=sin(ha),hc=cos(ha);p=N.xy+vec2(hd.x*hc-hd.y*hs,hd.x*hs+hd.y*hc)/vec2(1.,D.w)+E.yz*wh;
  vec2 q=vec2((p.x-.5+M.y*(1.-p.y))*Z.x*(2.-Q),(p.y-1.)*Z.y*Q);vec2 pv=vec2((M.z-.5)*Z.x,0.);float bs=sin(M.x),bc=cos(M.x);q-=pv;q=vec2(q.x*bc-q.y*bs,q.x*bs+q.y*bc)+pv;q.x*=F;q+=P;gl_Position=vec4(q/R*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}`;
  const fs=`precision mediump float;varying vec2 v;uniform sampler2D S;uniform float O,W,H,K;
  void main(){vec4 c=texture2D(S,v);vec3 r=c.rgb;if(H>0.){float s=sin(H),k=cos(H);vec3 x=vec3(.57735);r=clamp(r*k+cross(x,r)*s+x*dot(x,r)*(1.-k),0.,c.a);}
  r=mix(r,vec3(1.,.97,.8)*c.a,W);r=mix(r,vec3(.62,.3,.8)*c.a,K);gl_FragColor=vec4(r,c.a)*O;}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);gl.useProgram(p);
  GL.u=n=>gl.getUniformLocation(p,n);const L=GL.L={};for(const n of['R','P','Z','T','F','Q','J','A','O','W','H','K','N','D','E','G','M','C','Y','I','V'])L[n]=GL.u(n);
  const N=22,b=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=(i,j)=>[(x+i)/N,(y+j)/N];b.push(...q(0,0),...q(1,0),...q(0,1),...q(1,0),...q(1,1),...q(0,1))}GL.n=b.length/2;
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);GL.tex={};GL.ok=true}
function tex(s){const gl=GL.gl;if(GL.tex[s])return GL.tex[s];if(!IMG[s].width)return null;const t=GL.tex[s]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,IMG[s]);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
$('bgl').addEventListener('webglcontextlost',e=>{e.preventDefault();GL.ok=false});$('bgl').addEventListener('webglcontextrestored',initGL);initGL();

// 상세 화면 초상화: 전투와 같은 관절 움직임으로 숨 쉬게 그린다
function portrait(t){if(!B.on)for(const c of document.querySelectorAll('.porc'))drawPor(c,t)}
function drawPor(c,t){const k=c.dataset.k,im=IMG[k],d=2,w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(!im.width||!w||!h)return;if(c.width!=w||c.height!=h){c.width=w;c.height=h}
  const g=c.getContext('2d'),s=Math.min(w*.88/im.width,h*.84/im.height),W2=im.width*s,H2=im.height*s,x=w/2,y=h/2+H2/2+h*.02,ph=t*(k.startsWith('turtle')?1.9:2.7);g.clearRect(0,0,w,h);g.fillStyle='#1c262038';g.beginPath();g.ellipse(x,y-H2*.02,W2*.42,H2*.07,0,0,7);g.fill();
  const tx=GL.ok&&tex(k);if(!tx){g.save();g.translate(x,y);g.scale(1,1+.02*Math.sin(ph));if(c.dataset.r)g.filter='hue-rotate(150deg)';g.drawImage(im,-W2/2,-H2,W2,H2);g.restore();return}
  const gl=GL.gl,L=GL.L,o=gl.canvas;if(o.width!=w||o.height!=h){o.width=w;o.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform2f(L.R,w,h);gl.uniform2f(L.P,x,y);gl.uniform2f(L.Z,W2,H2);for(const[u,v]of[['T',ph],['F',1],['Q',1+.008*Math.sin(ph)],['O',1],['W',0],['H',c.dataset.r?2.6:0],['K',0]])gl.uniform1f(L[u],v);
  gl.uniform4fv(L.J,J[k].flatMap(j=>[j[0],j[1],j[2],j[3]]));gl.uniform2fv(L.A,J[k].flatMap(j=>[j[4]*1.25,j[5]*1.25]));let po=REST;if(c.mo){const q=(performance.now()-c.mo.t0)/c.mo.d;q<1?po=poseAt(k.slice(0,-1),c.mo.k,q,.8):c.mo=null}setPose(k,po,H2/W2);gl.uniform1f(L.Q,(1+.008*Math.sin(ph))*po.sq);gl.uniform2f(L.P,x+po.x*W2*.5,y+po.y*W2*.6);gl.drawArrays(gl.TRIANGLES,0,GL.n);g.drawImage(o,0,0)}
const B={on:false,u:[],fx:[],spd:2,auto:false,sel:null,wait:null,shake:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms/B.spd));
const BG=new Image;BG.src='img/battle.webp';BG.onload=()=>B.w=0;
// 종족마다 전투 배경이 다르다. 그림이 없는 종족은 낮 숲
const BGS={b:'img/battle_b.webp'};function setBg(r){const u=BGS[r]||'img/battle.webp';if(BG.dataset.u!=u){BG.dataset.u=u;BG.src=u}}
function layout(){const s=$('stage'),w=s.clientWidth,h=s.clientHeight,d=Math.min(devicePixelRatio||1,2);if(B.w==w&&B.h==h)return;B.w=w;B.h=h;B.d=d;for(const i of['bbg','bgl','bfx']){$(i).width=w*d;$(i).height=h*d}drawBg();place()}
// 아군 칸: 0~2 뒷줄(위·가운데·아래), 3~5 앞줄
const ROWY=[.435,.69,.945],CELLS=[...ROWY.map((y,i)=>[.14,y]),...ROWY.map((y,i)=>[.385,y])];
// 적 칸: 0~2 앞줄(위·가운데·아래), 3~5 뒷줄. 마릿수에 따라 서는 칸
const FROWY=[.365,.62,.875],FCELL=[...FROWY.map((y,i)=>[.63,y]),...FROWY.map((y,i)=>[.872,y])];
const FPOS={1:[1],2:[1,4],3:[1,3,5],4:[0,2,3,5],5:[0,2,3,4,5],6:[0,1,2,3,4,5]};
const FOE=Object.fromEntries(Object.entries(FPOS).map(([n,L])=>[n,L.map(i=>[...FCELL[i],i>2?1:undefined])]));
function place(){const bw=Math.min(B.w,B.h*1.15),x0=(B.w-bw)/2,E=B.u.filter(u=>u.side),boss=E.some(u=>SPEC[u.m.s].boss);B.bs=Math.min(bw*.262,B.h*.2);
  for(const u of B.u){const p=u.side?boss&&E.length==1?[.745,.68]:FOE[E.length][E.indexOf(u)]:CELLS[u.m.pos];u.x=x0+p[0]*bw;u.y=p[1]*B.h;u.k=B.bs*SZ[form(u.m)]}}
// 바닥에 3칸 2줄을 그린다: 우리 편은 금빛, 적은 붉은빛
function drawPads(g,d){const bw=Math.min(B.w,B.h*1.15),x0=(B.w-bw)/2,rx=bw*.112,ry=B.h*.034;g.save();g.scale(d,d);for(const[L,c]of[[CELLS,'255,224,130'],[FCELL,'255,150,120']])for(const[x,y]of L){const X=x0+x*bw,Y=y*B.h-ry*.35;g.beginPath();g.ellipse(X,Y,rx,ry,0,0,7);g.fillStyle='rgba(20,26,14,.30)';g.fill();g.lineWidth=4;g.strokeStyle='rgba(20,26,14,.45)';g.stroke();g.lineWidth=2;g.strokeStyle=`rgba(${c},.8)`;g.stroke()}g.restore()}
function drawBg(){const g=$('bbg').getContext('2d'),w=$('bbg').width,h=$('bbg').height;g.fillStyle='#8aa24b';g.fillRect(0,0,w,h);if(!BG.width)return;const s=Math.max(w/BG.width,h/BG.height*1.02),y=Math.min(0,-Math.max(0,BG.height*s-h)*(w>h?.16:.03));g.drawImage(BG,(w-BG.width*s)/2,y,BG.width*s,BG.height*s);drawPads(g,B.d)}
function render(t){layout();const d=B.d,f=$('bfx').getContext('2d');f.setTransform(d,0,0,d,0,0);f.clearRect(0,0,B.w,B.h);const gl=GL.gl,L=GL.L;
  const sx=B.shake?(Math.random()-.5)*B.shake:0;B.shake=B.shake>.5?B.shake*.86:0;$('stage').style.transform=sx?`translate(${sx}px,${sx*.5}px)`:'';
  const bg=$('bbg');if(GL.ok){gl.viewport(0,0,B.w*d,B.h*d);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(L.R,B.w,B.h)}
  for(const u of[...B.u].sort((a,b)=>a.y-b.y)){for(const k of['ox','oy','fl'])u[k]+=(u['t'+k]-u[k])*.25;u.sc+=(u.tsc-u.sc)*.18;u.op+=(u.top-u.op)*.12;u.fw=u.fw||0;if(u.fl>.02&&u.tfl)u.tfl=0;if(u.born){if(performance.now()<u.born){u.op=0;u.sc=.25;continue}u.born=0;u.op=.7;u.fl=1}if(u.dead)u.top=u.mo&&(performance.now()-u.mo.t0)*B.spd/u.mo.d<.74?1:0;if(u.op<.02)continue;
    const fk=form(u.m),im=IMG[fk];if(!im.width)continue;const wd=u.k*u.sc,ht=wd*im.height/im.width,po=poseOf(u,performance.now(),B.spd),X=u.x+u.ox+po.x*wd*(u.side?-1:1),Y=u.y+u.oy+po.y*wd,S=SPEC[u.m.s],ph=t*(u.m.s=='turtle'?1.9:2.7)+u.x;
    if(GL.ok){const tx=tex(fk);if(!tx)continue;gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform2f(L.P,X,Y);gl.uniform2f(L.Z,wd,ht);gl.uniform1f(L.T,ph);gl.uniform1f(L.F,u.side?-1:1);gl.uniform1f(L.Q,(1+.008*Math.sin(ph))*po.sq);setPose(fk,po,ht/wd);
      gl.uniform4fv(L.J,J[fk].flatMap(j=>[j[0],j[1],j[2],j[3]]));gl.uniform2fv(L.A,J[fk].flatMap(j=>[j[4]*1.25,j[5]*1.25]));gl.uniform1f(L.O,u.op);gl.uniform1f(L.W,clamp(Math.max(u.fl,u.fw),0,1));gl.uniform1f(L.H,u.m.rare?2.6:0);gl.uniform1f(L.K,u.psn?.16+.08*Math.sin(t*5):0);gl.drawArrays(gl.TRIANGLES,0,GL.n)}
    else{f.save();f.globalAlpha=u.op;f.translate(X,Y);f.scale(u.side?-1:1,1+.02*Math.sin(ph));f.drawImage(im,-wd/2,-ht,wd,ht);f.restore()}
    if(u.m.s=='hero')drawWeapon(f,u,X,Y,wd,ht,po);
    if(B.sel===u&&B.wait){f.strokeStyle='#f2cf3f';f.lineWidth=4;f.beginPath();f.ellipse(X,Y-4,wd*.5,wd*.13,0,0,7);f.stroke()}
    if(B.act===u){f.fillStyle='#f3e7c6';f.strokeStyle=INK;f.lineWidth=2.5;f.beginPath();f.moveTo(X-9,Y+4);f.lineTo(X+9,Y+4);f.lineTo(X,Y-9+Math.sin(t*6)*2);f.closePath();f.fill();f.stroke()}
    const p=u.pl;p.style.left=clamp(u.x,48,B.w-48)+'px';p.style.top=Math.max(92,u.y-u.k*im.height/im.width-3)+'px';p.style.opacity=u.op<.6?0:1}
  // 이펙트
  const now=performance.now();B.fx=B.fx.filter(e=>(now-e.t0)*B.spd<e.d);for(const e of B.fx){const q=(now-e.t0)*B.spd/e.d;if(q<0)continue;f.save();
    if(e.k=='num'){f.globalAlpha=q>.7?(1-q)/.3:1;f.font=`400 ${(e.big?36:e.xp?20:27)*(FONTS[FNT].s||1)}px ${FT()}`;f.textAlign='center';f.lineWidth=6;f.lineJoin='round';f.strokeStyle=INK;const y=e.y-36*Math.sqrt(q);f.strokeText(e.s,e.x,y);f.fillStyle=e.c;f.fillText(e.s,e.x,y)}
    if(e.k=='arrow'||e.k=='orb'){const x=e.x0+(e.x-e.x0)*q,y=e.y0+(e.y-e.y0)*q-Math.sin(q*3.14)*18;f.translate(x,y);f.rotate(Math.atan2(e.y-e.y0-Math.cos(q*3.14)*57,e.x-e.x0));if(e.k=='orb'){f.fillStyle='#fff3a8';f.shadowColor='#ffe37a';f.shadowBlur=16;f.beginPath();f.arc(0,0,9,0,7);f.fill()}else{f.strokeStyle=INK;f.lineWidth=5;f.beginPath();f.moveTo(-22,0);f.lineTo(14,0);f.stroke();f.strokeStyle='#e9d3a0';f.lineWidth=2.4;f.stroke();f.fillStyle='#dfe6e2';f.strokeStyle=INK;f.lineWidth=1.5;f.beginPath();f.moveTo(24,0);f.lineTo(11,-6);f.lineTo(11,6);f.closePath();f.fill();f.stroke();f.fillStyle='#d1432b';f.fillRect(-25,-4,8,8)}}
    if(e.k=='lance'){const u=Math.min(1,q*2.2);f.globalAlpha=1-q;f.lineCap='round';for(const[w,c]of[[15,'#ffe9a866'],[7,'#fff4d0'],[2.5,'#fff']]){f.strokeStyle=c;f.lineWidth=w;f.beginPath();f.moveTo(e.x0,e.y0);f.lineTo(e.x0+(e.x-e.x0)*u,e.y0+(e.y-e.y0)*u);f.stroke()}}
    if(e.k=='bolt'){for(const[lw,c]of[[11,'#f2cf3f66'],[5,'#f2cf3f'],[2,'#fffbe0']]){const r=rng(e.seed+(q*7|0));f.strokeStyle=c;f.lineWidth=lw;f.globalAlpha=1-q*.8;f.beginPath();let x=e.x+20,y=-10;f.moveTo(x,y);while(y<e.y){y+=14+r()*24;x+=(r()-.5)*42+(e.x-x)*.2;f.lineTo(x,Math.min(y,e.y))}f.stroke()}}
    if(e.k=='leaf'||e.k=='psn'||e.k=='heal'||e.k=='star'||e.k=='fire'||e.k=='rock'||e.k=='dark'){const up={heal:70,psn:70,fire:85,dark:55}[e.k]||0,r=rng(e.seed);for(let i=0;i<16;i++){const a=r()*6.3,v=30+r()*70,X=e.x+Math.cos(a)*v*(e.k=='heal'?.6:q*1.3),Y=e.y+Math.sin(a)*v*(e.k=='heal'?.4:q)-q*up;f.globalAlpha=1-q;f.fillStyle={leaf:'#7ba032',psn:'#9a4cc4',heal:'#c6ea6b',star:'#f2cf3f',fire:i%3?'#ff8a2a':'#ffd95e',rock:i%2?'#a08a6c':'#d2bd97',dark:i%3?'#7d4bd0':'#2b1a45'}[e.k];f.strokeStyle=INK;f.lineWidth=1.5;f.beginPath();if(e.k=='psn'||e.k=='fire'||e.k=='dark')f.arc(X,Y,(3+r()*6)*(e.k=='fire'?1.2-q*.7:1),0,7);else if(e.k=='rock'){const z=4+r()*5;f.moveTo(X-z,Y+z*.5);f.lineTo(X-z*.3,Y-z);f.lineTo(X+z,Y-z*.3);f.lineTo(X+z*.5,Y+z*.8);f.closePath()}else f.ellipse(X,Y,9,4,a+q*5,0,7);f.fill();f.stroke()}}
    if(e.k=='soul'){const r=rng(e.seed);for(let i=0;i<11;i++){const x=e.x+(r()-.5)*e.r*.8+Math.sin(q*6+i)*5,y=e.y+e.r*(.1+r()*.3)-q*(50+r()*70);f.globalAlpha=Math.sin(q*3.14)*.9;f.fillStyle=i%3?'#ffe58a':'#fffbe8';f.beginPath();f.arc(x,y,(1.5+r()*3.5)*(1-q*.5),0,7);f.fill()}}
    if(e.k=='card')drawThrow(f,e,q);if(e.k=='summon')drawSummon(f,e,q);if(e.k=='sealed')drawSealed(f,e,q);if(e.k=='shard')drawShard(f,e,q);
    f.restore()}}
const fx=(k,o)=>B.fx.push({k,t0:performance.now(),d:700,seed:Math.random()*1e6|0,...o});
const mid=u=>({x:u.x,y:u.y-u.k*.45});
const say=s=>$('bmsg').textContent=s,nm=u=>SPEC[u.m.s].n;
function plate(u){const m=u.m,h=Math.max(0,m.hp);u.pl.className='pl'+(m.s=='hero'?' me'+(SPEC.hero.sk.length?' wp':''):'')+(u.side&&m.lv==1?' one':'')+(m.rare?' rare':'')+(u.psn?' psn':'');u.pl.innerHTML=`<div class="n"><span>${SPEC[m.s].sn||SPEC[m.s].n}</span><span>Lv.${m.lv}</span></div><div class="hp"><u style="width:${h/u.mx*100}%;background:${h/u.mx<.3?'#e0633f':'#8ec63f'}"></u>${u.sh>0?`<s style="width:${Math.min(100,u.sh/u.mx*100)}%"></s>`:''}</div>${u.tnt>0?`<i class="tn">도발 ${u.tnt}</i>`:u.mag?'<i class="tn ch">자석</i>':u.wn>0||u.rn>0?`<i class="tn ch">${[u.wn>0?'막 '+u.wn:'',u.rn>0?'반사 '+u.rn:''].filter(Boolean).join(' · ')}</i>`:''}<div class="eg${u.eg>=RULE.egMax?' mx':''}"><u style="width:${u.eg/RULE.egMax*100}%"></u></div>`}
const live=s=>B.u.filter(u=>u.side==s&&!u.dead&&!u.gone);
// 공격과 방어의 비율로 정해지므로 어느 레벨에서든 비슷한 횟수로 승부가 난다
// 진형 보너스를 더한 전투 능력치 (앞줄: 체력·방어, 뒷줄: 공격·속도)
const us=(u,i)=>stat(u.m,i)*((i==0||i==2)==!u.back?RULE.rowBonus:1)*(!u.side&&i==raceOf().st?RACEB:1); // 종족 특성은 우리 편에만
// 방패로 밀칠 때는 공격과 방어를 섞는다
const push=u=>u.m.s=='hero'&&gW()?.push,atkOf=u=>{const k=push(u);return k?us(u,1)*k[0]+us(u,2)*k[1]:us(u,1)};
const dmg=(a,d,p)=>{const A=atkOf(a),D=us(d,2)*(d.low?1-RULE.lowD:1);return A*A/(A+D)*1.8*p*elemS(a.m.s,d.m.s)*(a.rage?1.2:1)*(1+Math.max(0,(B.rd||0)-RULE.longT)*RULE.longUp)*(d.def?.5:1)*(d.mag?1-d.magQ:1)};
// 회피 확률: 맞는 쪽이 빠를수록 잘 피하고, 때리는 쪽이 빠를수록 잘 맞힌다
const evade=(a,d)=>{if(a.m.calm||d.m.calm)return 0;const A=us(a,3),D=us(d,3);const x=(D-A)/(D+A);return clamp(Math.max(0,RULE.evB+RULE.evS*Math.sign(x)*Math.abs(x)**RULE.evP)+(d.dodge>0?RULE.hideEv:0),0,1-RULE.hitMin)};
function chance(e,ck=1){if(SPEC[e.m.s].boss)return 0;const C=CARD[ck];return clamp(chance0(e)+C.up,.05,C.cap)}
function chance0(e){if(qEasy(e))return 1;const top=Math.max(...B.u.filter(u=>!u.side).map(u=>u.m.lv));return clamp(.2+.65*(1-e.m.hp/e.mx)-(e.m.lv-1)*.015+(e.psn?.05:0)+clamp((top-e.m.lv)*.03,0,.3)-(e.m.rare?.1:0),.05,.95)}
async function hurt(u,n,o={}){n=Math.max(1,Math.round(n));if(u.sh>0&&!o.soft){const k=Math.min(u.sh,n);u.sh-=k;n-=k;fx('num',{x:mid(u).x,y:mid(u).y-22,s:'보호막 '+k,c:'#a9dcff'});if(!n){sfx('dodge');u.fl=.6;plate(u);return}}u.m.hp-=n;if(o.soft)u.m.hp=Math.max(1,u.m.hp);u.fl=1;u.tox=u.side?14:-14;fx('num',{...mid(u),s:String(n),c:o.c||'#fff',big:o.big});if(!o.soft)sfx(o.snd||(o.big?'big':'hit'));if(o.snd&&o.big)sfx('big');vox(u.m,u.m.hp<=0?'die':'hurt',{at:u.m.hp<=0?0:.09,v:o.soft?.6:1});if(o.big)B.shake=12;plate(u);setTimeout(()=>u.tox=0,130/B.spd);if(u.m.hp<=0){u.m.hp=0;u.dead=true;moPlay(u,'die');for(const k of[0,1])B.fx.push({k:'soul',...mid(u),r:u.k,t0:performance.now()+(620+k*160)/B.spd,d:900,seed:Math.random()*1e6|0});plate(u)}else moPlay(u,'hurt',o.soft?.45:o.big?1.35:1)}
// 반사 반지: 되돌려준 피해로는 쓰러지지 않는다
async function thorn(a,d,n){if(!d.rf||a.dead||a.side==d.side)return;await sleep(90);await hurt(a,Math.max(1,n*d.rf),{soft:true,c:'#ffb27a'})}
// 활과 지팡이: 제자리에서 쏜다. 맞히면 준 피해, 빗나가면 0
async function shoot(a,d,p,kind='arrow'){moPlay(a,'throw');await sleep(230);const s=mid(a),t=mid(d);sfx('throw');fx(kind,{x:t.x,y:t.y,x0:s.x+a.k*.3,y0:s.y,d:260});await sleep(230);
  if(Math.random()<evade(a,d)){d.tox=d.side?46:-46;sfx('dodge');moPlay(d,'dodge');fx('num',{...t,s:'회피',c:'#d8f0ff'});await sleep(190);d.tox=0;await sleep(90);return 0}
  const cr=Math.random()<.08,n=dmg(a,d,p)*rnd(1.1,.9)*(cr?1.5:1);if(kind=='orb')fx('star',t);await hurt(d,n,{big:cr,c:cr?'#ffd84a':'#fff'});await thorn(a,d,n);await sleep(120);return n}
async function mend(t,h){h=Math.min(Math.round(h),t.mx-t.m.hp);if(h<1)return;t.m.hp+=h;fx('heal',mid(t));fx('num',{...mid(t),s:'+'+h,c:'#c6ea6b'});plate(t)}
const weak=s=>live(s).reduce((x,y)=>x.m.hp/x.mx<=y.m.hp/y.mx?x:y);
// 꿰뚫기: 고른 적의 반대 줄에서 가장 가까운 적. 자동으로 싸울 때는 잡을 상대를 건드리지 않는다
const spare=u=>!(B.auto&&B.want(u)),behind=t=>live(t.side).filter(u=>u!==t&&u.back!=t.back&&spare(u)).sort((x,y)=>Math.abs(x.y-t.y)-Math.abs(y.y-t.y))[0];
async function strike(a,d,p,kind,bite){const dx=(d.x-a.x)*.45,dy=(d.y-a.y)*.45;a.tox=(a.side?1:-1)*16;vox(a.m,'atk');moPlay(a,bite?'gnaw':kind=='bolt'?'bolt':a.m.s=='turtle'&&kind=='leaf'?'bash':'atk',p>1.3?1.15:1);await sleep(190);a.tox=dx;a.toy=dy;await sleep(190);
  if(Math.random()<evade(a,d)){d.tox=d.side?46:-46;sfx('dodge');moPlay(d,'dodge');fx('num',{...mid(d),s:'회피',c:'#d8f0ff'});await sleep(200);d.tox=0;a.tox=a.toy=0;await sleep(240);return false}
  const cr=Math.random()<.08,n=dmg(a,d,p)*rnd(1.1,.9)*(cr?1.5:1);if(kind)fx(kind,mid(d));if(kind=='bolt'||kind=='rock')B.shake=8;if(push(a)){d.tox=26;B.shake=6}await hurt(d,n,{big:cr||p>1.3,c:cr?'#ffd84a':'#fff',snd:kind=='bolt'?'zap':kind=='psn'||bite||!kind&&a.m.s=='snake'?'bite':''});await thorn(a,d,n);await sleep(110);a.tox=a.toy=0;await sleep(220);return true}
function ai(a){const foes=live(a.side?0:1);if(a.m.calm)return{k:'atk',t:foes[0]};if(a.tnt>0&&a.tb&&!a.tb.dead)return{k:'atk',t:a.tb};const S=SPEC[a.m.s].sk,rdy=i=>a.eg>=S[i].c,find=t=>S.findIndex((s,i)=>s.t==t&&rdy(i));
  let h=find('heal');if(h>=0&&live(a.side).some(u=>u.m.hp/u.mx<.55))return{k:'sk',i:h};const save=h<0&&S.some(s=>s.t=='heal')&&live(a.side).some(u=>u.m.hp/u.mx<.55); /* 다친 동료가 있으면 회복할 만큼 모은다 */
  /* 주술: 아직 싸움이 남았을 때만 */if(!save&&foes.some(u=>!B.want(u))&&foes.reduce((s,u)=>s+u.m.hp/u.mx,0)>.5)for(const t of['ward','thorn']){const k=find(t);if(k>=0&&!(t=='ward'?a.wn>0:a.rn>0)&&Math.random()<.5)return{k:'sk',i:k}}
  h=find('taunt');if(h>=0&&live(a.side).length>1&&a.m.hp/a.mx>.3){const t=foes.filter(u=>!(u.tnt>0)&&!B.want(u)).sort((x,y)=>us(y,1)-us(x,1))[0];if(t)return{k:'sk',i:h,t}}
  h=find('pull');if(h>=0&&live(a.side).length>1&&a.m.hp/a.mx>.35&&Math.random()<.45)return{k:'sk',i:h};
  h=find('hide');if(h>=0&&!a.dodge&&a.m.hp/a.mx<.75&&Math.random()<.5)return{k:'sk',i:h};
  const atk=(t,g)=>{const ok=S.map((s,i)=>i).filter(i=>['hit','poison','gnaw','all','volley','pierce'].includes(S[i].t)&&(S[i].t!='pierce'||S[i].p>1||behind(t))&&(S[i].t!='gnaw'||!t.low)&&(S[i].t!='poison'||!t.psn)&&(S[i].t!='all'||foes.length>1&&foes.every(spare)));
    /* 다음에 쓸 기술을 하나 정해 두고 게이지를 모은다 */if(!ok.includes(a.plan))a.plan=ok.length?pick(ok):-1;const i=a.plan;if(i>=0&&rdy(i)&&(!save||a.eg-S[i].c>=S.find(s=>s.t=='heal').c)&&(!g||a.eg>=RULE.egMax||Math.random()<.6)&&dmg(a,t,1)<t.m.hp){a.plan=-1;return{k:'sk',i,t}}return{k:'atk',t}};
  if(a.side){let r=Math.random()*foes.reduce((s,u)=>s+(u.back?1:RULE.frontHit),0);return atk(foes.find(u=>(r-=u.back?1:RULE.frontHit)<0)||foes[0],1)}
  // 봉인은 캐릭터만 한다. 캐릭터가 쓰러졌으면 포기하고 싸운다. 엠버린은 죽이지 않게 약하게만 만들고 기다린다
  const me=a.m.s=='hero',want=live(0).some(u=>u.m.s=='hero')?foes.filter(B.want):[],oth=foes.filter(u=>!want.includes(u));if(oth.length)return atk(oth.reduce((x,y)=>x.m.hp<y.m.hp?x:y));
  const t=want[0],p=find('poison');if(!me)return dmg(a,t,1)*1.65>=t.m.hp?{k:'def'}:p>=0&&!t.psn?{k:'sk',i:p,t}:{k:'atk',t};const ck=pickCard(t.m)||1;if(t.m.hp/t.mx<CARD[ck].at||qEasy(t)||dmg(a,t,1)*1.65>=t.m.hp)return{k:'cap',t,ck};return{k:'atk',t}}
function choose(a){return new Promise(res=>{const S=SPEC[a.m.s].sk;B.act=a;B.wait=v=>{B.wait=null;B.act=null;if(LES.on)lesNext();$('acts').innerHTML='';res(v)};let al=-1;if(!B.sel||B.sel.dead||B.sel.gone)B.sel=live(1)[0];
  const draw=B.cmd=()=>{if(!B.wait)return;const t=B.sel;$('who').textContent=`${nm(a)} 차례${a.m.s=='hero'&&!S.length?'':` · 엠버 ${a.eg}/${RULE.egMax}`} · 대상: ${nm(t)} Lv.${t.m.lv}`;
    const b=al>=0?[...live(0).map(u=>[nm(u),`체력 ${u.m.hp}/${u.mx}`,{k:'sk',i:al,t:u},0,'go']),['뒤로','다시 고르기',{back:1}]]:[[a.m.s=='hero'&&gW()?gW().at:'공격',`1배 · 명중 ${Math.round((1-evade(a,t))*100)}%`,{k:'atk'}],...S.map((s,i)=>[ecB(s.c)+s.n,s.t=='ward'&&a.wn>0||s.t=='thorn'&&a.rn>0?'사용 중':a.eg<s.c?`엠버 ${s.c-a.eg} 부족`:skD(s),{k:'sk',i,al:!!s.mix},a.eg<s.c||s.t=='ward'&&a.wn>0||s.t=='thorn'&&a.rn>0]),['방어','피해 절반',{k:'def'}],...[1,2,3].filter(k=>a.m.s=='hero'&&(k==1||cardN(k))).map(k=>['봉인 '+Math.round(chance(t,k)*100)+'%',CARD[k].n+' '+cardN(k)+'장',{k:'cap',ck:k},SPEC[t.m.s].boss||cardN(k)<1||G.d.mons.length>=bagMax(),'go k'+k]),['도망','70%',{k:'run'}]];
    $('acts').classList.toggle('many',b.length>6);$('acts').innerHTML=b.map((x,i)=>`<button data-i="${i}" class="${x[4]||''}" ${x[3]?'disabled':''}>${x[0]}<small>${x[1]}</small></button>`).join('');for(const e of $('acts').children)e.onclick=()=>{if(!B.wait)return;const c=b[e.dataset.i][2];if(c.al||c.back){al=c.back?-1:c.i;return draw()}B.wait({t:B.sel,...c})};if(LES.on)lesDraw(a)};draw()})}
async function act(a,c){const n=nm(a);if(SPEC[a.m.s].boss&&!a.rage&&a.m.hp<a.mx*.5){a.rage=1;say(SPEC[a.m.s].rage);fx('boom',mid(a));B.shake=14;vox(a.m,'cry',{v:1.2,r:.8});moPlay(a,'roar',1.4);await sleep(900)}if(c.k=='def'){a.def=true;moPlay(a,'guard');say(`${n}: 몸을 웅크렸다`);await sleep(450);return}
  /* 끌어당기기: 한 적을 노리는 공격을 자석이 가로챈다. 우리 편 공격은 봉인할 상대로 끌려가지 않는다 */
  if(c.t&&c.t.side!=a.side&&!(a.tnt>0)&&(c.k=='atk'||c.k=='sk'&&['hit','poison','gnaw','pierce'].includes(SPEC[a.m.s].sk[c.i].t))){const m=live(1-a.side).find(u=>u.mag&&u!==c.t&&(a.side||spare(u)));if(m&&Math.random()<m.mag){fx('num',{...mid(m),s:'끌어당김!',c:'#ffe45c'});sfx('zap');c={...c,t:m};await sleep(220)}}
  if(c.k=='atk'){const w=a.m.s=='hero'&&gAt('w');say(`${n}의 ${w?GEAR[w.k].at:'공격'}`);if(w&&w.k=='bow'){await shoot(a,c.t,1);return sleep(150)}if(w&&w.k=='staff'){const d=await shoot(a,c.t,1,'orb');if(d)await mend(weak(a.side),d*GEAR.staff.leech[w.t]);return sleep(250)}await strike(a,c.t,1);return}
  if(c.k=='cap')return capture(c.t,c.ck||1,a);
  if(c.k=='run'){say('도망치는 중…');await sleep(400);if(Math.random()<.7)B.fled=true;else{say('도망치지 못했다!');await sleep(500)}return}
  const s=SPEC[a.m.s].sk[c.i];a.eg-=s.c;plate(a);say(`${n}의 ${s.n}!`);
  if(s.t=='all'){moPlay(a,'slam');a.toy=-a.k*.16;await sleep(330);a.toy=0;await sleep(150);B.shake=16;vox(a.m,'atk',{r:.85});for(const t of live(1-a.side)){fx(s.fx||'leaf',mid(t));if(Math.random()<evade(a,t)){moPlay(t,'dodge');sfx('dodge');fx('num',{...mid(t),s:'회피',c:'#d8f0ff'})}else{const d=dmg(a,t,s.p)*rnd(1.1,.9);await hurt(t,d,{big:1});await thorn(a,t,d)}await sleep(90)}return sleep(320)}
  if(s.t=='ward'||s.t=='thorn'){moPlay(a,'cast');sfx('charge');fx('star',mid(a));if(s.t=='ward'){a.wn=s.n1;a.wv=Math.round(a.mx*s.p);a.sh=a.wv}else{a.rn=s.n1;a.rf=s.p}fx('num',{...mid(a),s:s.t=='ward'?'보호막 '+a.wv:'반사 '+pc(s.p),c:'#a9dcff'});plate(a);return sleep(420)}
  if(s.t=='volley'){const N=2+(Math.random()<.5),hit=new Map;for(let i=0;i<N;i++){const L=live(1-a.side).filter(u=>u===c.t||spare(u));if(!L.length)break;const t=i||c.t.dead?pick(L):c.t,k=hit.get(t)||0;hit.set(t,k+1);await shoot(a,t,s.p*s.dr[Math.min(k,2)]);await sleep(60)}return sleep(160)}
  if(s.t=='pierce'){const L=[c.t,behind(c.t)].filter(Boolean).sort((x,y)=>x.back-y.back);moPlay(a,'atk',1.2);a.tox=-14;await sleep(190);const f=L[0];a.tox=(f.x-a.x)*.5;a.toy=(f.y-a.y)*.5;await sleep(190);sfx('throw');const z=mid(L[L.length-1]);fx('lance',{x:z.x+30,y:z.y,x0:a.x+a.tox,y0:mid(a).y+a.toy,d:380});for(const t of L){if(Math.random()<evade(a,t)){moPlay(t,'dodge');sfx('dodge');fx('num',{...mid(t),s:'회피',c:'#d8f0ff'})}else{const d=dmg(a,t,s.p)*rnd(1.1,.9);await hurt(t,d,{big:1});await thorn(a,t,d)}await sleep(110)}a.tox=a.toy=0;return sleep(300)}
  if(s.t=='pull'){moPlay(a,'roar');sfx('zap');fx('bolt',mid(a));B.shake=5;a.mag=s.p;a.magQ=s.q;fx('num',{...mid(a),s:'찌르르!',c:'#ffe45c',big:1});plate(a);return sleep(520)}
  if(s.t=='taunt'){const t=c.t;moPlay(a,'roar');sfx('charge');fx('star',mid(t));await sleep(420);t.tnt=SPEC[t.m.s].boss?s.nb:s.n1;t.tb=a;moPlay(t,'roar');fx('num',{...mid(t),s:'도발!',c:'#ffb27a',big:1});plate(t);return sleep(480)}
  if(s.t=='heal'){const t=c.t&&c.t.side==a.side&&!c.t.dead?c.t:weak(a.side),h=Math.round(s.mix?t.mx*s.mix[0]+a.mx*s.mix[1]:t.mx*s.p);t.m.hp=Math.min(t.mx,t.m.hp+h);fx('heal',mid(t));fx('num',{...mid(t),s:'+'+h,c:'#c6ea6b'});sfx('heal');moPlay(a,'cast');plate(t);return sleep(650)}
  if(s.t=='hide'){a.dodge=RULE.hideN;a.top=.55;moPlay(a,'hide');sfx('dodge');fx(a.m.s=='tail'?'fire':'leaf',mid(a));await sleep(500);a.top=1;return}
  const hit=await strike(a,c.t,s.p,s.fx||(s.t=='poison'?'psn':'leaf'),s.t=='gnaw');if(!hit||c.t.dead)return;if(s.t=='poison'){c.t.psn=RULE.psnN;c.t.psnA=us(a,1)*RULE.psnB};if(s.t=='gnaw'){c.t.low=RULE.lowN;fx('num',{...mid(c.t),s:'방어↓',c:'#ffb27a'});await sleep(200)}plate(c.t)}
async function capture(t,ck=1,a){if(SPEC[t.m.s].boss){say(SPEC[t.m.s].cap+' 우두머리는 봉인할 수 없다');return sleep(800)}if(cardN(ck)<1){say('카드가 없다');return sleep(400)}useCard(ck);const p=chance(t,ck);say(`${CARD[ck].n}를 던졌다! (${Math.round(p*100)}%)`);const c=mid(t),h=a?mid(a):{x:B.w*.1,y:B.h};if(a)moPlay(a,'throw');sfx('throw');fx('card',{x:c.x,y:c.y,x0:h.x,y0:h.y,d:1500,fly:.28,ck});await sleep(430);t.fw=1;t.tsc=.08;t.toy=-t.k*.4;await sleep(1050);t.fw=0;
  if(Math.random()<p){t.gone=true;t.top=0;t.op=0;fx('sealed',{...c,ck,d:900,rare:t.m.rare});sfx('seal');say(`${eul(nm(t))} 카드에 봉인했다!`);B.got.push(t.m);await sleep(650)}else{t.tsc=1;t.toy=0;fx('shard',{...c,ck,d:700});B.shake=8;play('bite',{v:.5,r:.7});say('봉인을 뿌리쳤다!');vox(t.m,'atk');moPlay(t,'roar');fx('num',{...c,s:'실패',c:'#f3e7c6'});await sleep(500)}}
async function battle(foes,opt={}){const D=G.d;fixPos();B.on=true;B.fx=[];B.got=[];B.fled=false;B.sel=null;B.want=u=>opt.want?opt.want(u.m)&&pickCard(u.m)&&(D.mons.length+B.got.length<bagMax()||!!dropOne()):false;B.auto=!!opt.auto;$('plates').innerHTML='';
  const mk=(m,side)=>{const pl=document.createElement('div');$('plates').append(pl);const u={m,side,eg:0,plan:-1,ox:side?60:0,oy:0,tox:0,toy:0,fl:side?0:1,tfl:0,sc:side?1:.1,tsc:1,op:0,top:1,pl};u.back=side?!!FOE[foes.length][foes.indexOf(m)][2]:m.pos<3;u.mx=Math.round(us(u,0));m.hp=side?u.mx:Math.max(1,Math.round(m.hp/maxHp(m)*u.mx));plate(u);return u};
  B.u=[...(opt.team||G.team()).filter(m=>m.hp>0).map(m=>mk(m,0)),...foes.map(m=>mk(m,1))];B.w=0;$('battle').classList.remove('hide');$('hud').classList.add('hide');layout();ui();live(0).forEach((u,i)=>{if(u.m.s=='hero'){u.ox=-B.w*.4;u.sc=1;u.fl=0;u.op=1;return}const d=1250,t0=performance.now()+i*90/B.spd,S=SPEC[u.m.s];u.born=t0+d*BORN/B.spd;u.pl.style.opacity=0;fx('summon',{...mid(u),r:u.k,d,t0,x0:B.w*.02,y0:B.h*1.04,el:S.el,el2:S.el2,g:bord(u.m),rare:u.m.rare})});play('throw',{v:.55,r:1.2});if(B.spd<4)play('seal',{v:.4,r:1.45,at:.55/B.spd,len:.6,j:0});
  const one=foes.find(f=>f.lv==1),rare=foes.find(f=>f.rare);const boss=foes.find(f=>SPEC[f.s].boss);say(boss?`우두머리 ${SPEC[boss.s].n}!`:rare?'희귀 색 엠버린이다!':one?`Lv.1 ${SPEC[one.s].n} 출현!`:'야생 엠버린이 나타났다!');{const c=boss||rare||one||foes[0];vox(c,'cry',{at:.12});moPlay(B.u.find(u=>u.m==c),'roar',boss?1.4:1)}await sleep(rare?1300:1050);
  B.rd=0;while(live(0).length&&live(1).length&&!B.fled){if(++B.rd==RULE.longT+1){say('싸움이 길어져 모두 거칠어졌다! 피해가 점점 커진다');await sleep(900)}const q=[...live(0),...live(1)].map(u=>[u,us(u,3)*rnd(1.1,.9)]).sort((a,b)=>b[1]-a[1]);
    for(const[u]of q){if(u.dead||u.gone||B.fled||!live(0).length||!live(1).length)continue;u.def=false;u.mag=0;u.eg=Math.min(RULE.egMax,u.eg+egOf(u.m.s));if(u.wn>0)u.sh=--u.wn?u.wv:0;if(u.rn>0&&!--u.rn)u.rf=0;plate(u);if(u.low)u.low--;if(u.dodge)u.dodge--;
      if(u.psn){u.psn--;fx('psn',mid(u));await hurt(u,SPEC[u.m.s].boss?u.psnA:u.mx*RULE.psnD,{soft:true,c:'#d7a5f2'});await sleep(300)}
      if(!u.side&&!B.auto)$('who').textContent='';for(let c,k=0;k<4;k++){c=u.side||B.auto?ai(u):await choose(u);const fr=c.k=='sk'&&SPEC[u.m.s].sk[c.i].free;await act(u,c);if(!fr||u.dead||!live(0).length||!live(1).length)break} /* 주술은 차례를 쓰지 않는다 */if(u.tnt>0){u.tnt--;if(!u.dead)plate(u)}}}
  const win=live(0).length>0&&!B.fled,beat=B.u.filter(u=>u.side&&(u.dead||u.gone)).map(u=>u.m),res={win,lost:!live(0).length,got:B.got,beat};if(win){say('승리!');for(const u of live(0))moPlay(u,'cheer');for(const u of live(0))fx('num',{x:mid(u).x,y:mid(u).y+u.k*.34,s:`+${xpOf(u.m,beat)} EXP`,c:'#ffe37a',xp:1,d:1500*Math.max(1,B.spd*.6)});await sleep(500+550*Math.max(1,B.spd*.6))}else if(res.lost){say('모두 카드로 돌아갔다…');await sleep(900)}
  for(const u of B.u)if(!u.side)u.m.hp=u.dead?0:Math.max(1,Math.round(u.m.hp/u.mx*maxHp(u.m)));B.on=false;B.act=null;$('battle').classList.add('hide');$('hud').classList.remove('hide');return res}
function ui(){const st=$('bstop');st.classList.toggle('hide',!G.d.auto.on);st.classList.toggle('on',!!G.stopNext);st.textContent=G.stopNext?'이 전투 후 멈춤':autoN()+' 멈추기';$('bspd').textContent=B.spd+'배속';$('bauto').className=B.auto?'on':'';if(B.auto){$('who').textContent='자동으로 싸우는 중이에요. 왼쪽 위 자동을 누르면 직접 조종해요.';$('acts').innerHTML=''}}
$('bspd').onclick=()=>{B.spd=B.spd>=4?1:B.spd*2;G.d.spd=B.spd;ui()};
$('bstop').onclick=()=>{G.stopNext=!G.stopNext;ui()};
$('bauto').onclick=()=>{if(LES.on)lesEnd();B.auto=!B.auto;ui();if(B.auto&&B.wait){const a=B.act;B.wait(ai(a))}else if(!B.auto)$('who').textContent='다음 차례부터 직접 조종해요.'};
$('stage').addEventListener('pointerdown',e=>{if(!B.wait||e.target.tagName=='BUTTON')return;const r=$('stage').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=1e9,s;for(const u of live(1)){const c=mid(u),d=Math.hypot(c.x-x,c.y-y);if(d<b){b=d;s=u}}if(s&&b<s.k*.75){B.sel=s;B.cmd()}});
