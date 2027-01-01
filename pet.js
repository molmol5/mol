/*! 제작·권리자: 몰라모르겠다고. 허락 없는 복제·추출·재구현 금지. */
// 고대신룡·다크닉스 도우미. 처음 가는 화면을 설명해 주고, 사이트를 쓸수록 자란다. app.js가 DVPet.start(H)로 켠다
window.DVPet=(()=>{'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),KEY='dv-box-pet',OFF='dv-pet-off',RM=matchMedia('(prefers-reduced-motion:reduce)'),DAYS=5;
const rnd=(a,b)=>a+Math.random()*(b-a),pickOne=L=>L[Math.random()*L.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;

// 용마다 단계별: 그림 크기, 화면 높이(PC), 빠르기, 날개로 나는지, 보이는 범위, 뼈대 그림의 가로세로, 머리 가운데 자리, 입 자리(가로는 몸 가운데에서, 세로는 바닥에서)
const N=['알','해치','해츨링','성체','캡슐','각성'],EG={w:100,h:128,H:66,v:170};
const K={w:{n:'고대신룡',S:[EG,{w:287,h:237,H:84,v:120,box:[18,5,254,220],a:[128,100],hx:.17,m:[.1,.36]},{w:458,h:438,H:122,v:190,fly:1,box:[16,5,428,427],a:[190,192],hx:-.24,m:[.42,.66]},{w:667,h:539,H:142,v:200,fly:1,box:[14,6,630,522],a:[320,287],hx:-.12,m:[.2,.75]},{w:214,h:274,H:104,v:130,box:[15,3,198,270],a:[104,136],hx:0,m:[.46,.42]},{w:404,h:338,H:128,v:210,fly:1,box:[46,3,358,333],a:[200,169],hx:-.03,m:[.24,.42]}]},
d:{n:'다크닉스',S:[EG,{w:486,h:378,H:82,v:120,box:[10,3,472,365],a:[172,137],hx:-.22,m:[.4,.32]},{w:639,h:570,H:122,v:190,fly:1,box:[8,8,628,550],a:[214,184],hx:-.26,m:[.42,.3]},{w:894,h:861,H:150,v:200,fly:1,box:[28,8,860,828],a:[298,279],hx:-.12,m:[.26,.76]},{w:420,h:540,H:108,v:130,box:[22,22,380,502],a:[146,172],hx:0,m:[.34,.38]},{w:471,h:540,H:134,v:210,fly:1,box:[3,0,466,540],a:[167,181],hx:0,m:[.3,.4]}]}};
let kind='w',S=K.w.S;
const SH='M50 4C73 4 95 43 95 77S75 124 50 124 5 111 5 77 27 4 50 4z',CR='<path class="cr" d="M12 62 27 54 36 68 48 55 59 70 71 57 88 66" fill="none" stroke="#STK" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>';
const egg=k=>k==='w'?`<svg viewBox="0 0 100 128"><defs><radialGradient id="pg" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#e3eaf8"/><stop offset="1" stop-color="#9fb0d4"/></radialGradient><clipPath id="pe"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="url(#pg)"/><g clip-path="url(#pe)" fill="#f7a93b"><path d="m55 8 17 1 6 15-10 7-12-7zM57 33l13-3 6 9-7 16-13-4zM80 30l9-2 4 14-9 2zM81 48l8-1 2 10-6 2zM15 75l8-4 4 7-7 6zM27 71l8-3 4 7-5 9-8-2zM23 86l7-1 1 6-6 1zM73 89l14-6 6 8-7 10-12-1zM64 101l12 1 12-1 4 9-14 12-16 3 2-13z"/></g>${CR.replace('#STK','#2b2430')}<path d="${SH}" fill="none" stroke="#2b2430" stroke-width="3.6"/></svg>`
 :`<svg viewBox="0 0 100 128"><defs><radialGradient id="qg" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#4a3a3e"/><stop offset=".5" stop-color="#211819"/><stop offset="1" stop-color="#0d0909"/></radialGradient><linearGradient id="ql" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="84"><stop offset="0" stop-color="#ff2f16"/><stop offset=".55" stop-color="#ffb526"/><stop offset="1" stop-color="#c23a12"/></linearGradient><clipPath id="qe"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="url(#qg)"/><g clip-path="url(#qe)" fill="none" stroke="url(#ql)" stroke-width="4" stroke-linejoin="round"><path d="M28 14 40 10 50 4 62 12 76 20M40 10 36 30 24 42 8 48M36 30 50 46 24 54 24 42M62 12 70 40 54 52 50 46M70 40 92 56 82 68 70 40M54 52 48 70 24 72 24 54M54 52 62 80 76 78 82 68M48 70 46 80 62 80M24 72 14 78M46 80 34 88"/></g>${CR.replace('#STK','#ffe08a')}<path d="${SH}" fill="none" stroke="#0c0808" stroke-width="3.6"/></svg>`;
// 먼저 그림 한 장을 보여 주고, 뼈대가 준비되면 움직이는 그림으로 바꾼다
let doll=null,cvs=null,BM=null,flapV=0,rl=1,atk=false,liveR=0,wornAt='';
function put(e,k,i){if(e===pic){doll=null;cvs=null;}if(!i){e.innerHTML=egg(k);return;}const s=K[k].S[i],[a,b,w,h]=s.box,key=e._k=k+i;e.innerHTML=`<svg viewBox="${s.box.join(' ')}"><svg x="${a}" y="${b}" width="${w}" height="${h}" viewBox="${s.box.join(' ')}"><image href="art/pet/${key}.webp" width="${s.w}" height="${s.h}"/></svg></svg>`;
 if(e===pic)DVRig.doll(key).then(async d=>{if(e._k!==key)return;const {a,c}=worn();await d.wear(st>2?c:'',a);if(e._k!==key)return;doll=d;cvs=document.createElement('canvas');cvs.className='dl';fit();paint(0);e.replaceChildren(cvs);live();}).catch(()=>{});}
function fit(k=1){if(!doll||!cvs)return;const a=doll.area(),z=h/doll.h,cw=(a[2]-a[0])*z,ch=(a[3]-a[1])*z,q=Math.min((devicePixelRatio||1)*k,1500/cw,1500/ch);cvs.width=Math.round(cw*q);cvs.height=Math.round(ch*q);cvs.style.cssText=`left:${w/2+(a[0]-doll.cx)*z}px;top:${h-(a[3]-doll.b[1])*z}px;width:${cw}px;height:${ch}px`;BM=[z*q,0,0,-z*q,-a[0]*z*q,a[3]*z*q];if(RM.matches)paint(0);}
const pose=()=>{const C=spin.classList;return ['pl','wk','gl','up','fl'].find(k=>C.contains(k))||'';},backward=()=>st===1&&kind==='w'&&(pose()==='wk'||pose()==='pl');
function paint(dt){if(!doll||!cvs)return;const C=spin.classList;doll.dz=box.classList.contains('dz')?1:0;doll.step(dt,{m:pose(),pt:C.contains('pnx')||C.contains('pny'),flap:flapV,att:atk});const g=cvs.getContext('2d');g.clearRect(0,0,cvs.width,cvs.height);g.imageSmoothingQuality='high';doll.draw(g,BM);}
function live(){if(liveR||!vis||!st||RM.matches)return;let p=performance.now();const f=t=>{liveR=0;if(!vis||!st)return;const dt=(t-p)/1000;if(dt>(job||pose()||atk||doll?.dz?.012:.03)){p=t;try{paint(Math.min(.08,dt));}catch(e){console.error(e);}}liveR=requestAnimationFrame(f);};liveR=requestAnimationFrame(f);}

// 처음 가는 화면에서 하는 말. at: 화면에서 짚어 줄 단추의 글자
const TALK={
 home:[{t:'안녕하세요! 저희는 이 사이트 도우미예요. 처음 가는 화면마다 옆에서 설명해 드릴게요.'},{t:'누르면 도움말이 나오고, 잡아서 끌거나 던질 수도 있어요. 살살 부탁해요!'}],
 dex:[{t:'모든 용의 모습과 능력치를 찾아보는 곳이에요. 용을 누르면 단계별 모습이 나와요.'},{t:'초월하면 등급이 얼마나 떨어지는지는 여기서 한눈에 볼 수 있어요.',at:/^초월 등급표$/}],
 'box/inv':[{t:'가진 용과 장비를 넣는 곳이에요. 여기에 한 번만 넣으면 모든 메뉴에서 같이 써요.'},{t:'하나씩 적기 힘들면 게임 화면을 찍어서 넣어 보세요. 제가 읽어 드릴게요.',at:/^사진·영상으로 추가/}],
 join:[{t:'길드 가입을 축하해요! 앞으로 길드에는 여기 적힌 닉네임으로 스펙이 보내져요.',at:/^닉네임/},{t:'처음에는 가입할 때 쓴 아이디로 되어 있어요. 게임 닉네임으로 바꿔 두면 길드원이 알아보기 쉬워요.',at:/^닉네임/}],
  'box/mine':[{t:'길드전에 나갈 용의 능력치와 콜렉션을 적는 곳이에요. 부계도 여기서 바꿀 수 있어요.'},{t:'길드에는 이 닉네임으로 스펙이 보내져요. 언제든 여기서 바꿀 수 있어요.',at:/^닉네임/},{t:'용은 도감에서 바로 고르면 속성, 타입, 기본 능력치가 알아서 들어가요.'}],
 'box/spirit':[{t:'정령이 쓸 만한지 바로 알려 드리는 곳이에요. 정령 화면을 찍은 사진이나 영상을 넣어 주세요.',at:/^사진이나 영상 넣기/},{t:'사진이 없으면 옵션 4칸을 직접 골라도 결과가 나와요.'}],
 'jorm/team':[{t:'잠식된 요르문간드에 데려갈 팀을 짜는 곳이에요. 처음에 보이는 건 예시 팀이에요.'},{t:'용마다 젬, 정령, 장신구를 바꿀 수 있어요. 전체 세팅은 여기서 한눈에 봐요.',at:/^세팅 한눈에 보기/}],
 'jorm/opt':[{t:'가진 장비로 가장 센 팀을 찾아 드려요. 동굴을 먼저 채워야 제대로 나와요.'},{t:'준비가 되면 이 단추만 누르면 돼요.',at:/^최적 조합 계산$/}],
 'jorm/battle':[{t:'지금 팀으로 싸우면 피해가 얼마나 나올지 미리 돌려 보는 곳이에요.'},{t:'여기를 누르면 바로 싸워 봐요.',at:/^전투 시뮬레이션 실행$/}],
 'jorm/growth':[{t:'다음에 무엇을 키우면 피해가 가장 많이 오르는지 순서대로 알려 드려요.'},{t:'추천 범위에서 키울 생각이 없는 건 꺼 두세요. 더 빨리 끝나요.'}],
 'jorm/peak':[{t:'아직 없는 장비까지 넣어 보고, 팀이 가장 세졌을 때의 모습을 찾아요.'},{t:'내 장비로만 찾을지, 모든 장비를 가졌다고 볼지 먼저 골라 주세요.'}],
 'colo/solo':[{t:'콜로세움에 한 마리로 나갈 때 어떤 용이 유리한지 찾아 드려요. 정령까지 넣어서 골라요.'},{t:'동굴을 채웠다면 이 단추만 누르면 돼요.',at:/^최적 세팅 찾기$/}],
 'colo/tag':[{t:'세 마리가 장비를 겹치지 않게 나누고, 나가는 순서까지 정해 드려요.'},{t:'상대 팀 속성을 알면 골라 보세요. 거기에 맞춰 순서를 다시 정해요.'}],
 'colo/tour':[{t:'토너먼트에 나갈 용과 세팅을 찾아요. 여기는 정령이 적용되지 않아요.'},{t:'여기를 누르면 가장 센 세팅을 찾아 드려요.',at:/^최적 세팅 찾기$/}],
 'war/atk':[{t:'길드전 공격팀 3마리의 세팅을 맞추는 곳이에요.'},{t:'내 용과 장비를 넣은 뒤 여기를 누르면 가장 센 조합을 찾아 드려요.',at:/^최적화하기$/}],
 'box/bb':[{t:'버프를 고르면 그 버프에서 어떤 타입과 젬이 가장 센지 순서대로 보여 드려요.'}],
 'box/sa':[{t:'정령 하나를 넣으면 어떤 버프에서 어느 용에게 끼울 때 가장 좋은지 알려 드려요.',at:/^분석하기$/}],
 'war/road':[{t:'길뚫기에서 어느 칸을 누가 칠지 정하는 곳이에요.'},{t:'먼저 배치판을 한 번 만들어 주세요. 그다음 칸을 눌러 상대를 넣으면 돼요.',at:/^배치판 설정하기$/}],
 'war/three':[{t:'우리 팀과 상대 팀을 넣고 미리 싸워 보는 곳이에요.'},{t:'여기를 누르면 승률이 나와요.',at:/^모의전투 돌리기$/}],
 'war/gm':[{t:'길드원과 함께 쓰는 곳이에요. 길드장에게 받은 코드를 넣으면 가입돼요.'}],
 'war/gdr':[{t:'길드 드래곤의 젬을 어떻게 넣을지 정하는 곳이에요. 상대 공격팀에 맞춰 찾아 드려요.'}],
 'war/week':[{t:'이번 주 버프를 확인하는 곳이에요. 원하는 대로 바꿔도 되고, 바꾼 값은 내 화면에만 적용돼요.'}],
  arena:[{t:'다른 사람의 도우미와 겨루는 곳이에요. 이기면 점수가 오르고 티어도 올라가요!'},{t:'스탯 포인트를 나눠 주고, 저랑 친해질수록 더 잘 싸워요.'}],
 my:[{t:'최근 전투 결과와 내 용, 이번 주 버프를 한곳에 모아 두었어요.'}],
 set:[{t:'밝기를 바꾸거나 저장한 내용을 파일로 받는 곳이에요. 저를 쉬게 하거나 다시 부르는 것도 여기서 해요.'}]
};
const LOCKED=[{t:'여기는 잠긴 기능이에요.'}];
const LINE={back:['으앙, 어지러워요!','휴, 겨우 돌아왔어요.','꽤 멀리 날아갔다 왔어요!','또 던질 거예요?'],mad:['자꾸 던지면 삐질 거예요!','이번엔 좀 아팠어요…'],boo:['까꿍!','뭐 하고 있어요?','저 좀 봐 주세요!'],peek:['빼꼼','아직 여기 있어요?'],drop:['영차!','여기도 좋네요.'],dizzy:['어질어질…','세상이 빙글빙글 돌아요…','별이 보여요…'],thud:['쿵!','쾅!','우당탕!','콩!'],plod:['터벅터벅…','걸어서 갈게요…','조금만 기다려요…'],egg:['톡톡…','데구루루…'],warn:['한 번만 더 던지면 진짜 화낼 거예요!','더 던지면 저 화내요. 진짜예요!','마지막 경고예요. 또 던지면 가만 안 있어요!'],sulk:['그만 던지랬죠!','이제 못 참아요!','흥! 두고 봐요!'],nope:['안 돼요!','어딜요!','못 올려요!','다시 내려요!']};

let halo,gm,H,box,pet,spin,face,pic,shade,bub,ring,ready=false,vis=false,mode='off';
let x=0,y=0,rot=0,sq=0,sc=1,dir=-1,st=0,w=0,h=0,job=null,raf=0,prev=0,act=0;
let page='',since=0,nextMove=0,lastBoo=0,boos=0,lastIn=0,throws=0,guide=null,bubT=0,arrow=null,aim=null,perch=null,dragged=0,tell=null,heard=new WeakSet();

// ---- 기록: 계정 저장 내용(dv-box-)에 함께 들어간다 ----
const blank=()=>({s:0,t:[],g:[],d:[]});
const rec=()=>{try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&Array.isArray(r.t)&&Array.isArray(r.g)&&Array.isArray(r.d))return {...r,s:clamp(r.s|0,0,5),...(r.h?{h:clamp(r.h|0,0,99999)}:{}),...(r.n||r.h?{n:clamp(Math.max(r.n|0,r.h|0),0,9999999)}:{})};}catch{}return blank();};
const luck=()=>Math.random()<.5?'w':'d',save=r=>{try{localStorage.setItem(KEY,JSON.stringify(r));}catch{}};
const add=(k,v)=>{const r=rec();if(!r[k].includes(v)){r[k].push(v);save(r);}};
// e 봉인한 횟수, bi 가진 봉인기 {v 0이나 1, t}, hz 봉인한 알이 깨어나는 때. 봉인 횟수가 다르면 적은 쪽의 성장 기록은 옛것이라 버린다
const fresh=r=>({...r,s:0,t:[],d:[],n:0,h:0,sv:0,sp:undefined,rl:undefined,lo:undefined,k:undefined,hz:undefined});
function merge(o){if(!o||!Array.isArray(o.t))return;let a=rec();const b=JSON.stringify(a),ea=a.e|0,eo=o.e|0;if(eo>ea)a=fresh(a);else if(ea>eo)o=fresh(o);const u=(p,q)=>[...new Set([...p,...(q||[])])];const r={...a,...(a.k||o.k?{k:a.k||o.k}:{}),s:Math.max(a.s,o.s|0),...(a.h||o.h?{h:Math.max(a.h|0,o.h|0)}:{}),...(a.n||o.n||o.h?{n:Math.max(a.n|0,o.n|0,o.h|0)}:{}),...(a.f!=null||o.f!=null?{f:Math.max(a.f??0,o.f??0)}:{}),...(a.fd||o.fd?{fd:!a.fd||o.fd&&o.fd.d!==a.fd.d&&(o.f??0)>(a.f??0)?o.fd:o.fd?.d===a.fd.d?{d:a.fd.d,...Object.fromEntries(['v','t','e'].map(k=>[k,Math.max(a.fd[k]|0,o.fd[k]|0)]))}:a.fd}:{}),...(a.nm||o.nm?{nm:(o.nm?.t||0)>(a.nm?.t||0)?o.nm:a.nm}:{}),...(a.sp||o.sp?{sp:(o.sp?.t||0)>(a.sp?.t||0)?o.sp:a.sp}:{}),...(a.u||o.u?{u:(o.u?.t||0)>(a.u?.t||0)?o.u:a.u}:{}),...(a.up||o.up?{up:(o.up?.t||0)>(a.up?.t||0)?o.up:a.up}:{}),...(a.rl||o.rl?{rl:Object.fromEntries([1,2,3,4,5].map(i=>[i,Math.max(a.rl?.[i]|0,o.rl?.[i]|0)]).filter(q=>q[1]))}:{}),...(a.lo||o.lo?{lo:(o.lo?.t||0)===(a.lo?.t||0)?{...a.lo,h:Math.max(a.lo.h|0,o.lo.h|0)}:(o.lo?.t||0)>(a.lo?.t||0)?o.lo:a.lo}:{}),...(a.sv||o.sv?{sv:Math.max(a.sv|0,o.sv|0)}:{}),...(a.na||o.na?{na:1}:{}),...(ea||eo?{e:Math.max(ea,eo)}:{}),...(a.hz||o.hz?{hz:Math.min(a.hz||1/0,o.hz||1/0)}:{}),...(a.bi||o.bi?{bi:(o.bi?.t||0)>(a.bi?.t||0)?o.bi:a.bi}:{}),...(a.i||o.i?{i:u(a.i||[],o.i).filter(k=>LOOTS.includes(k))}:{}),...(a.w||o.w?{w:(o.w?.t||0)>(a.w?.t||0)?o.w:a.w}:{}),t:u(a.t,o.t),g:u(a.g,o.g),d:u(a.d,o.d).slice(0,DAYS)};if(JSON.stringify(r)!==b)save(r);}
// ---- 주운 오라와 장식 ----
// i 모은 것, w 지금 단 것 {a 오라, c 장식, t 바꾼 때}
const LOOTS=['a1','a2','a3','a4','a5','a6','acc','acc2','acc3'],AN=['땅','물','불','바람','빛','어둠'],DECO={w:{acc:'신사 모자와 나비넥타이',acc2:'황금 사제복',acc3:'서리 기사 갑옷'},d:{acc:'방랑자 차림',acc3:'검은 기사 갑옷'}};
const worn=()=>{const w=rec().w||{};return {a:w.a|0,c:w.c||''};},canHave=()=>LOOTS.filter(k=>k[1]!=='c'||DECO[kind][k]),lootName=k=>k==='seal'?'봉인기':k[1]==='c'?DECO[kind][k]:AN[k[1]-1]+' 오라',newLoot=()=>{const r=rec(),h=r.i||[],L=canHave().filter(k=>!h.includes(k));if(st>2&&!r.bi?.v&&Math.random()<(L.length?.25:.4))return 'seal';return L.length?pickOne(L):null;};
const BOX='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96"><path d="M7 21h34v17a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z" fill="#7c4bc4" stroke="#2a1530" stroke-width="2.6"/><path d="M5 14h38v9H5z" fill="#9a68e0" stroke="#2a1530" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 14h8v28h-8z" fill="#ffcf4d" stroke="#2a1530" stroke-width="2.2"/><path d="M24 14C18 3 8 5 12 11c2 3 8 3 12 3s10 0 12-3c4-6-6-8-12 3z" fill="#ffcf4d" stroke="#2a1530" stroke-width="2.4" stroke-linejoin="round"/></svg>'),SEAL='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96"><defs><radialGradient id="g" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f3e2ff"/><stop offset=".45" stop-color="#a463ea"/><stop offset="1" stop-color="#4a1d8a"/></radialGradient></defs><g stroke="#2a1530" stroke-width="2.3" stroke-linejoin="round"><path d="M24 2l5 6-5 6-5-6zM24 34l5 6-5 6-5-6zM2 24l6-5 6 5-6 5zM34 24l6-5 6 5-6 5z" fill="#ffcf4d"/><circle cx="24" cy="24" r="15.5" fill="#ffcf4d"/><circle cx="24" cy="24" r="11" fill="url(#g)"/></g><path d="M24 16.500c3 3.500 4.500 6 4.500 8.700a4.500 4.500 0 0 1-9 0c0-2.700 1.500-5.200 4.500-8.700z" fill="#fff" opacity=".88"/></svg>'),lootSrc=k=>k==='seal'?SEAL:k[1]==='c'?BOX:`art/pet/rig/scroll${k[1]}.webp`;
const give=k=>{const r=rec();if(k==='seal'){if(!r.bi?.v){r.bi={v:1,t:Date.now()};save(r);}return;}r.i=[...new Set([...(r.i||[]),k])];save(r);};
function wearIt(k,on){const r=rec(),w=worn();if(k[1]==='c')w.c=on?k:'';else w.a=on?+k[1]:0;r.w={...w,t:Date.now()};save(r);rewear();}
async function rewear(){const r=rec();wornAt=JSON.stringify(r.w||0);if(!doll)return;const d=doll,{a,c}=worn();await d.wear(st>2?c:'',a);if(doll===d){fit();if(!RM.matches&&vis&&mode==='idle')glow();}}
function glow(){const e=document.createElement('i');e.className='flash sm';e.style.left=x+'px';e.style.top=y-h/2+'px';e.innerHTML='<b></b>';box.append(e);setTimeout(()=>e.remove(),1000);}
// 물고 온 것을 보여 준다
// 물고 오는 도중에 잡히거나 던져져도 잊지 않는다. 다시 자리를 잡으면 꼭 건네준다
let owed=null,shown1=null;function owe(k,how){owed={k,how};carry(k);}function pay(){const o=owed;owed=null;carry(null);present(o.k,o.how);}
function present(k,how){give(k);if(k==='seal'){open('found',`${X}<div class="ld"><img src="${SEAL}" alt=""><div><b>봉인기</b><p>${how}</p></div></div><p class="mu">쓰면 제가 알로 돌아가서 처음부터 다시 자라요. 하나만 가질 수 있고, 옷장에 넣어 둘게요.</p><div class="ba"><small></small><button class="b p s" data-a="x">알겠어요</button></div>`,{x:shut});shown1={k,how};return;}const late=k[1]==='c'&&st<3;open('found',`${X}<div class="ld"><img src="${lootSrc(k)}" alt=""><div><b>${lootName(k)}</b><p>${how}</p></div></div>${late?'<p class="mu">몸집이 조금 더 커야 입을 수 있어요. 잘 챙겨 둘게요.</p>':''}<div class="ba"><small></small>${late?'<button class="b p s" data-a="x">알겠어요</button>':'<button class="b s" data-a="x">나중에</button><button class="b p s" data-a="w">적용</button>'}</div>`,{x:shut,w:()=>{shut();wearIt(k,true);say('어때요, 잘 어울리죠?',2400);}});shown1={k,how};}
// 옷장: 묶음은 접어 두고 누르면 펼친다. 얻은 것은 바로 바꿔 끼고, 아직 없는 것은 그림자로 보인다
const TRY=new Map();async function tryOn(k){const id=kind+Math.max(3,st),q=id+k;if(!TRY.has(q))TRY.set(q,(async()=>{const d=await DVRig.doll(id);await d.wear(k,0);d.step(0,{m:''});const a=d.area(),z=176/Math.max(a[2]-a[0],a[3]-a[1]),c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.ceil((a[2]-a[0])*z);c.height=Math.ceil((a[3]-a[1])*z);g.imageSmoothingQuality='high';d.draw(g,[z,0,0,-z,-a[0]*z,a[3]*z]);return c.toDataURL('image/webp',.9);})().catch(()=>{TRY.delete(q);return'';}));return TRY.get(q);}
function look(){const r=rec(),A=canHave(),h=A.filter(k=>(r.i||[]).includes(k)),w=worn(),on=k=>k[1]==='c'?w.c===k:w.a===+k[1],top=bub.dataset.k==='look'&&bub.querySelector('.wr')?.scrollTop||0,was=bub.dataset.k==='look'&&!bub.hidden?[...bub.querySelectorAll('.wr details')].map(d=>d.open):[];
 const T1=k=>{const has=h.includes(k),wee=k[1]==='c'&&st<3,s=!has?'잠김':wee?'더 크면':on(k)?'벗기':'입기';return `<button data-a="${k}" class="${has?'':'no'}" aria-pressed="${has&&on(k)}"${has&&!wee?'':' disabled'}><img src="${lootSrc(k)}" alt="" data-k="${k}"><span>${lootName(k)}</span><i>${s}</i></button>`;},F=(i,t,n,m,q)=>`<details${was[i]?' open':''}><summary>${t} <span>${n} / ${m}</span></summary><div class="wg">${q}</div></details>`,G=(i,t,L)=>F(i,t,L.filter(k=>h.includes(k)).length,L.length,L.map(T1).join(''));
 open('look',`${X}<h3>옷장</h3><div class="wr">${G(0,'오라',A.filter(k=>k[1]!=='c'))}${G(1,'장식',A.filter(k=>k[1]==='c'))}${F(2,'소모품',r.bi?.v?1:0,1,`<button data-a="seal" class="${r.bi?.v?'':'no'}"${r.bi?.v?'':' disabled'}><img src="${SEAL}" alt=""><span>봉인기</span><i>${r.bi?.v?'쓰기':'없음'}</i></button>`)}</div><div class="ba"><small>${h.length<A.length||!r.bi?.v?'없는 것은 제가 가끔 하나씩 물어 올게요.':''}</small>${GOBACK}</div>`,{x:shut,b:menu,seal:sealAsk,...Object.fromEntries(h.map(k=>[k,()=>{wearIt(k,!on(k));look();}]))});
 const e=bub.querySelector('.wr');e.scrollTop=top;for(const d of e.children)d.ontoggle=place;for(const m of e.querySelectorAll('img[data-k^=ac]'))tryOn(m.dataset.k).then(u=>{if(u)m.src=u;});}
// 승천 날개: 왼쪽과 오른쪽에 번갈아 한 조각씩, 위에서부터 돋는다. 고대신룡은 푸른빛, 다크닉스는 붉은빛이다. fresh는 방금 돋은 조각을 따로 빛나게 한다
let wgId=0;function wings(u,k,fresh){if(!(u>0))return'';const C=k==='d'?['#ffe0d2','#ff5a4a','#c4122f']:['#e3edff','#7fa9ff','#9a5cff'],id='aw'+wgId++,B='M10 2C24-19 60-29 100-20 93-12 84-8 77-6 85-3 80 1 66 3 72 7 62 10 51 9 55 14 43 15 34 13 23 12 14 9 10 2z',A=[[-50,1],[-17,.92],[17,.74]];return `<i class="awing${k==='d'?' rd':''}" aria-hidden="true"><svg viewBox="-100 -100 200 200"><defs><linearGradient id="${id}"><stop stop-color="${C[0]}"/><stop offset=".4" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs>${[...Array(Math.min(6,u))].map((_,i)=>{const [a,z]=A[i>>1];return `<g transform="scale(${i%2?1:-1} 1) rotate(${a}) scale(${z})"><g class="aw${fresh&&i===u-1?' new':''}" style="--i:${i>>1}"><path d="${B}" fill="url(#${id})" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 2C36-10 62-17 92-18" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/></g></g>`;}).join('')}</svg></i>`;}
let wingEl=null,wingN=0,wingK='';function wing(){const u=st?ups():0;if(u!==wingN||kind!==wingK){wingK=kind;wingEl?.remove();wingEl=null;wingN=u;if(u){spin.insertAdjacentHTML('afterbegin',wings(u,kind));wingEl=spin.firstElementChild;}}if(wingEl){const z=h*1.95;wingEl.style.cssText=`width:${z}px;height:${z}px;left:${-z/2}px;top:${-h*.56-z/2}px`;}}
// 봉인기: 쓰면 알로 돌아간다. 이름, 친밀도, 오라와 장식, 아레나 점수는 남고 성장과 스탯은 처음부터다. 타고난 힘은 새로 정해진다
function sealAsk(){open('seal',`${X}<div class="ld"><img src="${SEAL}" alt=""><div><b>봉인기를 쓸까요?</b><p>제가 알로 돌아가요. 되돌릴 수 없어요.</p></div></div><ul class="sl"><li><b>처음부터</b>성장 단계, 먹이 기록, 나눠 준 스탯</li><li><b>새로 정해져요</b>타고난 힘, 어떤 용으로 깨어날지</li><li><b>그대로</b>이름, 친밀도, 오라와 장식, 승천, 아레나 점수</li></ul><div class="ba"><small></small><button class="b s" data-a="b">그만두기</button><button class="b p s" data-a="g">봉인하기</button></div>`,{x:shut,b:look,g:seal});}
async function seal(){if(!st||!rec().bi?.v||mode!=='idle'&&!homing)return shut();stop();mode='grow';shut();const r=fresh(rec());r.bi={v:0,t:Date.now()};r.e=(r.e|0)+1;r.hz=Date.now()+HATCH;save(r);bondNew=0;y=floor();rot=0;draw();
 const e=document.createElement('i');e.className='sealc';e.style.left=x+'px';e.style.top=y-h/2+'px';e.style.setProperty('--z',Math.max(w,h)*.8+'px');e.innerHTML='<b></b><u></u>'+[...Array(14)].map((_,i)=>`<s style="--a:${i*25.7}deg;--d:${(i%5)*.16}s"></s>`).join('');box.append(e);
 if(!RM.matches){const x0=x;await tw(1500,t=>{sc=1-.08*t;x=x0+Math.sin(t*70)*3*t;});x=x0;await tw(520,t=>{const q=t*t;sc=.92-.8*q;rot=540*q;y=floor()-h*.3*q;});}else await nap(300);
 e.remove();const fl=document.createElement('i');fl.className='flash';fl.style.left=x+'px';fl.style.top=y-h*.3+'px';fl.innerHTML=[...Array(10)].map((_,i)=>`<b style="--a:${i*36+rnd(-9,9)}deg;--r:${rnd(70,130)}px"></b>`).join('');box.append(fl);setTimeout(()=>fl.remove(),1300);
 rot=0;sc=1;carry(null);owed=null;dress(0);x=clamp(x,left(),right());y=floor();draw();if(!RM.matches)await tw(520,t=>{sc=1+Math.sin(t*Math.PI*2.5)*.18*(1-t);});sc=1;rest();if(page==='arena')DVArena.redo();say('…콩. 다시 알이 됐어요. 톡톡 두드려 주면 더 빨리 깨어날게요.',4600);}
const HATCH=6e5,KNOCK=6e4,knock=()=>{const r=rec();if(!st&&r.hz>Date.now()){r.hz-=KNOCK;save(r);}};
let carryEl=null;function carry(k){carryEl?.remove();carryEl=null;if(!k)return;carryEl=new Image();carryEl.className='cy';carryEl.src=lootSrc(k);pet.append(carryEl);draw();}
// ---- 친밀도 ----
// f 쌓인 정도, fd 오늘 얻은 것 {d 날짜, v 찾아옴, t 누르기, e 먹이}. 같은 일로 하루에 얻는 양에는 끝이 있다. 자꾸 던지면 조금 줄어든다
const BONDS=[0,60,180,400,800],BOND=['서먹한 사이','아는 사이','친한 친구','단짝','둘도 없는 사이'],HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.6C5.6 16 2.6 12.6 2.6 8.7c0-3 2.2-5.1 4.9-5.1 1.8 0 3.5 1 4.5 2.7 1-1.7 2.7-2.7 4.5-2.7 2.7 0 4.9 2.1 4.9 5.1 0 3.9-3 7.3-9.4 11.9z"/></svg>',
 FEEL=['자주 찾아오고 먹이를 주면 더 친해질 것 같아요.','이제 얼굴을 알아볼 수 있어요!','같이 있으면 즐거워요.','여기 있으면 마음이 편해요. 조금 던져도 봐줄게요!','언제까지나 곁에 있을게요.'],
 HELLO=[['어서 오세요. 조금 어색하네요…'],['오늘도 와 줬네요!','안녕하세요! 또 만났네요.'],['기다리고 있었어요!','오늘은 뭐부터 할까요?'],['보고 싶었어요! 얼른 놀아요.','왔다! 제일 좋아하는 사람!'],['우리 오늘도 함께네요.','하루 중에 지금이 제일 좋아요!']];
let bondNew=0;const bondPt=r=>clamp(r.f??Math.min(150,r.d.length*10+((r.n|0)/20|0)),0,1000),lvOf=v=>BONDS.filter(q=>v>=q).length-1,bondLv=()=>lvOf(bondPt(rec()));
function hearts(n){if(RM.matches||!vis)return;for(let i=0;i<n;i++)setTimeout(()=>{const e=document.createElement('i');e.className='hrt';e.innerHTML=HEART;e.style.left=x+rnd(-.3,.3)*w+'px';e.style.top=y-h*rnd(.75,1.05)+'px';box.append(e);setTimeout(()=>e.remove(),1100);},i*110);}
function warm(n,k,cap){if(!st)return;const r=rec(),a=bondPt(r),d=today(),q=r.fd?.d===d?{...r.fd}:{d};if(k){n=Math.min(n,cap-(q[k]|0));if(n<=0)return;q[k]=(q[k]|0)+n;}const b=clamp(a+n,0,1000);r.f=b;r.fd=q;save(r);if(n>0)hearts(Math.min(4,Math.ceil(n/3)));if(lvOf(b)>lvOf(a))bondNew=lvOf(b);}
function bondUp(){const v=bondNew;bondNew=0;hearts(9);open('bond',`${X}<p class="hq">더 친해졌어요</p><p><b>이제 우리는 ‘${BOND[v]}’예요!</b></p><p>${PERK[v]}.</p><p>체력, 공격력, 방어력이 ${BST[v]-BST[v-1]}씩 올랐어요.</p><div class="ba"><small></small><button class="b p s" data-a="x">좋아요</button></div>`,{x:shut});}
const bondRow=()=>{const v=bondPt(rec()),l=lvOf(v),a=BONDS[l],b=BONDS[l+1];return `<div class="fr"><span>친밀도<button data-a="f" aria-label="친밀도 설명">?</button></span><em role="img" aria-label="5단계 중 ${l+1}단계">${BONDS.map((_,i)=>`<i${i<=l?' class="on"':''}>${HEART}</i>`).join('')}</em><b>${BOND[l]}</b>${b?`<u><u style="width:${Math.round((v-a)/(b-a)*100)}%"></u></u>`:''}</div>`;};
// ---- 이름 ----
const NAME=/^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]+( [가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]+)*$/,BADN=/시발|씨발|병신|개새|새끼|지랄|좆|보지|자지|섹스|느금|니애미|창녀|fuck|sex|bitch/i,named=(r=rec())=>r.nm?.v||'',petName=()=>named()||K[kind].n;
function rename(then){const d=$('#dlg');if(d.open)return;shut();d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">도우미 이름</h2><p class="mute">8글자까지 지을 수 있어요. 아레나에서는 다른 사람에게도 보여요.</p><label class="fld">이름<input id="pn" maxlength="8" autocomplete="off" spellcheck="false" required></label><p class="bad" id="pe1" role="alert"></p><div class="acts"><button class="b" type="button" id="px">취소</button><button class="b p">정하기</button></div></form>`;const i=$('#pn');i.value=named();d.showModal();i.select();$('#px').onclick=()=>d.close();
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.trim().replace(/\s+/g,' ');if(!v||v.length>8||!NAME.test(v)||BADN.test(v)){$('#pe1').textContent=BADN.test(v)?'다른 이름으로 지어 주세요.':'한글, 영어, 숫자로 8글자까지 지어 주세요.';return;}const r=rec(),first=!r.nm;r.nm={v,t:Date.now()};r.na=1;save(r);d.close();if(vis&&mode==='idle'){hearts(5);say(first?`${v}! 마음에 쏙 들어요!`:`이제부터 ${v}(이)라고 불러 주세요!`,3000);}then?.();};}
// ---- 스탯 ----
// 자동(단계마다 정해진 만큼), 타고난 것(계정마다 다르게 조금), 나눠 준 것(sp), 친밀도. 자랄수록 나눠 줄 포인트가 많아진다
const GAIN=[0,8,6,8,8,8],PTS=[0,3,5,8,11,14],BST=[0,1,3,6,10],SN=['체력','공격력','방어력'],PN=['성장','타고난 힘','나눠 준 힘','친밀도','승천'];
// 승천: 아레나에서 마스터가 되면 할 수 있다. u {v 횟수(6까지), t}, up 나눠 준 승천 스탯. 한 번마다 포인트를 받고 날개가 한 조각씩 돋는다
const UPS=6,UPP=10,ups=(r=rec())=>clamp(r.u?.v|0,0,UPS),setUps=v=>{const r=rec();if(ups(r)===v)return;r.u={v,t:Date.now()};save(r);wing();},cut3=(v,all)=>{v=(v||[]).map(q=>Math.max(0,q|0));return v.length!==3||v[0]+v[1]+v[2]>all?[0,0,0]:v;};
const LUCK=[0,1,1,2,2,3],MORE=[0,3,3,5,4,6];// 단계마다 타고난 힘: 처음 정한 폭 + 나중에 넓힌 폭 (넓힐 때 누구도 낮아지지 않게 따로 더한다)
// rl: 심술로 그 단계를 잃은 횟수. 잃을 때마다 그 단계의 타고난 힘이 새로 정해진다
const roll=(i,j,r)=>{const e=r.e|0,n=r.rl?.[i]|0;let q=2166136261;for(const c of `${H.uid()}|${i}|${j}${e?'|'+e:''}${n?'#'+n:''}`){q^=c.charCodeAt(0);q=Math.imul(q,16777619);}q^=q>>>13;q=Math.imul(q,1540483477);q^=q>>>15;q>>>=0;return q%(LUCK[i]+1)+(q>>>12)%(MORE[i]+1);};
// 심술로 작아진 동안에는 그 단계만큼만 센다. 나눠 준 포인트도 그 단계까지 쓸 수 있는 만큼만 남는다. 적어 둔 기록은 그대로라 다시 자라면 돌아온다. full: 작아진 것을 따지지 않는다
function stat(r=rec(),full=false){const lo=!full&&low(r),s=lo?r.s-1:r.s,b=lvOf(bondPt(r)),sum=g=>[0,1,2].map(j=>{let n=0;for(let i=1;i<=s;i++)n+=g(i,j);return n;}),all=sum(i=>PTS[i])[0];const u=ups(r),uall=u*UPP,v=[...cut3(r.sp?.v,all+(lo?PTS[r.s]:0))],uv=cut3(r.up?.v,uall);{const n=v[0]+v[1]+v[2];if(n>all)v.forEach((q,j)=>{v[j]=Math.floor(q*all/n);});}const P=[sum(i=>GAIN[i]),sum((i,j)=>roll(i,j,r)),v,[BST[b],BST[b],BST[b]],uv],left=all-v[0]-v[1]-v[2],uleft=uall-uv[0]-uv[1]-uv[2];return {s,b,u,P,all,left,v,uall,uleft,uv,lo,free:lo?0:left+uleft,sum:[0,1,2].map(j=>P.reduce((a,q)=>a+q[j],0))};}
function statView(e,on){let U=(t=>t.uall&&t.uleft&&!t.left?1:0)(stat());const of=t=>U?[t.uv,t.uleft,t.uall,'up']:[t.v,t.left,t.all,'sp'];e.innerHTML=`<div class="stp" role="group" aria-label="나눠 줄 포인트"><button type="button" data-q="0">스탯 포인트 <b></b></button><button type="button" data-q="1">승천 포인트 <b></b></button></div><div class="stl"><b></b><button type="button" data-z>다시 나누기</button></div>${SN.map((n,j)=>`<div class="str" data-j="${j}"><span>${n}</span><b class="n"></b><button type="button" data-d="-1" aria-label="${n} 빼기">−</button><button type="button" data-d="1" aria-label="${n} 더하기">+</button><div class="bar">${PN.map((_,q)=>`<i class="c${q}"></i>`).join('')}</div><small>${PN.map((_,q)=>`<i class="c${q}"></i>`).join('')}</small></div>`).join('')}<div class="stk">${PN.map((n,q)=>`<span><i class="c${q}"></i>${n}</span>`).join('')}</div>`;
 const show=()=>{const t=stat(),[v,left,all]=of(t),M=Math.max(60,...t.sum);e.querySelector('.stl b').innerHTML=t.lo?'작아져 있는 동안은 스탯도 줄어요. '+hungry(rec()):left?`남은 ${U?'승천 ':''}포인트 <em>${left}</em>`:'포인트를 모두 나눠 줬어요';e.querySelector('[data-z]').hidden=t.lo||left===all;{const P=e.querySelector('.stp');P.hidden=!t.uall;P.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===U);b.querySelector('b').textContent=i?t.uleft:t.left;});e.querySelector('.stk').lastElementChild.hidden=!t.uall;}e.querySelectorAll('.str').forEach((q,j)=>{q.querySelector('.n').textContent=t.sum[j];q.querySelectorAll('.bar i').forEach((b,k)=>{b.style.width=t.P[k][j]/M*100+'%';});q.querySelectorAll('small i').forEach((b,k)=>{b.textContent=(k?'+':'')+t.P[k][j];b.hidden=!t.P[k][j];});q.querySelector('[data-d="1"]').disabled=t.lo||!left;q.querySelector('[data-d="-1"]').disabled=t.lo||!v[j];});};
 const add=(j,d)=>{const r=rec();if(stat(r).lo)return false;const [v0,left,,k]=of(stat(r)),v=[...v0];if(d>0?!left:!v[j])return false;v[j]+=d;r[k]={v,t:Date.now()};save(r);show();on?.();return true;};let iv=0,held=false;const off=()=>{clearTimeout(iv);clearInterval(iv);};
 e.onpointerdown=v=>{const b=v.target.closest('[data-d]');if(!b||v.button)return;held=false;off();const j=+b.closest('.str').dataset.j,d=+b.dataset.d;iv=setTimeout(()=>{held=true;iv=setInterval(()=>{if(!e.isConnected||!add(j,d))off();},75);},380);};e.onpointerup=e.onpointercancel=e.onpointerleave=off;e.oncontextmenu=v=>v.preventDefault();
 e.onclick=v=>{const b=v.target.closest('[data-d]'),q=v.target.closest('[data-q]');if(q){U=+q.dataset.q;return show();}if(v.target.closest('[data-z]')){const r=rec();if(stat(r).lo)return show();r[U?'up':'sp']={v:[0,0,0],t:Date.now()};save(r);show();on?.();return;}if(!b)return;if(held){held=false;return;}add(+b.closest('.str').dataset.j,+b.dataset.d);};show();}
function stats(){open('stat',`${X}<h3>${esc(petName())} <span>스탯</span></h3><div class="stv"></div><div class="ba"><small></small>${GOBACK}</div>`,{x:shut,b:menu});statView(bub.querySelector('.stv'));place();}
// 띠링: 맑은 종소리 두 번. 화면을 한 번이라도 누른 뒤에만 난다
function chime(){let A=null;return {on(f,v=.045){try{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;A??=new (window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();[f,f*1.335].forEach((q,i)=>{const t=A.currentTime+.01+i*.085;for(const [m,k] of [[1,1],[2.76,.22]]){const o=A.createOscillator(),g=A.createGain();o.frequency.value=q*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*k,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.42/m**.5);o.connect(g).connect(A.destination);o.start(t);o.stop(t+.45);}});}catch{}},off(){const a=A;A=null;if(a)setTimeout(()=>a.close().catch(()=>{}),900);}};}
// 자란 뒤 한 번: 스탯창을 띄우고, 오르기 전 값에서 한 줄씩 올라가는 모습을 보여 준다
async function statUp(){const r=rec(),a=r.sv|0,b=r.s;r.sv=b;save(r);const t0=stat({...r,s:a}),t1=stat({...r,s:b}),M=Math.max(60,...t1.sum),n=t1.all-t0.all,cur=[0,1,2].map(j=>t0.P.map(p=>p[j]));
 open('stat',`${X}<h3>${esc(petName())} <span>${N[b]}</span></h3><div class="stv su">${SN.map((t,j)=>`<div class="str"><span>${t}</span><em></em><b class="n">${t0.sum[j]}</b><div class="bar">${PN.map((_,q)=>`<i class="c${q}" style="width:${cur[j][q]/M*100}%"></i>`).join('')}</div></div>`).join('')}<div class="stk"><span><i class="c0"></i>성장</span><span><i class="c1"></i>타고난 힘</span></div><p class="gp">나눠 줄 포인트 <b>+0</b></p></div><div class="ba"><small></small><button class="b s" data-a="x">나중에</button><button class="b p s" data-a="g">나눠 주기</button></div>`,{x:shut,g:stats});
 const e=bub.querySelector('.su'),L=[...e.querySelectorAll('.str')],gp=e.querySelector('.gp'),live=()=>e.isConnected&&!bub.hidden,C=chime(),wait=ms=>new Promise(r=>setTimeout(r,ms));
 const put=j=>{L[j].querySelector('.n').textContent=cur[j].reduce((p,q)=>p+q,0);L[j].querySelectorAll('.bar i').forEach((o,q)=>{o.style.width=cur[j][q]/M*100+'%';});},tag=(j,q,d)=>L[j].querySelector('em').insertAdjacentHTML('beforeend',`<i class="c${q}">+${d}</i>`);
 if(RM.matches){for(let j=0;j<3;j++)for(const q of [0,1]){const d=t1.P[q][j]-cur[j][q];cur[j][q]+=d;if(d)tag(j,q,d);put(j);}gp.classList.add('go');gp.lastElementChild.textContent='+'+n;return;}
 const FQ=[1047,1175,1319];await wait(650);
 for(let j=0;j<3;j++){for(const q of [0,1]){const d=t1.P[q][j]-cur[j][q];if(d<1)continue;if(!live())return C.off();L[j].classList.add('up');C.on(FQ[j]*(q?1.5:1));tag(j,q,d);const z=Math.min(55,440/d);for(let k=0;k<d;k++){cur[j][q]++;put(j);await wait(z);if(!live())return C.off();}await wait(q?260:170);}L[j].classList.remove('up');}
 if(!live())return C.off();gp.classList.add('go');C.on(1568);const z=Math.min(60,500/n);for(let k=1;k<=n;k++){gp.lastElementChild.textContent='+'+k;await wait(z);if(!live())break;}C.off();}
// 단계마다 풀리는 것. 다음 단계 것은 자물쇠와 함께 하나만 보여 준다
const PERK=['먹이주기와 옷장을 쓸 수 있어요','오라와 장식을 더 자주 찾아와요','가져간 것을 더 적은 먹이로 돌려줘요','한 번 더 던져도 참아 줘요','오라와 장식을 가장 자주 찾아와요'];
// 올리는 힌트. 오늘 아직 덜 한 일을 먼저 권한다
function bondHint(){const r=rec(),q=r.fd?.d===today()?r.fd:{},L=[];if((q.e|0)<40)L.push('먹이를 많이 먹여 줄수록 더 좋아져요!','배부르게 먹은 날은 더 친해진 기분이에요.');if((q.t|0)<8)L.push('톡톡 눌러 주면 기분이 좋아요.');if(!L.length)L.push('오늘은 실컷 놀았어요. 내일 또 와 주면 더 친해질 거예요!');L.push('매일 얼굴을 보여 주면 금방 친해질 것 같아요.','너무 자주 던지면 조금 서운해요…','제가 심술부려도 다정하게 대답해 주면 풀려요.');return pickOne(L);}
function bondInfo(){const l=bondLv();open('fond',`${X}<h3>친밀도 <span>${BOND[l]}</span></h3><ul class="pk">${PERK.map((t,i)=>i<=l?`<li><i>${HEART}</i><div><b>${BOND[i]}</b>${t}</div></li>`:i===l+1?`<li class="no"><i>${HEART}</i><div><b>${BOND[i]}</b>더 친해지면 열려요</div></li>`:'').join('')}</ul>${l<4?`<p class="mu">${bondHint()}</p>`:''}<div class="ba"><small></small>${GOBACK}</div>`,{x:shut,b:menu});}
// 자라는 조건. 화면에 그대로 알려 주지 않고, 아래 혼잣말로만 슬쩍 비춘다(사용자 결정)
// 먹이주기 점수도 함께 본다: [쌓인 점수, 한 판 최고 점수]
const FED=[[0,0],[50,0],[200,40],[500,70],[1000,100]],fed=(r,i)=>(r.n|0)>=FED[i][0]&&(r.h|0)>=FED[i][1];
const did=r=>[H.on()&&Date.now()>=(r.hz||0),H.filled(),H.tabs().every(t=>r.t.includes(t.k)),H.fought(),r.d.length>=DAYS],goal=r=>did(r).map((v,i)=>v&&fed(r,i));
// 다음 단계까지 하나만 남았으면 그것이 무엇인지 돌려준다(m 할 일, n 모은 먹이, h 한 판). 숫자는 화면에 내지 않는다
function lastOne(r=rec()){if(low()||st!==r.s||st>4)return'';const L=[];if(!did(r)[st])L.push('m');if((r.n|0)<FED[st][0])L.push('n');if((r.h|0)<FED[st][1])L.push('h');return L.length===1?L[0]:'';}
function hint(){const r=rec(),k=lastOne(r);if(!k)return menu();const near=k==='n'?(r.n|0)/FED[st][0]:k==='h'?(r.h|0)/FED[st][1]:0;let t='',b='',go='';
 if(k==='n'){t=near>.75?'먹이를 아주 조금만 더 먹으면 돼요! 거의 다 왔어요.':near>.4?'먹이주기를 이어서 해 주세요. 벌써 절반쯤은 채운 것 같아요.':'먹이주기를 여러 번 해 주세요. 먹은 만큼 차곡차곡 쌓여요.';b='먹이주기';}
 else if(k==='h'){t=(near>.75?'한 판 기록을 아주 조금만 더 올려 주세요!':near>.4?'한 판에 더 많이 먹어 보고 싶어요. 지금 최고 기록보다 더요!':'여러 판보다 한 판이 중요해요. 한 번에 배부르게 먹여 주세요.')+' 제가 말한 속성만 골라 받으면 점수가 쑥쑥 올라요.';b='먹이주기';}
 else if(st===0&&r.hz>Date.now())t='톡톡 두드려 주면 더 빨리 깨어날 수 있어요. 가만히 기다려 줘도 돼요!';
  else if(st===0)t='로그인하고 이름을 알려 주면 깨어날 수 있어요. 옆에서 기다릴게요!';
 else if(st===1){t='동굴이 비어 있어요. 용·장비 입력에 가진 것을 넣어 주면 힘이 날 것 같아요.';go='box/inv';}
 else if(st===2){const q=H.tabs().find(q=>!r.t.includes(q.k));if(q){t=`아직 못 가 본 화면이 있어요. ‘${q.n}’에 데려가 주세요!`;go=q.p;}}
 else if(st===3){t='싸우는 모습을 보고 싶어요. 잠식된 요르문간드의 전투 시뮬레이션을 한 번 돌려 주세요!';go='jorm/battle';}
 else t='하루에 몰아서 말고, 날을 바꿔 가며 또 찾아와 주세요. 오늘 온 것도 잘 세어 뒀어요!';
 if(go===page)go='';if(go)b='같이 가기';
 open('hint',`${X}<p class="hq">다음 모습까지 딱 하나 남았어요</p><p><b>${esc(t)}</b></p><div class="ba"><small></small>${b?`<button class="b p s" data-a="g">${b}</button>`:'<button class="b p s" data-a="x">알겠어요</button>'}</div>`,{x:shut,g:()=>{shut();if(go)location.hash=go;else game();}});}
// 아직 못 채운 조건을 가끔 혼잣말로 흘린다. 숫자나 정확한 조건은 말하지 않는다(사용자 결정)
const WISH=[['누가 이름을 알려 주면 깨어날 수 있을 것 같은데…','밖은 어떤 곳일까? 같이 지낼 친구가 있으면 좋겠다…'],['동굴이 텅 비어서 허전해요…','동굴에 반짝이는 게 생기면 클 수 있을 것 같은데…','어떤 장비를 가지고 있는지 궁금해요!'],['아직 못 가 본 곳이 있는 것 같은데…','여기저기 구경하면 쑥쑥 클 것 같아요!','저 메뉴에는 뭐가 있을까요?'],['전투를 해 보고 싶은데…','싸우는 걸 한 번 보면 용감해질 것 같아요!','잠식된 요르문간드는 얼마나 셀까요?'],['좀 더 자주 보고 싶어요.','자주 보면 클 수 있을 것 같은데…','내일도 와 줄 거죠?']],
 SNACK=['먹이를 좀 더 먹으면 클 수 있을 것 같은데…','꼬르륵… 배가 고파요.','먹이 생각이 자꾸 나요…'],FEAST=['먹이를 한 번에 배부르게 먹어 보고 싶어요!','한 판에 잔뜩 먹으면 힘이 날 것 같은데…'];
let wishAt=Date.now()+4e4,wishWas='';
function wish(r){if(low(r)&&st)return hungry(r);if(low(r)||st!==r.s||st>4)return'';const L=[];if(!did(r)[st])L.push(!st&&r.hz>Date.now()?['누가 톡톡 두드려 주면 금방 깨어날 것 같은데…','이번엔 어떤 모습으로 깨어날까…']:WISH[st]);if((r.n|0)<FED[st][0])L.push(SNACK);else if((r.h|0)<FED[st][1])L.push(FEAST);if(!L.length)return'';const A=pickOne(L).filter(t=>t!==wishWas);return wishWas=pickOne(A);}
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;};

// ---- 그리기와 움직임 ----
const W=()=>innerWidth,small=()=>W()<=860;
// 홈에서는 마음껏 돌아다니고, 다른 화면에서는 내용을 가리지 않게 작아져서 오른쪽 아래 구석에만 있는다
const wide=()=>!page||page==='home'||mode==='game'||mode==='grow';
const ground=()=>{const m=$('#main');if(small()&&m){const t=m.getBoundingClientRect().top;if(t>innerHeight/2&&t<innerHeight)return t-1;}return innerHeight-6;},low2=()=>small()&&!wide(),floor=()=>ground()+(low2()?Math.round(h*.42):0);
const left=()=>small()?w/2+6:($('#app').classList.contains('land')?0:$('#side').getBoundingClientRect().right)+w/2+10,right=()=>W()-w/2-(small()?8:wide()?26:12),corner=()=>right();
function size(){const s=S[st],b=s.a||[s.w,s.h];h=Math.round(wide()?s.H*(small()?.8:1):Math.min(s.H*.62,small()?58:80));w=Math.round(h*b[0]/b[1]);pic.style.width=w+'px';pic.style.height=h+'px';pic.style.left=-w/2+'px';pic.style.top=-h+'px';shade.style.width=w*.8+'px';shade.style.marginLeft=-w*.4+'px';box.classList.toggle('low',low2());fit();wing();}
const sharp=k=>fit(k);
function dress(i,k){if(k&&K[k]){kind=k;S=K[k].S;}st=i;pet.dataset.k=kind;pic._k='';put(pic,kind,i);pet.dataset.s=i;pic.setAttribute('aria-label',`도우미 ${K[kind].n} (${N[i]}). 누르면 도움말이 나와요`);size();}
function draw(){pet.style.transform=`translate(${x}px,${y}px)`;spin.style.transform=`rotate(${rot}deg) scale(${sc*(1+sq)},${sc*(1-sq)})`;face.style.transform=`scaleX(${(dir>0?-1:1)*(backward()?-1:1)*rl})`;if(carryEl){const m=S[st].m||[.3,.4];carryEl.style.transform=`translate(${(dir>0?1:-1)*m[0]*w}px,${-m[1]*h}px) rotate(${rot*.5}deg)`;}const f=floor(),k=clamp(1-(f-y)/260,.25,1);shade.style.transform=`translate(${x}px,${f}px) scale(${k})`;shade.style.opacity=y>f+4||sc>1.3?0:k*.9;tuckAt();if(!bub.hidden)place();}
function loop(t){raf=0;const dt=Math.min(.08,(t-prev)/1000);prev=t;const j=job;if(!j)return;const end=j.f(dt);if(end&&job===j)job=null;draw();if(end)j.r();if(job&&!raf)raf=requestAnimationFrame(loop);}
const run=f=>new Promise(r=>{job={f,r};if(!raf){prev=performance.now();raf=requestAnimationFrame(loop);}});
const nap=ms=>{const a=act;return new Promise(r=>setTimeout(()=>{if(a===act)r();},ms));};
let homing=false;
function stop(){if(box.classList.contains('boo'))sharp(1);act++;job=null;sc=1;flapV=0;rl=1;atk=false;homing=false;box.classList.remove('boo','gr');spin.classList.remove('fl','gl','up','wk','pl','pnx','pny');stars(false);perch=null;sq=0;}
const tw=(ms,f)=>{let t=0;return run(dt=>{t=Math.min(1,t+dt*1000/ms);f(t);return t>=1;});};
const upright=async()=>{const a=rot,b=Math.round(rot/360)*360;if(Math.abs(a-b)>1)await tw(260,t=>{rot=a+(b-a)*ease(t);});rot=0;draw();};
const squash=()=>tw(260,t=>{sq=Math.sin(t*Math.PI*2)*.13*(1-t);});
async function walk(tx){tx=clamp(tx,left(),right());const d=Math.sign(tx-x)||1,egg=!st,s=S[st];if(RM.matches){x=tx;y=floor();return draw();}if(Math.abs(tx-x)<6)return;dir=d;let p=0;spin.classList.add('wk');
 await run(dt=>{const m=Math.min(s.v*dt,Math.abs(tx-x));x+=m*d;p+=dt*(st===4?9:11);const f=floor();if(egg){rot+=m*d/(h*.44)*57.3;y=f;}else{y=f-Math.abs(Math.sin(p))*h*(st===4?kind==='w'?.2:.08:.035);rot=Math.sin(p)*(st===4?5:1.6);}return Math.abs(tx-x)<1;});
 spin.classList.remove('wk');y=floor();if(!egg)rot=0;await upright();}
async function fly(tx,ty,ms){const x0=x,y0=y,d=Math.hypot(tx-x,ty-y),T=ms||clamp(d*2.6,650,2000),cx=(x0+tx)/2,cy=Math.min(y0,ty)-clamp(d*.3,50,170);if(RM.matches){x=tx;y=ty;return draw();}if(Math.abs(tx-x)>8)dir=Math.sign(tx-x);spin.classList.add('fl');const r0=rot;
 await tw(T,t=>{const e=ease(t),q=1-e;x=q*q*x0+2*q*e*cx+e*e*tx;y=q*q*y0+2*q*e*cy+e*e*ty;rot=r0*(1-t)+Math.sin(t*Math.PI)*dir*9;});rot=0;spin.classList.remove('fl');}
// 떨어지기. out이면 벽이 없어서 화면 밖까지 날아간다(2는 약하게 던져져 옆으로만 나간다). 끝나면 밖으로 나갔는지 알려 준다
async function drop(vx,vy,out){let gone=false,turn=out?vx*.45:vx*.2,n=0;const G=out===true?1300:2300,R=!st;if(RM.matches&&out!==true){y=floor();return false;}
 await run(dt=>{vy+=G*dt;x+=vx*dt;y+=vy*dt;rot+=(R?vx*1.1:turn)*dt;const f=floor();if(y>f&&vy>0){y=f;n++;if(vy<170||n>5){vy=0;}else vy*=-(R?.5:.36);vx*=.68;turn*=.4;sq=.12;}sq*=.86;
  if(out){if(x<-w*.6||x>W()+w*.6||out===true&&y<-h*3)return gone=true;}else if(x<w/2){x=w/2;vx=Math.abs(vx)*.5;}else if(x>W()-w/2){x=W()-w/2;vx=-Math.abs(vx)*.5;}
  return y>=f&&vy===0&&Math.abs(vx)<60||(y>=f&&vy===0&&(vx*=.9,false));});sq=0;if(!gone)await upright();return gone;}

// 터벅터벅: 살살 던져져 화면 밖에 떨어지면 고개를 숙이고 느릿느릿 제자리로 돌아온다
async function plod(tx){tx=clamp(tx,left(),right());const d=Math.sign(tx-x)||1,W0=Math.abs(tx-x);if(W0<24)return;if(RM.matches){x=tx;y=floor();return draw();}if(!st)return walk(tx);dir=d;const v=clamp(W0/3.4,46,S[st].v*.62);let p=0;spin.classList.add('pl');
 await run(dt=>{const push=.55+.45*Math.abs(Math.sin(p)),m=Math.min(v*push*1.25*dt,Math.abs(tx-x));x+=m*d;p+=dt*6.6;const k=Math.sin(p);y=floor()-Math.abs(k)*h*.035;rot=d*4+k*4.5;sq=Math.abs(k)<.25?.035:0;return Math.abs(tx-x)<1;});sq=0;spin.classList.remove('pl');y=floor();await upright();}
// 어지러움: 머리 위로 별이 돌고 비틀거린다. n은 어지러운 정도(0~1)
function stars(on){if(!halo)return;halo.hidden=!on;box.classList.toggle('dz',on);if(on){halo.style.setProperty('--x',(S[st].hx||0)*w*(dir>0?-1:1)+'px');halo.style.setProperty('--y',-h*1.02+'px');halo.style.setProperty('--r',clamp(w*.3,24,44)+'px');}if(RM.matches)paint(0);}
async function dizzy(n=1){mode='dizzy';rot=0;y=floor();stars(true);draw();if(bub.hidden&&!guide)say(pickOne(st?LINE.dizzy:LINE.egg),2300);const x0=x,T=1.7+n*1.5;if(RM.matches){await nap(1800);}else{let t=0;const a=rnd(0,6);await run(dt=>{t+=dt;const q=Math.min(1,t*4)*clamp((T-t)*1.6,0,1);rot=Math.sin(t*4.6+a)*13*q;x=clamp(x0+Math.sin(t*2.3+a)*w*.16*q,w/2,W()-w/2);sq=Math.sin(t*9.2)*.03*q;return t>=T;});sq=0;}
 // 몸을 부르르 털어 정신을 차린다. 별과 눈은 털기가 끝날 때까지 남고, 끝나는 순간 다시 누를 수 있다
 await upright();if(!RM.matches){let k=0;await run(dt=>{k+=dt;rot=Math.sin(k*34)*7*(1-k/.5);return k>=.5;});rot=0;}stars(false);mode='busy';homing=true;draw();}
function bump(a,b){const e=document.createElement('i');e.className='bump';e.style.cssText=`left:${clamp(a,20,W()-20)}px;top:${clamp(b,20,innerHeight-20)}px`;e.innerHTML='<b></b><b></b><b></b><b></b><b></b>';box.append(e);setTimeout(()=>e.remove(),500);}
// 화면을 흔들면 벽에 우당탕 부딪히다가 떨어져서 어지러워한다
async function tumble(ax=0){if(!vis||!['idle','busy'].includes(mode)||RM.matches)return;if(guide||bub.dataset.k==='menu'&&!bub.hidden)shut();stop();mode='tumble';bub.hidden=true;spin.classList.add('up');box.classList.add('tb');stars(true);let vx=(ax?Math.sign(ax):Math.random()<.5?-1:1)*rnd(1000,1350),vy=-rnd(900,1200),t=0,spinV=vx*.5,c=0;
 await run(dt=>{t+=dt;if(jolt){vx=(Math.sign(vx)||1)*Math.max(Math.abs(vx),980);vy=vy<0?Math.min(vy,-700):Math.max(vy,700);jolt=0;if(t<4)t=Math.min(t,.9);}
  const calm=t>1.9;vy+=(calm?2300:700)*dt;x+=vx*dt;y+=vy*dt;rot+=spinV*dt;sq*=.86;const F=floor(),hit=(a,b)=>{sq=.24;spinV=-spinV*.8+rnd(-260,260);c++;bump(a,b);if(c===1||c%4===0)thud(pickOne(LINE.thud),a,b);};
  if(x<w*.42&&vx<0){x=w*.42;vx=-vx*(calm?.4:.94);hit(6,y-h/2);}else if(x>W()-w*.42&&vx>0){x=W()-w*.42;vx=-vx*(calm?.4:.94);hit(W()-6,y-h/2);}
  if(y-h<0&&vy<0){y=h;vy=-vy*.9;hit(x,6);}else if(y>F&&vy>0){y=F;if(calm){if(vy<260){vy=0;vx*=.7;}else{vy*=-.34;hit(x,F);}vx*=.6;spinV*=.5;}else{vy=-Math.max(760,vy*.92);hit(x,F);}}
  return calm&&y>=F&&vy===0&&Math.abs(vx)<40;});
 spin.classList.remove('up');box.classList.remove('tb');sq=0;y=floor();x=clamp(x,left(),right());await upright();await dizzy(1);await plod(corner());rest();}
function thud(t,a,b){const e=document.createElement('div');e.className='thud';e.textContent=t;e.style.left=clamp(a,54,W()-54)+'px';e.style.top=clamp(b-18,24,innerHeight-90)+'px';e.style.setProperty('--q',rnd(-14,14)+'deg');box.append(e);setTimeout(()=>e.remove(),620);}
// 휴대폰 흔들기와 창 흔들기 알아채기. 방향이 짧은 사이에 여러 번 바뀌어야 흔든 것으로 본다
let jolt=0,shakes=[],shSign=0,mot=false,winAt=[screenX,screenY];
function shook(v,ax){const g=Math.sign(v),n=performance.now();if(!g||g===shSign)return;shSign=g;shakes.push(n);shakes=shakes.filter(t=>n-t<1100);if(shakes.length>=4){if(mode==='tumble')jolt=1;else if(mode==='idle'||mode==='busy'){shakes=[];tumble(ax);}}}
function motion(e){const a=e.acceleration&&e.acceleration.x!=null?e.acceleration:null,g=e.accelerationIncludingGravity;let vx,vy;if(a){vx=a.x;vy=a.y;}else if(g&&g.x!=null){grav.x+=(g.x-grav.x)*.12;grav.y+=(g.y-grav.y)*.12;vx=g.x-grav.x;vy=g.y-grav.y;}else return;const v=Math.abs(vx)>Math.abs(vy)?vx:vy;if(Math.abs(v)>11)shook(v,-vx);}
const grav={x:0,y:0},askMotion=()=>/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1&&typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'&&!mot;
const motionOn=()=>{if(mot||typeof DeviceMotionEvent==='undefined')return;mot=true;addEventListener('devicemotion',motion);};

// 들어오기: 알은 위에서 떨어지고, 날개가 있으면 날아오고, 없으면 뛰어 들어온다
async function enter(){stop();mode='busy';vis=true;live();box.classList.add('on');sc=1;rot=0;size();if(RM.matches){x=corner();y=floor();draw();}
 else if(!st){x=clamp(W()*.62,left(),right());y=-20;await drop(rnd(40,110),120);await nap(250);await walk(corner());}
 else if(S[st].fly){x=-w;y=innerHeight*.28;dir=1;await fly(corner(),floor(),1700);await squash();}
 else{x=W()+w;y=floor();dir=-1;spin.classList.add('wk');await run(dt=>{x-=S[st].v*1.6*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.16;return x<=corner();});spin.classList.remove('wk');y=floor();await squash();}
 rest();}
function rest(){mode='idle';homing=false;rl=1;flapV=0;stars(false);spin.classList.remove('wk','fl','gl','pl');rot=0;sc=1;size();y=floor();draw();nextMove=Date.now()+rnd(12e3,26e3);}
// 숨기기: 도우미 머리 옆의 단추를 누르면 오른쪽 가장자리의 작은 손잡이만 남는다. 손잡이를 누르면 다시 나온다
const TUCK='dv-pet-tuck',gone=()=>!!(localStorage.getItem(OFF)||localStorage.getItem(TUCK));let tuckB,tuckT;
function tuckAt(){if(!tuckB)return;const on=mode==='idle'&&bub.hidden&&!box.classList.contains('duck');if(tuckB.hidden===on)tuckB.hidden=!on;if(on)tuckB.style.transform=`translate(${clamp(x-w/2-22,4,W()-44)}px,${Math.round(low2()?Math.min(y-h-4,ground()-37):y-h-12)}px)`;}
function tuckShow(){const on=!!page&&!localStorage.getItem(OFF)&&!!localStorage.getItem(TUCK);if(tuckT.hidden===on)tuckT.hidden=!on;if(on)tuckT.style.top=ground()-62+'px';}
function tuck(v){if(v){localStorage.setItem(TUCK,'1');hide();H.toast('도우미를 숨겼어요. 오른쪽 아래 손잡이를 누르면 다시 나와요');}else{localStorage.removeItem(TUCK);sync();}tuckShow();}
function hide(){if(!vis)return;quitGame?.();twinOff();undo();stop();vis=false;mode='off';shut();box.classList.remove('on');}

// ---- 끌기, 던지기, 누르기 ----
// 안내 중에는 잡히지 않는다. 손에서 먼 쪽으로 휙 피했다가 바로 제자리로 돌아와 안내를 이어 간다
let dodging=null;
function dodge(px){dragged=1;if(RM.matches||dodging&&dodging.playState==='running')return;let s=px>x?-1:1;const L=w*1.25;if(x+s*L<w*.45||x+s*L>W()-w*.45)s=-s;const m=clamp(x+s*L,w*.45,W()-w*.45)-x,up=-Math.min(h*.45,Math.max(0,y-h));
 dodging=pet.animate([{transform:'none',easing:'cubic-bezier(.15,.8,.3,1)'},{transform:`translate(${m}px,${up}px) rotate(${s*16}deg)`,offset:.32},{transform:`translate(${m}px,${up}px) rotate(${s*6}deg)`,offset:.6,easing:'ease-in-out'},{transform:'none'}],{duration:720,composite:'add'});}
function hands(){let g=null,P=[],rev=[],sg=0,sg2=0,woozy=0;
 pic.addEventListener('pointerdown',e=>{if(e.button||['boo','grow','tumble','game','sulk'].includes(mode))return;if(mode==='teach'&&bub.hidden){g=null;return dodge(e.clientX);}rev=[];sg=sg2=woozy=0;pic.setPointerCapture(e.pointerId);g={id:e.pointerId,x:e.clientX,y:e.clientY,ox:x-e.clientX,oy:y-e.clientY,on:false};P=[[e.clientX,e.clientY,e.timeStamp]];});
 pic.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(!g.on){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return;if(mode==='teach'){g=null;return dodge(e.clientX);}g.on=true;stop();mode='held';unmark();if(guide&&bub.hidden)guide=null;spin.classList.add('up');}
  P.push([e.clientX,e.clientY,e.timeStamp]);P=P.filter(p=>e.timeStamp-p[2]<110);const v=e.clientX-(P[0]?.[0]??e.clientX);x=e.clientX+g.ox;y=e.clientY+g.oy;rot=clamp(rot*.8+v*.12,-32,32);if(Math.abs(v)>14)dir=Math.sign(v);
  // 꽉 잡고 마구 흔들면 어지러워진다
  {const n=e.timeStamp,vy=e.clientY-(P[0]?.[1]??e.clientY),a=Math.abs(v)>26?Math.sign(v):0,b=Math.abs(vy)>26?Math.sign(vy):0;if(a&&a!==sg){if(sg)rev.push(n);sg=a;}if(b&&b!==sg2){if(sg2)rev.push(n);sg2=b;}rev=rev.filter(t=>n-t<1300);if(rev.length>=5&&!woozy||rev.length>=9&&woozy<1){woozy=rev.length>=9?1:.5;stars(true);}}draw();});
 const up=async e=>{const n0=temper[temper.length-1];await let0(e);if(mode!=='idle')return;if(temper.length>=patience()&&temper[temper.length-1]!==n0)sulk();else if(temper.length===patience()-1&&temper[temper.length-1]!==n0&&!RM.matches&&(bub.hidden||bub.dataset.k==='say'))say(pickOne(LINE.warn),3600);};const let0=async e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.on)return;const wz=woozy;woozy=0;stop();mode='busy';const a=P[0],dt=a?(e.timeStamp-a[2])/1000:0,fast=dt>.012&&e.type==='pointerup'&&!RM.matches&&e.timeStamp-P[P.length-1][2]<90,vx=fast?(e.clientX-a[0])/dt:0,vy=fast?(e.clientY-a[1])/dt:0,sp=Math.hypot(vx,vy);
   // 화면 밖으로 나갔을 때만 던진 것으로 친다. 화면 안에 떨어지면 내려놓은 것과 같다
   const out=soft=>{if(sp>500){const n=Date.now();temper=temper.filter(t=>n-t<7e4);temper.push(n);if(temper.length>=patience()-1)warm(-2);}return away(soft);};
  if(wz){mode='dizzy';stars(true);await drop(clamp(vx*.25,-260,260),clamp(vy*.2,-160,160));await dizzy(wz);if(Math.abs(x-corner())>w*.8)await plod(corner());return rest();}
  if(sp>850){if(shown1&&!bub.hidden)owe(shown1.k,shown1.how);shut();const k=Math.min(1,2600/sp)*1.15;const hard=sp>HARD;if(await drop(vx*k,vy*k,hard||2))return out(!hard);}
  else if(S[st].fly&&floor()-y>Math.max(130,h)&&!RM.matches&&Math.random()<(sp<90?.75:.5)){await glide(vx);rest();return;}
  else if(S[st].fly&&floor()-y>150&&sp<90){spin.classList.add('fl');const y0=y;await tw(clamp((floor()-y0)*2.4,400,1100),t=>{y=y0+(floor()-y0)*ease(t);x+=Math.sin(t*9)*.7;rot*=.9;});spin.classList.remove('fl');await squash();}
  else if(await drop(clamp(vx*.4,-300,300),clamp(vy*.3,-200,200),2))return out(true);
  {if(x<w*.4||x>W()-w*.4){await nap(420);if(bub.hidden&&Math.random()<.5)say(pickOne(st?LINE.plod:LINE.egg),1700);homing=true;await plod(corner());return rest();}}
  rest();if(sp>=90&&bub.hidden&&!RM.matches&&temper.length<patience()-1&&Math.random()<.35){await flip();return;}if(bub.hidden&&Math.random()<.35)say(pickOne(st?LINE.drop:LINE.egg));};
 pic.addEventListener('pointerup',up);pic.addEventListener('pointercancel',up);
 let moved=0;pic.addEventListener('pointerdown',e=>{moved=0;});pic.addEventListener('pointermove',()=>{if(g&&g.on)moved=dragged=1;});document.addEventListener('pointerdown',()=>{dragged=0;},true);
 pic.addEventListener('click',()=>{if(moved){moved=0;return;}knock();if(['boo','grow','away','tumble','game','dizzy','sulk'].includes(mode)||atk)return;if(mode==='teach')return;if(owed)return pay();const op=!bub.hidden&&bub.dataset.k==='menu',go=mode==='idle'||homing;if(op)shut();else menu();if(go)poke(op);if(st){warm(1,'t',8);}});}
// 던지는 세기가 이 값(1초에 움직인 px)을 넘으면 멀리 날아가고, 넘지 않으면 화면 밖에 떨어져도 걸어서 돌아온다
const HARD=1900,FIND=.03;
async function away(soft){const got=!owed&&!soft&&st&&Math.random()<FIND+.01*bondLv()?newLoot():null;mode='away';if(soft){const s=x<W()/2?-1:1;await nap(700);mode='busy';homing=true;sc=1;rot=0;x=s<0?-w*.6:W()+w*.6;y=floor();draw();if(bub.hidden)setTimeout(()=>{if(mode==='busy'&&bub.hidden)say(pickOne(st?LINE.plod:LINE.egg),1900);},900);await plod(corner());return rest();}throws++;await nap(1300);const L=throws%3===0?LINE.mad:LINE.back;if(!st){await enter();}else{const s=x<W()/2?1:-1;mode='busy';sc=1;rot=0;if(got)owe(got,'날아갔다가 이걸 물고 왔어요!');if(S[st].fly){x=s>0?W()+w:-w;y=rnd(.1,.35)*innerHeight;await fly(corner(),floor(),1500);await squash();}else{x=s>0?W()+w:-w;y=floor();if(x<0)await inFrom(left()+40);await walk(corner());}rest();}if(owed)return pay();if(bub.hidden&&!RM.matches&&temper.length<patience()-1&&Math.random()<.3)return pickOne([boo,peek,flip])();if(bub.hidden)say(st?pickOne(L):'데구루루… 돌아왔어요!',3200);}
const inFrom=tx=>(spin.classList.add('wk'),run(dt=>{dir=1;x+=S[st].v*1.8*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.16;return x>=tx;}));
async function hello(){if(mode!=='idle'||RM.matches)return;stop();mode='busy';const y0=floor();await tw(420,t=>{y=y0-Math.sin(t*Math.PI)*h*.22;});await squash();rest();}

// 공격: 뒤로 몸을 당겼다가 앞으로 확 내지른다
async function attack(){if(RM.matches)return;stop();mode='busy';if(x>W()*.66)dir=-1;else if(x<W()*.34)dir=1;const d=dir,x0=clamp(x,w/2,W()-w/2),q=w*.1;y=floor();
 await tw(210,t=>{const e=ease(t);x=x0-d*q*e;rot=-d*8*e;sq=.08*e;});atk=true;slash(x0+d*w*.62,y-h*.48,d);
 await tw(100,t=>{x=x0-d*q+d*q*3.1*t;rot=d*(-8+13*t);sq=.08-.13*t;});await tw(360,t=>{x=x0+d*q*2.1+Math.sin(t*40)*2*(1-t);rot=d*5*(1-t*.4);sq=-.05*(1-t);});atk=false;
 await tw(260,t=>{const e=ease(t);x=x0+d*q*2.1*(1-e);rot=d*3*(1-e);});sq=0;rot=0;x=x0;rest();}
function slash(a,b,d){const e=document.createElement('i');e.className='slash';e.style.cssText=`left:${a}px;top:${b}px;--d:${d};--z:${h/130}`;e.innerHTML='<svg viewBox="0 0 120 120"><path d="M20 8Q86 40 74 112Q66 58 20 8z"/><path d="M48 2Q112 38 100 104Q92 48 48 2z"/><path d="M2 26Q56 52 48 116Q38 68 2 26z"/></svg>';box.append(e);setTimeout(()=>e.remove(),420);}
// 활공: 다리를 접고 날개를 편 채 미끄러지듯 내려온다. 방향, 기울기, 날갯짓, 도는 때는 매번 다르다
async function glide(v0){const V=rnd(190,310)*(small()?.68:1),sink=clamp((floor()-y)/rnd(2.8,4.2),70,240);let g=Math.abs(v0)>60?Math.sign(v0):x<W()*.3?1:x>W()*.7?-1:Math.random()<.5?1:-1,vx=clamp(v0*.5,-V,V),vy=150,t=0,fp=-1,next=rnd(.45,1.3),turn=Math.random()<.5?rnd(.8,1.9):1e9,low=false,U=null;const edge=w*.45+V*.3;dir=g;spin.classList.add('gl');
 await run(dt=>{t+=dt;const F=floor(),up=F-y;// 방향 전환: 몸을 세워 속도를 줄이고, 크게 날갯짓하며 재빨리 돌아 새 방향으로 숙이며 나간다. 몸은 돌아서는 순간에만 살짝 좁아진다
   if(!U&&!low&&(t>turn||x<edge&&g<0||x>W()-edge&&g>0)){U={d:g,k:0,r:rot,v:vx};turn=Math.random()<.35?t+rnd(2.6,4):1e9;fp=-1;}
   if(U){U.k=Math.min(1,U.k+dt/1.05);const k=U.k,q=Math.PI*k,c=clamp((k-.4)/.2,0,1),n=c<.5?c*2:2-c*2;vx=(k<.5?U.v:-U.d*V*.95)*Math.abs(Math.cos(q))**.8;x=clamp(x+vx*dt,w*.4,W()-w*.4);y=Math.max(h*.55,y+(40*(1-k)-150*Math.sin(q)**2+60*k)*dt);
    dir=k<.5?U.d:-U.d;const a=k<.5?-U.d*20*Math.sin(Math.min(1,k/.5)*Math.PI):-U.d*13*Math.sin((k-.5)/.5*Math.PI*.75);rot+=(a-rot)*Math.min(1,dt*13);rl=1-.3*n*n*(3-2*n);
    flapV+=((k>.12&&k<.86?.5-.5*Math.cos((k-.12)/.74*Math.PI*4):0)-flapV)*Math.min(1,dt*22);if(k>=1){g=-U.d;vy=60;U=null;rl=1;next=t+rnd(.8,1.8);}return y>=F;}
   if(fp<0)flapV*=Math.pow(.002,dt);
  if(!low&&up<h*.62){low=true;flapV=0;spin.classList.remove('gl');spin.classList.add('fl');}
  vx+=(g*V*(low?.6:1)-vx)*Math.min(1,dt*1.8);
  if(!low){if(fp<0&&t>next)fp=0;if(fp>=0){fp+=dt/.52;flapV=Math.sin(Math.min(1,fp)*Math.PI)**2;if(fp>.15&&fp<.6)vy-=sink*3.4*dt;if(fp>=1){fp=-1;flapV=0;next=t+(Math.random()<.35?.05:rnd(1.1,2.5));}}}
  vy+=((low?Math.min(95,sink):sink+Math.sin(t*1.9)*sink*.2)-vy)*Math.min(1,dt*2.4);x=clamp(x+vx*dt,w*.4,W()-w*.4);y+=vy*dt;
  const p=low?-11:clamp((vy/sink-1)*22+4,-13,17);rot+=(dir*p-rot)*Math.min(1,dt*4.5);return y>=F;});
 rl=1;spin.classList.remove('gl','fl');y=floor();const d=dir,x0=x,r0=rot;spin.classList.add('wk');await tw(300,t=>{const e=1-(1-t)**2;x=clamp(x0+d*w*.24*e,w*.4,W()-w*.4);rot=r0*(1-e);sq=Math.sin(t*Math.PI)*.06;});spin.classList.remove('wk');sq=0;rot=0;await squash();}

// ---- 나머지 알 ----
// 로그인 전에는 알이 두 개다. 하나가 깨어나면 남은 알을 화면 밖으로 던진다
const T={on:false,x:0,y:0,vx:0,vy:0,rot:0,held:false,out:0,raf:0,k:'d',fr:0};let tw2;
const twinAt=()=>clamp(x+(x>W()/2?-1:1)*w*1.25,w/2+4,W()-w/2-4);
function twinDraw(){tw2.style.transform=`translate(${T.x}px,${T.y}px) rotate(${T.rot}deg)`;}
function twinOn(){if(T.on||st)return;Object.assign(T,{on:true,k:kind==='w'?'d':'w',x:clamp(W()*.4,30,W()-30),y:-150,vx:60,vy:60,out:0,held:false});tw2.dataset.k=T.k;tw2.innerHTML=egg(T.k);tw2.style.cssText=`width:${w}px;height:${h}px;left:${-w/2}px;top:${-h}px`;tw2.hidden=false;twinGo();}
function twinOff(){T.on=false;cancelAnimationFrame(T.raf);T.raf=0;tw2.hidden=true;}
function twinGo(){if(T.raf||!T.on)return;let a=performance.now(),still=0;const f=t=>{T.raf=0;if(!T.on)return;const dt=Math.min(.08,(t-a)/1000);a=t;const F=floor();
  if(T.gone){T.vy+=1300*dt;T.x+=T.vx*dt;T.y+=T.vy*dt;T.rot+=T.vx*.9*dt;twinDraw();if(T.x<-w||T.x>W()+w||T.y>innerHeight+h*2||T.y<-900)return T.gone=twinOff();T.raf=requestAnimationFrame(f);return;}
  if(T.held||T.carry){twinDraw();T.raf=requestAnimationFrame(f);return;}
  if(T.out){if(t>T.out){Object.assign(T,{out:0,x:clamp(W()*rnd(.3,.7),30,W()-30),y:-h,vx:rnd(-90,90),vy:80,fr:0});}T.raf=requestAnimationFrame(f);return;}
  T.vy+=(T.fr?1300:2300)*dt;T.x+=T.vx*dt;T.y+=T.vy*dt;const air=T.y<F;if(!air){T.y=F;T.vy=T.vy>170?-T.vy*.5:0;const d=twinAt()-T.x,busy=mode==='held'||mode==='away'||mode==='boo';T.vx=busy?T.vx*.9:T.vx+(clamp(d*3,-165,165)-T.vx)*Math.min(1,dt*7);if(Math.abs(d)<2&&!busy)T.vx=0;T.fr=0;}
  T.rot+=T.vx*dt/(h*.44)*57.3;if(!air&&Math.abs(T.vx)<3){const g=Math.round(T.rot/360)*360;T.rot+=(g-T.rot)*Math.min(1,dt*8);}
  if(T.fr){if(T.x<-w||T.x>W()+w||T.y<-h*4)T.out=t+1400;}else{if(T.x<w/2&&T.vx<0)T.x=w/2;if(T.x>W()-w/2&&T.vx>0)T.x=W()-w/2;}
  twinDraw();still=!air&&Math.abs(T.vx)<1&&Math.abs(twinAt()-T.x)<3?still+1:0;if(still<40)T.raf=requestAnimationFrame(f);};T.raf=requestAnimationFrame(f);}
function twinHands(){let g=null,P=[],mv=0;tw2.addEventListener('pointerdown',e=>{if(e.button||T.carry||T.gone||mode==='grow')return;tw2.setPointerCapture(e.pointerId);g={x:e.clientX,y:e.clientY,ox:T.x-e.clientX,oy:T.y-e.clientY};P=[[e.clientX,e.clientY,e.timeStamp]];mv=0;});
 tw2.addEventListener('pointermove',e=>{if(!g)return;if(!mv&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return;mv=1;T.held=true;P.push([e.clientX,e.clientY,e.timeStamp]);P=P.filter(p=>e.timeStamp-p[2]<110);T.x=e.clientX+g.ox;T.y=e.clientY+g.oy;twinGo();});
 const up=e=>{if(!g)return;g=null;if(!T.held)return;T.held=false;const a=P[0],dt=a?(e.timeStamp-a[2])/1000:0,q=dt>.012&&e.type==='pointerup';T.vx=q?(e.clientX-a[0])/dt:0;T.vy=q?(e.clientY-a[1])/dt:0;const v=Math.hypot(T.vx,T.vy);T.fr=v>850?1:0;const k=T.fr?Math.min(1,2600/v)*1.15:.35;T.vx*=k;T.vy*=k;twinGo();};
 tw2.addEventListener('pointerup',up);tw2.addEventListener('pointercancel',up);tw2.addEventListener('click',()=>{if(mv){mv=0;return;}if(T.on&&!T.held&&!T.carry&&!T.gone&&T.y>=floor()-2){T.vy=-420;T.y-=1;twinGo();if(mode==='idle')say(pickOne(LINE.egg),1500);}});}
// 막 깨어난 용이 남은 알에게 뛰어가 번쩍 들고 던진다
async function toss(){if(!T.on||T.out||T.held){twinOff();return;}mode='busy';T.vx=0;T.carry=true;T.y=floor();T.rot=0;twinGo();cancelAnimationFrame(T.raf);T.raf=0;const s=T.x<x?-1:1;const near=clamp(T.x-s*(w*.62),w/2+4,W()-w/2-4),gap=Math.abs(near-x);dir=s;
 if(gap>4){const x0=x;spin.classList.add('wk');await tw(clamp(gap*5,300,1200),t=>{x=x0+(near-x0)*t;y=floor()-Math.abs(Math.sin(t*gap/14))*h*.1;});spin.classList.remove('wk');}y=floor();dir=s;draw();await nap(350);
 const ex=T.x,ey=T.y;await tw(420,t=>{const e=ease(t);T.x=ex+(x-ex)*e;T.y=ey+(y-h*.92-ey)*e;T.rot=-s*20*e;twinDraw();sq=Math.sin(t*Math.PI)*.1;});sq=0;spin.classList.add('up');await tw(520,t=>{rot=Math.sin(t*Math.PI*4)*6;T.x=x+rot*.8;twinDraw();});
 const go=x>W()/2?-1:1;dir=go;await tw(170,t=>{rot=-go*16*t;T.x=x-go*14*t;twinDraw();});await tw(110,t=>{rot=-go*16+go*34*t;});Object.assign(T,{carry:false,gone:true,vx:go*rnd(900,1100),vy:-760});twinGo();spin.classList.remove('up');await upright();await nap(500);await squash();}

// ---- 장난 ----
async function flip(){stop();mode='busy';const y0=floor(),d=dir;if(!st){const a=x;await walk(clamp(x-rnd(140,280),left(),right()));await walk(a);}else{await tw(760,t=>{y=y0-Math.sin(t*Math.PI)*h*1.2;rot=d*360*ease(t);});rot=0;y=y0;await squash();}rest();}
async function boo(){stop();mode='boo';box.classList.add('boo');const s=Math.min(W()*1.02/w,innerHeight*.98/h),x0=x,y0=y,tx=W()/2,ty=innerHeight/2+h*s/2;dir=-1;sharp(9);if(S[st].fly)spin.classList.add('fl');
 await tw(620,t=>{const e=t*t;x=x0+(tx-x0)*ease(t);y=y0+(ty-y0)*e-Math.sin(t*Math.PI)*60;sc=1+(s-1)*e;rot=Math.sin(t*Math.PI)*-10;});cry(st?pickOne(LINE.boo):'데구루루 쿵!');
 let k=0;await run(dt=>{k+=dt;rot=Math.sin(k*7)*2.5;return k>1.25;});
 await tw(620,t=>{const e=ease(t);sc=s+(1-s)*e;x=tx+(corner()-tx)*e;y=ty+(floor()-ty)*e-Math.sin(t*Math.PI)*40;rot=0;});spin.classList.remove('fl');box.classList.remove('boo');sharp(1);await squash();rest();}
async function peek(){stop();mode='boo';const out=()=>W()+w*.7;if(S[st].fly)await fly(out(),innerHeight*.45,900);else await run(dt=>{dir=1;x+=S[st].v*1.6*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.12;return x>=out();});
 await nap(900);dir=-1;y=innerHeight*.45;const a=out(),b=W()-w*.12;await tw(420,t=>{x=a+(b-a)*ease(t);rot=-24*ease(t);});cry(st?pickOne(LINE.peek):LINE.egg[0]);await nap(1700);await tw(320,t=>{x=b+(a-b)*ease(t);});rot=0;await nap(400);
 if(S[st].fly){x=W()+w;await fly(corner(),floor(),1000);await squash();}else{y=floor();x=W()+w;await run(dt=>{x-=S[st].v*1.6*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.12;return x<=corner();});}rest();}
// 누르면 휘두르거나 재주를 넘고, 메뉴를 닫을 때는 가끔 숨바꼭질을 한다
const poke=closing=>{if(RM.matches)return;if(closing&&Math.random()<.22)return pickOne([boo,peek])();return Math.random()<.4?flip():st?attack():hello();};
function cry(t){const e=document.createElement('div');e.className='cry';e.textContent=t;box.append(e);setTimeout(()=>e.remove(),1700);}

// ---- 심술부리기 ----
// 짧은 사이에 너무 자주 던지면 심술 하나를 부린다. 무엇이든 잠시 뒤 저절로 원래대로 돌아온다
// 단짝부터는 한 번 더 참아 준다
const patience=()=>bondLv()>2?5:4;let temper=[],undo=()=>{},lastSulk='';
// 단계가 내려간 동안은 한 단계 어린 모습으로 있는다. 자란 기록(r.s)은 그대로 둔다
// lo: 심술로 작아진 동안 {v 1이면 작아진 것, t 작아진 때, n 그때까지 먹은 양, h 그 뒤 한 판에 가장 많이 먹은 양}. 그 단계에 걸린 먹이 조건을 다시 채워야 돌아온다. 알은 먹을 수 없어서 4분이 지나면 깨어난다
const low=(r=rec())=>!!(r.lo?.v&&r.s),shown=r=>low(r)?r.s-1:r.s,lack=r=>r.s<2?(Date.now()<r.lo.t+24e4?'t':''):(r.n|0)-(r.lo.n|0)<FED[r.s-1][0]-FED[r.s-2][0]?'n':(r.lo.h|0)<FED[r.s-1][1]?'h':'',hungry=r=>{const k=lack(r),F=FED[r.s-1],N=F[0]-FED[r.s-2][0],n=((r.n|0)-(r.lo.n|0))/N,h=F[1]?(r.lo.h|0)/F[1]:1;return !k?'배불러요! 이제 다시 클 수 있을 것 같아요!':k==='h'?h<.7?'먹이주기 한 판에서 점수를 더 높게 따면 다시 클 수 있어요!':'거의 다 왔어요! 한 판에 점수를 조금만 더 높게 따 주세요.':n>=.6?'먹이주기 점수를 조금만 더 모으면 다시 클 수 있어요!':h<1?'먹이주기에서 점수를 많이 모아 주세요. 한 판에 높은 점수도 따야 다시 클 수 있어요.':'먹이주기에서 점수를 더 모으면 다시 클 수 있어요!';},lowCard=()=>open('low',`${X}<p class="hq">작아져 버렸어요…</p><p><b>다시 크려면 먹이가 필요해요.</b></p><p>${hungry(rec())}</p><div class="ba"><small></small><button class="b s" data-a="x">나중에</button><button class="b p s" data-a="g">먹이주기</button></div>`,{x:shut,g:()=>{shut();game();}}),ate=(c,v)=>{if(c.lo?.v)c.lo={...c.lo,h:Math.max(c.lo.h|0,v)};};
async function sulk(n){if(!vis||mode!=='idle'||RM.matches||$('dialog[open]')||H.frame()?.contentDocument?.querySelector('dialog[open]'))return;temper=[];warm(-4);if(shown1&&!bub.hidden)owed={...shown1};shut();undo();
 const can=st?['take','lid','paint','tilt',...(st===rec().s?['down']:[])]:['tilt'],k=can.includes(n)?n:pickOne(can.length>1?can.filter(v=>v!==lastSulk):can);lastSulk=k;stop();mode='sulk';
 say(st?pickOne(LINE.sulk):'부들부들…',1500);const x0=x;await tw(900,t=>{x=x0+Math.sin(t*46)*4*(1-t*.4);rot=Math.sin(t*38)*4;});x=x0;rot=0;await nap(250);
 try{await SULK[k]();}catch(e){console.error(e);}undo();undo=()=>{};if(!vis)return;if(mode==='sulk'){box.classList.remove('lidon');spin.classList.remove('up','fl','wk');sq=0;rot=0;if(Math.abs(y-floor())>4||Math.abs(x-corner())>w){if(st)await fly(corner(),floor());else{await drop(0,0);await walk(corner());}}rest();}}
const layer=c=>{const e=document.createElement('div');e.className=c;pet.before(e);return e;};
// 화면에 보이는 큰 카드를 고른다. 비슷하게 큰 것끼리만 남긴다
function cards(){const f=H.frame(),L=[];let d=null;try{d=f?.contentDocument;}catch{}for(const [q,F] of [[document,null],[d,f]]){if(!q)continue;const o=F?F.getBoundingClientRect():{left:0,top:0},lo=Math.min(innerHeight,floor());
  for(const e of q.querySelectorAll('section,article,details,div,form')){if(e.closest('#pet,dialog,[inert],#side,#hat,#main'))continue;const r=e.getBoundingClientRect(),X=o.left+r.left,Y=o.top+r.top;if(r.width<Math.min(260,W()*.6)||r.width>W()*.8&&!small()||r.height<110||r.height>innerHeight*(small()?.95:.8)||X<-4||X+r.width>W()+4||(Math.min(lo,Y+r.height)-Math.max(0,Y))/r.height<(small()?.55:.7))continue;const s=q.defaultView.getComputedStyle(e);const plain=parseFloat(s.borderTopLeftRadius)<12||/^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor),nb=e.querySelectorAll('button,input,select').length;if(plain&&nb<6||e.querySelectorAll('*').length>420||e.querySelector('iframe,video'))continue;const t=q.elementFromPoint(r.left+r.width/2,clamp(r.top+r.height/2,2,q.defaultView.innerHeight-2));if(!t||!e.contains(t))continue;L.push({e,q,l:X,t:Y,w:r.width,h:r.height,plain,nb});}}
 const C=L.filter(o=>!o.plain),N=C.filter(o=>o.nb>2),A=N.length?N:C.length&&!L.some(o=>o.plain)?C:L.filter(o=>o.plain),M=Math.max(0,...A.map(o=>o.w*o.h));return A.filter(o=>o.w*o.h>=M*.5);}
// 큰 카드가 없는 화면에서는 누를 수 있는 것 하나를 고른다
function loots(){const f=H.frame(),L=[];let d=null;try{d=f?.contentDocument;}catch{}for(const [q,F] of [[document,null],[d,f]]){if(!q)continue;const o=F?F.getBoundingClientRect():{left:0,top:0};
  for(const e of q.querySelectorAll('button,summary,select,a[href]')){if(e.closest('#pet,dialog,[inert]')||e.disabled)continue;const r=e.getBoundingClientRect(),X=o.left+r.left,Y=o.top+r.top;if(r.width<34||r.height<22||r.width>430||r.height>260||X<0||Y<4||X+r.width>W()||Y+r.height>innerHeight||F&&Y+r.height>floor()||e.querySelectorAll('*').length>40)continue;const t=q.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!t||!(e===t||e.contains(t)))continue;L.push({e,q,l:X,t:Y,w:r.width,h:r.height});}}return L;}
function copyOf(e){const c=e.cloneNode(true),A=[e,...e.querySelectorAll('*')],B=[c,...c.querySelectorAll('*')];A.forEach((a,i)=>{const b=B[i],v=a.ownerDocument.defaultView.getComputedStyle(a);for(const k of v)b.style.setProperty(k,v.getPropertyValue(k));b.removeAttribute('id');if(a.currentSrc)b.src=a.currentSrc;if(a.tagName==='SELECT')b.selectedIndex=a.selectedIndex;else if(a.tagName==='CANVAS')b.getContext('2d').drawImage(a,0,0);else if(/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='file'){b.value=a.value;b.checked=a.checked;b.removeAttribute('name');}});c.style.margin='0';c.style.position='static';c.style.transform='none';return c;}
const SULK={
 // 카드 하나를 통째로 들고 날아가 버린다. 나간 쪽 끝에서 혼잣말을 하다가 돌아온다. 화면이 새로 그려져도 돌려줄 때까지는 누를 수 없다
 async take(){const C=cards(),L=C.length?C:loots();if(!L.length)return SULK.paint();const o=pickOne(L),big=C.length>0,tag=o.e.tagName,cls=o.e.className,go0=o.e.dataset.go||'',txt=o.e.textContent.trim().slice(0,big?10:200),same=e=>e.className===cls&&(e.dataset.go||'')===go0&&e.textContent.trim().slice(0,big?10:200)===txt;let cur=null,g=null,iv=0,tk=null,z=1;
  const hold=()=>{try{if(cur&&cur.isConnected)return;const e=[...o.q.querySelectorAll(tag)].find(same);if(e){cur=e;e.style.setProperty('visibility','hidden','important');e.style.setProperty('pointer-events','none','important');}}catch{}};
  undo=()=>{clearInterval(iv);if(cur){cur.style.removeProperty('visibility');cur.style.removeProperty('pointer-events');cur=null;}g?.remove();g=null;tk?.remove();tk=null;};
   const cx=o.l+o.w/2;await fly(cx,Math.max(o.t+6,h*.7));dir=cx>W()/2?1:-1;draw();spin.classList.add('up');g=layer('loot');g.style.cssText=`left:${o.l}px;top:${o.t}px;width:${o.w}px;height:${o.h}px`;g.append(copyOf(o.e));cur=o.e;cur.style.setProperty('visibility','hidden','important');cur.style.setProperty('pointer-events','none','important');iv=setInterval(hold,120);
  const ax=x,ay=y;const at=()=>{if(g)g.style.transform=`translate(${x-ax}px,${y-ay}px) rotate(${rot*(big?.3:.6)}deg) scale(${z})`;};await tw(620,t=>{rot=Math.sin(t*30)*7;y=ay-Math.abs(Math.sin(t*12))*5;if(big)z=1-.12*t;at();});say(big?'이거 통째로 가져갈게요!':'이건 제가 가져갈게요!',1500);await nap(420);
  const go=async(tx,ty,ms)=>{const a=x,b=y;dir=Math.sign(tx-x)||dir;spin.classList.add('fl');await tw(ms,t=>{const e=t*t*(3-2*t);x=a+(tx-a)*e;y=b+(ty-b)*e+Math.sin(t*16)*9;rot=Math.sin(t*14)*5;at();});};
  let s=x>W()/2?1:-1;const far=Math.max(w,o.w)/2+w*.5,side=()=>s>0?W()+far:-far,air=()=>clamp(y,h+30,innerHeight*.45);await go(side(),air(),950);shut();
   const p0=page;
   // 나간 쪽 끝에 말풍선을 띄운다. 단추가 있으면 누를 때까지 기다리고, 한참 답이 없으면 '예'로 친다
   const tip=(t,ask,wait=12e3)=>{tk?.remove();tk=document.createElement('div');tk.className='off '+(s>0?'r':'l');tk.setAttribute('role','status');tk.textContent=t;tk.style.top=clamp(y-h*.6,70,innerHeight-200)+'px';if(ask)tk.insertAdjacentHTML('beforeend','<div class="yn">'+(ask===true?'<button class="b p s" data-y="1">예</button><button class="b s" data-y="">아니오</button>':'<button class="b p s" data-y="1">'+ask+'</button>')+'</div>');box.append(tk);
    return ask?new Promise(z=>{const t0=Date.now(),me=tk,end=v=>{clearInterval(k);z(v);},k=setInterval(()=>{if(!vis||!me.isConnected||page!==p0||Date.now()-t0>wait)end(ask===true);},200);me.onclick=e=>{const b=e.target.closest('[data-y]');if(b)end(!!b.dataset.y);};}):nap(1500);};
   await tip(pickOne(['헤헤, 이제 제 거예요!','영차, 꽤 무겁네요!','여기 두면 못 찾겠죠?']));
   // [묻는 말, 예, 아니오]
   const ASK=[['이제 안 던질 거죠?','약속한 거예요! 여기요.','또 던지겠다고요?! 안 돌려줄래요!'],['이거 돌려줄까요?','흥, 돌려줄게요.','필요 없어요? 그럼 제 거네요!'],['저한테 조금 미안하죠?','헤헤, 용서해 줄게요. 여기요!','안 미안하다고요?! 너무해요!'],['앞으로 살살 다뤄 줄 거죠?','좋아요, 믿어 볼게요!','그럼 저도 살살 안 할래요!'],['제가 없으니까 심심하죠?','그럴 줄 알았어요! 갈게요.','흥, 그럼 더 있다 갈래요!']].sort(()=>Math.random()-.5);let bye='흥, 돌려줄게요.';
   // 두 번째도 '아니오'면 정말로 안 돌려준다. 먹이 게임에서 점수를 채워야 돌려준다. 그만두면 버튼을 띄워 놓고 기다리다가 3분 뒤에는 지쳐서 돌려준다
   const beg=async()=>{const D={goal:bondLv()<2?50:50-5*bondLv()};await tip('이제 진짜 안 돌려줄 거예요!');if(!vis||page!==p0)return;await tip('먹이를 배부르게 주면 돌려줄게요!');
    for(let k=0;vis&&page===p0;k++){if(k&&!await tip('먹이를 주면 돌려준다니까요?','먹이주기',18e4)){bye='기다리다 지쳤어요. 그냥 돌려줄게요.';return;}if(!vis||page!==p0)return;tk?.remove();tk=null;await fly(W()/2,floor(),750);if(!vis||page!==p0)return;
     const won=await new Promise(z=>{D.done=z;game(D);});if(!vis)return;stop();mode='sulk';shut();if(page!==p0)return;spin.classList.add('up');if(won){say('잘 먹었습니다! 금방 가져올게요.',1500);await nap(500);}await fly(side(),air(),650);if(won){bye='약속대로 돌려줄게요. 맛있었어요!';warm(5);return;}}};
   for(let no=0;vis;no++){const A=ASK[no];if(await tip(A[0],true)){bye=A[1];warm(3);break;}if(!vis||page!==p0)break;
    await tip(A[2]);if(!vis||page!==p0)break;if(no){await beg();break;}
    // 아니오: 돌려주는 척 지나쳐 반대쪽으로 가거나, 한참 더 갖고 논다
    hold();if(cur?.isConnected&&Math.random()<.6){await tip('…농담이에요. 지금 돌려줄게요!');tk?.remove();tk=null;await go(ax+(s>0?1:-1)*w*.3,ay-10,900);await tw(380,t=>{rot=Math.sin(t*20)*4;at();});say('…는 거짓말!',1100);await nap(520);s=-s;await go(side(),air(),800);shut();await tip('메롱! 이번엔 이쪽이에요.');}
    else{for(const t of [pickOne(['영차… 닦고, 문지르고…','음, 여기에 앉아도 되겠다.']),pickOne(['쿨… 쿨… 앗, 깜빡 졸았네요.','랄랄라, 천천히 놀아야지.']),pickOne(['이제 조금 질렸어요…','생각보다 재미없네요…'])]){if(!vis)break;await tip(t);}}}
   tk?.remove();tk=null;if(!vis)return;
  hold();let r=null;if(cur&&cur.isConnected){const F=o.q!==document&&H.frame(),q=cur.getBoundingClientRect(),k=F?F.getBoundingClientRect():{left:0,top:0};if(q.width)r={l:k.left+q.left,t:k.top+q.top};}
  if(r&&r.t>0&&r.t<innerHeight-20){await go(ax+r.l-o.l,ay+r.t-o.t,850);await tw(260,t=>{if(big){z=.88+.12*t;at();}sq=Math.sin(t*Math.PI)*.12;});undo();say(bye,2200);}else{undo();x=x<0?-w:W()+w;y=innerHeight*.3;setTimeout(()=>say('흥, 제자리에 돌려놨어요.',2200),500);}
  spin.classList.remove('up');rot=0;},
 // 메인화면을 끌어내려 덮는다. 밀어 올리면 반쯤에서 다시 잡아 내리는 것을 0~3번 한다
 async lid(){let p=0,left=Math.random()*4|0,busy=true,seen=Date.now(),g=null,iv=0,done;const HH=()=>innerHeight,e=layer('lid'),put=v=>{p=v;e.style.transform=`translateY(${p-HH()}px)`;},px=clamp(W()*.8,w/2+8,W()-w/2-8),edge=()=>Math.min(p+h*.72,HH()-14);
  e.innerHTML='<img src="main.jpg" alt=""><img class="lg" src="logo.png" alt="mol.dv"><button type="button" aria-label="위로 밀어 올리기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 15 7-7 7 7"/></svg></button>';put(0);
  const rs=()=>{if(!busy&&!g)put(HH());},kd=v=>{if(['ArrowDown','PageDown','Escape'].includes(v.key)){v.preventDefault();push();}};addEventListener('resize',rs);document.addEventListener('keydown',kd);undo=()=>{clearInterval(iv);removeEventListener('resize',rs);document.removeEventListener('keydown',kd);e.remove();box.classList.remove('lidon');};
  await fly(px,-8,1100);box.classList.add('lidon');await nap(350);dir=-1;spin.classList.add('up');const pull=async(from,ms)=>{await tw(ms,t=>{put(from+(HH()-from)*t*t);y=edge();rot=Math.sin(t*22)*6;});bump(W()/2,HH()-30);await tw(300,t=>{put(HH()-Math.sin(t*Math.PI)*16*(1-t));y=HH()-14;sq=Math.sin(t*Math.PI)*.1;});put(HH());sq=0;rot=0;spin.classList.remove('up','fl');draw();};
  await pull(0,760);say('메뉴는 못 봐요!',2000);busy=false;
  const grab=async()=>{busy=true;g=null;seen=Date.now();if(left>0){left--;const a=p,y0=y;spin.classList.add('up','fl');await tw(230,t=>{y=y0+(edge()-y0)*ease(t);});cry(pickOne(LINE.nope));await nap(120);await pull(a,420);seen=Date.now();busy=false;}else out('헉헉… 제가 졌어요.');};
  const out=async t=>{busy=true;g=null;clearInterval(iv);const a=p;await tw(520,q=>{put(a*(1-ease(q)));});e.remove();box.classList.remove('lidon');say(t,2600);done();};
  const push=async()=>{if(busy)return;busy=true;const a=p;await tw(360,t=>{put(a+(HH()*.47-a)*ease(t));});grab();};
  e.addEventListener('pointerdown',v=>{if(busy||v.button||v.target.closest('button'))return;e.setPointerCapture(v.pointerId);g={y:v.clientY,t:v.timeStamp};seen=Date.now();});e.addEventListener('pointermove',v=>{if(!g||busy)return;put(HH()+Math.min(0,v.clientY-g.y));if(p<HH()*.5)grab();});
  const up=async v=>{if(!g||busy)return;const d=g.y-v.clientY,f=d/Math.max(1,v.timeStamp-g.t);g=null;if(d>40&&f>.45)return push();busy=true;const a=p;if(a<HH()-1)await tw(260,t=>{put(a+(HH()-a)*ease(t));});busy=false;};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
  e.addEventListener('wheel',v=>{v.preventDefault();if(v.deltaY>0)push();},{passive:false});e.querySelector('button').onclick=push;
  await new Promise(r=>{done=r;iv=setInterval(()=>{if(!busy&&!g&&Date.now()-seen>25e3)out('심심해졌어요. 이만 봐줄게요.');},1000);});await nap(300);},
 // 한 단계 어려진다. 얌전히 두면 얼마 뒤 다시 자란다
 async down(){y=floor();await tw(1100,t=>{rot=Math.sin(t*50)*7;sc=1-t*.12;});rot=0;const f=document.createElement('i');f.className='flash';f.style.left=x+'px';f.style.top=y-h/2+'px';f.innerHTML='<b></b>';box.append(f);setTimeout(()=>f.remove(),1300);await nap(170);const a=rec();if(a.s){a.rl={...a.rl,[a.s]:(a.rl?.[a.s]|0)+1};a.lo={v:1,t:Date.now(),n:a.n|0,h:0};save(a);}dress(Math.max(0,a.s-1),a.k||'w');sc=1;x=clamp(x,left(),right());y=floor();draw();if(page==='arena')DVArena.redo();await squash();say(st?'너무 던져서 작아졌잖아요! 먹이를 먹어야 다시 클 거예요.':'다시 알이 됐어요! 얌전히 기다려 주면 깨어날게요.',3600);await nap(600);},
 // 먹물을 뿌린다. 문지르면 지워지고, 가만히 두면 저절로 마른다
 async paint(){const e=document.createElement('canvas'),r=Math.min(2,devicePixelRatio||1),cw=W(),ch=innerHeight;e.className='ink';e.width=cw*r;e.height=ch*r;const g=e.getContext('2d');g.scale(r,r);g.fillStyle=kind==='d'?'#1d0f1c':'#241a3a';pet.before(e);let all=[],wiped=0,ok=false,done;undo=()=>e.remove();
  const blot=(a,b,q)=>{g.beginPath();for(let i=0;i<=80;i++){const t=i/80*6.2832,k=q*(.82+.2*Math.sin(t*3+a)+.12*Math.sin(t*7+b));g[i?'lineTo':'moveTo'](a+Math.cos(t)*k,b+Math.sin(t)*k);}g.fill();for(let i=0;i<9;i++){const t=rnd(0,6.28),k=q*rnd(1.1,1.75);g.beginPath();g.arc(a+Math.cos(t)*k,b+Math.sin(t)*k,q*rnd(.05,.17),0,7);g.fill();}for(let i=0;i<3;i++){const X=a+rnd(-.5,.5)*q,l=q*rnd(.9,1.7),z=q*rnd(.06,.11);g.beginPath();g.roundRect(X-z,b,z*2,l,z);g.fill();}for(let u=-q;u<=q;u+=q/2)for(let v=-q;v<=q;v+=q/2)if(Math.hypot(u,v)<=q)all.push([a+u,b+v]);};
  const n=small()?7:10,q=clamp(Math.min(cw,ch)*.13,46,96);await fly(w*.7,h+40,900);spin.classList.add('fl');let k=0;const x0=x,x1=cw-w*.7;dir=1;await tw(2300,t=>{x=x0+(x1-x0)*t;y=h+40+Math.sin(t*9)*24;rot=Math.sin(t*26)*9;while(k<n&&t>=(k+.5)/n){blot(clamp(x+rnd(-50,50),30,cw-30),rnd(ch*.12,ch*.82),q*rnd(.7,1.15));thud('철퍽!',x,y+30);k++;}});rot=0;spin.classList.remove('fl');
  say('문질러서 닦아 보세요!',2600);ok=true;const total=all.length,R=small()?58:76;g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=R*2;let last=null;
  const rub=v=>{if(!ok||v.pointerType==='mouse'&&!v.buttons){last=null;return;}v.preventDefault();const[ax,ay]=last||[v.clientX,v.clientY],bx=v.clientX-ax,by=v.clientY-ay,bb=bx*bx+by*by||1;g.beginPath();g.moveTo(ax,ay);g.lineTo(v.clientX+.1,v.clientY);g.stroke();last=[v.clientX,v.clientY];all=all.filter(o=>{const t=clamp(((o[0]-ax)*bx+(o[1]-ay)*by)/bb,0,1);return Math.hypot(o[0]-ax-bx*t,o[1]-ay-by*t)>R;});if(all.length<total*.3&&!wiped){wiped=1;done();}};e.addEventListener('pointerdown',v=>{last=null;e.setPointerCapture(v.pointerId);rub(v);});e.addEventListener('pointermove',rub);e.addEventListener('pointerup',()=>{last=null;});
  const fl=fly(corner(),floor());await new Promise(z=>{done=z;setTimeout(z,12e3);});ok=false;e.classList.add('dry');if(wiped)say('깨끗해졌네요. 조금 미안해요.',2400);await nap(650);e.remove();},
 // 화면을 걷어차 삐딱하게 만든다. 화면을 세 번 누르면 바로 서고, 가만히 두면 저절로 돌아온다
 async tilt(){const A=$('#app'),s=x>W()/2?1:-1,o=document.documentElement.style.overflow;let deg=0,hits=0,iv=0;undo=()=>{clearInterval(iv);A.style.transition=A.style.transform=A.style.transformOrigin='';document.documentElement.style.overflow=o;};
  const x0=x;await tw(420,t=>{x=x0-s*46*ease(t);rot=s*14*t;});await tw(150,t=>{x=x0-s*46+s*(46+w*.1)*t;rot=s*(14-34*t);});bump(x+s*w*.4,y-h*.45);thud('뻥!',x,y-h);document.documentElement.style.overflow='hidden';A.style.transformOrigin=s>0?'0 0':'100% 0';const turn=(v,ms)=>{deg=v;A.style.transition=`transform ${ms}ms cubic-bezier(.3,1.9,.5,1)`;A.style.transform=v?`rotate(${v}deg)`:'none';};turn(s*(small()?7:4.5),700);
  await tw(500,t=>{rot=-s*20*(1-t);x=x0+s*w*.1*(1-t);});rot=0;y=floor();draw();await squash();say(st?'에잇! 화면이 삐딱해졌네요.':'쿵!',2400);let seen=lastIn=Date.now();const t0=seen,full=deg;
  await new Promise(z=>{iv=setInterval(()=>{if(lastIn-seen>120){seen=lastIn;hits++;turn(full*(1-hits/3),420);bump(W()/2,innerHeight*.4);}if(hits>=3||Date.now()-t0>15e3){clearInterval(iv);turn(0,600);z();}},60);});await nap(650);if(hits>=3)say('와, 다시 똑바로 됐네요.',2200);}
};

// ---- 말풍선 ----
// 자리를 고르는 순서: 화면 안에 들어오고, 도우미에게 붙어 있고, 가리키는 것을 가리지 않는 곳
function place(){const bw=bub.offsetWidth,bh=bub.offsetHeight,m=10,z=Math.min(sc,1),L=x-w*z/2,R=x+w*z/2,T=y-h*z-(halo.hidden?0:20),F=innerHeight,fx=v=>clamp(v,m,Math.max(m,W()-bw-m)),fy=v=>clamp(v,m,Math.max(m,F-bh-m)),cx=fx(x-bw/2),cy=fy((T+y)/2-bh/2),U=T-10-bh,D=y+14;
 // 가리키는 것이 크면 말풍선을 옆으로 밀어 비켜 준다. 꼬리는 늘 도우미 쪽을 가리킨다
 const S1=aim?[aim.r+8,aim.l-8-bw].map(fx).filter(a=>x-a>=20&&a+bw-x>=20):[],hit=(a,b)=>aim?Math.max(0,Math.min(a+bw,aim.r)-Math.max(a,aim.l))*Math.max(0,Math.min(b+bh,aim.b)-Math.max(b,aim.t))/Math.max(1,Math.min(bw*bh,(aim.r-aim.l)*(aim.b-aim.t))):0;
 const C=[['u',cx,U],['d',cx,D],['r',R+12,cy],['l',L-12-bw,cy],...S1.flatMap(a=>[['u',a,U],['d',a,D]])].map(([k,a,b])=>[k,a,b,fx(a),fy(b)]);
 const cost=([k,a,b,l,t])=>(Math.abs(l-a)+Math.abs(t-b))*20+hit(l,t)*900+Math.hypot(Math.max(0,l-R,L-l-bw),Math.max(0,t-y,T-t-bh))*3+(k==='u'?0:k==='d'?8:4),best=C.map(q=>[cost(q),q]).sort((a,b)=>a[0]-b[0])[0][1],l=best[3],t=best[4];
 bub.dataset.at=best[0];bub.style.transform=`translate(${l}px,${t}px)`;bub.style.setProperty('--tx',clamp(x-l,24,bw-24)+'px');bub.style.setProperty('--ty',clamp((T+y)/2-t,24,bh-24)+'px');}
function open(k,html,on={}){clearTimeout(bubT);if(k!=='guide')unmark();bub.dataset.k=k;bub.innerHTML=html;bub.hidden=false;shown1=null;bub.onclick=e=>{const b=e.target.closest('[data-a]');if(b)on[b.dataset.a]?.();};place();bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in');}
function shut(){shown1=null;clearTimeout(bubT);unmark();if(bub)bub.hidden=true;guide=null;if(mode==='teach')back();}
function say(t,ms=2400){if(guide||!vis)return;open('say',`<p>${esc(t)}</p>`);bubT=setTimeout(shut,ms);}
const GOBACK='<button class="b s bk" data-a="b" aria-label="돌아가기" title="돌아가기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4.5 4 9.5l5 5M4 9.5h10.5a5 5 0 0 1 0 10H10"/></svg></button>';
const X='<button class="bx" data-a="x" aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>';
// 짚을 것이 따로 없으면 지금 화면의 탭을 가리킨다
const tabEl=p=>{if(p==='home')return null;const L=small()?['#head .tabs [aria-selected=true]','#main .low[aria-current]','#me']:['#main .hi[aria-current]','#me'];return L.map(q=>$(q)).find(e=>e&&e.getClientRects().length&&e.getBoundingClientRect().bottom>8)||null;};
const findAt=re=>{const f=H.frame(),d=f?f.contentDocument:document,e=[...d.querySelectorAll('button,summary,label,[role=tab],[role=button],h2,h3,b')].find(e=>re.test(e.textContent.trim().replace(/\s+/g,' '))&&e.getClientRects().length);return e?{e,f}:null;};
function rect({e,f}){if(!e.isConnected)return null;const r=e.getBoundingClientRect(),o=f?f.getBoundingClientRect():{left:0,top:0,bottom:innerHeight},t=o.top+r.top;if(!r.width||t<o.top-4||t+r.height>Math.min(o.bottom,f?ground():innerHeight)+4)return null;return {l:Math.max(4,o.left+r.left-6),t:t-6,r:Math.min(W()-4,o.left+r.right+6),b:t+r.height+6};}
// 설 자리: 날개가 있으면 옆에 떠서, 없으면 단추 위에 올라서서 가리킨다. 자리가 없으면 아래로 간다
function spot(r){const cx=(r.l+r.r)/2,cy=(r.t+r.b)/2,fx=v=>clamp(v,w/2+6,W()-w/2-6),low=innerHeight-4;
 if(S[st].fly){const yy=clamp(cy+h/2,h+8,low);if(r.r+w+16<W())return {x:r.r+10+w/2,y:yy,d:-1,k:'x'};if(r.l-w-16>0)return {x:r.l-10-w/2,y:yy,d:1,k:'x'};}
 if(r.t-h>8)return {x:fx(r.r-Math.min(w/2+8,(r.r-r.l)/2)),y:r.t+1,d:-1,k:'y'};return {x:fx(cx+Math.min(60,(r.r-r.l)/3)),y:Math.min(low,r.b+h+12),d:-1,k:'y'};}
// 구석에만 있는 화면에서는 자리를 지키고 테두리로만 짚어 준다
const stand=r=>wide()?spot(r):{x:corner(),y:floor(),d:-1,k:'y'};
// 안내하러 갈 때는 자란 정도와 상관없이 한 번에 휙 날아간다
async function reach(q){if(RM.matches){x=q.x;y=q.y;return draw();}const D=Math.hypot(q.x-x,q.y-y),T=clamp(D*.7,240,520);if(D<4)return;if(S[st].fly)return fly(q.x,q.y,T);
 const x0=x,y0=y,r0=rot,s=Math.sign(q.x-x)||1,H0=clamp(D*.18,30,90);dir=s;await tw(T,t=>{const e=ease(t);x=x0+(q.x-x0)*e;y=y0+(q.y-y0)*e-Math.sin(t*Math.PI)*H0;rot=st?r0*(1-t)+Math.sin(t*Math.PI)*12*s:r0*(1-t)+360*s*e;});rot=0;await squash();}
async function back(){stop();mode='busy';rot=0;if(RM.matches);else await reach({x:corner(),y:floor()});if(RM.matches)x=corner();rest();}
async function teach(p,i=0){const L=H.locked()?LOCKED:TALK[p];if(!L)return;const s=L[i],end=i>=L.length-1,guest=p==='home'&&end&&!H.on()&&H.known();stop();mode='teach';clearTimeout(bubT);unmark();bub.hidden=true;guide={p,i};
 let m=s.at?findAt(s.at):null;if(m&&!rect(m)&&i){m.e.scrollIntoView({block:'center',behavior:RM.matches?'auto':'smooth'});await nap(550);}
 if(!m||!rect(m)){const e=i&&!s.at?null:tabEl(p);m=e?{e,f:null}:null;}const r=m&&rect(m);
 if(r){mark(m);const q=stand(r);await reach(q);dir=q.d;perch={m,q};if(wide())spin.classList.add(q.k==='x'?'pnx':'pny');if(wide()&&S[st].fly)spin.classList.add('fl');draw();}
 else if(Math.abs(y-floor())>4)await reach({x:corner(),y:floor()});
 open('guide',`${X}<p>${esc(s.t)}</p><div class="ba">${L.length>1?`<small>${i+1} / ${L.length}</small>`:'<small></small>'}${guest?'<button class="b s" data-a="x">둘러볼게요</button><button class="b p s" data-a="in">로그인</button>':`<button class="b p s" data-a="n">${end?'알겠어요':'다음'}</button>`}</div>`,{x:shut,in:()=>{shut();H.login();},n:guide.n=()=>end?shut():teach(p,i+1)});watchTap(document);try{const f=H.frame();if(f)watchTap(f.contentDocument);}catch{}}
// 안내창이 떠 있을 때는 화면 어디를 눌러도 다음 안내로 넘어간다. 누른 단추도 그대로 눌린다
const taps=new WeakSet();
function watchTap(d){if(!d||taps.has(d))return;taps.add(d);d.addEventListener('click',e=>{const g=guide,q=page;if(!g||!g.n||bub.hidden||bub.dataset.k!=='guide'||dragged||e.target.closest?.('.pb [data-a]'))return;setTimeout(()=>{if(guide===g&&page===q&&!bub.hidden)g.n();});},true);}
// 가리키는 것에 테두리를 두른다. 화면이 움직이면 도우미도 따라가고, 화면 밖으로 나가면 테두리를 숨긴다
function mark(m){unmark();const go=()=>{const r=rect(m);aim=r;ring.hidden=!r;if(!r)return;ring.style.transform=`translate(${r.l}px,${r.t}px)`;ring.style.width=r.r-r.l+'px';ring.style.height=r.b-r.t+'px';if(perch&&mode==='teach'&&!job){const q=stand(r);if(Math.abs(q.x-x)+Math.abs(q.y-y)>2){x=q.x;y=q.y;draw();}}};go();arrow=setInterval(go,60);}
function unmark(){clearInterval(arrow);aim=null;if(ring)ring.hidden=true;}
// ---- 먹이주기 ----
// [이름, 좋아하는 속성, 점수]. 그림은 food.png에 이 순서로 4칸씩 3줄
const FOOD=[['파오파오 열매','땅,여명',10],['칠면조 구이','불',10],['피래미오','물,악몽',10],['유그드라실','바람',10],['자몽','땅,여명',5],['닭다리','불',5],['피라냐','물,악몽',5],['풀잎','바람',5],['멜론','빛,여명,황혼',10],['포도','빛,여명,황혼',5],['어둠의 멜론','어둠,황혼,악몽',10],['튤립','어둠,황혼,악몽',5]].map(([n,e,p])=>[n,e.split(','),p]),PLAY=24,STEP=[25,60],BAN=1.9,ELC={땅:'#e0a765',물:'#62bdff',불:'#ff8062',바람:'#7fe0a4',빛:'#ffe27a',어둠:'#b9a0ff',여명:'#ffb3cf',황혼:'#ffa552',악몽:'#e07bff'};
let sheet=null,quitGame=null;
const foodPic=()=>sheet??=(async()=>{const i=new Image();i.src='art/pet/food.png';await i.decode();return i;})().catch(e=>{sheet=null;throw e;});
function drawFood(g,im,k,cx,cy,z){g.drawImage(im,k%4*150,(k/4|0)*150,150,150,cx-z/2,cy-z/2,z,z);}
const foodIcon=(im,k,z)=>{const c=document.createElement('canvas'),r=Math.min(3,devicePixelRatio||1);c.width=c.height=z*r;c.style.cssText=`width:${z}px;height:${z}px`;const g=c.getContext('2d');g.scale(r,r);g.imageSmoothingQuality='high';drawFood(g,im,k,z/2,z/2,z*.88);return c;};
// 보고 있던 화면 위로 먹이가 떨어진다. 용이 말한 속성은 점수를 얻고, 다른 속성은 잃고, 놓치면 그대로다.
// 처음에는 자기 속성을 그림과 함께 알려 주고 천천히 떨어진다. 점수가 오르면 속성이 늘고 바뀌며, 나중에는 이름만 말하고 점점 빨라진다
async function game(D=null){if(!st||mode==='grow'||mode==='game')return D?.done(true);let im;try{im=await foodPic();}catch{D?.done(true);return H.toast('먹이 그림을 불러오지 못했어요');}
 // D: 가져간 것을 되찾는 판 {goal 모아야 할 점수, done}. 점수를 채우면 바로 끝난다
 let won=false;
 shut();stop();mode='game';size();box.classList.add('play');gm.hidden=false;const best=()=>rec().h|0,own=kind==='w'?'빛':'어둠',ELS=[...new Set(FOOD.flatMap(f=>f[1]))],off=[];let on=true,keys={l:0,r:0},tx=null,cw=0,ch=0;
 const hear=(t,e,fn)=>{t.addEventListener(e,fn);off.push(()=>t.removeEventListener(e,fn));};
 gm.innerHTML='<canvas></canvas><div class="hud"><b class="gs">0</b><small class="gg"></small><span class="gl"></span><button class="b p gr" hidden>한 번 더</button><button class="gx" aria-label="게임 끝내기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><i class="gt"><i></i></i></div>';
 const cv=gm.querySelector('canvas'),g=cv.getContext('2d'),sEl=gm.querySelector('.gs'),lab=gm.querySelector('.gl'),re=gm.querySelector('.gr'),tEl=gm.querySelector('.gt i');
 const fit=()=>{const r=Math.min(2.5,devicePixelRatio||1);cw=innerWidth;ch=innerHeight;cv.width=cw*r;cv.height=ch*r;g.setTransform(r,0,0,r,0,0);g.imageSmoothingQuality='high';y=floor();x=clamp(x,w/2,cw-w/2);draw();};fit();hear(window,'resize',fit);
 const close=()=>{if(!on)return;on=false;off.forEach(f=>f());quitGame=null;gm.hidden=true;gm.innerHTML='';box.classList.remove('play','over');spin.classList.remove('wk');if(mode==='game'){stop();mode='idle';size();x=clamp(x,left(),right());y=floor();rest();}D?.done(won);};quitGame=close;
 gm.querySelector('.gx').onclick=close;
 hear(document,'keydown',e=>{if(e.key==='Escape')return close();if(box.classList.contains('over'))return;if(e.key==='ArrowLeft'){keys.l=1;tx=null;e.preventDefault();}if(e.key==='ArrowRight'){keys.r=1;tx=null;e.preventDefault();}});hear(document,'keyup',e=>{if(e.key==='ArrowLeft')keys.l=0;if(e.key==='ArrowRight')keys.r=0;});
 const aimAt=e=>{if(!e.target.closest('.hud'))tx=e.clientX;};hear(gm,'pointerdown',aimAt);hear(gm,'pointermove',aimAt);
 re.onclick=()=>{bub.hidden=true;play1();};
 async function play1(){if(D)gm.querySelector('.gg').textContent='/ '+D.goal;box.classList.remove('over');re.hidden=true;mode='game';const r=await round();if(!on)return;
  if(D){if(r.s>=D.goal){const c=rec();c.n=(c.n|0)+r.s;ate(c,r.s);if(r.s>best())c.h=r.s;save(c);won=true;return close();}lab.textContent=D.goal-r.s+'점이 모자라요';D.goal=Math.max(20,D.goal-10);re.textContent='다시 도전';re.hidden=false;box.classList.add('over');return say('아직 배고파요… 한 번 더 주세요!',2600);}
  const old=best(),nw=r.s>old;if(r.s){const c=rec();c.n=(c.n|0)+r.s;ate(c,r.s);if(nw)c.h=r.s;save(c);warm(Math.min(10,r.s/10|0),'e',40);}lab.textContent='최고 '+Math.max(old,r.s)+'점';re.textContent='한 번 더';re.hidden=!!r.got;if(r.got){close();return present(r.got,'하늘에서 이게 떨어졌어요!');}box.classList.add('over');say(low()?hungry(rec()):nw?'최고 기록이에요!':r.s>=90?'배가 빵빵해요!':r.s>=40?'잘 먹었어요!':'조금 더 먹고 싶어요.',2600);}
 play1();
 // 한 판
 async function round(){const gift=!D&&Math.random()<.12?newLoot():null,giftAt=rnd(6,PLAY-7);let gi=null,got=null;if(gift){gi=new Image();gi.src=lootSrc(gift);}let t=0,next=.7,score=0,peak=0,lv=0,want=[],love=[],bad=[],calm=0,ban=0,combo=0,sad=0,vx=0,walkT=0,last=-1,pics=[],chg=false;const it=[],pop=[],bits=[];
  const ask=()=>{love=[];bad=[];FOOD.forEach((q,i)=>(q[1].some(e=>want.includes(e))?love:bad).push(i));pics=lv<STEP.length?love.length>4?love.filter(k=>FOOD[k][2]>5):love:[];lab.replaceChildren(...pics.map(k=>foodIcon(im,k,love.length>2?31:36)),Object.assign(document.createElement('b'),{textContent:want.join(', ')}),pics.length&&love.length>2?'':'속성만');lab.classList.remove('new');lab.offsetWidth;lab.classList.add('new');const hud=lab.parentNode;hud.style.setProperty('--el',ELC[want[0]]);hud.classList.remove('chg');if(chg){hud.offsetWidth;hud.classList.add('chg');navigator.vibrate?.([35,45,35]);}ban=BAN;};
  // 먹고 싶은 속성은 처음에 자기 속성을 넣어 하나나 둘, 나중에는 하나에서 셋. 바로 앞과 같은 것은 피한다
  const pick=()=>{const was=want.slice().sort().join(),n=lv<STEP.length?(lv?2:Math.random()<.5?1:2):[1,2,2,3,3][Math.random()*5|0];for(let i=0;i<20;i++){const o=ELS.filter(e=>lv>=STEP.length||e!==own).sort(()=>Math.random()-.5);want=lv<STEP.length?[own,...o.slice(0,n-1)]:o.slice(0,n);if(want.slice().sort().join()!==was)break;}ask();},up=()=>{lv++;calm=1.6;chg=true;pick();};pick();
  sEl.textContent='0';y=floor();draw();
  await run(dt=>{if(!on)return true;t+=dt;const T=t/PLAY,hard=clamp(Math.max(peak/170,T*.55),0,1),F=floor(),Z=clamp(Math.min(cw,760)*.15,54,78),lane=Math.min(cw,820),L0=clamp(x-lane/2,0,cw-lane);
   next-=dt;if(next<=0&&t<PLAY-1.4){next=(.86-.42*hard)*rnd(.85,1.15);let k;if(Math.random()<.52)k=pickOne(love);else do k=pickOne(bad);while(k===last);last=k;const m=Z*.6;it.push({k,x:L0+m+Math.random()*(lane-m*2),y:-Z*.6,v:ch*(.27+.34*hard)*rnd(.9,1.12),r:rnd(-.3,.3),w:rnd(-1.4,1.4),z:FOOD[k][2]>5?Z:Z*.82,sw:rnd(0,6)});}
   if(gi&&t>giftAt&&!gi.on){gi.on=1;it.push({k:0,gift:1,x:L0+Z+Math.random()*(lane-Z*2),y:-Z,v:ch*.27,r:0,w:.5,z:Z*1.05,sw:0});}
   // 용 움직이기
   sad=Math.max(0,sad-dt);calm=Math.max(0,calm-dt);const lo=w*.42,hi=cw-w*.42;let to=0;if(keys.l||keys.r)to=(keys.r-keys.l)*clamp(cw*.75,420,820);else if(tx!==null){const d=clamp(tx,lo,hi)-x;to=Math.abs(d)<3?0:clamp(d*11,-1250,1250);}vx+=(to-vx)*Math.min(1,dt*14);x=clamp(x+vx*dt,lo,hi);const mv=Math.abs(vx)>40;spin.classList.toggle('wk',mv);if(mv){dir=Math.sign(vx);walkT+=dt*13;}
   sq*=Math.pow(.001,dt);rot+=((sad?Math.sin(t*38)*9:mv?clamp(vx/90,-9,9):0)-rot)*Math.min(1,dt*(sad?30:10));y=mv?F-Math.abs(Math.sin(walkT))*h*.07:F;
   const slow=chg&&ban>0?clamp((BAN-ban-.35)/.8,.3,1):1;for(const o of it){o.y+=o.v*dt*slow;o.r+=o.w*dt;o.x+=Math.sin(t*2+o.sw)*14*dt;if(!o.done&&Math.abs(o.x-x)<w*.3+o.z*.22&&o.y+o.z*.3>F-h*.82&&o.y<F-h*.12){o.done=1;if(o.gift){got=gift;sq=.2;pop.push({x:o.x,y:F-h-6,t:-.5,s:lootName(gift)+'!',c:'#ffe27a'});for(let i=0;i<18;i++)bits.push({x:o.x,y:o.y,vx:rnd(-260,260),vy:rnd(-340,-60),t:0,c:pickOne(['#ffc93c','#fff','#c79bff'])});continue;}const yes=love.includes(o.k);let p=FOOD[o.k][2],c='#ffe27a',more='';
     if(yes){if(++combo%5===0){p+=10;more='  '+combo+'개 연속!';}sq=.17;}else{p=calm?0:-Math.min(p,score);combo=0;sad=.45;c='#ff9c8f';navigator.vibrate?.(40);}
     score+=p;peak=Math.max(peak,score);sEl.textContent=score;if(score>=(STEP[lv]??STEP[1]+(lv-1)*60)&&t<PLAY-4)up();pop.push({x:o.x,y:F-h-6,t:0,s:yes?'+'+p+more:p?'−'+-p:'퉤!',c});for(let i=0;i<7;i++)bits.push({x:o.x,y:o.y,vx:rnd(-170,170),vy:rnd(-240,-40),t:0,c:yes?'#ffc93c':'#a79bb4'});}}
   for(let i=it.length;i--;){const o=it[i];if(o.y>F-o.z*.3&&!o.done){o.done=2;o.f=0;}if(o.done===2)o.f+=dt;if(o.done===1||o.f>.5)it.splice(i,1);}
   g.clearRect(0,0,cw,ch);for(const o of it){g.save();g.globalAlpha=o.done===2?Math.max(0,1-o.f*2):1;g.translate(o.x,Math.min(o.y,F-o.z*.3));g.rotate(Math.sin(o.r)*.3);g.shadowColor='#2a153055';g.shadowBlur=10;g.shadowOffsetY=3;if(chg&&calm&&pics.length&&!o.gift&&!o.done&&love.includes(o.k)){g.shadowColor='#ffe27a';g.shadowBlur=30;g.shadowOffsetY=0;drawFood(g,im,o.k,0,0,o.z);}if(o.gift){g.shadowColor='#ffd84d';g.shadowBlur=26;g.drawImage(gi,-o.z/2,-o.z/2,o.z,o.z);}else drawFood(g,im,o.k,0,0,o.z);g.restore();}
   for(const b of bits){b.t+=dt;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.globalAlpha=Math.max(0,1-b.t/.55);g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,3.4,0,7);g.fill();}for(let i=bits.length;i--;)if(bits[i].t>.55)bits.splice(i,1);
   g.textAlign='center';g.lineJoin='round';if(ban>0){ban-=dt;const a=BAN-ban,C=want.map(e=>ELC[e]),sm=cw<700,F2='px Pretendard Variable,Pretendard,sans-serif';
     // 바뀐 순간 화면이 한 번 환해지고, 테두리는 알림이 떠 있는 동안 남는다
     if(chg&&!RM.matches&&a<.5){g.globalAlpha=.42*(1-a/.5);g.fillStyle=C[0];g.fillRect(0,0,cw,ch);}
     const k=clamp(ban*4,0,1);if(chg){g.globalAlpha=k*.9;for(let i=0;i<C.length;i++){g.fillStyle=C[i];const s=ch/C.length,e=sm?7:10;g.fillRect(0,s*i,e,s);g.fillRect(cw-e,s*i,e,s);}}
     const big=sm?34:44,ic=pics.length?(sm?38:46):0,top=chg?'좋아하는 먹이가 바뀌었어요!':'이 먹이를 좋아해요!';g.font='800 '+big+F2;const W=want.map(e=>g.measureText(e).width),gap=big*.5,tw0=W.reduce((p,q)=>p+q,0)+gap*(W.length-1);g.font='700 '+(sm?15:17)+F2;const pw=Math.min(cw-28,Math.max(tw0,g.measureText(top).width,pics.length*(ic+6))+56),ph=34+big+22+(ic?ic+10:0),z=RM.matches?1:a<.14?.6+a/.14*.52:a<.26?1.12-(a-.14):1;
     g.save();g.globalAlpha=k;g.translate(cw/2,ch*.27);g.scale(z,z);g.beginPath();g.roundRect(-pw/2,-ph/2,pw,ph,24);g.fillStyle='#24122bee';g.fill();g.lineWidth=3;g.strokeStyle=C[0];g.stroke();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(top,0,-ph/2+26);g.font='800 '+big+F2;g.textAlign='left';let X=-tw0/2;want.forEach((e,i)=>{g.fillStyle=C[i];g.fillText(e,X,-ph/2+44+big/2);X+=W[i]+gap;});pics.forEach((q,i)=>drawFood(g,im,q,(i-(pics.length-1)/2)*(ic+6),ph/2-14-ic/2,ic));g.restore();g.textAlign='center';g.textBaseline='alphabetic';g.globalAlpha=1;}g.font='800 22px Pretendard Variable,Pretendard,sans-serif';g.lineJoin='round';for(const p of pop){p.t+=dt;g.globalAlpha=clamp((.95-p.t)*3,0,1);g.lineWidth=5;g.strokeStyle='#2a1530';const px=clamp(p.x,72,cw-72),py=p.y-p.t*46;g.strokeText(p.s,px,py);g.fillStyle=p.c;g.fillText(p.s,px,py);}for(let i=pop.length;i--;)if(pop[i].t>.95)pop.splice(i,1);g.globalAlpha=1;
   tEl.style.transform='scaleX('+Math.max(0,1-T)+')';tEl.parentNode.classList.toggle('low',PLAY-t<5);return t>=PLAY||!!D&&score>=D.goal;});
  spin.classList.remove('wk');rot=0;sq=0;if(on){y=floor();draw();g.clearRect(0,0,cw,ch);const y0=y;await tw(420,q=>{y=y0-Math.sin(q*Math.PI)*h*.24;});y=y0;draw();}return {s:score,got};}}
const MOOD=['안에서 톡톡 소리가 나요. 언제 깨어날까요?','아직 모르는 게 많아요. 같이 다녀요!','요즘 부쩍 크는 것 같아요.','이 모습이 끝이 아닐지도 몰라요.','작아 보여도 힘은 더 세졌어요.','다 자랐어요. 여기까지 함께해 줘서 고마워요!'];
function menu(){const can=!!(H.locked()||TALK[page]),one=lastOne();
 open('menu',`${X}<h3>${st?esc(petName()):'두 개의 알'} <span>${st?N[st]:''}</span>${st?`<button class="rn" data-a="r" aria-label="이름 바꾸기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19l1-4L16.500 4.500l3 3L9 18z"/></svg></button>`:''}</h3><ol aria-label="성장 단계">${N.map((s,i)=>one&&i===st+1?'<li class="hint"><button data-a="q">힌트받기</button></li>':`<li${i===st?' class="now" aria-current="step"':i<st?' class="ok"':''}>${i<=st?s:'?'}</li>`).join('')}</ol>${st?bondRow():''}<p>${st&&low()?hungry(rec()):st&&Math.random()<.5?FEEL[bondLv()]:MOOD[st]}</p>${can?'<button class="b p s wide" data-a="h">이 화면 설명 듣기</button>':''}<div class="bl${st&&askMotion()?" two":""}">${st?`<button data-a="g">먹이주기</button>`:''}${st?`<button data-a="l">옷장</button><button data-a="s">스탯${stat().free?` <b>${stat().free}</b>`:''}</button><button data-a="v">아레나</button>`:''}${askMotion()?'<button data-a="m">흔들기 켜기</button>':''}<button data-a="z">쉬게 하기</button></div>`,
  {x:shut,q:hint,f:bondInfo,r:()=>rename(),s:stats,v:()=>{shut();location.hash='arena';},h:()=>teach(page),l:look,g:()=>{shut();game();},m:()=>DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted'){motionOn();shut();say('이제 휴대폰을 흔들어 보세요!',3000);}else H.toast('흔들기를 허락하지 않았어요');}).catch(()=>H.toast('이 기기에서는 흔들기를 쓸 수 없어요')),z:()=>{set(false);H.toast('설정에서 다시 부를 수 있어요');}});}

// ---- 성장 ----
async function grow(){const to=st+1;stop();mode='grow';shut();size();y=floor();rot=0;draw();const born=!st;if(born){const r=rec();if(!r.k||r.hz){r.k=r.k||luck();if(r.w?.c&&!DECO[r.k][r.w.c])r.w={...r.w,c:'',t:Date.now()};delete r.hz;save(r);}if(r.k!==kind){const a=[x,floor()];if(T.on&&!T.out){x=clamp(T.x,left(),right());[T.x,T.y]=a;T.rot=0;T.k=kind;tw2.dataset.k=T.k;tw2.innerHTML=egg(T.k);twinDraw();}dress(0,r.k);}y=floor();draw();}box.classList.add('gr');const pre=DVRig.doll((rec().k||kind)+to).catch(()=>{});if(born)pic.classList.add('hatch');
 if(!RM.matches){let k=0;await run(dt=>{k+=dt;rot=Math.sin(k*(born?22:30))*(born?9:4);sc=1+k*.05;return k>1.5;});}rot=0;sc=1;await Promise.race([pre,nap(4000)]);
 const fl=document.createElement('i');fl.className='flash';fl.style.left=x+'px';fl.style.top=y-h/2+'px';fl.innerHTML=[...Array(10)].map((_,i)=>`<b style="--a:${i*36+rnd(-9,9)}deg;--r:${rnd(70,130)}px"></b>`).join('');box.append(fl);setTimeout(()=>fl.remove(),1300);await nap(RM.matches?0:170);
 pic.classList.remove('hatch');const r=rec(),back=r.s>=to;r.s=Math.max(r.s,to);save(r);dress(to);x=clamp(x,left(),right());draw();if(!RM.matches)await tw(620,t=>{sc=1+Math.sin(t*Math.PI*2.5)*.16*(1-t);});sc=1;box.classList.remove('gr');if(born){dir=x>W()/2?-1:1;draw();cry('응애!');await nap(900);if(!RM.matches)await toss();twinOff();}rest();if(page==='arena')DVArena.redo();
 const HI=['','안녕하세요! 이제 제가 도와드릴게요.','저 많이 컸죠? 이제 조금 날 수 있어요!','어엿한 성체가 됐어요! 멋있죠?','어라, 작아졌어요! 그래도 더 자란 거예요.','드디어 각성했어요! 계속 옆에 있을게요.'];
 say(back?'다시 자랐어요! 타고난 힘이 새로 정해졌어요.':HI[to],goal(rec())[to]?1500:H.on()&&(rec().sv|0)<to?2300:4200);}

// ---- 매초 살피기 ----
const typing=()=>{const f=H.frame(),a=document.activeElement===f&&f?f.contentDocument?.activeElement:document.activeElement;return !!a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/^(checkbox|radio|range|file|button)$/.test(a.type);};
const listen=d=>{if(!d||heard.has(d))return;heard.add(d);for(const e of ['pointerdown','keydown','wheel','touchmove'])d.addEventListener(e,()=>{lastIn=Date.now();},{passive:true,capture:true});};
function sync(){if(!ready)return;const p=H.page();if(p!==page){page=p;since=Date.now();quitGame?.();if(bub.dataset.k!=='grow')shut();if(vis&&mode==='idle'){size();draw();}if(!wide()&&T.on&&!T.out)twinOff();}tuckShow();
 if(!p)return hide();if(H.known()||H.on()){const k=H.tab(p);if(k&&!H.loading())add('t',k);}
 if(H.on()){const r=rec(),d=today();if(r.d.length<DAYS&&!r.d.includes(d))add('d',d);}
 if(gone()){if(H.on()||H.known()){const r=rec(),G=goal(r);let s=r.s;while(!low(r)&&s<5&&G[s])s++;if(s!==r.s||s&&!r.k){r.s=s;r.k=r.k||luck();delete r.hz;save(r);}}return hide();}
 const R0=rec(),s=shown(R0);if((s!==st||s&&(R0.k||'w')!==kind)&&mode!=='grow'&&(H.known()||H.on()||s>st)){dress(s,R0.k||'w');if(vis&&mode==='idle')rest();}
 if(doll&&JSON.stringify(R0.w||0)!==wornAt)rewear();if((st?ups(R0):0)!==wingN)wing();if(st&&T.on&&!T.gone&&mode!=='grow'&&mode!=='busy')twinOff();if(!vis){enter();if(!st)setTimeout(()=>{if(vis&&!st&&wide())twinOn();},180);}else if(!st&&!T.on&&mode==='idle'&&wide())twinOn();}
function tick(){if(document.hidden)return;sync();if(!vis)return;if(T.on)twinGo();let d;try{d=H.frame()?.contentDocument;}catch{}listen(document);listen(d);const now=Date.now(),dlg=!!$('dialog[open]');
 box.classList.toggle('duck',matchMedia('(pointer:coarse)').matches&&typing());if(mode==='teach'&&H.on()&&!st)return shut();if(mode!=='idle'||dlg||box.classList.contains('duck'))return;
 if(Math.abs(y-floor())>2||x>W()-w/3){x=clamp(x,left(),right());y=floor();draw();}
 if(!wide()&&Math.abs(x-corner())>6&&(bub.hidden||bub.dataset.k==='say')){stop();mode='busy';return void walk(corner()).then(rest);}
 const r=rec();if(low(r)&&r.s>st&&!lack(r)){r.lo={v:0,t:now};save(r);return void grow();}if(!low()&&H.on()&&st<5&&now-since>700&&(bub.hidden||!st||bub.dataset.k==='grow')&&goal(r)[st])return void grow();
 if(tell&&now-tell.t>3e4)tell=null;if(tell&&tell.p===page&&!H.loading()&&now-since>600){const k=tell.k;tell=null;return teach(k);}
 if(owed&&!guide&&(bub.hidden||bub.dataset.k==='say'))return pay();
  if(!bub.hidden){nextMove=Math.max(nextMove,now+6e3);return;}
 if(st&&low(r)&&!r.lo.i){r.lo.i=1;save(r);return lowCard();}if(bondNew)return bondUp();
  if(H.on()&&st&&!low()&&(r.sv|0)<r.s&&now-since>1500&&!typing())return statUp();
  if(H.on()&&st&&!r.nm&&!r.na&&now-since>9e3&&!typing()){r.na=1;save(r);return open('name','<p><b>제 이름을 지어 주실래요?</b></p><p>언제든 저를 눌러서 바꿀 수 있어요.</p><div class="ba"><small></small><button class="b s" data-a="x">나중에</button><button class="b p s" data-a="g">지어 줄게요</button></div>',{x:shut,g:()=>rename()});}
  if((H.known()||H.on())&&!H.loading()&&now-since>1100&&!r.g.includes(H.locked()?'lock':page)&&(H.locked()||TALK[page])){add('g',H.locked()?'lock':page);return teach(page);}
 if(st&&!H.loading()&&now-since>1800&&!typing()&&!(r.fd?.d===today()&&r.fd.v)){warm(10,'v',10);nextMove=now+9e3;return say(pickOne(HELLO[bondLv()]),3200);}
  if(now>wishAt&&now-lastIn<12e4&&!typing()){wishAt=now+rnd(15e4,27e4);const t=st&&bondLv()<4&&Math.random()<.35?bondHint():wish(r);if(t){nextMove=now+9e3;return say(t,4200);}}
 if(RM.matches||now<nextMove)return;nextMove=now+rnd(14e3,30e3);
 if(wide()&&boos<3&&now-lastBoo>24e4&&now-lastIn>5e3&&now-lastIn<12e4&&!typing()&&Math.random()<.5){boos++;lastBoo=now;return void pickOne([boo,peek])();}
 const v=Math.random();if(v<(wide()?.2:.5))flip();else if(wide())stroll(v);}
async function stroll(v){stop();mode='busy';const span=(right()-left())*(small()?.55:.45);const far=Math.abs(corner()-x)>span*.5,tx=far?corner():corner()-rnd(.25,1)*span;if(S[st].fly&&v>.6)await fly(clamp(tx,left(),right()),floor());else await walk(tx);rest();}
function set(on){localStorage.removeItem(TUCK);if(on){localStorage.removeItem(OFF);sync();}else{localStorage.setItem(OFF,'1');hide();}tuckShow();}

return {
 start(o){H=o;box=document.createElement('div');box.id='pet';box.innerHTML='<i class="sh"></i><div class="ring" hidden></div><button class="tw" type="button" tabindex="-1" aria-label="또 다른 알" hidden></button><div class="gm" hidden></div><div class="pt"><div class="sp"><div class="fc"><button class="pi" type="button"></button></div></div><div class="halo" hidden><i></i><i></i><i></i><i></i></div></div><button class="hb" type="button" aria-label="도우미 숨기기" title="도우미 숨기기" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button><div class="pb" role="status" hidden></div>';document.body.append(box);tuckB=box.querySelector('.hb');tuckB.onclick=()=>tuck(true);tuckT=document.createElement('button');tuckT.id='petT';tuckT.type='button';tuckT.hidden=true;tuckT.title='도우미 부르기';tuckT.setAttribute('aria-label','도우미 부르기');tuckT.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';tuckT.onclick=()=>tuck(false);document.body.append(tuckT);pet=box.querySelector('.pt');spin=box.querySelector('.sp');face=box.querySelector('.fc');pic=box.querySelector('.pi');shade=box.querySelector('.sh');bub=box.querySelector('.pb');ring=box.querySelector('.ring');tw2=box.querySelector('.tw');halo=box.querySelector('.halo');gm=box.querySelector('.gm');if(!askMotion())motionOn();else DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted')motionOn();}).catch(()=>{});setInterval(()=>{const a=screenX-winAt[0],b=screenY-winAt[1];winAt=[screenX,screenY];const v=Math.abs(a)>Math.abs(b)?a:b;if(vis&&Math.abs(v)>24)shook(v,-a);},70);lastBoo=Date.now()-15e4;{const r=rec();dress(shown(r),r.k||'w');}hands();twinHands();if(RM.matches)new MutationObserver(()=>paint(.001)).observe(spin,{attributes:true,attributeFilter:['class']});ready=true;setInterval(()=>{try{tick();}catch(e){console.error(e);}},700);addEventListener('resize',()=>{if(!vis)return;size();if(mode==='teach')return shut();if(mode==='idle'){x=clamp(x,left(),right());y=floor();draw();}});sync();},
 sync(){try{sync();}catch(e){console.error(e);}},merge,stat,statView,ups,setUps,wings,rename,named,rec1:rec,worn,H:(k,s)=>K[k].S[s].H,bond:v=>{const r=rec();r.f=v;save(r);},rec:()=>{try{return JSON.parse(localStorage.getItem(KEY));}catch{return null;}},on:()=>!localStorage.getItem(OFF),set,put,play:(n,v)=>({tell:()=>{tell={...v,t:Date.now()};},boo,peek,flip,tumble,game,attack,look,glide:async()=>{stop();mode='busy';await glide(v||0);rest();},at:()=>{stop();[x,y]=v;draw();},seal,give:()=>present(v,'이걸 물고 왔어요!'),fetch:async()=>{stop();mode='busy';owe(v,'날아갔다가 이걸 물고 왔어요!');x=-w;y=innerHeight*.25;await fly(corner(),floor(),1500);rest();pay();},dizzy:async()=>{stop();await dizzy();rest();}}[n]?.()),sulk:n=>sulk(n)};
})();
