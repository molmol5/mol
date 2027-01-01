/*! 제작·권리자: 몰라모르겠다고. 허락 없는 복제·추출·재구현 금지. */
// 도우미 용의 뼈대 움직임. 조각 그림을 뼈에 붙여 한 장면씩 그리고, 걷기·활공 같은 자세는 뼈 각도를 더해서 만든다
window.DVRig=(()=>{'use strict';
const D=Math.PI/180,mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]],AT='art/pet/rig/';
const rad=(x,y,r,a,b)=>{const c=Math.cos(r*D),s=Math.sin(r*D);return [c*a,s*a,-s*b,c*b,x,y];};
// 두 장면 사이의 빠르기 곡선
function curve(c,p){if(!c)return p;if(c===1)return 0;let a=0,b=1,t=p;for(let i=0;i<12;i++){const u=1-t,x=3*u*u*t*c[0]+3*u*t*t*c[2]+t*t*t;if(x<p)a=t;else b=t;t=(a+b)/2;}const u=1-t;return 3*u*u*t*c[1]+3*u*t*t*c[3]+t*t*t;}
const seek=(F,t)=>{let a=0,b=F.length-1;while(a<b){const m=a+b+1>>1;if(F[m][0]<=t)a=m;else b=m-1;}return a;};
const mix=(F,t,k,turn)=>{const n=F.length;if(t<=F[0][0])return F[0].slice(1,1+k);if(t>=F[n-1][0])return F[n-1].slice(1,1+k);const i=seek(F,t),a=F[i],b=F[i+1],p=curve(a[k+1],(t-a[0])/(b[0]-a[0])),o=[];for(let j=1;j<=k;j++){let d=b[j]-a[j];if(turn)d=((d+180)%360+360)%360-180;o.push(a[j]+d*p);}return o;};
const img=async u=>{const i=new Image();i.src=u;await i.decode();return i;};
class Skel{
 constructor(j,im){this.j=j;this.im=im;this.n=new Map(j.b.map((b,i)=>[b[0],i]));this.W=j.b.map(()=>[1,0,0,1,0,0]);this.M=new Map();this.att=j.s.map(()=>0);this.al=j.s.map(()=>1);this.tint=j.s.map(()=>0);this.ord=j.s.map((_,i)=>i);
  for(const i in j.r)for(const n in j.r[i]){const r=j.r[i][n],[x,y,w,h,ow,oh,ox,oy,rot,ax,ay,ar,sx,sy,W,H]=r,kx=W/ow,ky=H/oh;let P=mul(rad(ax,ay,ar,sx,sy),[kx,0,0,-ky,-W/2+ox*kx,-H/2+(oy+h)*ky]);if(rot)P=mul(P,[0,1,-1,0,w,0]);this.M.set(i+'|'+n,{m:P,x,y,w:rot?h:w,h:rot?w:h});}}
 has(a){return !!this.j.a[a];}
 // 자세 잡기. mod(뼈 이름)이 [더할 각도, 가로, 세로, 가로 배율, 세로 배율]을 돌려주면 원래 움직임에 더한다
 pose(an,t,mod){const j=this.j,A=j.a[an]||{b:{},s:{},d:0};if(A.d)t%=A.d;const c=x=>[parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16),parseInt(x.slice(6,8),16)];
  j.b.forEach((b,i)=>{const T=A.b[i];let x=b[2],y=b[3],r=b[4],sx=b[5],sy=b[6];if(T){if(T.r)r+=mix(T.r,t,1,1)[0];if(T.t){const v=mix(T.t,t,2);x+=v[0];y+=v[1];}if(T.s){const v=mix(T.s,t,2);sx*=v[0];sy*=v[1];}}const m=mod&&mod[b[0]];if(m&&!m.p){r+=m.r||0;x+=m.x||0;y+=m.y||0;sx*=m.sx??1;sy*=m.sy??1;}let L=rad(x,y,r,sx,sy);
   // p가 있으면 뼈의 원점이 아니라 그 자리(뼈 기준)를 축으로 돌린다. 발끝에 붙은 뼈를 어깨에서 돌릴 때 쓴다
   if(m&&m.p)L=mul(L,mul(rad(m.p[0]+(m.x||0),m.p[1]+(m.y||0),m.r||0,m.sx??1,m.sy??1),[1,0,0,1,-m.p[0],-m.p[1]]));this.W[i]=b[1]<0?L:mul(this.W[b[1]],L);});
  j.s.forEach((s,i)=>{const T=A.s[i];this.att[i]=s[2];let k=s[3]?c(s[3]):null;if(T){if(T.a)this.att[i]=T.a[t<T.a[0][0]?0:seek(T.a,t)][1];if(T.c){const F=T.c.map(f=>[f[0],...c(f[1]),f[2]]);k=mix(F,t,4);}}this.al[i]=k?k[3]/255:1;this.tint[i]=k&&(k[0]<250||k[1]<250||k[2]<250)?`rgb(${k.slice(0,3).map(Math.round)})`:0;});
  const n=j.s.length;if(A.o&&t>=A.o[0][0]){const f=A.o[seek(A.o,t)][1],o=Array(n).fill(-1);if(f){const mv=new Set();for(const [a,d] of f){o[a+d]=a;mv.add(a);}let u=0;for(let i=0;i<n;i++)if(o[i]<0){while(mv.has(u))u++;o[i]=u++;}this.ord=o;return this;}}this.ord=j.s.map((_,i)=>i);return this;}
 each(f){for(const i of this.ord){const n=this.att[i];if(!n||this.al[i]<.01)continue;const a=this.M.get(i+'|'+n);if(a)f(a,mul(this.W[this.j.s[i][1]],a.m),i,this.j.s[i][0]);}}
 draw(g,B,skip){this.each((a,m,i,n)=>{if(skip&&skip(n))return;const k=mul(B,m);g.globalAlpha=this.al[i];g.setTransform(...k);if(this.tint[i]){const c=this.dye(a,this.tint[i]);g.drawImage(c,0,0);}else g.drawImage(this.im,a.x,a.y,a.w,a.h,0,0,a.w,a.h);});g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;}
 dye(a,c){const k=a.x+','+a.y+c;this.T??=new Map();let e=this.T.get(k);if(!e){if(this.T.size>60)this.T.clear();e=document.createElement('canvas');e.width=a.w;e.height=a.h;const g=e.getContext('2d'),p=()=>g.drawImage(this.im,a.x,a.y,a.w,a.h,0,0,a.w,a.h);p();g.globalCompositeOperation='multiply';g.fillStyle=c;g.fillRect(0,0,a.w,a.h);g.globalCompositeOperation='destination-in';p();this.T.set(k,e);}return e;}
 box(an,n=12,o=[1e9,1e9,-1e9,-1e9]){const d=this.j.a[an]?.d||0;for(let i=0;i<(d?n:1);i++){this.pose(an,d*i/n);this.each((a,m)=>{for(const [u,v] of [[0,0],[a.w,0],[0,a.h],[a.w,a.h]]){const x=m[0]*u+m[2]*v+m[4],y=m[1]*u+m[3]*v+m[5];o[0]=Math.min(o[0],x);o[1]=Math.min(o[1],y);o[2]=Math.max(o[2],x);o[3]=Math.max(o[3],y);}});}return o;}
}
const C=new Map(),once=(k,f)=>{let p=C.get(k);if(!p){p=f();p.catch(()=>C.delete(k));C.set(k,p);}return p;};
const load=n=>once(n,async()=>{const [j,i]=await Promise.all([fetch(AT+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json();}),img(AT+n+'.png')]);return new Skel(j,i);});
const aura=n=>once('a'+n,async()=>{const j=await fetch(AT+`aura${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json();}),o={};await Promise.all(Object.keys(j).map(async s=>{o[s]={f:j[s],im:await img(AT+`aura${n}-${s}.webp`)};}));return o;});
// 오라 한 장: 가운데가 뼈대의 원점에 온다
function drawAura(g,B,o,t,z){if(!o)return;const f=o.f[Math.floor(Math.max(0,t)*25)%o.f.length],[x,y,w,h,ow,oh,ox,oy,rot]=f,m=mul(B,[z,0,0,-z,(-w/2+ox)*z,(h/2+oy)*z]);g.setTransform(...(rot?mul(m,[0,-1,1,0,0,h]):m));g.drawImage(o.im,x,y,rot?h:w,rot?w:h,0,0,rot?h:w,rot?w:h);g.setTransform(1,0,0,1,0,0);}
// ---- 인형: 걷기, 날기, 활공, 들림, 어지러움 자세를 원래 움직임 위에 얹는다 ----
// 용은 왼쪽을 본다. 각도는 반시계가 +라서 앞다리가 뒤로 접히면 +, 앞으로 나가면 -
// cut: 그림 하나에 붙어 있는 다리를 나눈다 [이름, 모양, 관절 x, y, 휘는지, 몸 뒤인지, 가져다 놓을 거리 x, y]. del: 지울 자리
// mo: 입 자리 [가운데에서 앞으로, 발에서 위로] (키에 대한 비율)
// g: 활공 자세 {t 몸 기울기, c 기울이는 축, 나머지는 뼈나 다리 이름}. fw: 날갯짓 [뼈, 내려치는 각도]
const R4=(a,b,c,d)=>`M${a} ${b}H${c}V${d}H${a}z`;
const SP={
 w1:{mo:[0.11,0.44],turn:1,head:'head',tail:'tail',leg:{f1:['arm1',46,0],f2:['arm2',44,0]},cut:{god_baby_body:[['h1','M4 50 12 53 25 53 34 50 34 74 4 74z',19,50,1,1],['h2','M42 55 62 54 70 60 70 74 42 74z',54,54,1,1]]},A:17,eye:{god_baby_eye:0},g:{t:-4,c:[-5,-85],f1:62,f2:58,h1:66,h2:62,tail:-20}},
 w2:{mo:[0.42,0.615],head:'head',tail:'tail',cut:{god_child_body:[['h2','M104 92 112 101 126 99 134 90 134 134 104 134z',116,94,1,1,-31,-3],['f2','M0 86 20 86 41 84 41 139 0 139z',29,86,1,1],['h1','M104 92 112 101 126 99 134 90 134 134 104 134z',118,96,1,1],['f1','M61 92 90 92 90 143 58 143 58 134 61 112z',76,92,1,0]]},del:{god_child_body:'M53 89 64 89 64 112 60 131 53 131zM87 89 95 84 95 131 87 131z'},A:19,eye:{god_child_eye:0},fw:[['wing1',-62],['wing2',34]],g:{t:-3,c:[-5,-70],f1:96,f2:92,h1:84,h2:76,tail:16,head:-6,wing1:-14,wing2:10}},
 w3:{gg:13,mo:[0.2,0.665],head:'head',tail:'tail',leg:{f1:['arm1',128,0],f2:['arm2',126,0]},hind:{h1:'leg1',h2:'leg2'},A:9,eye:{god_adult_eye:[[4,6,7],[20,7,8]]},fw:[['wing1',-66],['wing2',58]],sh:{f1:.6,f2:.55},g:{t:50,c:[-5,-60],neck:-30,head:-16,f1:22,f2:16,h1:26,h2:4,tail:-10,wing1:-26,wing2:-30}},
 w4:{mo:[0.2,0.355],head:'head',A:0,eye:{god_capsule_eye:0}},
 w5:{mo:[0.125,0.37],head:'head',tail:'tail',cut:{god_capsule2_body:[['f2',R4(16,46,45,66),31,46,1,1],['f1',R4(47,45,78,66),62,45,1,1]],god_capsule_body_acc3:[['f2',R4(16,60,48,76),32,60,1,1],['f1',R4(49,60,85,76),66,60,1,1]]},A:20,eye:{god_capsule2_eye:0},fw:[['wing1',58],['wing2',-58]],g:{t:30,c:[-2,-100],head:-20,f1:40,f2:36,tail:14,wing1:14,wing2:-34}},
 d1:{mo:[0.4,0.23],head:'bone5',cut:{leg1:[['f1',R4(0,0,61,73),45,16,0,0],['h1',R4(62,0,112,73),86,26,0,0]],leg2:[['f2',R4(0,0,34,36),26,5,0,0],['h2',R4(35,0,67,36),47,9,0,0]]},A:15,eye:{head:[[33.5,67,11]]},g:{t:-3,c:[-20,-90],f1:52,f2:48,h1:44,h2:50}},
 d2:{mo:[0.366,0.27],head:'bone5',tail:'bone4',cut:{leg1:[['f1','M0 0H127.5V52L122 90V125H0z',100,28,0,0],['h1','M176 0H128V52L124 90V125H176z',150,28,0,0]],leg2:[['f2',R4(0,0,36,64),27,16,0,0],['h2',R4(36,0,70,64),52,6,0,0]]},A:13,eye:{head:[[31.5,90,10]]},fw:[['bone7',-52],['bone8',44]],sh:{f1:.72,f2:.7},g:{t:-5,c:[-5,-80],f1:122,f2:96,h1:58,h2:62,bone4:-10,bone5:-5,bone7:-16,bone8:14}},
 d3:{gg:13,mo:[0.16,0.57],head:'bone2',tail:'bone6',cut:{leg:[['f1',R4(0,0,112,146),74,72,0,0],['h1',R4(112,0,203,146),156,70,0,0]],adult_leg1_acc33:[['f1',R4(0,0,112,181),62,100,0,0],['h1',R4(112,0,198,181),160,100,0,0]]},A:7,eye:{head:[[13,66,8]]},fw:[['bone4',-60],['bone5',60]],g:{t:40,c:[5,-20],bone2:-26,f1:34,h1:38,bone6:-46,bone4:-34,bone5:-8}},
 d4:{mo:[0.13,0.295],head:'bone5',cut:{leg:[['f1',R4(0,0,37,33),22,5,0,0],['h1',R4(37,0,76,33),56,5,0,0]],leg_acc2:[['f1',R4(0,0,37,36),22,6,0,0],['h1',R4(37,0,79,36),56,6,0,0]]},A:16,eye:{head:[[60,71.500,20,'M40 82C38 70 45 53 60 51H70C78 57 81 66 80 75 77 86 69 92.500 60 92.500 50 92.500 42 90 40 82z']],head_acc2:[[71,88,17,'M51 106C54 92 62 74 80 68.500 86 76 87 86 83 94 75 102 63 106 51 106z']]}},
 d5:{mo:[0.05,0.385],head:'bone2',tail:'bone6',cut:{darknix_capsule2_body:[['f1',R4(16,45,46,68),31,45,1,1],['h1',R4(52,45,87,68),68,45,1,1]],body_acc3:[['f1',R4(23,56,48,81),36,56,1,1],['h1',R4(56,58,86,81),70,58,1,1]]},A:19,eye:{darknix_capsule2_eye:0},fw:[['bone4',56],['bone5',-96]],g:{t:28,c:[0,-90],bone2:-20,f1:40,h1:46,bone6:18,bone4:-16,bone5:30}}};
const AS=[0,1.1,1.1,1.6,1.2,1.3],FX=['','child1','child2','adult','capsule','capsule2'],SWIRL={w:['#fff','#3d55a8'],d:['#241516','#ff7a3d']};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c;};
class Doll{
 constructor(id,sk){this.id=id;this.k=id[0];this.st=+id[1];this.sk=sk;this.sp=SP[id];this.t=0;this.v={};this.cut={};this.fx=[];this.acc='';this.aura=null;this.auraN=0;this.dz=0;this.flip=1;
  const b=sk.box('wait');this.b=b;this.cx=(b[0]+b[2])/2;this.w=b[2]-b[0];this.h=b[3]-b[1];
   {sk.pose('wait',0);this.hi=sk.n.get(this.sp.head);const [a,c,d,e,x,y]=this.hm=[...sk.W[this.hi]],q=a*e-c*d,u=this.cx-this.sp.mo[0]*this.h-x,v=b[1]+this.sp.mo[1]*this.h-y;this.ml=[(e*u-d*v)/q,(a*v-c*u)/q];}
  for(const n in this.sp.cut||{}){let a=null;for(const [k,v] of sk.M)if(k.split('|')[1]===n)a=v;if(!a)continue;const src=cv(a.w,a.h),g=src.getContext('2d');g.drawImage(sk.im,a.x,a.y,a.w,a.h,0,0,a.w,a.h);const body=cv(a.w,a.h),q=body.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='destination-out';const P=[];
   for(const [r,d,px,py,bend,back,ox=0,oy=0] of this.sp.cut[n]){const p=new Path2D(d),c=cv(a.w,a.h),e=c.getContext('2d');e.save();e.clip(p);e.drawImage(src,0,0);e.restore();if(!ox)q.fill(p);P.push({r,c,px,py,bend,back,ox,oy,w:a.w,h:a.h});}
   if(this.sp.del?.[n])q.fill(new Path2D(this.sp.del[n]));this.cut[n]={body,P};}}
 // 자세를 정하고 부드럽게 옮겨 간다. s: {m 자세, dz 어지러움, pt 가리키기, flap 날갯짓 0~1, att 공격, still 가만히}
 step(dt,s){this.t+=dt;const S=this.sp,t=this.t,T={},g=S.g||{},A=S.A||0,m=s.m;this.s=s;let rate=11,ph=t*(m==='pl'?6.6:12.5);
  const legs=f=>{for(const k of ['f1','f2','h1','h2'])T[k]=f(k);};
  if(m==='wk'||m==='pl'){const two=!('h1' in this.names())||this.st>2&&!S.hind,q={f1:0,h2:.35,f2:Math.PI,h1:two?Math.PI:Math.PI+.35};legs(k=>Math.sin(ph+q[k])*A*(m==='pl'?.8:1));for(const k in q)T['l'+k]=Math.max(0,-Math.cos(ph+q[k]))*(m==='pl'?2:4);if(m==='pl')T.H=14;rate=22;}
  else if(m==='up'){legs(k=>Math.sin(t*15+{f1:0,f2:2.2,h1:3.4,h2:5}[k])*(A||8)*1.1);T.H=Math.sin(t*9)*5;rate=18;}
  else if((m==='fl'||m==='gl')&&S.g){const K=m==='gl'?1:.72;T.t=(g.t||0)*K;for(const k in g)if(!/^[tc]$/.test(k))T[k]=g[k]*K;for(const k of ['f1','f2','h1','h2'])if(k in T)T[k]+=Math.sin(t*3.1+k.charCodeAt(1)+k.charCodeAt(0))*3;rate=m==='gl'?6:9;}
  let f=0;if(S.fw){if(m==='fl'||m==='up')f=.5-.5*Math.cos(t*(m==='up'?19:14.5));else if(m==='gl')f=(s.flap||0)+.03*Math.sin(t*5);for(const [n,a] of S.fw)T['F'+n]=a*f;}
  if(s.pt)T.f1=-(this.st>2?26:46)+Math.sin(t*8)*9;if(s.gag)T.H=s.gag*(S.gg??20);else if(this.dz)T.H=(T.H||0)+Math.sin(t*5.2)*9;
  const V=this.v;let live=false;for(const k of new Set([...Object.keys(V),...Object.keys(T)])){const a=V[k]||0,b=T[k]||0,z=k[0]==='F'?30:rate;V[k]=a+(b-a)*Math.min(1,dt*z);if(Math.abs(V[k])>.05)live=true;else if(!b)delete V[k];}
  this.turned=S.turn&&(m==='wk'||m==='pl');return live;}
 // 지금 입이 있는 자리. 고개를 숙이면 따라 움직인다
 mouth(){const m=this.hm,[x,y]=this.ml;return [m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];}
 names(){return this.nm??=Object.assign({},...Object.values(this.sp.cut||{}).flat().map(p=>({[p[0]]:1})),this.sp.leg,this.sp.hind);}
 mods(){const S=this.sp,V=this.v,M={},on=(n,o)=>{const m=M[n]??={r:0};m.r+=o.r||0;for(const k of ['p','x','y','sx','sy'])if(o[k]!==undefined)m[k]=o[k];};
  if(V.t){const r=this.sk.j.b[0];on(r[0],{r:V.t,p:[S.g.c[0]-r[2],S.g.c[1]-r[3]]});}
  for(const k in V)if(this.sk.n.has(k)&&!/^[fh][12]$/.test(k))on(k,{r:V[k]});if(S.g)for(const k of ['head','tail'])if(S[k]&&S[k]!==k&&V[k])on(S[k],{r:V[k]});if(V.H&&S.head)on(S.head,{r:V.H});
  for(const [n] of S.fw||[])if(V['F'+n]){const u=Math.min(1,Math.abs(V['F'+n])/70);on(n,{r:V['F'+n],sy:1-u*.12});}
  for(const k in S.leg||{}){const [n,px,py]=S.leg[k];if(V[k]||V['l'+k])on(n,{r:V[k]||0,p:[px,py],x:V['l'+k]||0,sx:this.shr(k,V[k]||0)});}for(const k in S.hind||{})if(V[k]||V['l'+k])on(S.hind[k],{r:V[k]||0,x:V['l'+k]||0});
  if(this.turned)on('head',{p:[2,-8],sy:1,sx:1});return M;}
 // 그릴 넓이(뼈대 좌표). 오라나 장식을 달면 넓어진다
 area(){const b=this.b,a=[this.cx-this.w*.86,b[1]-this.h*.3,this.cx+this.w*.86,b[3]+this.h*.42];if(this.acc&&this.sk.has(this.acc)){const o=this.sk.box(this.acc);for(const f of this.fx){const n=FX[this.st];if(f.has(n))f.box(n,8,o);}for(let i=0;i<4;i++)a[i]=i<2?Math.min(a[i],o[i]-12):Math.max(a[i],o[i]+12);}
  if(this.aura)for(const k in this.aura){const f=this.aura[k].f[0],z=AS[this.st]/2;a[0]=Math.min(a[0],-f[4]*z);a[2]=Math.max(a[2],f[4]*z);a[1]=Math.min(a[1],-f[5]*z);a[3]=Math.max(a[3],f[5]*z);}return a;}
 async wear(acc,aura){acc=acc&&this.sk.has(acc)?acc:'';const n=FX[this.st],L=acc==='acc2'&&this.k==='w'?['w-acc2','w-acc2b']:acc==='acc3'?[this.k+'-acc3']:[];const [fx,au]=await Promise.all([Promise.all(L.map(f=>load(f).catch(()=>null))),aura?DVRig.aura(aura).catch(()=>null):null]);this.acc=acc;this.fx=fx.filter(f=>f&&f.has(n));this.aura=au;}
 shr(k,v){const q=this.sp.sh?.[k];return q&&(this.s?.m==='gl'||this.s?.m==='fl')?1-(1-q)*Math.min(1,Math.abs(v)/Math.abs(this.sp.g[k])):1;}
 bend(g,m,p,a,l){const c=Math.cos,s=Math.sin;if(!p.bend){const r=-a*D,q=this.shr(p.r,a);g.setTransform(...mul(m,mul([c(r)*q,s(r)*q,-s(r)*q,c(r)*q,p.px+p.ox,p.py+p.oy-l],[1,0,0,1,-p.px,-p.py])));g.drawImage(p.c,0,0);return;}
  const n=Math.abs(a)<1?1:Math.abs(a)>40?34:14,H=(p.h-p.py)/n;let X=p.px+p.ox,Y=p.py+p.oy-(l>0?0:0);for(let i=0;i<n;i++){const u=(i+.5)/n,r=-a*D*(n===1?0:Math.min(1,u*1.7)**1.2),k=l&&n>1?1-l*.012:1,y0=p.py+i*H;g.setTransform(...mul(m,[c(r),s(r),-s(r)*k,c(r)*k,X,Y]));const e=i===n-1?H:Math.min(H*1.5+1.2,p.h-y0);g.drawImage(p.c,0,y0,p.w,e,-p.px,0,p.w,e);X+=-s(r)*H*k;Y+=c(r)*H*k;}}
 // p: 눈 모양. 있으면 그 안에만 그린다
 swirl(g,m,x,y,r,cover,p){const [bg,fg]=SWIRL[this.k];g.save();g.setTransform(...m);if(p){const q=new Path2D(p);g.fillStyle=bg;g.fill(q);g.clip(q);}else if(cover){g.fillStyle=bg;g.beginPath();g.ellipse(x,y,r*1.12,r*1.12,0,0,7);g.fill();if(this.k==='w'){g.strokeStyle='#2a2430';g.lineWidth=r*.13;g.stroke();}}g.strokeStyle=fg;g.lineCap='round';g.lineWidth=Math.max(r*.17,1.6);g.beginPath();for(let i=0;i<=46;i++){const q=i/46,a=q*15.2-this.t*7,R=r*.9*q;g[i?'lineTo':'moveTo'](x+Math.cos(a)*R,y+Math.sin(a)*R);}g.stroke();g.restore();}
 draw(g,B,z){const s=this.s||{},an=s.att&&this.sk.has('att')?(this.acc&&this.sk.has(this.acc+'_att')?this.acc+'_att':'att'):this.acc||'wait',M=s.att?null:this.mods(),stay=!s.m;
  if(this.turned&&M){M.head={...(M.head||{}),r:M.head?.r||0};}
  this.sk.pose(an,this.t,M);if(this.turned){const i=this.sk.n.get('head'),e=this.sk.n.get('eye'),c=this.sk.W[i][4]+6,f=[-1,0,0,1,2*c+4,0];this.sk.W[i]=mul(f,this.sk.W[i]);if(e>=0)this.sk.W[e]=mul(f,this.sk.W[e]);}
   this.hm=[...this.sk.W[this.hi]];
   if(this.aura)drawAura(g,B,this.aura.back,this.t,AS[this.st]);
  this.sk.each((a,w,i,n)=>{const nm=this.sk.att[i];if(!stay&&!s.att&&/shield|sord/.test(nm))return;const m=mul(B,w),c=this.cut[nm],E=this.sp.eye?.[nm];g.globalAlpha=this.sk.al[i];
   if(this.dz&&E===0){const o=this.white(a,nm);g.setTransform(...m);g.drawImage(o,0,0);this.swirl(g,m,a.w/2,a.h/2,Math.min(a.w,a.h)*.5);}
   else if(c&&!s.att){const v=k=>this.v[k]||0;for(const p of c.P)if(p.back)this.bend(g,m,p,v(p.r),v('l'+p.r));g.setTransform(...m);g.drawImage(c.body,0,0);for(const p of c.P)if(!p.back)this.bend(g,m,p,v(p.r),v('l'+p.r));}
   else{g.setTransform(...m);if(this.sk.tint[i])g.drawImage(this.sk.dye(a,this.sk.tint[i]),0,0);else g.drawImage(this.sk.im,a.x,a.y,a.w,a.h,0,0,a.w,a.h);}
   if(this.dz&&Array.isArray(E))for(const [x,y,r,p] of E)this.swirl(g,m,x,y,r,1,p);});
   g.globalAlpha=1;if(s.gape>.02){const [x,y]=this.mouth(),q=this.h*(this.st===3?.016:.027)*s.gape,m=this.hm,n=Math.hypot(m[0],m[1])||1;g.setTransform(...mul(B,[m[0]/n,m[1]/n,-m[1]/n,m[0]/n,x,y]));g.beginPath();g.ellipse(0,0,q*1.3,q,0,0,7);g.fillStyle='#5b1f2b';g.fill();g.lineWidth=this.h*.008;g.strokeStyle=this.k==='w'?'#2a2430':'#120a0c';g.stroke();}
   for(const f of this.fx){f.pose(FX[this.st],this.t);f.draw(g,B);}if(this.aura)drawAura(g,B,this.aura.front,this.t,AS[this.st]);g.setTransform(1,0,0,1,0,0);}
 white(a,n){this.wh??={};return this.wh[n]??=(()=>{const c=cv(a.w,a.h),g=c.getContext('2d');g.drawImage(this.sk.im,a.x,a.y,a.w,a.h,0,0,a.w,a.h);g.globalCompositeOperation='source-in';g.fillStyle=SWIRL[this.k][0];g.fillRect(0,0,a.w,a.h);return c;})();}
}
const doll=async id=>new Doll(id,await load(id));
return {load,aura,drawAura,mul,doll,accs:{w:['acc','acc2','acc3'],d:['acc','acc3']}};
})();
