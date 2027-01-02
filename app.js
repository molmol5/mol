/*! 제작·권리자: 몰라모르겠다고. 허락 없는 복제·추출·재구현 금지. */
(()=>{'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),INV='midgard-boss-inventory-v1',TEAM='midgard-team-v1',DOM='@id.guildwar.app';
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,LOCK=I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>').replace('<svg','<svg class="lk"');
// 메뉴: 큰 메뉴 > 탭 > 보기. 보기: [주소, 이름, 모듈, 모듈 안 탭, 잠금]. 이름 없는 탭은 메뉴에 안 보이고 다른 화면의 링크로만 간다
const MENU={home:{n:'홈',i:I('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>')},
 box:{n:'동굴',i:I('<path d="M2 20 4 13.5 7.5 11 9.5 5.5 13.5 4 17 8 19.5 9.5 22 20z"/><path d="M7.5 20c0-4.5 1.8-7 4.5-7s4.5 2.5 4.5 7l-2.2-1.3L12 20l-2.3-1.3z" fill="currentColor"/>'),t:[['용·장비 입력',[['inv','','jorm','inventory']]],['정령 판별',[['spirit','판별하기','spirit'],['sa','길드전 정령 분석','guild','sa'],['bb','길드전 버프별 비교','guild','b','bb',1]]],['내 스펙 요약',[['mine','','guild','r']]]]},
 jorm:{n:'잠식된 요르문간드',s:'잠욜문',i:I('<path d="M10.2 14 3.4 14.2 2.4 12.2 3.8 10.2 9 8.2C11.6 4.8 15.6 3 21 2.6c-3 1.6-5 3.4-6 6l5.6.6-4.2 3 4 2.8-3.8.8c.8 1.6 1 3.4.8 5.4"/><path d="M10.2 14 4.8 17l1.6 1.8 4.6-1c.6 1 .6 2.2 0 3.4"/><path d="m9.4 11 2 .5"/>'),t:[['내 팀',[['team','','jorm','team']]],['최적화',[['opt','','jorm','optimize']]],['전투 시뮬레이션',[['battle','','jorm','battle']]],['고점으로',[['growth','다음에 키울 것','jorm','growth','jorm'],['peak','고점 찾기','jorm','spiritHigh','jorm']]]]},
 war:{n:'길드전',i:I('<path d="m5 4 14 14M19 4 5 18M4 15l5 5M20 15l-5 5"/>'),t:[['공격 세팅',[['atk','','guild','a']]],['길뚫기',[['road','','guild','p','road',1]]],['모의전투',[['three','','guild','x']]],['길드',[['gm','길드원','guild','gm','share'],['gdr','길드 드래곤','guild','g','guild']]],['',[['week','','guild','w']]]]},
 colo:{n:'콜로세움',i:I('<path d="M3 9c0-2.2 4-4 9-4s9 1.8 9 4-4 4-9 4-9-1.8-9-4z"/><path d="M3 9v7c0 2.2 4 4 9 4s9-1.8 9-4V9M8 13v6.500M12 13.500V20M16 13v6.5"/>'),t:[['솔로',[['solo','','colo','solo']]],['태그',[['tag','','colo','tag']]],['토너먼트',[['tour','','colo','tour']]],['모의전투',[['sim','','colo','sim','colo']]]]},
 arena:{n:'도우미 아레나',s:'아레나',i:I('<path d="M12 3.200 19 6v5.600c0 4.400-2.800 7.300-7 9.200-4.200-1.900-7-4.800-7-9.200V6z"/><path d="m9 9 6 6M15 9l-6 6"/>')},
 dex:{n:'도감',i:I('<path d="M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2zM5 20a1 1 0 0 0 1 1h13v-3"/>'),m:'dex'}};
const VI={'home':'<path d="M4 11.2 12 4.5l8 6.7V19a1.2 1.2 0 0 1-1.2 1.2H15V14H9v6.2H5.2A1.2 1.2 0 0 1 4 19z"/>',
 'box/inv':'<path d="M2 20 4 13.5 7.5 11 9.5 5.5 13.5 4 17 8 19.5 9.5 22 20z"/><path d="M7.5 20c0-4.5 1.8-7 4.5-7s4.5 2.5 4.5 7l-2.2-1.3L12 20l-2.3-1.3z" fill="currentColor"/>','box/mine':'<path d="M5 20V11M10 20V5M15 20v-7M20 20V8"/>','box/spirit':'<path d="M12 3.5c.9 4.8 3.2 7.2 8 8-4.8.9-7.1 3.2-8 8-.9-4.8-3.2-7.1-8-8 4.8-.8 7.1-3.2 8-8z"/>',
 'jorm/team':'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>','jorm/opt':'<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.4"/><circle cx="8.5" cy="17" r="2.4"/>','jorm/battle':'<path d="M3.5 12h4l2.6-7 4 14 2.6-7h3.8"/>','jorm/growth':'<path d="m4 17 5.5-6 4 3.5L20 7M15 7h5v5"/>',
 'war/atk':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>','war/road':'<circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="5.5" r="2.2"/><path d="M8.2 18.5H15a3.3 3.3 0 0 0 0-6.6H9a3.2 3.2 0 0 1 0-6.4h6.8"/>','war/three':'<path d="m5 4 14 14M19 4 5 18M4 15l5 5M20 15l-5 5"/>','colo/solo':'<circle cx="12" cy="7.5" r="3.8"/><path d="M4.5 20.500c0-4 3-7 7.5-7s7.5 3 7.5 7"/>','colo/tag':'<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10.5" r="2.2"/><circle cx="19" cy="10.5" r="2.2"/><path d="M6.8 20c0-3.4 2-5.8 5.2-5.800s5.2 2.4 5.2 5.800M2 18.500c0-2.2 1-3.6 2.8-4M22 18.500c0-2.2-1-3.6-2.8-4"/>','colo/sim':'<path d="m5 4 14 14M19 4 5 18M4 15l5 5M20 15l-5 5"/>','colo/tour':'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.5 3.4 4.800M17 6h3c0 3-1 4.5-3.4 4.800M12 14v4M8 20.500h8M9.5 20.500c0-1.5 1-2.5 2.5-2.500s2.5 1 2.5 2.5"/>','war/gm':'<circle cx="9" cy="8.5" r="3.5"/><path d="M3 20c0-3.6 2.5-6 6-6s6 2.4 6 6M16 5.4a3.5 3.5 0 0 1 0 6.2M17.5 14.4c2.2.8 3.5 2.8 3.5 5.6"/>','arena':'<path d="M12 3.200 19 6v5.600c0 4.400-2.800 7.300-7 9.200-4.200-1.900-7-4.800-7-9.200V6z"/><path d="m9 9 6 6M15 9l-6 6"/>','dex':'<path d="M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2zM5 20a1 1 0 0 0 1 1h13v-3"/>'},AR=I('<path d="m9 5 7 7-7 7"/>').replace('<svg','<svg class="ar"');
const VIEWS={};for(const k in MENU)for(const [n,L] of MENU[k].t||[])for(const v of L)VIEWS[k+'/'+v[0]]={p:k+'/'+v[0],k,s:v[0],tab:n,name:v[1]||n,m:v[2],t:v[3],need:v[4],hid:v[5],sib:L};
const TIER={jorm:'잠식된 요르문간드 심화',guild:'길드 드래곤',bb:'길드전 버프별 비교',colo:'콜로세움 모의전투',inf:'아레나 무제한 도전',road:'길뚫기',share:'길드 공유',arena:'도우미 아레나'};
let A,F,me=null,id='',nick='',nickT=0,msgT=0,msgOn=false,fcode='',pendFc='',lockA=false,grant={},admin=false,mst=false,two=false,bye='',mods={},cur='home',last=null,saveT=0,cloud={t:0,ok:false,h:''},busySync=false,pendId='',on=false,ready=false,fail='',after=null,shown=false,cover=true;

const eul=w=>{const c=w.charCodeAt(w.length-1);return w+(c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28===0?'를':'을');};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600);};
const ask=(t,yes,no='취소')=>new Promise(r=>{const d=$('#dlg');d.innerHTML=`<p>${t}</p><div class="acts"><button class="b" value="">${no}</button>${yes?`<button class="b p" value="1">${yes}</button>`:''}</div>`;const end=v=>{d.onclick=d.oncancel=null;r(v);};d.onclick=e=>{const b=e.target.closest('button');if(b){d.close();end(b.value==='1');}};d.oncancel=()=>end(false);d.showModal();});
// 사진·영상을 다 읽으면 찾은 것을 한 팝업에 모아 보여 준다. 어느 단추를 눌렀는지 돌려준다
const readDone=async o=>{const d=$('#dlg');while(d.open)await new Promise(r=>d.addEventListener('close',r,{once:true}));
 return new Promise(r=>{d.innerHTML=`<h2>${o.t}</h2>${o.L.length?`<dl class="got">${o.L.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''}${o.p.map(t=>`<p class="gotp">${t}</p>`).join('')}<div class="acts up">${o.act.map(([k,n],i)=>`<button class="b${i?'':' p'}" value="${k}">${n}</button>`).join('')}</div>`;
  const end=v=>{d.onclick=d.oncancel=null;r(v);};d.onclick=e=>{const b=e.target.closest('button');if(b){d.close();end(b.value);}};d.oncancel=()=>end('');d.showModal();});};
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}},jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
const js=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('인터넷 연결을 확인해 주세요.'));document.head.append(s);});
const gz=async(t,dec)=>{const st=new Blob([t]).stream().pipeThrough(dec?new DecompressionStream('gzip'):new CompressionStream('gzip'));return new Uint8Array(await new Response(st).arrayBuffer());};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);},ub64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const pack=async s=>b64(await gz(s)),unpack=async s=>new TextDecoder().decode(await gz(ub64(s),true));
const ERR=e=>({'auth/invalid-credential':'아이디나 비밀번호가 틀렸어요.','auth/wrong-password':'아이디나 비밀번호가 틀렸어요.','auth/user-not-found':'없는 아이디예요.','auth/email-already-in-use':'이미 있는 아이디예요.','auth/weak-password':'비밀번호는 6자 이상이어야 해요.','auth/too-many-requests':'너무 많이 시도했어요. 잠시 뒤 다시 해 주세요.','auth/network-request-failed':'인터넷 연결을 확인해 주세요.','permission-denied':'권한이 없어요.','unavailable':'인터넷 연결을 확인해 주세요.','resource-exhausted':'지금 이용이 많아 서버가 잠시 쉬고 있어요. 나중에 다시 해 주세요.'})[e&&e.code]||(e&&e.message)||'문제가 생겼어요.';

// ---- 계정별 저장: 이 브라우저의 잠식된 요르문간드·동굴 저장 내용을 계정에 통째로 맞춘다 ----
const SKIP=/^midgard-(theme|regression|long-run|restored|setup)/,keys=()=>Object.keys(localStorage).filter(k=>/^(midgard-|dv-box-)/.test(k)&&!SKIP.test(k)).sort();
const snap=()=>JSON.stringify(Object.fromEntries(keys().map(k=>[k,localStorage.getItem(k)])));
const wipe=()=>{keys().forEach(k=>localStorage.removeItem(k));localStorage.removeItem('dv-guild');};
const put=s=>{wipe();for(const [k,v] of Object.entries(JSON.parse(s)))if(/^(midgard-|dv-box-)/.test(k)&&typeof v==='string')localStorage.setItem(k,v);};
const doc=()=>F.doc(`users/${me.uid}/app/box`);
async function cloudLoad(p){const d=await p,x=d.exists?d.data():null,mine=localStorage.getItem('dv-uid')===me.uid;
 if(x){const s=await unpack(x.s);if(!mine||!localStorage.getItem('dv-dirty'))put(s);else if(s!==snap()&&x.t!==jget('dv-t',0)){if(await ask('다른 기기에서 저장한 내용이 있어요. 이 기기에도 아직 저장하지 못한 내용이 있어요.','다른 기기 내용 쓰기','이 기기 내용 쓰기'))put(s);}cloud.t=x.t;}
 else if(!mine)wipe();
 localStorage.setItem('dv-uid',me.uid);cloud.ok=true;cloud.h=x?snap():'';jset('dv-t',cloud.t);localStorage.removeItem('dv-dirty');}
async function cloudSave(force){clearTimeout(saveT);if(!me||!cloud.ok)return;try{mods.jorm?.api?.flush();}catch{}const s=snap();if(s===cloud.h&&!force)return;localStorage.setItem('dv-dirty','1');
 try{const z=await pack(s),t=Math.max(Date.now(),cloud.t+1);if(z.length>1e6)throw new Error('저장할 내용이 너무 커요. 안 쓰는 팀 프리셋을 지워 주세요.');
  await F.runTransaction(async x=>{const d=await x.get(doc());if(!force&&d.exists&&d.data().t!==cloud.t)throw Object.assign(new Error(),{code:'dv/other'});x.set(doc(),{s:z,t});});
  cloud.t=t;cloud.h=s;jset('dv-t',t);localStorage.removeItem('dv-dirty');if(bar.s)bar('');}
 catch(e){if(e.code==='dv/other'&&noPet(s)===noPet(cloud.h)){cloud.h=s;localStorage.removeItem('dv-dirty');}else if(e.code==='dv/other'){cloud.ok=false;bar('다른 기기에서 저장한 내용이 있어요.',[['그 내용 불러오기',()=>{localStorage.removeItem('dv-dirty');location.reload();}],['지금 화면으로 덮어쓰기',()=>{cloud.ok=true;cloudSave(true);}]]);}else{bar('계정에 저장하지 못했어요. 이 기기에는 남아 있어요. '+esc(ERR(e)),[['다시 저장',()=>cloudSave()]]);}bar.s=!$('#bar').hidden;}}
const noPet=s=>{try{const o=JSON.parse(s);delete o['dv-box-pet'];return JSON.stringify(o);}catch{return s;}};
const saveSoon=()=>{clearTimeout(saveT);saveT=setTimeout(cloudSave,2500);};
setInterval(()=>{if(me&&cloud.ok&&snap()!==cloud.h)saveSoon();},5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cloudSave();});
// bar.s: 저장하지 못했다는 알림일 때만 켠다. 다시 저장되면 그 알림만 지운다
function bar(t,acts=[]){bar.s=false;const e=$('#bar');e.hidden=!t;e.innerHTML=t?`<span>${t}</span>`+acts.map((a,i)=>`<button class="b s" data-i="${i}">${a[0]}</button>`).join(''):'';e.onclick=v=>{const b=v.target.closest('button');if(b){acts[b.dataset.i][1]();}};}

// ---- 동굴 ----
const fresh=()=>{const g=()=>Object.fromEntries([33,34,35,36,38,40,42,44].map(l=>[l,0]));return {version:3,gems:{hp:g(),atk:g(),def:g()},accessories:[],spirits:[],pendants:[],pendantConfig:{moonQty:0,sunQty:0,autoOptimize:true},dragons:[],potions:{dodge:{6:0,7:0,8:0},crit:{6:0,7:0,8:0}},nextId:1};};
const getInv=()=>mods.jorm?.api?mods.jorm.api.getInv():Object.assign(fresh(),ready&&!me?{}:jget(INV,{}));
const setInv=o=>{if(mods.jorm?.api)mods.jorm.api.setInv(o);else jset(INV,o);saveSoon();};
const nk=Spec.nameKey,NM=new Map();DEXN.forEach(d=>[d[1],...d[4].split('/')].forEach(n=>{const k=nk(n);if(k&&!NM.has(k))NM.set(k,d);}));
const hasDragon=(v,d)=>v.dragons.some(x=>NM.get(nk(x.name))===d||nk(x.name)===nk(d[1]));
function addDragon(d){const v=getInv();if(!['공방','체방','체공','공격','방어','체력','공각'].includes(d[3])){toast('이 용은 팀에 쓸 수 없는 타입이에요.');return false;}if(hasDragon(v,d))return true;if(!gate({fn:()=>{addDragon(d);mods.dex?.api?.refresh?.();},why:`로그인하면 ${eul(d[1])} 동굴에 넣어요.`}))return false;v.dragons.push({id:v.nextId++,name:d[1],type:d[3]==='공각'?'공각':d[3]+'형',element:d[2]==='빛'?'light':d[2]==='어둠'?'dark':'neutral',qty:1});setInv(v);pull();toast(`${eul(d[1])} 동굴에 넣었어요`);return true;}
function dropDragon(d){if(!on)return;const v=getInv(),n=v.dragons.length;v.dragons=v.dragons.filter(x=>NM.get(nk(x.name))!==d);if(v.dragons.length!==n){setInv(v);pull();toast(`${eul(d[1])} 동굴에서 뺐어요`);}}
// 길드전 화면과 맞추기
function pull(){const G=mods.guild?.api;if(!G||busySync||!G.ok())return;const late=()=>{clearTimeout(pull.t);pull.t=setTimeout(pull,1000);};if(G.busy())return late();const g=G.g();if(!g.main)return;const J=mods.jorm?.api;if(J&&J.busy())return late();busySync=true;
 try{const v=getInv(),r=Spec.sync(v,g,G.dex);if(r.dir){G.setLink(JSON.parse(JSON.stringify(r.link)));if(r.dir!=='g')setInv(v);if(r.dir!=='s')G.apply();}}catch(e){console.error(e);bar('동굴과 길드전을 맞추지 못했어요. 새로고침해 주세요.');}finally{busySync=false;}}

// 동굴이 비었을 때 알리는 줄. 요르문간드, 길드전, 콜로세움이 같은 것을 화면 맨 위에 쓴다
const NONE=t=>`<div class="dv-none"><p><b>${t}</b><span>가진 용과 장비를 넣으면 가장 좋은 세팅을 찾아 드려요.</span></p><button type="button">동굴에 넣기</button></div>`;
function blankNote(){const x=VIEWS[cur],M=x&&mods[x.m],a=M?.api;if(!a||x.m!=='jorm'&&x.m!=='guild')return;let d;try{d=M.el.contentDocument;}catch{return;}for(const b of d.querySelectorAll('[data-fit]'))b.textContent=geared()?'내 장비로 최적화':'내 장비 넣기';let t='',at=null,num=false;
 if(x.m==='jorm'){const v=getInv();if(['opt','growth'].includes(x.s)){if(!geared(v))t=v.dragons.length?'동굴에 장비가 없어요':'동굴이 비어 있어요';at=d.querySelector(`#tab-${x.t}>.panel>.u-split`);}}
 else if(x.s==='atk'&&a.blank){const b=a.blank();if(b.own)t='동굴이 비어 있어요';num=b.own&&b.team;at=d.querySelector('.res');}
 d.documentElement.classList.toggle('nonum',num);d.documentElement.classList.toggle('nogear',!!t);const o=d.getElementById('dvNone');if(o&&t&&o.dataset.t===x.p+t)return;o?.remove();if(!t||!at)return;const e=d.createElement('div');e.id='dvNone';e.dataset.t=x.p+t;e.innerHTML=NONE(t);e.querySelector('button').onclick=()=>go('box/inv');at.before(e);}
// 예시 팀 안내 옆의 단추: 장비가 있으면 최적화로, 없으면 장비를 넣으러 간다
function geared(v=getInv()){const n=o=>Object.values(o||{}).some(q=>q&&typeof q==='object'?n(q):+q>0);return !!(v.accessories.length||v.spirits.length||v.pendants.length||n(v.gems)||n(v.potions)||+v.pendantConfig?.moonQty>0||+v.pendantConfig?.sunQty>0);}
// 안쪽 화면에 열어 둔 창은 다른 메뉴로 갈 때 닫는다. 계산이 도는 창은 그대로 둔다
function shutIn(){for(const k in mods)try{const d=mods[k].el.contentDocument,w=d.defaultView;for(const e of d.querySelectorAll('dialog[open]'))if(e.id!=='top-progw')e.close();if([...d.querySelectorAll('.formation-modal,.board-full')].some(e=>!e.hidden&&!e.classList.contains('hidden')))d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));}catch{}}
const spKey=x=>JSON.stringify([x.slots.map(q=>[q.stat,q.mode]),x.bonus]),looks=()=>{const o=jget('dv-sp-look',{});return me&&o.u===me.uid&&o.m||{};},alike=(a,b)=>{const p=atob(a),q=atob(b);if(p.length!==q.length)return true;let t=0;for(let i=0;i<p.length;i++)t+=Math.abs(p.charCodeAt(i)-q.charCodeAt(i));return t/p.length<10;};
const spAsk=(n,all)=>new Promise(r=>{const d=$('#dlg');d.innerHTML=`<p>옵션이 정확히 똑같은 정령이 ${all>1?n+'마리 ':''}있습니다. 그대로 넣으시겠습니까?</p><div class="acts up"><button class="b p" value="1">그대로 넣기</button>${n<all?'<button class="b" value="2">똑같은 것만 빼고 넣기</button>':''}<button class="b" value="">취소</button></div>`;const end=v=>{d.onclick=d.oncancel=null;r(v);};d.onclick=e=>{const b=e.target.closest('button');if(b){d.close();end(b.value);}};d.oncancel=()=>end('');d.showModal();});
window.DVHost={nick:()=>nick,readDone,none:NONE,toFit(){if(!geared())return go('box/inv');go('jorm/opt');spot('jorm/opt','최적 조합 계산');},colSet(){go('set');spot('set','컬렉션');},
 ready(m){const x=mods[m];if(!x)return;x.api=x.el.contentWindow.__mod;x.wait?.remove();x.wait=null;if(m==='guild')pull();menu();if(x.want){const t=x.want;x.want=null;x.api.go(t);}setTimeout(blankNote,60);},
 changed(){clearTimeout(DVHost.t);DVHost.t=setTimeout(()=>{pull();week();blankNote();},900);},
 tab(m,t){if(!mods[m]||mods[m].el.hidden||mods[m].want||$('#frames').hidden)return;const x=Object.values(VIEWS).find(v=>v.m===m&&v.t===t);if(!x||x.p===cur||(x.need&&!open(x.need)))return;cur=x.p;try{history.replaceState(null,'','#'+cur);}catch{}menu();setTimeout(blankNote,60);},
 squad(){if(me&&(cur.startsWith('jorm/')||cur==='box/inv'))menu();},
 lock(n){if(/2군/.test(n||''))lockTwo();else toast('잠긴 기능이에요');},can:k=>open(k),
 // 길드전 정령 분석에서 넣은 사진을 정령 판별 화면의 읽기 기능으로 읽는다
 // 정령 그림과 이름이 보이는 부분의 생김새를 이 기기에만 적어 두고, 옵션이 같은 정령을 넣을 때 정말 같은 정령인지 견준다
 async spiritLook(f){try{const had=!!mods.spirit,M=await load('spirit');if(!had){M.el.hidden=true;if(M.wait)M.wait.hidden=true;}await until(()=>M.el.contentWindow?.SpiritLook);return await M.el.contentWindow.SpiritLook(f);}catch{return '';}},
 spDup(x,q,B){const K=looks()[spKey(x)]||[],hit=y=>!x.look||!y||alike(x.look,y);return q>0&&(!x.look||K.length<q||K.some(hit))||!!B&&B.some(hit);},
 // 넣기 직전에 부른다. 넣을 것만 돌려주고, 취소하면 null
 async spPut(L,have){const S={},d=L.map(x=>{const B=S[spKey(x)]||(S[spKey(x)]=[]),h=DVHost.spDup(x,have(x),B);B.push(x.look||'');return h;}),n=d.filter(Boolean).length;let out=L;
  if(n){const a=await spAsk(n,L.length);if(!a)return null;if(a==='2')out=L.filter((x,i)=>!d[i]);}
  if(me){const m=looks();for(const x of out){if(!x.look)continue;const k=spKey(x);m[k]=[...(m[k]||[]),...Array(Math.min(9,x.qty||1)).fill(x.look)].slice(-12);}const e=Object.entries(m).slice(-400);jset('dv-sp-look',{u:me.uid,m:Object.fromEntries(e)});}
  return out;},
 // 옛 기기에서 영상을 읽는 동안: 메뉴를 잠그고 도우미를 쉬게 한다
 busy(on){document.documentElement.classList.toggle('rd',!!on);},
 // 영상 열기: 파일을 고른 바로 그 순간에 부른다. 아이폰은 한 번 틀어 주지 않으면 첫 장면을 안 내주거나 그대로 멈출 때가 있어,
 // 소리 없이 틀었다 멈추고, 그래도 안 열리면 새로 만들어 다시 연다. 읽는 동안 안내 영상은 쉬게 한다
 video(f,doc){let v=null,u='',t=0,n=0,bad=0,end=false,ok,no;const ready=new Promise((a,b)=>{ok=a;no=b;}),root=doc.documentElement,rest=[];ready.catch(()=>{});
  const drop=()=>{clearTimeout(t);if(!v)return;const x=v;v=null;x.onloadeddata=x.oncanplay=x.onerror=null;try{x.pause();x.removeAttribute('src');x.load();}catch{}x.remove();URL.revokeObjectURL(u);},
   play=()=>{const x=v;if(x&&x.readyState<2)x.play().then(()=>{if(x.readyState>=2)x.pause();},()=>{});},
   got=()=>{const x=v;if(!x||x.readyState<2||!x.videoWidth)return;clearTimeout(t);x.onloadeddata=x.oncanplay=x.onerror=null;x.pause();doc.removeEventListener('touchend',play);doc.removeEventListener('click',play);ok(x);},
   make=()=>{drop();if(end)return;if(n++>=3)return no(new Error('open'));v=doc.createElement('video');v.muted=v.defaultMuted=v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';
    v.onloadeddata=v.oncanplay=got;v.onerror=()=>{if(++bad>1)no(new Error('open'));else{clearTimeout(t);t=setTimeout(make,400);}};doc.body.append(v);v.src=u=URL.createObjectURL(f);v.load();play();t=setTimeout(make,1000+n*4000);};
  root.dataset.rd='1';for(const x of doc.querySelectorAll('video'))if(!x.paused){rest.push(x);x.pause();}
  doc.addEventListener('touchend',play);doc.addEventListener('click',play);make();
  return {ready,stop(){if(end)return;end=true;drop();no(new Error('stop'));doc.removeEventListener('touchend',play);doc.removeEventListener('click',play);delete root.dataset.rd;for(const x of rest)x.play().catch(()=>{});}};},
 async readClip(f,o){const V=this.video(f,o.doc||document);try{const w=await spiritWin();return await w.SpiritClip(f,{...o,V});}finally{V.stop();}},
 async readSpirit(f){const had=!!mods.spirit,M=await load('spirit');if(!had){M.el.hidden=true;if(M.wait)M.wait.hidden=true;}await until(()=>M.el.contentWindow?.SpiritShot);return M.el.contentWindow.SpiritShot.readFile(f);},
 // 길드에 막 가입했을 때: 도우미가 닉네임 칸을 짚어 준다
 joined(){DVPet.play('tell',{k:'join',p:'box/mine'});},admin:()=>admin,
 spiritCount(s){const k=x=>JSON.stringify([x.slots.map(q=>[q.stat,q.mode]),x.bonus]);return getInv().spirits.filter(x=>k(x)===k(s)).reduce((a,x)=>a+(+x.qty||0),0);},
 // 콜로세움 화면에 넘기는 것: 동굴, 도감, 용 능력치(본계 기준)
 marks:()=>Object.fromEntries(Spec.marks(getInv().dragons)),getInv,key:nk,dex:n=>NM.get(nk(n))||null,go:p=>go(p),saved:saveSoon,invHash:()=>Spec.simHash(getInv()),pic:i=>{const d=DEXN.find(x=>String(x[0])===String(i));return d?pic(d):'';},
 async base(){const d=await guildDoc();if(!d||!d.a)return {roster:[],col:[240,60,60]};const p=d.prof,m=p&&p.list&&p.list[0],o=m&&p.cur!==m.id?p.data?.[m.id]||{}:{'a.roster':d.a.roster,'a.col':d.a.col},c=(o['a.col']||[]).map(Number);return {roster:o['a.roster']||[],col:c.length===3&&c.every(Number.isFinite)?c:[240,60,60]};},
 kinds(t,e){const E=['땅','물','불','바람','빛','어둠','여명','황혼','악몽'][e],v=getInv(),L=DEXN.filter(d=>d[3]===t&&(!E||d[2]===E)&&!/p1\.webp$/.test(d[5])),own=L.filter(d=>hasDragon(v,d));return [...own,...L.filter(d=>!own.includes(d))].slice(0,3).map(d=>d[1]);},
 dragonNames(){return [...new Set(getInv().dragons.map(d=>d.name).filter(Boolean))];},
 result(r){if(r.damage==null)return;const L=jget('dv-box-log',[]);L.unshift({t:Date.now(),d:Math.round(r.damage),k:r.defeated,s:r.squad});jset('dv-box-log',L.slice(0,30));saveSoon();},
 addSpirits(L){if(!gate({why:'로그인하면 읽은 정령을 동굴에 넣을 수 있어요. 지금 화면은 그대로 남아 있어요.'}))return false;const v=getInv(),k=x=>JSON.stringify([x.slots.map(q=>[q.stat,q.mode]),x.bonus,x.boundType||'any',x.boundElement||'any',x.boundBy==='name'?x.boundName:'']);for(const s of L){const e=v.spirits.find(x=>k(x)===k(s));if(e)e.qty=(+e.qty||0)+s.qty;else v.spirits.push({id:v.nextId++,name:'',...JSON.parse(JSON.stringify(s))});}setInv(v);pull();return true;},
 addSpirit(s){if(!gate({why:'로그인하면 읽은 정령을 동굴에 넣을 수 있어요. 지금 화면은 그대로 남아 있어요.'}))return '로그인한 뒤 다시 눌러 주세요.';const v=getInv(),k=x=>JSON.stringify([x.slots.map(q=>[q.stat,q.mode]),x.bonus,x.boundType||'any',x.boundElement||'any',x.boundBy==='name'?x.boundName:'']),e=v.spirits.find(x=>k(x)===k(s));if(e)e.qty=(+e.qty||0)+1;else v.spirits.push({id:v.nextId++,name:'',...JSON.parse(JSON.stringify(s))});setInv(v);pull();return e?`같은 정령이 있어서 ${e.qty}개로 늘렸어요.`:'동굴에 넣었어요. 잠식된 요르문간드와 길드전에서 바로 쓸 수 있어요.';},
 ownMap(D){const v=getInv(),S=new Set(v.dragons.map(x=>{const d=NM.get(nk(x.name));return d?String(d[0]):'';}));return Object.fromEntries(D.filter(d=>S.has(String(d.id))).map(d=>[d.id,1]));},
 own(d,on){const x=DEXN.find(q=>String(q[0])===String(d.id));if(x){if(on){if(!addDragon(x))mods.dex.api.refresh();}else dropDragon(x);}}
};

// ---- 기능 불러오기: 코드는 로그인한 계정에만, 잠긴 코드는 허용된 계정에만 서버가 내준다 ----
// mst: 아레나에서 마스터가 된 적이 있는 계정. 2군(two)과 콜로세움 모의전투(colo)가 열린다
const open=k=>admin||grant[k]===true||mst&&(k==='colo'||k==='two')||k==='two'&&grant.jorm===true,okd=()=>!admin&&Object.keys(TIER).some(k=>k!=='arena'&&grant[k]===true),arenaOn=()=>!on||admin||!lockA||grant.arena===true,isMst=x=>!!x&&(x.v===1||x.p>=1750||x.u>=6||x.v==null&&x.u>0),OKB='<em class="okb">승인됨</em>';
const FONT='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">',UI=m=>['base',m].map(f=>`<link rel="stylesheet" href="${new URL('ui/'+f+'.css',location.href).href}${DVC.v?'?v='+DVC.v:''}">`).join('');
// 받은 코드는 이 기기에 저장해 두고 새 버전일 때만 다시 받는다. 허락은 열 때마다 서버에 묻고, 풀렸으면 저장한 코드도 지운다
const kept=async f=>{try{return await f(await caches.open('dv-code'));}catch{return null;}},KEY1=n=>new URL('dv-code/'+n,location.href).href,forget=L=>kept(c=>Promise.all(L.map(n=>c.delete(KEY1(n)))));
// 이 계정이 받을 코드 이름. 버프별 비교는 승인받은 계정이 받는 코드에만 들어 있다
const codeOf=m=>m+(open(m)?'_full':m==='jorm'&&open('two')?'_two':'_basic')+(m==='guild'&&open('bb')?'_bb':''),LOCKED=['colo_full','jorm_full','jorm_two','guild_full','guild_basic_bb','guild_full_bb'];
async function code(m,basic){const n=basic?m+'_basic':codeOf(m);let h;
 try{h=await F.doc('modules/'+n).get({source:'server'});}catch(e){if(e&&e.code==='permission-denied')await forget([n]);throw e;}
 if(!h.exists&&n==='jorm_two')return code(m,true);if(!h.exists)throw new Error('아직 준비 중인 기능이에요.');const k=h.data().n,t=String(h.data().t),s=await kept(async c=>{const r=await c.match(KEY1(n));return r&&r.headers.get('x-t')===t?r.text():null;});
 if(s)try{return await unpack(s);}catch{await forget([n]);}
 const P=await Promise.all([...Array(k)].map((_,i)=>F.doc(`modules/${n}/parts/${i}`).get({source:'server'}))),z=P.map(d=>d.data().d).join(''),o=await unpack(z);await kept(c=>c.put(KEY1(n),new Response(z,{headers:{'x-t':t}})));return o;}
async function load(m){if(mods[m])return mods[m];const el=document.createElement('iframe'),w=document.createElement('div');el.title={jorm:'잠식된 요르문간드와 동굴',guild:'길드전',colo:'콜로세움',spirit:'정령 판별',dex:'도감'}[m];w.className='wait';w.textContent='불러오는 중이에요…';$('#frames').append(el,w);const x=mods[m]={el,wait:w};
 try{const T=document.documentElement.dataset.theme;if(m==='jorm')localStorage.setItem('midgard-theme',T);if(m==='jorm'&&!localStorage.getItem('midgard-tour-v1'))localStorage.setItem('midgard-tour-v1','1');
  const h=m==='jorm'||m==='guild'||m==='colo'?await code(m):await (await fetch(`m/${m}.html`,{cache:'no-cache'})).text(),base=new URL(m==='dex'||m==='spirit'?'m/':'./',location.href).href;
  el.srcdoc=DVTr.frame(h).replace(/<head>/i,`<head><base href="${base}">`).replace(/<\/head>/i,`${FONT}${UI(m)}<script>document.documentElement.dataset.theme=${JSON.stringify(T)}<\/script></head>`);
  el.onload=()=>{try{window.DVGuard(el.contentWindow);el.contentDocument.documentElement.dataset.theme=document.documentElement.dataset.theme;foldOn(el.contentDocument);padTop();askAt(el.contentDocument.body,'main');}catch{}if(m==='spirit'||m==='dex'){x.api=el.contentWindow.__mod||{go(){}};w.remove();x.wait=null;if(x.want&&m==='dex'){x.api.open(x.want);x.want=null;}}};
 }catch(e){w.innerHTML=`<div><p>${esc(ERR(e))}</p><p><button class="b" style="margin-top:12px">다시 불러오기</button></p></div>`;w.querySelector('button').onclick=()=>{el.remove();w.remove();delete mods[m];go(cur);};}
 return x;}

// ---- 맨 아래 문의하기: 모든 화면의 끝에 붙는다. 화면을 다시 그리면 사라지므로 그때마다 다시 단다 ----
const KAKAO='https://open.kakao.com/o/sjgtEe4h',ASKF=`<a href="${KAKAO}" target="_blank" rel="noopener noreferrer" aria-label="문의하기, 카카오톡 오픈채팅이 새 창으로 열려요">문의하기</a>`;
function askAt(root,sel){let q=0;const put=()=>{q=0;const e=root.querySelector(sel);if(!e||e.querySelector('.ask,#qa'))return;const p=e.ownerDocument.createElement('p');p.className='ask';p.innerHTML=ASKF;e.append(p);};put();new MutationObserver(()=>{q||=setTimeout(put,60);}).observe(root,{childList:true,subtree:true});}
askAt($('#page'),':scope>div');

// ---- 제목 접기: 내용을 내리면 위의 사진 제목(휴대폰은 맨 위 줄까지)이 위로 접히고, 맨 위로 돌아오면 다시 펴진다 ----
let folded=false,foldT=0,part=null;const SOFT=matchMedia('(prefers-reduced-motion:reduce)');
function fold(v){if(phone())return lift();if(v===folded||v&&(cur==='home'||$('#head').hidden&&innerWidth>860))return;const st=$('#stage'),sd=$('#side'),h=$('#head'),ph=innerWidth<=860,A=$('#page').hidden?$('#frames'):$('#page'),y0=A.getBoundingClientRect().top;
 const a=ph?sd.offsetHeight:0,c=getComputedStyle(h),b=h.hidden?0:h.offsetHeight+(parseFloat(c.marginBottom)||0);folded=v;foldT=Date.now()+320;$('#app').classList.toggle('fold',v);
 if(v){h.style.marginTop=-b+'px';sd.style.marginTop=ph?-a+'px':'';}else{h.style.marginTop='';sd.style.marginTop='';}
 const d=y0-A.getBoundingClientRect().top;if(SOFT.matches||!d)return;const o={duration:240,easing:'cubic-bezier(.3,.7,.2,1)'};st.style.overflow='visible';const n=st.animate([{transform:`translateY(${d}px)`},{transform:'none'}],o);n.onfinish=n.oncancel=()=>{st.style.overflow='';};if(ph)sd.animate([{top:(v?a:-a)+'px'},{top:'0px'}],o);}
const scroller=()=>{if(!$('#page').hidden)return $('#page');const x=Object.values(mods).find(m=>!m.el.hidden);try{return x.el.contentDocument.scrollingElement;}catch{return null;}};
function foldBy(e){if(phone())return lift();if(!e||Date.now()<foldT)return;const y=e.scrollTop,room=e.scrollHeight-e.clientHeight;if(!folded&&y>28&&room>($('#head').offsetHeight||0)+(innerWidth<=860?58:0)+90)fold(true);else if(folded&&y<=4)fold(false);}
// 휴대폰: 맨 위 줄과 제목은 본문 위에 얹혀 있고, 본문을 민 만큼 그대로 같이 올라간다. 화면 크기를 바꾸지 않아서 끊기지 않는다
const phone=()=>innerWidth<=860;let hatH=0,upY=-1;
const OPEN='dialog[open],.formation-modal,.board-full,.tour,#optimizationGuardOverlay',shownDoc=()=>{const x=Object.values(mods).find(m=>!m.el.hidden);try{return $('#page').hidden&&x?x.el.contentDocument:null;}catch{return null;}},modal=()=>{const d=shownDoc();return !!d&&[...d.querySelectorAll(OPEN)].some(e=>e.getClientRects().length);};
// 도감에서 용을 열면 화면 전체를 덮는 창이 뜬다. 이때는 그 창이 본문이다
const sheet=()=>{const d=shownDoc(),s=d&&d.documentElement?.classList.contains('open')&&d.getElementById('d');return s&&d.defaultView.getComputedStyle(s).position==='fixed'?s:null;};
function lift(ease){const sd=$('#side'),ht=$('#hat'),on=phone()&&!$('#app').classList.contains('land');if(!on){if(upY!==-1){upY=-1;sd.style.transform=ht.style.transform=sd.style.transition=ht.style.transition='';}return;}
 const e=sheet()||scroller(),y=modal()?hatH:Math.round(Math.min(hatH,Math.max(0,e?e.scrollTop:0))*2)/2;if(y===upY)return;const tr=ease?'transform .22s cubic-bezier(.3,.7,.2,1)':'none';if(sd.style.transition!==tr)sd.style.transition=ht.style.transition=tr;upY=y;sd.style.transform=ht.style.transform=`translate3d(0,${-y}px,0)`;}
// 본문 위쪽에 제목만큼 자리를 비워 둔다
function padTop(){const on=phone()&&!$('#app').classList.contains('land');hatH=on?Math.ceil(58+$('#hat').getBoundingClientRect().height):0;const p=on?hatH+'px':'';$('#page').style.paddingTop=p;for(const k in mods)try{const h=mods[k].el.contentDocument.documentElement;if(h.style.paddingTop!==p)h.style.paddingTop=p;const s=k==='dex'&&h.ownerDocument.getElementById('d');if(s){s.style.paddingTop='';if(p)s.style.paddingTop=(parseFloat(h.ownerDocument.defaultView.getComputedStyle(s).paddingTop)||0)+hatH+'px';}}catch{}lift();}
new ResizeObserver(()=>padTop()).observe($('#hat'));setInterval(()=>{if(phone()&&shownDoc())lift(true);},350);
// 아래 단추 줄은 움직이는 맨 위 줄 밖에 둔다
function dock(){const m=$('#main'),a=$('#app');if(phone()){if(m.parentNode!==a)a.append(m);}else if(m.parentNode===a)$('#me').before(m);}dock();
// 휴대폰에서 글자를 넣는 동안: 키보드가 화면 높이를 줄여도 크기와 제목을 그대로 둔다. 이때 화면이 움직이면 아이폰이 키보드를 닫아 버린다
let typing=false,typT=0,typD=null,sized=false,fullH=0;const isText=t=>!!t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)&&!/^(checkbox|radio|range|file|button|submit|color)$/.test(t.type);
function typeOn(d){d.addEventListener('focusin',e=>{if(!isText(e.target)||!matchMedia('(pointer:coarse)').matches)return;clearTimeout(typT);typD=d;if(typing)return;typing=true;const h=Math.max(fullH,innerHeight);document.documentElement.style.setProperty('--vh',h+'px');$('#app').classList.add('typ');},true);d.addEventListener('focusout',()=>{if(typing){clearTimeout(typT);typT=setTimeout(typeEnd,250);}},true);}
function typeEnd(){clearTimeout(typT);if(!typing)return;let a=null;try{a=typD.activeElement;}catch{}if(isText(a)&&(typD===document||document.activeElement?.tagName==='IFRAME'))return;typing=false;$('#app').classList.remove('typ');document.documentElement.style.removeProperty('--vh');scrollTo(0,0);if(sized){sized=false;setTimeout(resized,60);}}
setInterval(()=>{if(typing)typeEnd();else fullH=innerHeight;},700);addEventListener('orientationchange',()=>{if(typing){typing=false;$('#app').classList.remove('typ');document.documentElement.style.removeProperty('--vh');}});
function foldOn(d){typeOn(d);let last=0;d.addEventListener('scroll',e=>{if(typing&&!phone()||e.target===document)return;const t=e.target===d?d.scrollingElement||d.documentElement:e.target;if(t!==scroller()){const v=d.defaultView;if(!t.clientHeight||t.clientWidth<v.innerWidth*.45||t.clientHeight<v.innerHeight*.45)return;part=t;}else part=null;foldBy(t);clearTimeout(last);last=setTimeout(()=>{if(!typing)foldBy(t);},340);},{passive:true,capture:true});}
function foldSet(){if(phone())return padTop();foldT=0;part=null;const e=scroller();if(cur==='home'||!e||e.scrollTop<=4)fold(false);else foldBy(e);}
const toTop=()=>{const e=part&&part.isConnected?part:scroller();if(e)e.scrollTo({top:0,behavior:SOFT.matches?'auto':'smooth'});};

// ---- 화면 이동 ----
// 자리를 옮긴 화면의 예전 주소
const MOVED={'war/sa':'box/sa','war/bb':'box/bb'};
// 승인받지 않으면 아예 보이지 않는 화면
const gone=q=>!!q[5]&&!open(q[4]),seen=t=>t[0]&&!t[1].every(gone);
const SOON='<em class="soon">준비 중</em>',isSoon=z=>/^(gm|gdr)$/.test(z[0]),mk=L=>offA()||!L.every(isSoon)?LOCK:SOON;
const find=p=>{p=MOVED[p]||p;const [k,s]=p.split('/'),M=MENU[k];if(!M)return null;if(!M.t)return {p:k,k,m:M.m};const w=VIEWS[p],v=w&&!(w.hid&&(on||ready)&&!open(w.need))?w:VIEWS[k+'/'+(w&&w.sib.find(q=>!gone(q))||M.t[0][1][0])[0]];return {...v,sib:v.sib.filter(q=>!q[5]||open(q[4])),lock:v.need&&!open(v.need)?v.need:''};};
const weekOn=()=>cur.startsWith('war')||cur==='box/bb';
function week(){const w=mods.guild?.api?.ok?.()&&mods.guild.api.week();if(w&&w.txt!==jget('dv-week','')){jset('dv-week',w.txt);if(weekOn())menu();}return jget('dv-week','');}
// 기본값이면 정한 날짜를, 직접 바꿨으면 그렇다고 알려 준다
const weekDay=()=>{const d=jget('dv-week0',null);if(!d||!d.t)return '';if(d.txt!==jget('dv-week',''))return '내가 바꾼 값';const t=new Date(d.t);return `${t.getMonth()+1}월 ${t.getDate()}일 기준 값`;};
// 메뉴 묶음 접기: 접어 둔 묶음은 이 기기에 기억한다. 접힌 묶음의 화면으로 가면 다시 편다
const shut=()=>jget('dv-shut',[]);
document.addEventListener('click',e=>{const b=e.target.closest('[data-shut]');if(!b)return;const q=b.dataset.shut,L=shut(),no=!L.includes(q),s=b.nextElementSibling;jset('dv-shut',no?[...L,q]:L.filter(k=>k!==q));b.setAttribute('aria-expanded',!no);s.hidden=no;if(!no&&!SOFT.matches)s.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});});
// 제목 옆 그림: [파일, 얼굴이 오는 세로 자리(%)]
const PICS={arena:['arena',21],set:['p/set',42],my:['p/my',30],dex:['p/dex',14],'box/inv':['p/box-inv',45],'box/spirit':['p/box-spirit',34],'box/mine':['p/box-mine',30],'jorm/team':['p/jorm-team',40],'jorm/opt':['p/jorm-growth',22],'jorm/battle':['p/jorm-battle',48],'jorm/peak':['p/jorm-peak',30],'war/atk':['p/war-atk',54],'box/bb':['p/war-bb',30],'box/sa':['p/war-sa',56],'war/road':['p/war-road',26],'war/three':['p/war-gm',54],'war/gm':['dex',11],'war/gdr':['p/war-gdr',38],'war/week':['war',40],'colo/solo':['colo',10],'colo/tag':['p/colo-tag',52],'colo/tour':['p/colo-tour',42],'colo/sim':['colo',30]};
// 지금 못 쓰는 화면인지: 로그인 전에는 로그인이 필요한 화면 모두, 로그인 뒤에는 승인받지 않은 화면. 메뉴에서 색을 빼고 회색으로 보인다
const offA=()=>ready&&!me,offV=z=>ready&&!me?!FREE.includes(z[2]):!!z[4]&&!open(z[4]),offK=q=>q==='arena'?offA()||!arenaOn():!!MENU[q]?.t&&MENU[q].t.every(([,L])=>L.every(offV));
// 로그인하지 않고 연 화면: 로그인 창 대신 결과 예시를 먼저 보여 준다(사용자 요청)
const peepAt=p=>{const x=ready&&!me&&p!=='set'&&p!=='home'&&p!=='my'?find(p):null;return !!x&&!FREE.includes(x.m);},loginHere=j=>login(peepAt(cur)?{p:cur}:{},!!j);
// 휴대폰 메인 메뉴: 아이폰은 표지가 밀려 올라간 뒤 본문 위에 얹힌 줄을 그리지 않는 일이 있다.
// 그래서 밝기·찾기·계정 단추를 메뉴와 함께 움직이는 줄(.hbar) 안으로 옮기고, 다른 화면으로 갈 때 제자리에 돌려놓는다
const TL=$('.tl'),ME=$('#me'),SD=$('#side');
function place(back){const h=$('.hbar'),on=!back&&h&&phone()&&cur==='home'&&!cover,t=on?h:SD;if(TL.parentNode!==t||ME.parentNode!==t){if(on)h.append(TL,ME);else{$('#side .brand').after(TL);SD.append(ME);}}$('#app').classList.toggle('inbar',!!on);}
function menu(){place();$('#app').classList.toggle('land',cur==='home');lift();$('#app').classList.toggle('cover',cur==='home'&&cover);const x=find(cur),k=x?x.k:cur,M=MENU[k],e=$('#head'),B=(p,n,on,lk,t)=>`<button class="hi${lk?' off':''}" data-go="${p}"${on?' aria-current="page"':''}${t?` title="${t}" aria-label="${t}"`:''}>${I(VI[p]||'')}<span>${n}</span>${lk?lk===true?LOCK:lk:''}</button>`;
 const mo=Object.entries(MENU).sort((a,b)=>!!a[1].t-!!b[1].t),lo=Object.entries(MENU);$('#main').innerHTML='<div class="tops">'+mo.filter(([,v])=>!v.t).map(([q,v])=>B(q,v.s||v.n,q===k,offK(q),v.s?v.n:"")).join("")+"</div>"+mo.map(([q,v])=>{if(!v.t)return "";const no=shut().includes(q);return `<button class="g${offK(q)?' off':''}" data-shut="${q}" aria-expanded="${!no}"${q===k?' data-in':''}>${v.n}${AR}</button><div class="gs"${no?' hidden':''}>${v.t.filter(seen).map(([n,L])=>B(q+'/'+L[0][0],n,x&&x.k===q&&x.tab===n,L.every(offV)&&mk(L))).join('')}</div>`;}).join('')+lo.map(([q,v])=>`<button class="low${offK(q)?' off':''}" data-go="${q}"${q===k?' aria-current="page"':''}${v.s?` aria-label="${v.n}"`:''}>${v.i}${offK(q)?LOCK:''}${v.s?`<span class="ln">${v.n}</span><span class="sn">${v.s}</span>`:v.n}</button>`).join('');for(const d of document.querySelectorAll('.door'))d.classList.toggle('off',offK(d.dataset.go.split('/')[0])&&d.dataset.go!=='box/spirit'||d.dataset.go==='box/inv'&&ready&&!me);
 // 내 정보를 불러오는 동안에도 숨기지 않는다. 지난번 아이디를 먼저 보이고, 모르면 사람 그림을 보인다
  {const e=$('#me'),g=ready&&!me,nm=nick||id||localStorage.getItem('dv-nick')||localStorage.getItem('dv-id')||'';e.classList.toggle('guest',g);if(g){delete e.dataset.go;e.dataset.login='';}else{delete e.dataset.login;e.dataset.go='set';}e.setAttribute('aria-label',g?'로그인':okd()?'설정, 승인된 계정':'설정');e.innerHTML=g?'로그인':`<i>${nm?esc(nm[0].toUpperCase()):I('<circle cx="12" cy="8.500" r="3.500"/><path d="M5 20c0-3.800 2.900-6 7-6s7 2.200 7 6"/>')}</i><span>${esc(nm||'내 정보')}</span>${okd()?OKB:''}`;}if(cur==='home'||innerWidth>860)$('#ttl').innerHTML='<i class="mol" role="img" aria-label="mol.dv"></i>';else $('#ttl').innerHTML=`<i class="mol" role="img" aria-label="mol.dv"></i><b>${cur==='set'?'설정':cur==='my'?'내 현황':M?M.n:''}</b>`;
 const ti={arena:'도우미 아레나',dex:'도감',my:'내 현황',set:'설정'}[cur];{const [f,y]=PICS[cur]||PICS.set,s=$('#app').style;s.setProperty('--pic',`url(art/${f}.jpg)`);s.setProperty('--py',y+'%');if(f.startsWith('p/'))s.removeProperty('--pz');else s.setProperty('--pz','max(100vw,402px) auto');}e.classList.toggle('solo',!!ti);e.classList.toggle('insub',insub);if(ti){e.hidden=false;e.innerHTML=(insub?`<button class="bk" data-go="set">${I('<path d="m15 5-7 7 7 7"/>')}설정으로</button>`:'')+`<h1>${ti}</h1>`;return;}const lk=x&&x.lock&&!offA();e.hidden=!(M&&M.t)||!!lk;if(!(M&&M.t))return;if(lk)e.hidden=innerWidth>860;
 const tabs=M.t.filter(seen).map(([n,L])=>`<button role="tab" data-go="${k}/${(L.find(v=>v[0]===jget('dv-view-'+k+n,'')&&!offV(v))||L[0])[0]}" aria-selected="${n===x.tab}">${n}${L.every(v=>v[4]&&!open(v[4]))?mk(L):''}</button>`).join('');
 let c='';const seg=x.sib.length>1?`<div class="seg">${x.sib.map(v=>`<button${offV(v)?' class="off"':''} data-go="${k}/${v[0]}" aria-pressed="${v[0]===x.s}">${v[1]}${v[4]&&!open(v[4])?mk([v]):''}</button>`).join('')}</div>`:'';
 if(weekOn()&&x.s!=='gm'){const w=week();c+=x.s==='week'?'<button class="go" data-go="war/atk">공격 세팅으로 돌아가기</button>':`<span>이번 주 <b>${esc(w||'버프')}</b>${w?`<small>${weekDay()}</small>`:''}</span><button class="go" data-go="war/week">바꾸기</button>`;}
 if(cur==='jorm/opt')c+='<button class="go" data-go="box/inv">동굴 열기</button>';
 const J=x.m==='jorm'&&mods.jorm?.api,sq=J&&J.squad?J.squad():0;
 if(cur==='box/inv')c+='<button class="go" data-go="box/spirit">정령 판별하기</button>';
 if(sq)c+=`<div class="seg" role="group" aria-label="편성">${[1,2].map(n=>`<button data-sq="${n}" aria-pressed="${n===(two?2:sq)}">${n}군${n===2&&!open('two')?LOCK:''}</button>`).join('')}</div><button class="qm" data-sqq aria-label="1군과 2군이 뭔지 보기">?</button>`;
 if(offA()&&x.m!=='spirit')c='';e.innerHTML=`<div class="tabs" role="tablist">${tabs}</div><h1>${x.s==='week'?'이번 주 버프':x.tab}</h1>${seg}${c?`<div class="ctx">${c}</div>`:''}`;const a=e.querySelector('[aria-selected=true]');if(a&&a.offsetParent)a.parentNode.scrollLeft=a.offsetLeft-60;}
foldOn(document);function resized(){if(typing){sized=true;return;}place();dock();if(shown){if(folded){folded=false;$('#app').classList.remove('fold');$('#head').style.marginTop=$('#side').style.marginTop='';setTimeout(foldSet,60);}menu();padTop();}}addEventListener('resize',resized);
// 로그인 없이 쓰는 화면은 홈, 도감, 정령 판별, 설정(밝기와 문의)뿐이다. 나머지는 로그인 창을 띄우고, 로그인하면 가려던 곳으로 바로 보낸다
const FREE=['dex','spirit'];
function gate(a){if(on)return true;
 if(!shown&&(ready||fail))go('home');
 if(shown)history.replaceState(null,'','#'+cur);if(fail)failBar();else if(ready&&!me)login(a);else{after=a;if(shown)toast('내 정보를 불러오는 중이에요');else $('#page').innerHTML='<p class="load mute">내 정보를 불러오는 중이에요…</p>';}
 return false;}
const failBar=()=>bar(esc(fail),[['다시 불러오기',()=>location.reload()]]);
async function go(p,arg){two=insub=false;let x=find(p);if(p!=='set'&&p!=='home'&&p!=='my'&&!x){p='home';x=null;}if(p==='home')x=null;
 if(x&&x.s&&!p.includes('/'))x=find(jget('dv-last-'+x.k,'')||x.p);
 const look=!!x&&peepAt(p);if((x&&!FREE.includes(x.m)||p==='my')&&!look&&!gate({p:x?x.p:p,arg,why:`로그인하면 ${eul(p==='my'?'내 현황':x.k==='box'?'동굴':MENU[x.k].n)} 바로 쓸 수 있어요.`}))return;shown=true;if(p!==cur)shutIn();
 if(x){p=x.p;if(x.s&&x.s!=='week'){jset('dv-last-'+x.k,p);if(x.sib.length>1)jset('dv-view-'+x.k+x.tab,x.s);}}{const k0=cur.split('/')[0],k1=p.split('/')[0];if(k0!==k1&&shut().includes(k1))jset('dv-shut',shut().filter(k=>k!==k1));}cur=p;if(p!=='home'){cover=false;place();}fold(false);menu();setTimeout(()=>DVPet.sync());setTimeout(foldSet,420);try{if(location.hash!=='#'+p)history.pushState(null,'','#'+p);}catch{}
 const native=!x||x.lock||x.k==='arena'||look;DVArena.close();$('#page').hidden=!native;$('#frames').hidden=!!native;if(native){$('#page').scrollTop=0;if(look)sample(x);else if(x&&x.lock)locked(x);else if(x&&x.k==='arena'&&!arenaOn())codeWait();else if(x){jset('dv-last-page',p);DVArena.view($('#page'),arenaHost);}else p==='set'?settings():p==='my'?mine():home();return;}jset('dv-last-page',p);
 for(const m in mods){mods[m].el.hidden=m!==x.m;if(mods[m].wait)mods[m].wait.hidden=m!==x.m;}setTimeout(blankNote,80);
 const M=await load(x.m);if(cur!==p)return;if(x.m==='dex'){if(M.api){M.api.refresh();if(arg)M.api.open(arg);}else M.want=arg;return;}
 if(x.m==='jorm'||x.m==='guild')setTimeout(()=>{if(on)spiritWin().catch(()=>{});},2500);
 if(x.m==='guild')pull();if(x.m==='colo')mods.guild&&pull();if(M.api){if(x.t)M.api.go(x.t);}else M.want=x.t;}
addEventListener('popstate',()=>go(location.hash.slice(1)||'home'));
document.addEventListener('click',e=>{const s=e.target.closest('[data-sq]');if(s){if(s.dataset.sq==='2'&&!open('two'))return lockTwo();if(two)return go(cur);mods.jorm.api.squad(+s.dataset.sq);return menu();}if(e.target.closest('[data-sqq]'))return ask('<b>1군</b>은 먼저 싸우는 팀이고, <b>2군</b>은 1군이 모두 쓰러진 뒤 남은 보스와 이어서 싸우는 팀이에요. 단추를 누르면 그 팀을 보고 고칠 수 있어요.','',  '알겠어요');{const l=e.target.closest('[data-login]');if(l)return loginHere(l.dataset.login);}const b=e.target.closest('[data-go]');if(b){if(b.dataset.go==='home'&&shown){if(cur!=='home')go('home');else if(!cover)toTop();setCover(false);}else if(shown&&b.dataset.go!=='home'&&(b.dataset.go===cur||b.getAttribute('aria-current'))&&!(cur==='set'&&$('#page').hidden))toTop();else go(b.dataset.go,b.dataset.arg);$('#found').hidden=true;$('#find').value='';}else if(!e.target.closest('.find'))$('#found').hidden=true;});
{const s=$('#lng select');s.innerHTML=langOpts();s.onchange=()=>langSet(s.value);}$('#thm').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');

const pic=d=>'m/'+d[5],art=d=>`<img src="m/img/${d[0]}/adult.webp" data-s="${pic(d)}" alt="" loading="lazy">`,JORM='';
document.addEventListener('error',e=>{const i=e.target;if(i.dataset&&i.dataset.s){i.src=i.dataset.s;delete i.dataset.s;}},true);
// 대문: 특정 기능의 숫자는 두지 않는다. 내 숫자는 '내 현황'(mine)에 모은다
// 표지(cover)는 사이트를 열 때마다 화면을 꽉 채운다. 누르거나 밀면 위로 올라가고 메뉴가 따라 올라온다. 메뉴 맨 위에서 아래로 당기면 표지로 돌아간다
function home(){const T=(c,p,n,t,a)=>`<button class="door ${c}" data-go="${p}"><img src="art/${a}.jpg" alt="">${LOCK}<span class="tx"><b>${n}</b><span>${t}</span></span></button>`,P=$('#page');place(true);
 P.innerHTML=`<div><section class="gate"><img class="bg" src="main.jpg" alt=""><h1><img class="logo" src="logo.png" alt="mol.dv 드빌 도우미"></h1><p class="lead">드래곤빌리지 용과 장비를 넣으면 <br>가장 센 세팅을 찾아 드려요</p><button class="b start" data-go="box/inv">${on&&petHost.filled()?'내 동굴 열기':'장비 넣고 시작하기'}</button><button class="down" aria-label="메뉴 보기">${I('<path d="m5 9 7 7 7-7"/>')}</button></section>
  <div class="menu"><div class="hbar"><i class="mol" aria-hidden="true"></i></div><button class="up" type="button" aria-label="메인화면 보기">${I('<path d="m5 15 7-7 7 7"/>')}</button><div class="doors">${T('inv','box/inv','동굴','용과 장비를 먼저 여기에 넣어요.','inv')+T('spi','box/spirit','정령 판별','사진이나 영상으로 쓸 만한지 바로 봐요.','spirit')+T('jor','jorm','잠식된 요르문간드','가진 장비로 가장 센 팀을 찾아요.','jorm')+T('war','war','길드전','이번 주 버프에 맞는 팀과 장비를 골라요.','war')+T('col','colo','콜로세움','승률이 가장 높은 용과 세팅을 찾아요.','colo')+T('arn','arena','도우미 아레나','내 도우미를 키워 다른 용들과 겨뤄요.','arena')+T('dex','dex','도감','모든 용의 모습과 능력치를 찾아요.','dex')}</div>
  <p class="ask">${ASKF}</p><p class="made">made by molmol</p></div></div>`;
 $('.gate').onclick=e=>{if(!e.target.closest('[data-go]'))setCover(false);};$('.menu .up').onclick=()=>setCover(true);setCover(cover);menu();}
let movedAt=0,rolledAt=0;
function setCover(v){const g=$('.gate'),m=$('.menu');if(!g)return;if(v!==cover)movedAt=Date.now();cover=v;place();if(v)$('#page').scrollTop=0;$('#app').classList.toggle('cover',v);DVPet.sync();g.inert=!v;m.inert=v;g.style.transform=m.style.transform='';$('#app').classList.remove('drag');}
{const P=$('#page'),at=()=>cur==='home'&&!P.hidden&&!!$('.gate');let y0=null,x0=0,d=0;
 // 휠: 한 번 굴리면 한 화면을 넘긴다. 메뉴를 훑어 올라오다 그대로 표지까지 넘어가지 않게, 멈췄다가 다시 올릴 때만 돌아간다
 P.addEventListener('wheel',e=>{if(!at()||e.ctrlKey)return;const n=Date.now(),still=n-rolledAt>220;rolledAt=n;if(n-movedAt<750){e.preventDefault();return;}if(cover){e.preventDefault();if(e.deltaY>0)setCover(false);}else if(e.deltaY<0&&P.scrollTop<=0&&still)setCover(true);},{passive:false});
 P.addEventListener('touchstart',e=>{y0=at()&&!e.target.closest?.('.find')&&e.touches.length===1&&(cover||P.scrollTop<=0)?e.touches[0].clientY:null;x0=e.touches[0].clientX;d=0;},{passive:true});
 P.addEventListener('touchmove',e=>{if(y0===null)return;const t=e.touches[0].clientY-y0;if(!d&&Math.abs(e.touches[0].clientX-x0)>Math.abs(t)){if(cover)e.preventDefault();return;}if(cover?t>0:t<0){if(!cover&&!d){y0=null;return;}d=0;}else d=t;if(e.cancelable)e.preventDefault();
  const h=innerHeight,p=cover?d:-h+d;$('#app').classList.add('drag');$('.gate').style.transform=`translateY(${p}px)`;$('.menu').style.transform=`translateY(${h+p}px)`;},{passive:false});
 const end=e=>{if(y0===null)return;y0=null;if(!$('.gate')||!$('#app').classList.contains('drag'))return;$('.gate').offsetHeight;setCover(e.type==='touchend'&&Math.abs(d)>50?!cover:cover);};P.addEventListener('touchend',end);P.addEventListener('touchcancel',end);
 addEventListener('keydown',e=>{if(!at()||!cover||$('dialog[open]')||e.target.closest?.('input,button'))return;if(['ArrowDown','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();setCover(false);}});}
function mine(){const v=getInv(),q=L=>L.reduce((a,x)=>a+(+x.qty||0),0),n={s:q(v.spirits),a:q(v.accessories),g:Object.values(v.gems).reduce((a,o)=>a+Object.values(o).reduce((b,c)=>b+(+c||0),0),0)},L=jget('dv-box-log',[]).filter(r=>r.s!==2),T=(jget(TEAM,{}).dragons||[]).filter(d=>d.active!==false).map(d=>nk(d.name)),P=$('#page');
 const TG=Spec.marks(v.dragons),D=v.dragons.map(d=>[NM.get(nk(d.name)),d.name,TG.get(Number(d.id))]).sort((a,b)=>T.includes(nk(b[1]))-T.includes(nk(a[1]))),r=L[0],o=L[1],df=r&&o?r.d-o.d:0,w=week(),dup=(mods.guild?.api?.ok?.()?mods.guild.api.names():[]).filter(x=>T.includes(nk(x))),W=(p,n)=>`<button data-go="${p}">${I(VI[p])}${n}${AR}</button>`;
 P.innerHTML=`<div><section class="hero">${JORM}<h2>${r?'잠식된 요르문간드 평균 피해':'잠식된 요르문간드'}</h2>${r?`<p class="big">${r.d.toLocaleString()}</p><p>${df?`지난번보다 <b>${Math.abs(df).toLocaleString()} ${df>0?'올랐어요':'내렸어요'}</b>`:'가장 최근 전투 결과예요'}</p>`:'<p class="say">가진 장비로<br>가장 센 팀을 찾아 드려요.</p>'}<div class="acts"><button class="b p" data-go="jorm/opt">최적화하기</button><button class="b" data-go="jorm/team">내 팀 보기</button></div></section>
 ${dup.length?`<p class="warnl">${esc(dup.join(', '))}: 잠식된 요르문간드 팀과 길드전 공격팀에 함께 들어 있어요. 장비를 바꿔 끼울 때 확인해 주세요.</p>`:''}
 <div class="cols"><section class="sur"><div class="hd"><h2>내 동굴</h2><button class="t" data-go="box/inv">열기</button></div>
 <div class="shelf">${D.slice(0,11).map(([d,t,g])=>`<button ${d?`data-go="dex" data-arg="${d[0]}"`:'data-go="box/inv"'}><span>${d?art(d):''}</span>${esc(t+(g?' '+g:''))}</button>`).join('')}<button class="add" id="addd"><span>${I('<path d="M12 5v14M5 12h14"/>')}</span>용 추가</button></div>
 <div class="stock">${[['젬',n.g],['장신구',n.a],['정령',n.s]].map(([a,b])=>`<div><small>${a}</small><b>${b.toLocaleString()}</b></div>`).join('')}</div></section>
 <section class="sur"><div class="hd"><h2>길드전</h2><button class="t" data-go="war/week">버프 바꾸기</button></div><div class="buff">${w?`<small class="mute">이번 주 버프, ${weekDay()}</small>${esc(w).split(' · ').map(z=>`<b>${z}</b>`).join('')}`:'<b>이번 주 버프에 맞는 3마리를 골라 드려요.</b>'}</div><div class="way">${W('war/atk','공격 세팅')+(open('road')?W('war/road','길뚫기'):'')+W('war/three','모의전투')+W('box/spirit','정령 판별')}</div></section></div>
 ${L.length>1?`<section class="sur" style="margin-top:16px"><h2>잠식된 요르문간드 전투 기록</h2><div class="log">${L.slice(0,6).map((r,i)=>{const p=L[i+1],d=p?r.d-p.d:0;return `<div><b>${r.d.toLocaleString()}</b><span class="${d>0?'ok':'bad'}">${d?(d>0?'+':'−')+Math.abs(d).toLocaleString():''}</span><span class="mute">${new Date(r.t).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})}</span></div>`;}).join('')}</div></section>`:''}</div>`;
 $('#addd').onclick=()=>$('#find').focus();}
// 결과 예시: 시험용 동굴로 실제로 돌려서 나온 결과를 적어 둔 것이다. 잠긴 기능의 코드는 받지 않는다
const PEEP={'box/inv':'가진 용과 장비를 한 번만 넣으면 모든 메뉴에서 써요. 사진이나 영상으로 한꺼번에 넣을 수도 있어요.','box/mine':'길드전에 쓰는 내 용과 장비를 한눈에 봐요.','box/sa':'정령 하나를 넣으면 어느 용에게 끼울 때 가장 좋은지 알려 드려요.','jorm/team':'스무 마리의 자리와 장비를 한 화면에서 보고 고쳐요.','jorm/opt':'가진 장비로 피해가 가장 큰 배치와 장비를 찾아 드려요.','jorm/battle':'지금 팀으로 미리 싸워 보고 평균 피해를 확인해요.','jorm/growth':'다음에 무엇을 키우면 피해가 가장 많이 오르는지 알려 드려요.','jorm/peak':'지금보다 얼마나 더 세질 수 있는지 알려 드려요.','war/atk':'이번 주 버프에 맞는 공격팀 3마리와 장비를 골라 드려요.','war/road':'길뚫기 배치판에서 어느 칸을 누가 칠지 정해요.','war/three':'우리 팀과 상대 팀을 미리 싸워 보고 승률을 확인해요.','war/gm':'길드원과 세팅을 함께 보고 공격 순서를 나눠요.','war/gdr':'길드 드래곤의 젬을 어떻게 넣을지 정해요.','war/week':'이번 주 버프를 확인하고 바꿔 봐요.','colo/solo':'혼자 나갈 때 승률이 가장 높은 용과 장비를 찾아 드려요.','colo/tag':'함께 나갈 용들의 순서와 장비를 맞춰요.','colo/tour':'토너먼트에 나갈 용과 장비를 맞춰요.','colo/sim':'솔로, 태그, 토너먼트를 골라 미리 싸워 보고 이길 확률을 확인해요.',arena:'내 도우미를 키워 다른 사람의 도우미와 겨뤄요.'};
function sample(x){const im=n=>{const d=NM.get(nk(n));return d?art(d):'';},ch=(k,t)=>`<i class="ch ${k}">${t}</i>`,num=(a,b,c='')=>`<div class="pn${c}"><small>${a}</small><b>${b}</b></div>`;
 const C={box:()=>['내 동굴',`<div class="pshelf">${['고대신룡','흑룡','청룡','미미르','라이곤','할리벨','프로스티','베네지'].map(n=>`<span>${im(n)}<small>${n}</small></span>`).join('')}</div><div class="pnums line">${num('젬','84')+num('장신구','40')+num('정령','23')+num('펜던트','14')}</div>`],
  jorm:()=>['최적화 결과',`<div class="pnums">${num('예상 누적 피해','65,153',' big')+num('추천 요새 버프','공 18%, 체 8%, 방 4%')}</div><div class="pteam">${[[8,0,0],[1,1,0],[10,0,0],[6,0,0],[2,0,0],[9,1,1],[8,1,1],[10,1,2],[1,1,2],[7,0,1]].map(([n,a,z],i)=>`<div class="${i<5?'tk':'dl'}"><b>${i<5?'탱커':'딜러'} ${n}</b><span>${i<5?'체방':'공격'}형</span><p>${(a?ch('a','공24%')+ch('a','공28%'):ch('h','체24%')+ch('h','체28%'))+(z?ch('a','공32%')+(z===1?ch('a','공40%'):ch('d','방40%')):ch('d','방32%')+ch('d','방40%'))}</p></div>`).join('')}</div>`],
  war:()=>['공격 세팅 결과',`<div class="pnums">${num('실질 비벨','857M',' big')+num('평균 비벨','716M')+num('실질 TAR','78.3%')}</div><div class="pwar">${[['에일리언 드래곤','불, 공방형','866M',['42체','40체','42공','42방×2']],['고대 주니어','빛, 공방형','856M',['42체','40체','42공','40방×2']],['뱃도치 드래곤','어둠, 공방형','848M',['40체×2','40공','40방×2']]].map(([n,t,v,g])=>`<div>${im(n)}<div class="pt1"><b>${n}</b><small>${t}</small></div><strong>${v}</strong><p>${g.map(q=>ch(q.includes('체')?'h':q.includes('공')?'a':'d',q)).join('')}</p><p>${ch('h','체24%')+ch('a','공28%')+ch('d','방32%')+ch('d','방40%')}</p></div>`).join('')}</div>`],
  colo:()=>x.p==='colo/sim'?['태그 모의전투 결과',`<div class="pnums">${num('이길 확률','58%',' big')}</div><div class="prank">${[['빛 체공형','어둠 공방형','93%'],['어둠 공방형','빛 체방형','7%'],['물 공격형','바람 체력형','50%']].map(([n,t,v],i)=>`<div><em>${i+1}</em><span><b>${n}</b><small>상대 ${t}</small></span><strong>${v}</strong></div>`).join('')}</div>`]:['솔로 세팅 결과',`<div class="psolo">${im('흑룡')}<div><small>어둠, 체공형</small><h3>흑룡</h3><div class="pnums">${num('예상 승률','64%',' big')+num('실질 전투력','1,074')}</div></div></div><div class="prank">${[['블레이드 드래곤','어둠, 공격형','1,071'],['뱃도치 드래곤','어둠, 공방형','1,070'],['프랑켄슈타곤','어둠, 체력형','1,068']].map(([n,t,v],i)=>`<div><em>${i+2}</em>${im(n)}<span><b>${n}</b><small>${t}</small></span><strong>${v}</strong></div>`).join('')}</div>`],
  arena:()=>['도우미 대결',`<div class="pvs"><div><img src="art/pet/w2.webp" alt=""><b>내 도우미</b><small>고대신룡</small></div><em>VS</em><div><img src="art/pet/d2.webp" alt=""><b>상대 도우미</b><small>다크닉스</small></div></div>`]}[x.k]();
 $('#page').innerHTML=`<div class="peep"><section class="ptop"><div><h2>${PEEP[x.p]||''}</h2><p>${x.p==='colo/sim'?'로그인하고 도우미 아레나에서 마스터를 달성하면 열려요.':x.need&&x.k==='war'?'아직 준비 중인 기능이에요.':x.need?'로그인한 뒤 승인받은 계정만 쓸 수 있어요.':x.k==='arena'?'로그인하면 내 도우미로 바로 겨룰 수 있어요.':'로그인하면 내 장비로 바로 해 볼 수 있어요.'}</p></div><div class="acts"><button class="b p" data-login>로그인</button><button class="b" data-login="1">처음이에요</button></div></section><section class="pcard" aria-label="결과 예시"><header><h3>${C[0]}</h3><span>예시</span></header>${C[1]}</section></div>`;}
function locked(x){const s=!!x.p&&x.k==='war',m=!x.p||x.p==='colo/sim',n=x.p?'콜로세움 모의전투가':'2군이';$('#page').innerHTML=`<div class="lock"><div class="pic"><h1><span class="ic">${s?I('<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>'):LOCK.replace(' class="lk"','')}</span>${s?'준비 중이에요':'잠긴 기능이에요'}</h1>${m?`<p>도우미 아레나에서 <b>마스터</b>를 달성하면 ${n} 열려요.</p><button class="b p" data-go="arena">아레나로 가기</button>`:''}</div></div>`;}
// 2군을 누르면 잠긴 화면을 보여 준다. 1군을 누르거나 다른 메뉴로 가면 닫힌다
function lockTwo(){shutIn();two=true;$('#frames').hidden=true;$('#page').hidden=false;$('#page').scrollTop=0;locked({});menu();padTop();setTimeout(()=>DVPet.sync());}
function settings(){settings0();const b=$('#pet1');if(b)b.onclick=()=>{DVPet.set(!DVPet.on());b.textContent=DVPet.on()?'쉬게 하기':'다시 부르기';};const c=$('#pet2');if(c)c.onclick=()=>{const v=DVPet.rainbow(!DVPet.rainbow());c.textContent=v?'끄기':'켜기';c.setAttribute('aria-pressed',v);toast(v?'이제 무지개를 토해요':'원래대로 돌아왔어요');};}
function langOpts(){return `<option value="">한국어</option>${Object.entries(DVTr.L).map(([k,t])=>`<option value="${k}"${k===DVTr.now()?' selected':''}>${t}</option>`).join('')}`;}
const langRow=()=>`<div class="row"><div><span class="langs notranslate" translate="no">언어 Language</span><div class="mute">다른 언어를 고르면 화면의 글을 구글 번역으로 보내서 바꿔요. 용 이름은 어색하게 나올 수 있어요.</div></div><select id="lang" class="langs notranslate" translate="no" aria-label="언어 Language">${langOpts()}</select></div>`;
async function langSet(v){try{if(on){await cloudSave();await mods.guild?.api?.save();}}catch(e){console.error(e);}DVTr.set(v);}
function settings0(){if(!on){$('#page').innerHTML=`<div class="narrow"><h2>계정</h2><div class="row"><div>${me||!ready?'내 정보를 불러오는 중이에요…':'로그인하지 않았어요<div class="mute">로그인하면 용과 장비가 계정에 저장돼요.</div>'}</div>${ready&&!me?'<button class="b p s" data-login>로그인</button>':''}</div>
  <h2>화면</h2><div class="row"><div>밝기</div><div class="acts"><button class="b s" data-th="light">밝게</button><button class="b s" data-th="dark">어둡게</button></div></div>${langRow()}
  <div class="row"><div>용 도우미<div class="mute">처음 가는 화면을 설명해 주는 친구예요.</div></div><button class="b s" id="pet1">${DVPet.on()?'쉬게 하기':'다시 부르기'}</button></div><div class="row"><div>무지개 토<div class="mute">도우미가 어지러워서 토할 때 무지개가 나와요.</div></div><button class="b s" id="pet2" aria-pressed="${DVPet.rainbow()}">${DVPet.rainbow()?'끄기':'켜기'}</button></div>
  <h2>도움말</h2><div class="row"><div>문의와 버그 제보<div class="mute">카카오톡 오픈채팅이 새 창으로 열려요.</div></div><button class="b s" id="qa">문의하기</button></div></div>`;
  $('#qa').onclick=()=>window.open(KAKAO,'_blank','noopener,noreferrer');$('#page').querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>theme(b.dataset.th));$('#lang').onchange=e=>langSet(e.target.value);return;}
 $('#page').innerHTML=`<div class="narrow">
 <h2>계정</h2><div class="row"><div><div class="idl"><b>${esc(nick||id)}</b>${okd()?OKB:''}<button class="b s" id="im">아이디 관리</button></div><div class="mute">${nick?`아이디 ${esc(id)}, `:''}${admin?'관리자':okd()?Object.keys(TIER).filter(open).map(k=>TIER[k]).join(', ')+' 기능을 쓸 수 있어요':'기본 계정'}</div></div><div class="acts"><button class="b s" id="nm">닉네임 설정</button><button class="b s" id="pw">비밀번호 바꾸기</button><button class="b s" id="out">로그아웃</button></div></div>
  ${admin?'':`<div class="row"><div>친구 코드<div class="mute">${fcode?`<b>${esc(fcode)}</b>, `:''}${grant.arena===true?'관리자가 확인했어요.':fcode?'관리자가 확인하는 중이에요.':'드래곤빌리지 친구 코드를 넣으면 관리자가 확인해요. 다른 사람에게는 보이지 않아요.'}</div></div><button class="b s" id="fc">${fcode?'바꾸기':'넣기'}</button></div>`}
 <div class="row"><div>부계 설정<div class="mute">부계마다 길드전 용과 장비를 따로 저장하고 바꿔 가며 볼 수 있어요. 동굴은 본계와 연결돼요.</div></div><button class="b s" id="pf">부계 관리</button></div>
  <div class="row colset"><div>컬렉션<div class="mute">모든 용에 더해지는 수치예요. 길드전과 콜로세움 계산에 쓰여요.<span id="colw"></span></div></div><div class="col3">${['체력','공격','방어'].map((n,q)=>`<label>${n}<input type="number" inputmode="numeric" min="0" step="1" data-col="${q}" disabled></label>`).join('')}</div></div>
 <h2>기록</h2><div class="row"><div>내 현황<div class="mute">최근 전투 결과와 기록, 내 용, 이번 주 버프를 모아 봐요.</div></div><button class="b s" data-go="my">보기</button></div>
  <h2>화면</h2><div class="row"><div>밝기</div><div class="acts"><button class="b s" data-th="light">밝게</button><button class="b s" data-th="dark">어둡게</button></div></div>${langRow()}
  <div class="row"><div>용 도우미<div class="mute">처음 가는 화면을 설명해 주는 친구예요.</div></div><button class="b s" id="pet1">${DVPet.on()?'쉬게 하기':'다시 부르기'}</button></div><div class="row"><div>무지개 토<div class="mute">도우미가 어지러워서 토할 때 무지개가 나와요.</div></div><button class="b s" id="pet2" aria-pressed="${DVPet.rainbow()}">${DVPet.rainbow()?'끄기':'켜기'}</button></div>
 <h2>백업</h2><div class="row"><div>파일로 저장<div class="mute">동굴, 팀, 프리셋, 길드전 세팅이 파일 하나에 들어가요.</div></div><button class="b s" id="bk">파일 받기</button></div>
 <div class="row"><div>파일에서 불러오기<div class="mute">예전 잠식된 요르문간드 사이트와 길드전 사이트에서 받은 백업도 읽어요.</div></div><button class="b s" id="rs">파일 고르기</button><input type="file" id="rf" accept=".json,.txt,application/json" hidden></div>
 <div class="row"><div>화면별 저장 도구<div class="mute">백업 글 만들기, 처음 상태로 되돌리기 같은 세부 기능이에요.</div></div><div class="acts"><button class="b s" id="dj">잠식된 요르문간드</button><button class="b s" id="dg">길드전</button></div></div>
 <h2>도움말</h2><div class="row"><div>잠식된 요르문간드 사용법<div class="mute">화면을 하나씩 짚어 가며 알려 드려요.</div></div><button class="b s" id="tr">보기</button></div>
 <div class="row"><div>문의와 버그 제보<div class="mute">카카오톡 오픈채팅이 새 창으로 열려요.</div></div><button class="b s" id="qa">문의하기</button></div>
 ${admin?'':'<h2>계정 삭제</h2><div class="row"><div>계정 삭제<div class="mute">저장한 내용을 모두 지우고 계정을 없애요. 되돌릴 수 없어요.</div></div><button class="b s" id="del">계정 삭제</button></div>'}${admin?'<details class="adf"'+(jget('dv-adf',0)?' open':'')+'><summary>관리자 메뉴<small>잠긴 기능 승인, 버프, 기능 코드</small></summary><h2>잠긴 기능 승인</h2><div id="adm"><p class="mute">불러오는 중이에요…</p></div><details class="adf" id="ms"><summary>마스터로 해금한 계정</summary><div id="msl"></div></details><h2>관리</h2><div class="row"><div>아레나 잠금<div class="mute" id="alt"></div></div><button class="b s" id="alb"></button></div><div class="row"><div>이번 주와 다음 주 버프<div class="mute">이번 주 값은 모든 계정의 기본값이 돼요. 다음 주 값은 미리 넣어 두면 화요일에 저절로 바뀌어요.</div></div><button class="b s" data-go="war/week">정하기</button></div><div class="row"><div>기능 코드 올리기<div class="mute">배포 폴더의 기능코드_올리기.json을 고르세요. 모든 계정에 바로 적용돼요.</div></div><button class="b s" id="mu">파일 고르기</button><input type="file" id="mf" accept=".json" hidden></div></details>':''}</div>`;
 $('#out').onclick=async()=>{await cloudSave();if(localStorage.getItem('dv-dirty')&&!await ask('아직 계정에 저장하지 못한 내용이 있어요. 로그아웃하면 사라져요.','그래도 로그아웃'))return;try{await mods.guild?.api?.save();}catch{}await A.signOut();};
 $('#pf').onclick=$('#im').onclick=()=>sub('guild','u');$('#dj').onclick=()=>sub('jorm','data');$('#dg').onclick=()=>sub('guild','s');$('#pw').onclick=changePw;if($('#del'))$('#del').onclick=delAcct;$('#nm').onclick=setNick;if($('#fc'))$('#fc').onclick=()=>codeAsk();$('#qa').onclick=()=>window.open(KAKAO,'_blank','noopener,noreferrer');$('#tr').onclick=async()=>{await go('jorm/team');const M=mods.jorm;try{await until(()=>M.api);M.api.tour();}catch(e){toast(ERR(e));}};
 $('#page').querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>theme(b.dataset.th));$('#lang').onchange=e=>langSet(e.target.value);
 colView();$('#bk').onclick=backup;$('#rs').onclick=()=>$('#rf').click();$('#rf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)await restore(await f.text());};if(admin){$('.adf').ontoggle=e=>jset('dv-adf',e.target.open?1:0);adminView();lockRow();$('#alb').onclick=lockSet;$('#ms').ontoggle=e=>{if(e.target.open)mstView();};$('#mu').onclick=()=>$('#mf').click();$('#mf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)await upMods(f);};}}
// 컬렉션 수치: 설정에서만 바꾼다. 길드전 세팅 안에 부계마다 따로 저장된다
const guildReady=async()=>{const had=!!mods.guild,M=await load('guild');if(!had){M.el.hidden=true;if(M.wait)M.wait.hidden=true;}await until(()=>M.api?.ok());return M.api;};
async function colView(){const L=[...$('#page').querySelectorAll('[data-col]')],here=()=>L[0]?.isConnected;if(!L.length)return;let c=[240,60,60],w='';
 try{const d=await guildDoc(),p=d?.prof,v=(d?.a?.col||[]).map(Number);if(v.length===3&&v.every(Number.isFinite))c=v;if(p?.list?.length>1)w=(p.list.find(x=>x.id===p.cur)||{}).n||'본계';}catch(e){if(here())toast(ERR(e));return;}
 if(!here())return;if(w)$('#colw').textContent=` 지금 계정은 ${w}이고, 부계마다 따로 저장돼요.`;
 L.forEach((e,i)=>{e.value=c[i];e.disabled=false;e.onfocus=()=>e.select();e.onkeydown=k=>{if(k.key==='Enter')e.blur();};e.onchange=()=>{const n=Math.round(+e.value);if(e.value===''||!(n>=0&&n<=99999)){e.value=c[i];return toast('0부터 99999까지 넣어 주세요');}e.value=n;if(c[i]===n)return;c[i]=n;colSave(i,n);};});}
let colQ={},colBusy=false;async function colSave(i,n){colQ[i]=n;if(colBusy)return;colBusy=true;const u=me?.uid;toast('저장하는 중이에요…');
 try{const G=await guildReady();while(Object.keys(colQ).length){if(me?.uid!==u)throw new Error('계정이 바뀌어서 저장하지 않았어요.');const q=colQ;colQ={};const v=G.col();for(const k in q)v[k]=q[k];G.col(v);await G.save();}toast('컬렉션 수치를 저장했어요');}catch(e){colQ={};toast(ERR(e));if(cur==='set')colView();}colBusy=false;}async function upMods(f){try{const o=JSON.parse(await f.text());if(o.app!=='dv-modules')throw new Error('기능 코드 파일이 아니에요.');if(!await ask('이 파일로 잠식된 요르문간드, 길드전, 콜로세움 기능을 바꿀까요? 모든 계정에 바로 적용돼요.','올리기'))return;for(const [n,P] of Object.entries(o.m)){for(let i=0;i<P.length;i++){await F.doc(`modules/${n}/parts/${i}`).set({d:P[i]});toast(`올리는 중이에요 (${n} ${i+1}/${P.length})`);}await F.doc('modules/'+n).set({n:P.length,t:o.t});}toast('기능 코드를 올렸어요');}catch(e){toast(ERR(e));}}
// 설정에서 여는 화면: 위에 돌아가는 단추를 두고, 휴대폰의 뒤로 가기로도 설정에 돌아온다
let insub=false;
function sub(m,t){try{history.pushState(null,'','#set');}catch{}insub=true;fold(false);menu();return raw(m,t);}
async function raw(m,t){$('#page').hidden=true;$('#frames').hidden=false;for(const k in mods){mods[k].el.hidden=k!==m;if(mods[k].wait)mods[k].wait.hidden=k!==m;}const M=await load(m);if(M.api){if(t)M.api.go(t);}else M.want=t;return M;}
// 정령 판별 화면을 안 보이게 불러 둔다. 통신이 끊겨 못 불렀으면 지우고 한 번 더 부른다
async function spiritWin(){for(let i=0;;i++){const had=!!mods.spirit,M=await load('spirit');if(!had&&VIEWS[cur]?.m!=='spirit'){M.el.hidden=true;if(M.wait)M.wait.hidden=true;}
 try{await until(()=>M.el.contentWindow?.SpiritClip,i?30000:12000);return M.el.contentWindow;}catch(e){if(i||VIEWS[cur]?.m==='spirit')throw e;if(mods.spirit===M){M.el.remove();M.wait?.remove();delete mods.spirit;}}}}
const until=async(f,ms=20000)=>{const t=Date.now();while(!f()){if(Date.now()-t>ms)throw new Error('불러오는 데 너무 오래 걸려요. 다시 해 주세요.');await new Promise(r=>setTimeout(r,120));}};
function theme(t){localStorage.setItem('dv-theme',t);localStorage.setItem('midgard-theme',t);document.documentElement.dataset.theme=t;for(const m in mods)try{mods[m].el.contentDocument.documentElement.dataset.theme=t;}catch{}}
// 아이디는 바꿀 수 없다. 대신 닉네임을 정한다. 관리자 목록에서 알아볼 수 있게 요청 칸에도 적는다
async function note(v){const u=me.uid,r=F.doc('requests/'+u),d=await r.get();await r.set({id,...(d.exists?{}:{k:'code',t:Date.now()}),...v},{merge:true});}
function askOne({t,p,l,v,max,yes},f){const d=$('#dlg');d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">${t}</h2><p class="mute">${p}</p><label class="fld">${l}<input id="n1" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="${max}" value="${esc(v)}"></label><p class="bad" id="ne" role="alert"></p><div class="acts"><button class="b" type="button" id="nx">취소</button><button class="b p" id="ng">${yes}</button></div></form>`;d.showModal();$('#nx').onclick=()=>d.close();
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=$('#ng');$('#ne').textContent='';b.disabled=true;try{await f($('#n1').value.trim());d.close();}catch(x){b.disabled=false;$('#ne').textContent=ERR(x);}};}
function setNick(){askOne({t:'닉네임 설정',p:`사이트에서 아이디 대신 보이는 이름이에요. 로그인은 그대로 아이디 <b>${esc(id)}</b>로 해요.`,l:'닉네임 (10자까지)',v:nick,max:10,yes:'저장'},async n=>{await F.doc('users/'+me.uid).set({id,nick:n},{merge:true});nick=n;localStorage.setItem('dv-nick',n);note({nk:n}).catch(console.error);toast(n?'닉네임을 저장했어요':'닉네임을 지웠어요');menu();if(cur==='set')go('set');});}
// 친구 코드: 본인과 관리자만 볼 수 있다
async function codeSave(c){if(!/^[0-9A-Za-z가-힣_-]{2,20}$/.test(c))throw new Error('친구 코드를 다시 확인해 주세요. 띄어쓰기 없이 20자까지 넣을 수 있어요.');await note({fc:c});await F.doc('users/'+me.uid).set({id,fc:c},{merge:true});fcode=c;}
function codeAsk(){askOne({t:'친구 코드',p:'드래곤빌리지 친구 코드예요. 관리자만 볼 수 있어요.',l:'친구 코드',v:fcode,max:20,yes:'보내기'},async c=>{await codeSave(c);toast('친구 코드를 보냈어요');if(cur==='set'||cur==='arena')go(cur);});}
function codeWait(){$('#page').innerHTML=`<div class="lock"><div class="pic"><h1><span class="ic">${LOCK.replace(' class="lk"','')}</span>${fcode?'확인을 기다리고 있어요':'친구 코드가 필요해요'}</h1><p>${fcode?`보낸 친구 코드는 <b>${esc(fcode)}</b>예요. 관리자가 확인하면 아레나가 바로 열려요.`:'드래곤빌리지 친구 코드를 보내면 관리자가 확인하고 아레나를 열어 드려요.'}</p><button class="b${fcode?'':' p'}" id="fcb">${fcode?'친구 코드 바꾸기':'친구 코드 넣기'}</button></div></div>`;$('#fcb').onclick=codeAsk;}
// 아레나 잠금: 기본은 누구나. 잠그면 관리자가 친구 코드를 확인하고 승인한 계정만 쓴다
function lockRow(){const t=$('#alt'),b=$('#alb');if(!t)return;t.textContent=lockA?'지금은 승인한 계정만 쓸 수 있어요.':'지금은 누구나 쓸 수 있어요. 잠그면 친구 코드를 확인하고 승인한 계정만 쓸 수 있어요.';b.textContent=lockA?'모두에게 열기':'잠그기';}
async function lockSet(){const v=!lockA;if(!await ask(v?'아레나를 잠글까요? 승인하지 않은 계정은 바로 아레나를 쓸 수 없어요. 점수와 기록은 그대로 남아요.':'아레나를 모두에게 열까요? 승인하지 않은 계정도 바로 쓸 수 있어요.',v?'잠그기':'모두에게 열기'))return;try{await F.doc('site/arena').set({lock:v,t:Date.now()});toast(v?'아레나를 잠갔어요':'아레나를 모두에게 열었어요');}catch(e){toast(ERR(e));}}
// 잠금이나 승인이 바뀌면 바로 화면에 나타낸다. 싸우는 중이면 끝난 뒤에 바꾼다
let arenaT=0;function arenaSee(was){lockRow();if(admin){if(cur==='arena'&&!DVArena.busy())DVArena.lockBar();return;}const now=arenaOn();if(was===now||!on)return;menu();clearInterval(arenaT);const f=()=>{if(DVArena.busy())return false;if(arenaOn()===now){if(cur==='arena')go('arena');if(now)bar('도우미 아레나가 열렸어요.',[['확인',()=>bar('')]]);}return true;};if(!f())arenaT=setInterval(()=>{if(f())clearInterval(arenaT);},700);}
function changePw(){const d=$('#dlg');d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">비밀번호 바꾸기</h2><label class="fld">지금 비밀번호<input type="password" id="p0" autocomplete="current-password" required></label><label class="fld">새 비밀번호 (6자 이상)<input type="password" id="p1" autocomplete="new-password" minlength="6" required></label><p class="bad" id="pe" role="alert"></p><div class="acts"><button class="b" type="button" id="px">취소</button><button class="b p">바꾸기</button></div></form>`;d.showModal();$('#px').onclick=()=>d.close();d.querySelector('form').onsubmit=async e=>{e.preventDefault();try{await A.signInWithEmailAndPassword(me.email,$('#p0').value);await A.currentUser.updatePassword($('#p1').value);d.close();toast('비밀번호를 바꿨어요');}catch(x){$('#pe').textContent=ERR(x);}};}
// 계정 삭제: 비밀번호를 다시 확인하고, 저장한 내용과 길드에 남은 기록을 지운 뒤 계정을 없앤다. 되돌릴 수 없다
function delAcct(){const d=$('#dlg');let gone=false;d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">계정 삭제</h2><p><b>${esc(id)}</b> 계정을 영원히 지워요. 되돌릴 수 없어요.</p><ul class="dell"><li>용, 장비, 팀, 길드전 세팅</li><li>도우미와 아레나 기록</li><li>길드 가입과 길드에 보낸 기록</li><li>승인받은 기능</li></ul><p class="mute">예전 길드전 사이트도 같은 계정을 써서 함께 지워져요. 남기고 싶은 내용은 먼저 백업 파일로 받아 두세요.</p><label class="fld">비밀번호<input type="password" id="d0" autocomplete="current-password" required></label><p class="bad" id="de" role="alert"></p><div class="acts"><button class="b" type="button" id="dx">취소</button><button class="b p" id="dg1">영원히 지우기</button></div></form>`;d.showModal();
 const shut=()=>{d.oncancel=null;d.close();if(gone)location.reload();};$('#dx').onclick=shut;d.oncancel=e=>{e.preventDefault();if(!$('#dg1').disabled)shut();};
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=$('#dg1'),x=$('#dx'),u=me.uid,soft=p=>p.catch(e=>{if(!/permission-denied|not-found/.test(e.code))throw e;return null;});$('#de').textContent='';b.disabled=x.disabled=true;b.textContent='지우는 중이에요…';
  try{await A.signInWithEmailAndPassword(me.email,$('#d0').value);const q=await F.doc('users/'+u).get(),g=q.exists&&q.data().guild,G='guilds/'+g;
   if(g&&(await soft(F.doc(G+'/leaders/'+u).get()))?.exists){const [a,m]=await Promise.all([F.collection(G+'/leaders').get(),F.collection(G+'/members').get()]);if(a.docs.length<2&&m.docs.some(y=>y.id!==u&&!y.data().left))throw new Error('혼자 길드장이에요. 길드장을 다른 사람에게 넘긴 뒤에 지울 수 있어요. 어려우면 설정의 문의하기로 알려 주세요.');}
   // 여기부터는 지우기 시작한다. 열려 있는 화면이 다시 저장하지 못하게 먼저 닫는다
   gone=true;cloud.ok=false;clearTimeout(saveT);unGrant?.();unGrant=null;DVArena.reset();for(const k in mods){mods[k].el.remove();mods[k].wait?.remove();}mods={};
   if(g){const L=(await soft(F.collection(G+'/atk').where('by','==',u).get()))?.docs||[];for(let i=0;i<L.length;i+=10){const w=F.batch();L.slice(i,i+10).forEach(y=>w.delete(F.doc(G+'/atk/'+y.id)));await soft(w.commit());}
    const w=F.batch(),t=Date.parse(wkNow());for(let i=0;i<30;i++)w.delete(F.doc(`${G}/weeks/${new Date(t-i*6048e5).toISOString().slice(0,10)}/subs/${u}`));await soft(w.commit());
    await soft(F.doc(G+'/members/'+u).update({nick:'탈퇴한 사람',id:'',left:Date.now()}));await soft(F.doc(G+'/leaders/'+u).delete());}
   const o=await F.doc('ids/'+id).get(),w=F.batch();for(const p of ['users/'+u+'/app/box','arena/'+u,'requests/'+u,'access/'+u,'users/'+u])w.delete(F.doc(p));if(o.exists&&o.data().uid===u)w.delete(F.doc('ids/'+id));await w.commit();
   bye='계정을 지웠어요';await A.currentUser.delete();d.oncancel=null;d.close();}
  catch(y){bye='';b.disabled=x.disabled=false;b.textContent='영원히 지우기';$('#de').textContent=ERR(y);}};}
const guildDoc=async()=>{const G=mods.guild?.api;if(G?.ok())return JSON.parse(JSON.stringify(G.data()));const d=await F.doc('users/'+me.uid).get();try{return JSON.parse(d.data().s);}catch{return null;}};
async function backup(){try{mods.jorm?.api?.flush();const o={app:'dv',v:1,t:Date.now(),box:JSON.parse(snap()),guild:await guildDoc()},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=`드빌-백업-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}catch(e){toast(ERR(e));}}
async function restore(t){let o;try{o=JSON.parse(t);}catch{return toast('백업 파일이 아니거나 내용이 깨져 있어요.');}
 try{const isG=o&&o.a&&o.a.inv;if(o&&o.app==='dv'){if(!await ask('이 파일의 내용으로 모두 바꿀까요? 지금 동굴과 팀, 길드전 세팅은 사라져요.','바꾸기'))return;if(o.guild){const M=await raw('guild');await until(()=>M.api&&M.api.ok());M.api.load(o.guild);await M.api.save();}{const pr=DVPet.rec();put(JSON.stringify(o.box||{}));DVPet.merge(pr);}if(mods.jorm){mods.jorm.el.remove();delete mods.jorm;}await cloudSave(true);location.hash='#home';location.reload();}
  else if(isG){if(!await ask('예전 길드전 백업이에요. 길드전 세팅을 이 내용으로 바꾸고, 장비는 동굴과 합칠까요?','불러오기'))return;const M=await raw('guild','r');await until(()=>M.api&&M.api.ok());o.link=null;M.api.load(o);pull();await M.api.save();go('box/mine');toast('길드전 세팅을 불러왔어요');}
  else{const M=await raw('jorm','team');await until(()=>M.api);if(await M.api.load(t)){pull();saveSoon();go('box/inv');}else go('set');}}
 catch(e){toast(ERR(e));go('set');}}
// 길드원 목록은 관리자가 그 길드의 길드장일 때만 서버가 내준다
async function guildMates(){try{const d=await F.doc('users/'+me.uid).get(),g=d.exists&&d.data().guild;if(!g)return null;const q=await F.collection('guilds/'+g+'/members').get();return q.docs.map(x=>({uid:x.id,...x.data()})).filter(x=>!x.left);}catch{return null;}}
// 마스터로 2군과 모의전투가 열린 계정. 펼칠 때만 서버에서 읽는다
async function mstView(){const e=$('#msl');e.innerHTML='<p class="mute">불러오는 중이에요…</p>';try{const q=await F.collection('requests').get(),L=q.docs.map(d=>({u:d.id,...d.data()})).filter(x=>x.k==='master').sort((a,b)=>b.t-a.t),B=new Set((await F.collection('access').get()).docs.filter(d=>d.data().ban===true).map(d=>d.id)),P=await Promise.all(L.map(x=>F.doc('arena/'+x.u).get().then(d=>d.exists?d.data():null).catch(()=>null))),n=v=>(+v||0).toLocaleString();
  e.innerHTML=L.length?`<p class="mute">모두 ${L.length}명이에요.</p>`+L.map((x,i)=>{const a=P[i];return `<div class="row"><div><b>${esc(x.id)}</b>${B.has(x.u)?'<em class="bant">정지됨</em>':''}<div class="mute">${new Date(+x.t||0).toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric'})}에 해금${a?`<br>지금 ${n(a.p)}점, ${n(a.w)}승 ${n(a.l)}패${+a.u?`, 승천 ${n(a.u)}번`:''}${+a.z?`, 강적 ${n(a.z)}번 물리침`:''}`:''}</div></div><button class="b s" data-i="${i}">${B.has(x.u)?'정지 풀기':'계정 정지'}</button></div>`;}).join(''):'<p class="mute">아직 마스터로 해금한 계정이 없어요.</p>';e.onclick=async v=>{const b=v.target.closest('[data-i]');if(!b)return;const x=L[+b.dataset.i];if(await banSet(x.u,{id:x.id},!B.has(x.u))){mstView();adminView();}};}catch(x){e.innerHTML=`<p class="bad">${esc(ERR(x))}</p>`;}}
// 계정 정지와 풀기: 정지하면 바로 로그아웃되고 아레나 기록은 따로 보관했다가 풀 때 돌려놓는다
async function banSet(u,x,on){const n=x.id||x.nm||x.nick||'이';if(u===me.uid){toast('내 계정은 정지할 수 없어요');return false;}if(!await ask(on?`<b>${esc(n)}</b> 계정을 정지할까요? 바로 로그아웃되고 다시 로그인할 수 없어요. 아레나 랭킹에서도 사라져요. 나중에 풀 수 있어요.`:`<b>${esc(n)}</b> 계정의 정지를 풀까요? 아레나 기록도 돌아와요.`,on?'정지하기':'정지 풀기'))return false;
 try{const A1=F.doc('access/'+u),R1=F.doc('arena/'+u),[g,r]=await Promise.all([A1.get(),R1.get()]),o=g.exists?g.data():{},w=F.batch(),v={ban:on,bt:Date.now(),ba:on?r.exists?r.data():o.ba||null:null};if(!o.id&&x.id)v.id=x.id;if(x.nm)v.nm=x.nm;w.set(A1,v,{merge:true});if(on&&r.exists)w.delete(R1);if(!on&&o.ba&&!r.exists)w.set(R1,o.ba);await w.commit();toast(on?'정지했어요':'정지를 풀었어요');return true;}catch(e){toast(ERR(e));return false;}}
// 정지된 계정으로 들어왔거나 쓰는 중에 정지됐을 때
async function kicked(){bye='이용이 정지된 계정이에요';const d=$('#login');busy=false;if(d.open)d.close();await A.signOut();await new Promise(r=>setTimeout(r,700));bar('이용이 정지된 계정이에요. 잘못된 것 같으면 알려 주세요.',[['문의하기',()=>window.open(KAKAO,'_blank','noopener,noreferrer')],['닫기',()=>bar('')]]);}
// 계정에 아이템 넣어 주기: 권한 기록에 지금까지 보낸 수를 적으면 받는 쪽이 아직 안 받은 만큼 넣는다
// 여러 계정에 차례로 적는다. 끝난 계정은 L에서 빠지므로, 중간에 끊기면 남은 계정부터 이어서 보낼 수 있다
async function sendAll(L,f,say){const all=L.length;while(L.length){const now=L.slice(0,5),R=await Promise.allSettled(now.map(async([u,x])=>{const r=F.doc('access/'+u);await F.runTransaction(async t=>{const o=await t.get(r),q=o.exists?o.data():{},v=f(q);t.set(r,{...(q.id||!x.id?{}:{id:x.id}),...v},{merge:true});Object.assign(now.find(y=>y[0]===u),{2:v});});})),bad=R.find(r=>r.status==='rejected');now.forEach((y,i)=>{if(R[i].status==='fulfilled'){Object.assign(y[1],y[2]);L.splice(L.indexOf(y),1);}});if(bad)throw bad.reason;if(all>1)say(`${all-L.length} / ${all}명`);}}
const whoOf=L=>L.length===1?L[0][1].nick||L[0][1].id||L[0][1].nm||'이 계정':`모든 계정 ${L.length}명`;
// 메시지: 권한 기록의 ms에 최근 다섯 개까지 적어 두면 받는 쪽이 아직 안 본 것을 차례로 보여 준다
function msgDlg(L){const d=$('#dlg'),n=whoOf(L);if(!L.length)return;
 d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">메시지 보내기</h2><p class="mute"><b>${esc(n)}</b>에게 보내요. 사이트에 들어오면 한 번 보여 줘요. 보낸 뒤에는 지울 수 없어요.</p><label class="fld">내용<textarea id="gt" maxlength="300" rows="5"></textarea></label><p class="mute" id="gh" role="status"></p><p class="bad" id="ge" role="alert"></p><div class="acts"><button class="b" type="button" id="gx">닫기</button><button class="b p" id="gg">보내기</button></div></form>`;d.showModal();$('#gx').onclick=()=>d.close();const at=Date.now();
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const i=$('#gt'),m=i.value.trim(),b=$('#gg'),er=$('#ge'),h=$('#gh');if(!m){er.textContent='보낼 내용을 넣어 주세요.';return;}b.disabled=i.disabled=true;er.textContent='';
  try{await sendAll(L,q=>({ms:[...(q.ms||[]).filter(y=>y.t!==at),{t:at,m}].slice(-5)}),t=>h.textContent=t);if(h.isConnected)d.close();toast(n+'에게 메시지를 보냈어요');}catch(z){b.disabled=false;b.textContent='이어서 보내기';er.textContent=ERR(z)+` 아직 ${L.length}명이 남았어요.`;}};}
function giftDlg(L){if(!L.length)return;const d=$('#dlg'),x=L.length===1?L[0][1]:{},n=whoOf(L),G=DVPet.gifts(),one=k=>G.findIndex(g=>g[0]===k)>5,had=()=>G.filter(([k])=>x.gv?.[k]).map(([k,t])=>t+(one(k)?'':' '+(+x.gv[k]).toLocaleString()+'개')).join(', ');
 d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">아이템 주기</h2><p class="mute"><b>${esc(n)}</b>의 도우미에게 보내요. 보낸 뒤에는 되돌릴 수 없어요.</p><label class="fld">아이템<select id="gk">${G.map(([k,t])=>`<option value="${k}">${esc(t)}</option>`).join('')}</select></label><label class="fld" id="gnl">개수<input id="gn" type="number" inputmode="numeric" min="1" max="9999" value="1"></label><p class="mute" id="gh"></p><p class="bad" id="ge" role="alert"></p><div class="acts"><button class="b" type="button" id="gx">닫기</button><button class="b p" id="gg">보내기</button></div></form>`;
 const see=()=>{const o=one($('#gk').value),h=had();$('#gnl').hidden=o;$('#gh').textContent=(o?'하나만 가질 수 있는 아이템이에요. ':'')+(h?'지금까지 보낸 것: '+h:'');};see();$('#gk').onchange=see;$('#gx').onclick=()=>d.close();d.showModal();
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const k=$('#gk').value,c=one(k)?1:+$('#gn').value,b=$('#gg');if(!Number.isInteger(c)||c<1||c>9999){$('#ge').textContent='개수는 1부터 9999까지 넣어 주세요.';return;}const h=$('#gh');b.disabled=$('#gk').disabled=$('#gn').disabled=true;$('#ge').textContent='';
  try{await sendAll(L,q=>({gv:{...(q.gv||{}),[k]:(q.gv?.[k]|0)+c}}),t=>h.textContent=t);if(h.isConnected)d.close();toast(`${n}: ${G.find(g=>g[0]===k)[1]}${one(k)?'':' '+c.toLocaleString()+'개'} 보냈어요`);}catch(z){b.disabled=false;b.textContent='이어서 보내기';$('#ge').textContent=ERR(z)+` 아직 ${L.length}명이 남았어요.`;}};}
// 도우미 이름 바꾸기: 권한 기록에 적어 두면 그 계정이 들어올 때 바뀐다. 아레나 기록은 관리자가 고칠 수 없고 지우고 새로 적는 것만 돼서, 먼저 rb에 옮겨 두고 바꾼다
function nameDlg(u,x,done){const d=$('#dlg'),who=x.nick||x.id||x.nm||'이';
 d.innerHTML=`<form method="dialog"><h2 style="margin-top:0">이름 바꾸기</h2><p class="mute"><b>${esc(who)}</b> 계정이에요. 바뀌면 그 사람에게도 알려요.</p><label class="fld">바꿀 것<select id="qk"><option value="p">도우미 이름</option><option value="n">닉네임</option></select></label><p class="mute" id="qs" style="margin-top:10px"></p><label class="fld">새 이름<input id="qn" maxlength="8" autocomplete="off" spellcheck="false"></label><p class="bad" id="qe" role="alert"></p><div class="acts"><button class="b" type="button" id="qx">취소</button><button class="b p" id="qg">바꾸기</button></div></form>`;d.showModal();$('#qx').onclick=()=>d.close();const see=()=>{const p=$('#qk').value==='p';$('#qn').maxLength=p?8:10;$('#qe').textContent='';$('#qs').textContent=p?x.pet?'지금 이름: '+x.pet:'아레나에 나간 적이 없어서 지금 이름은 볼 수 없어요.':(x.nick&&x.nick!==x.id?'지금 닉네임: '+x.nick+'.':'닉네임을 정하지 않은 계정이에요.')+' 그 사람이 사이트에 들어오면 바뀌어요.';};see();$('#qk').onchange=see;
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const n=$('#qn').value.trim().replace(/\s+/g,' '),b=$('#qg'),er=$('#qe');if($('#qk').value==='n'){if(!n||n.length>10||DVPet.badName(n)){er.textContent='10글자까지 넣어 주세요. 욕설은 쓸 수 없어요.';return;}b.disabled=true;try{await F.doc('access/'+u).set({...(x.id?{id:x.id}:{}),nn:{n,t:Date.now()}},{merge:true});d.close();toast(who+': 들어오면 닉네임이 바뀌어요');}catch(z){b.disabled=false;er.textContent=ERR(z);}return;}if(!DVPet.nameOk(n)){er.textContent='한글, 영어, 숫자로 8글자까지 넣어 주세요. 욕설은 쓸 수 없어요.';return;}b.disabled=true;er.textContent='';
  try{const A1=F.doc('access/'+u),R1=F.doc('arena/'+u),[g,r]=await Promise.all([A1.get(),R1.get()]),o=g.exists?g.data():{},q=r.exists?r.data():o.rb||null;
   await A1.set({...(o.id||!x.id?{}:{id:x.id}),pn:{n,t:Date.now()},rb:q,...(o.ba?{ba:{...o.ba,n}}:{})},{merge:true});
   if(q&&q.n!==n||q&&!r.exists){if(r.exists)await R1.delete();for(let i=0;;i++)try{await R1.set({...q,n,t:firebase.firestore.FieldValue.serverTimestamp()});break;}catch(z){if(i>3)throw z;await new Promise(s=>setTimeout(s,800));}}
   if(q)await A1.set({rb:null},{merge:true});x.pet=n;d.close();toast(who+': 도우미 이름을 바꿨어요');done();}catch(z){b.disabled=false;er.textContent=ERR(z)+' 바꾸기를 한 번 더 눌러 주세요.';}};}
let admF='all',admK='jorm';
const joinTx=x=>{const t=x.j||x.jt;if(!t)return '가입 시간은 다음에 들어오면 나와요';return new Date(t).toLocaleString('ko-KR',{...(new Date(t).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'}),month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})+(x.j?' 가입':' 이전에 가입');};
async function adminView(){const e=$('#adm');if(!e)return;try{const [G,mates,Q,AR]=await Promise.all([F.collection('access').get(),guildMates(),F.collection('requests').get(),F.collection('arena').limit(500).get().catch(()=>null)]),M=new Map(),K=Object.keys(TIER);
  G.docs.forEach(d=>M.set(d.id,{...d.data()}));(mates||[]).forEach(m=>M.set(m.uid,{...(M.get(m.uid)||{}),id:m.id||M.get(m.uid)?.id||'',nick:m.nick||'',mate:true}));Q.docs.forEach(d=>{const q=d.data();M.set(d.id,{...(M.get(d.id)||{}),id:q.id||M.get(d.id)?.id||'',fc:q.fc||'',...(q.nk?{nick:q.nk}:{})});const y=M.get(d.id);if(y){y.j=+q.j||0;y.jt=+q.t||0;}});AR?.docs.forEach(d=>{const y=M.get(d.id);if(y)y.pet=d.data().n||'';});for(const y of M.values())y.pet=y.pet||y.ba?.n||y.pn?.n||'';
  const has=x=>K.some(k=>x[k]===true),FL={all:['전체',()=>true],code:['코드 확인',x=>!!x.fc&&x.arena!==true],on:['승인됨',has],ban:['정지됨',x=>x.ban===true],mate:['길드원',x=>!!x.mate],out:['길드에 없음',x=>!x.mate&&has(x)]};if(!mates){delete FL.mate;delete FL.out;}if(!FL[admF])admF='all';
  e.innerHTML=`<div class="admt"><div class="seg" role="group" aria-label="목록 고르기"></div><div class="acts"><input id="aid" aria-label="이름이나 아이디" placeholder="이름이나 아이디" autocapitalize="none" spellcheck="false"><button class="b s" id="aadd">아이디로 추가</button></div></div>
  <div class="admb"><span id="acnt"></span><div class="acts"><button class="b s p" data-all="1">모두 승인</button><button class="b s" data-all="">모두 잠그기</button></div></div><div class="admb"><span>모든 계정에게<small class="mute"> (정지된 계정 제외)</small></span><div class="acts"><button class="b s" data-to="g">아이템 주기</button><button class="b s" data-to="m">메시지</button></div></div><p id="am" class="mute" role="status">${mates?'':'길드장으로 있는 길드가 없어서 길드원 목록은 불러오지 못했어요.'}</p><div id="alist"></div>`;
  const show=()=>{const q=$('#aid').value.trim().toLowerCase();return [...M].filter(([,x])=>FL[admF][1](x)&&(!q||`${x.id||''} ${x.nick||''} ${x.fc||''} ${x.pet||''}`.toLowerCase().includes(q))).sort((a,b)=>(a[1].nick||a[1].id||'').localeCompare(b[1].nick||b[1].id||'','ko',{numeric:true}));};
  const draw=()=>{const L=show(),n=L.filter(([,x])=>x[admK]===true).length;e.querySelector('.seg').innerHTML=Object.entries(FL).map(([k,[t,f]])=>`<button data-f="${k}" aria-pressed="${k===admF}">${t} ${[...M.values()].filter(f).length}</button>`).join('');
   $('#acnt').innerHTML=`<select id="admk" aria-label="한꺼번에 승인할 기능">${K.map(k=>`<option value="${k}"${k===admK?' selected':''}>${TIER[k]}</option>`).join('')}</select> ${L.length}명 중 ${n}명 승인됨`;e.querySelector('[data-all="1"]').disabled=n===L.length;e.querySelector('[data-all=""]').disabled=!n;
   $('#alist').innerHTML=L.map(([u,x])=>{const s=[x.nick&&x.nick!==x.id?x.id:'',x.fc?'친구 코드 '+x.fc:'친구 코드 없음',x.pet?'도우미 '+x.pet:'',mates&&!x.mate&&has(x)?'우리 길드에 없는 계정이에요':''].filter(Boolean);return `<div class="row" data-u="${esc(u)}"><div><b>${esc(x.nick||x.id||x.nm||u)}</b><small class="jt">${joinTx(x)}</small>${x.ban===true?'<em class="bant">정지됨</em>':''}${s.length?`<div class="mute">${esc(s.join(', '))}</div>`:''}</div><div class="acts">${K.map(k=>`<label class="sw"><input type="checkbox" data-k="${k}"${x[k]===true?' checked':''}>${TIER[k]}</label>`).join('')}<button class="b s" data-gv>아이템 주기</button><button class="b s" data-ms>메시지</button><button class="b s" data-pn>이름 바꾸기</button><button class="b s" data-ban>${x.ban===true?'정지 풀기':'계정 정지'}</button></div></div>`;}).join('')||'<p class="mute">여기에 보여 줄 계정이 없어요.</p>';};
  // 서버 규칙의 확인 횟수 제한에 걸리지 않게 10명씩 저장한다. 중간에 끊겨도 저장된 만큼만 화면에 켜진다
  const setAll=async(L,k,v)=>{const b=F.batch(),t=Date.now();for(const [u,x] of L)b.set(F.doc('access/'+u),{id:x.id||'',[k]:v,t},{merge:true});await b.commit();for(const [,x] of L)x[k]=v;};
  draw();$('#aid').oninput=draw;
  e.onclick=async v=>{const f=v.target.closest('[data-f]'),a=v.target.closest('[data-all]'),bn=v.target.closest('[data-ban]'),gv=v.target.closest('[data-gv]');const pn=v.target.closest('[data-pn]');if(pn){const u=pn.closest('.row').dataset.u;return nameDlg(u,M.get(u),draw);}if(gv){const u=gv.closest('.row').dataset.u;return giftDlg([[u,M.get(u)]]);}const ms=v.target.closest('[data-ms]'),al=v.target.closest('[data-to]');if(ms){const u=ms.closest('.row').dataset.u;return msgDlg([[u,M.get(u)]]);}if(al){const T=[...M].filter(([,x])=>x.ban!==true);return al.dataset.to==='g'?giftDlg(T):msgDlg(T);}if(bn){const u=bn.closest('.row').dataset.u,x=M.get(u),on=x.ban!==true;if(await banSet(u,x,on)){x.ban=on;draw();if($('#ms')?.open)mstView();}return;}if(f){admF=f.dataset.f;$('#am').textContent='';draw();return;}if(!a)return;const on=!!a.dataset.all,L=show().filter(([,x])=>(x[admK]===true)!==on);if(!L.length)return;
   if(!await ask(`지금 목록에 보이는 ${L.length}명의 ${TIER[admK]} 기능을 ${on?'승인할까요?':'다시 잠글까요?'}`,on?'모두 승인':'모두 잠그기'))return;a.disabled=true;
   try{for(let i=0;i<L.length;i+=10)await setAll(L.slice(i,i+10),admK,on);$('#am').textContent=`${L.length}명을 ${on?'승인했어요':'다시 잠갔어요'}.`;}catch(x){$('#am').textContent=ERR(x);}draw();};
  e.onchange=async v=>{const i=v.target,k=i.dataset.k;if(i.id==='admk'){admK=i.value;draw();$('#admk').focus();return;}if(!k)return;const u=i.closest('.row').dataset.u,x=M.get(u);i.disabled=true;try{await setAll([[u,x]],k,i.checked);$('#am').textContent=`${x.nick||x.id}: ${TIER[k]} ${i.checked?'승인했어요':'다시 잠갔어요'}.`;}catch(z){$('#am').textContent=ERR(z);}draw();};
  $('#aadd').onclick=async()=>{const n=$('#aid').value.trim().toLowerCase();try{const d=n?await F.doc('ids/'+n).get():null;if(!d||!d.exists)throw new Error('그런 아이디가 없어요. 아이디를 끝까지 정확히 넣어 주세요.');const u=d.data().uid;if(!M.has(u)){await F.doc('access/'+u).set({id:n,t:Date.now()},{merge:true});M.set(u,{id:n});}admF='all';draw();$('#am').textContent=`${n}: 목록에 있어요. 승인할 기능을 골라 주세요.`;}catch(x){$('#am').textContent=ERR(x);}};
 }catch(x){e.innerHTML=`<p class="bad">${esc(ERR(x))}</p>`;}}

// ---- 용과 기능 찾기 ----
// [갈 곳, 이름, 함께 찾을 말]. 이름은 메뉴에서 가져오고, 메뉴 이름만으로 찾기 어려운 것은 여기에 말을 더한다
const MORE={'box/inv':'장비 젬 장신구 펜던트 물약 사진 인벤토리 보유','box/spirit':'정령 옵션 영상','box/sa':'정령 추천','box/bb':'버프 비교','box/mine':'닉네임 스펙 내용','jorm/team':'잠욜문 배치 프리셋 편성 1군 2군','jorm/opt':'잠욜문 장비 추천 요새 버프','jorm/battle':'전투 피해','jorm/growth':'육성 추천 비용','jorm/peak':'고점 탐색 목표 장비','war/atk':'길전 최적화 공격팀 비벨','war/road':'길전 배치판 방어 EVAL 상대','war/three':'3vs3 승률','war/gm':'길드 가입 길드장 코드','war/gdr':'길드드래곤','war/week':'버프 너프','colo/solo':'결투','colo/tag':'결투','colo/tour':'결투','colo/sim':'결투 승률 시뮬레이션 상대 순서',arena:'도우미 대결 점수 순위',dex:'용 능력치 초월등급'};
// 화면 안의 세부 기능: 주소|이름|함께 찾을 말|그 화면에서 짚어 줄 글자(없으면 화면만 연다)
const FEATS=`box/inv|사진·영상으로 추가|사진으로 추가 스크린샷 캡처 동영상 녹화 인식 장비 정령 자동 입력|사진·영상으로 추가
box/inv|목표 장비|고점 가상 장비|목표 장비
box/inv|젬 넣기|보석 공격젬 체력젬 방어젬|젬
box/inv|장신구 넣기|깃털 발톱 악세|장신구
box/inv|펜던트 넣기|팬던트 목걸이|펜던트
box/inv|물약 넣기|포션|물약
box/inv|가진 정령 넣기|스피릿 보유|정령
box/spirit|정령 영상으로 한꺼번에 넣기|동영상 녹화 사진|영상으로 한꺼번에
box/spirit|정령 직접 입력|옵션 손으로|직접 입력
box/mine|본계 부계 바꾸기|계정 전환|계정:
box/mine|예비 정령·장비|여분|예비 정령 · 장비
set|컬렉션 수치 바꾸기|콜렉션 도감 효과 체력 공격력 방어력|컬렉션
jorm/team|세팅 한눈에 보기|전체 표|세팅 한눈에 보기
jorm/team|배치|자리 진형 탱커 딜러|배치
jorm/opt|요새 버프 입력|성채 버프|요새 버프 입력
jorm/opt|1·2군 한번에 계산|일군 이군|1·2군 한번에 계산
jorm/opt|보유한 용에서 고르기|참여 용 선택|보유한 용에서 고르기
jorm/battle|이어서 전투|1군 2군 연속|1군 → 2군
jorm/battle|턴별 전투 로그|전투 기록|턴별 전투 로그
jorm/battle|전투 기록 엑셀로 받기|csv 저장 다운로드|전투 기록을 엑셀
jorm/growth|육성 비용 입력|골드 재화 가격|비용 입력
jorm/growth|육성 추천 범위|각성 레벨 키우기|추천 범위
war/atk|세팅 비교|저장 비교하기|세팅 비교
war/atk|길드전에서 다음에 뭘 키울까|육성 추천|다음에 뭘 키울까
war/atk|예상 상대 길드 드래곤|길드용 상대|예상 상대 길드 드래곤
war/atk|세팅 복사|공유 내보내기|세팅 복사
war/road|배치판 설정|길 지도 만들기|배치판 설정하기
war/road|공격 지시|공격 순서 배정|공격 지시
war/road|방어 배치|방어팀 수비|방어
war/road|상대 길|적 상대 입력|상대 길
war/road|길드원 목록|붙여넣기 팀|길드원 목록
war/three|한 판 보기|전투 재생 다시보기|한 판 보기
war/gm|길드 가입|길드 코드 들어가기|길드 가입
war/gm|길드 새로 만들기|창설 길드장|길드 새로 만들기
war/gdr|길드 드래곤 스킬 조합|티어표 길드용|길드 드래곤 스킬 조합
war/gdr|길드 젬 보유량|보석|길드 젬 보유량
war/week|다음 주 버프·너프|예고|다음 주 버프
colo/solo|콜로세움 최고 장비라면|고점 가상|최고 장비라면
colo/sim|콜로세움 모의전투|승률 대결 상대 태그 솔로 토너먼트 1대1 장비 직접 입력 능력치|모의전투 하기
colo/solo|콜로세움 용 등급 바꾸기|강림 초월|용 등급 바꾸기
arena|도우미 스탯 올리기|포인트 체력 공격력 방어력|체력
arena|아레나 랭킹|순위 점수 등수|랭킹
arena|아레나 티어 보기|등급 아이언 브론즈|티어 보기
arena|아레나 상대 고르기|대전 떠돌이 드래곤 연습하기 봇|상대 고르기
dex|초월 등급표|초월등급 순위 티어|초월 등급표
set|밝기 바꾸기|다크모드 라이트 어둡게 밝게 야간 테마|밝기
set|닉네임 설정|이름 별명 변경 바꾸기|닉네임 설정
set|친구 코드|아레나 승인 확인|친구 코드
set|비밀번호 바꾸기|비번 암호 변경|비밀번호 바꾸기
set|로그아웃|나가기 계정|로그아웃
set|아이디 관리|내 아이디 계정 부계 길드|아이디 관리
set|부계 관리|부캐 계정 추가|부계 관리
set|용 도우미 부르기|펫 안내 숨기기 다시 부르기|용 도우미
set|백업 파일 받기|저장 내보내기 다운로드|파일로 저장
set|백업 불러오기|복원 가져오기 업로드|파일에서 불러오기
set|사용법 보기|도움말 튜토리얼 설명|잠식된 요르문간드 사용법
set|문의와 버그 제보|오픈채팅 카카오톡 오류 신고|문의와 버그 제보`.split('\n').map(x=>x.split('|'));
// 글자를 자모로 풀어서 견준다. 소리가 비슷한 모음은 같은 것으로 본다
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅐㅓㅐㅕㅐㅗㅘㅚㅚㅛㅜㅝㅚㅟㅠㅡㅢㅣ',JONG=['','ㄱ','ㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const flat=s=>String(s).toLowerCase().replace(/[\s·.,()→+-]/g,''),jamo=s=>{let r='';for(const c of s){const n=c.charCodeAt(0)-44032;r+=n>=0&&n<11172?CHO[n/588|0]+JUNG[(n%588)/28|0]+JONG[n%28]:/[ㅔㅖㅒ]/.test(c)?'ㅐ':c;}return r;},chos=s=>[...s].map(c=>{const n=c.charCodeAt(0)-44032;return n>=0&&n<11172?CHO[n/588|0]:c;}).join('');
const SND={ㄲ:'ㄱ',ㅋ:'ㄱ',ㄸ:'ㄷ',ㅌ:'ㄷ',ㅃ:'ㅂ',ㅍ:'ㅂ',ㅆ:'ㅅ',ㅉ:'ㅈ',ㅊ:'ㅈ',ㅡ:'ㅜ'};
const word=s=>{const t=flat(s);const j=jamo(t);return {t,j,c:chos(t),f:j.replace(/[ㄲㅋㄸㅌㅃㅍㅆㅉㅊㅡ]/g,c=>SND[c])};};
// 글 안에서 가장 비슷한 대목과 다른 자모 수
const near=(q,t,max)=>{let p=new Array(t.length+1).fill(0);for(let i=1;i<=q.length;i++){const r=[i];let lo=i;for(let k=1;k<=t.length;k++){r[k]=Math.min(p[k-1]+(q[i-1]!==t[k-1]),p[k]+1,r[k-1]+1);if(r[k]<lo)lo=r[k];}if(lo>max)return 9;p=r;}return Math.min(...p);};
const inOrder=(q,t)=>{let i=0;for(const c of t)if(c===q[i])i++;return i===q.length;};
// 작을수록 잘 맞는다. 9면 안 맞는다
const fit=(q,w)=>{if(!w.t)return 9;if(w.t===q.t)return 0;if(w.t.startsWith(q.t))return 1;if(w.t.includes(q.t))return 2;if(/^[ㄱ-ㅎ]+$/.test(q.t))return w.c.startsWith(q.t)?2:q.t.length>1&&w.c.includes(q.t)?3:9;if(q.j.length>2&&w.j.startsWith(q.j))return 2.5;if(q.j.length>3&&w.j.includes(q.j))return 3;if(q.t.length>1&&inOrder(q.t,w.t))return 4;
 const m=q.j.length<5?0:q.j.length<9?1:q.j.length<14?2:3;if(!m)return 9;const d=near(q.f,w.f,m);return d<=m?5+d*.5:9;};
const GOS=[...Object.values(VIEWS).map(v=>[v.p,v.p==='war/week'?'이번 주 버프':v.tab&&v.tab!==v.name?v.tab+' · '+v.name:v.name,MENU[v.k].n,MORE[v.p],v]),['arena',MENU.arena.n,'메뉴',MORE.arena],['dex',MENU.dex.n,'메뉴',MORE.dex],['my','내 현황','기록','최근 결과'],['set','설정','밝기, 백업, 계정','']
 ,...FEATS.map(([p,n,w,at])=>{const v=VIEWS[p];return [p,n,v?MENU[v.k].n+(v.name&&v.name!==MENU[v.k].n?' · '+(v.tab||v.name):''):p==='set'?'설정':MENU[p].n,w,v,at];})].map(([p,n,w,more,v,at])=>({p,n,w,v,at,a:word(n),b:[w,...(more||'').split(' ')].map(word)}));
let DK=null;const dragons=()=>DK||(DK=DEXN.map(d=>({d,a:word(d[1]),b:d[4].split('/').filter(Boolean).map(word)})));
const rate=(q,g,x)=>Math.min(fit(q,g.a),...g.b.map(b=>{const s=fit(q,b);return s<9?s+x:9;}));
const best=(L,q,x,n)=>{const R=L.map(g=>[rate(q,g,x),g]).filter(r=>r[0]<9).sort((a,b)=>a[0]-b[0]||!!a[1].at-!!b[1].at||a[1].a.t.length-b[1].a.t.length);return R.slice(0,n);};
const lit=(n,raw)=>{const i=n.toLowerCase().indexOf(raw);return raw&&i>=0?esc(n.slice(0,i))+'<mark>'+esc(n.slice(i,i+raw.length))+'</mark>'+esc(n.slice(i+raw.length)):esc(n);};
const placeRow=(g,raw)=>{const no=g.v?offV(g.v):ready&&!me&&g.p!=='dex'&&g.p!=='set';return `<div class="fr go${no?' off':''}"><i>${I(VI[g.p]||VI[g.p.split('/')[0]]||VI[{'box/sa':'box/spirit','box/bb':'box/spirit','jorm/peak':'jorm/growth','war/gdr':'war/gm','war/week':'war/atk'}[g.p]]||'<path d="M5 12h14M13 6l6 6-6 6"/>')}</i><button data-go="${g.p}"${g.at?` data-at="${esc(g.at)}"`:''} style="text-align:left"><b>${lit(g.n,raw)}</b><small>${esc(g.w)}${no?ready&&!me?', 로그인하면 쓸 수 있어요':g.v&&isSoon([g.v.s])?', 준비 중':', 잠김':''}</small></button></div>`;};
const dragonRow=(d,raw,v,team)=>`<div class="fr"><img src="${pic(d)}" alt=""><button data-go="dex" data-arg="${d[0]}" style="text-align:left"><b>${lit(d[1],raw)}</b><small>${esc(d[2])}, ${esc(d[3])}${team.has(nk(d[1]))?', 팀에 있음':''}</small></button>${hasDragon(v,d)?'<small>동굴에 있음</small>':`<button class="b s" data-add="${d[0]}">추가</button>`}</div>`;
$('#find').oninput=e=>{const raw=e.target.value.trim().toLowerCase(),q=word(raw),o=$('#found');if(!q.t){o.hidden=true;return;}
 let P=best(GOS.filter(g=>!(g.v&&g.v.hid&&!open(g.v.need))),q,1,7),D=best(dragons(),q,.2,8);
 // 잘 맞는 것이 있으면 비슷하기만 한 것은 뺀다
 const top=Math.min(P[0]?.[0]??9,D[0]?.[0]??9),sure=top<=4;if(sure){P=P.filter(r=>r[0]<=4.5);D=D.filter(r=>r[0]<=4.5);}
 const v=getInv(),team=new Set((jget(TEAM,{}).dragons||[]).filter(d=>d.active!==false).map(d=>nk(d.name))),A=P.map(r=>placeRow(r[1],raw)).join(''),B=D.map(r=>dragonRow(r[1].d,raw,v,team)).join(''),first=(D[0]?.[0]??9)<(P[0]?.[0]??9)?B+A:A+B;
 o.hidden=false;o.scrollTop=0;o.innerHTML=first?(sure?'':'<p class="mute fn">혹시 이걸 찾으세요?</p>')+first:'<p class="mute" style="padding:10px">찾는 것이 없어요. 용 이름이나 기능 이름을 넣어 보세요.</p>';};
// 위아래 글쇠로 고르고 엔터로 연다. 한글을 조합하는 중이면 끝난 뒤에 연다
let enter=false;const pick=()=>($('#found .fr.on')||$('#found .fr'))?.querySelector('[data-go]')?.click();
$('#find').addEventListener('keydown',e=>{const o=$('#found');if(e.key==='Escape'){o.hidden=true;e.target.blur();return;}if(o.hidden)return;if(e.key==='Enter'){if(e.isComposing)enter=true;else pick();return;}if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();if(e.isComposing)return;
 const L=[...o.querySelectorAll('.fr')];if(!L.length)return;const i=L.findIndex(x=>x.classList.contains('on')),n=i<0?(e.key==='ArrowDown'?0:L.length-1):(i+(e.key==='ArrowDown'?1:-1)+L.length)%L.length;L.forEach((x,k)=>x.classList.toggle('on',k===n));L[n].scrollIntoView({block:'nearest'});});
$('#find').addEventListener('compositionend',()=>{if(enter){enter=false;setTimeout(pick,0);}});
// 찾은 기능이 있는 자리로 내려가서 잠깐 표시한다
let spotN=0;const spot=(p,at)=>{const id=++spotN,k=flat(at);let n=0;const t=setInterval(()=>{if(id!==spotN||++n>50)return clearInterval(t);if(cur!==p||$('#app').hidden)return;const d=shownDoc()||$('#stage');
 const ok=e=>{const s=e.closest('details:not([open])');return s?s.getClientRects().length>0:e.getClientRects().length>0;},see=q=>[...d.querySelectorAll(q)].filter(e=>flat(e.textContent).startsWith(k)&&ok(e)).sort((a,b)=>a.textContent.length-b.textContent.length)[0],e=see('h1,h2,h3,h4,summary,button,label,legend,b')||(()=>{const w=(d.ownerDocument||d).createTreeWalker(d.body||d,4);for(let x;x=w.nextNode();){const y=x.parentElement;if(y&&!/^(SCRIPT|STYLE|OPTION)$/.test(y.tagName)&&flat(x.data).startsWith(k)&&ok(y))return y;}})();if(!e)return;clearInterval(t);
 for(let x=e.closest('details');x;x=x.parentElement?.closest('details'))if(!(e.tagName==='SUMMARY'&&e.parentElement===x))x.open=true;
 setTimeout(()=>{if(cur!==p)return;e.scrollIntoView({block:'center',behavior:'smooth'});e.animate([{outline:'3px solid #c2569a',outlineOffset:'5px'},{outline:'3px solid #c2569a',outlineOffset:'5px',offset:.7},{outline:'3px solid #c2569a00',outlineOffset:'9px'}],{duration:2600});},250);},300);};
$('#found').onclick=e=>{const g=e.target.closest('[data-go]');if(g){$('#find').blur();if(g.dataset.at)spot(g.dataset.go,g.dataset.at);}const b=e.target.closest('[data-add]');if(b){addDragon(DEXN.find(d=>String(d[0])===b.dataset.add));$('#find').dispatchEvent(new Event('input'));}};
// ---- 로그인 ----
const enc=s=>/^[a-z0-9_]+$/.test(s)?s:'x-'+[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join('');
const dec=l=>/^x-[0-9a-f]+$/.test(l)?new TextDecoder().decode(new Uint8Array(l.slice(2).match(/../g).map(h=>parseInt(h,16)))):l;
const IDMSG='아이디는 한글, 영어 소문자, 숫자, _로 2~20자예요. 영어만 쓰면 3자 이상이에요.';
const idOk=s=>/^[가-힣a-z0-9_]{2,20}$/.test(s)&&(/[가-힣]/.test(s)||s.length>=3)&&enc(s).length<=62;
// 로그인과 가입은 모두 이 창 하나에서 한다. a: 로그인한 뒤 할 일 {p:갈 화면, fn:할 일, why:안내}
let busy=false;
function login(a,join=false,n=''){const d=$('#login');after=a;busy=false;
 d.innerHTML=`<div class="art"><img class="bg" src="art/jorm.jpg" alt=""><img class="logo" src="logo.png" alt="mol.dv"></div><div class="in"><button class="x" type="button" id="lc" aria-label="닫기">${I('<path d="m6 6 12 12M18 6 6 18"/>')}</button>
  <h2 id="lt">${join?'아이디 만들기':'로그인'}</h2><p class="mute">${esc(a.why||'용과 장비가 계정에 저장돼서 어느 기기에서나 이어서 쓸 수 있어요.')}</p>
  <div class="seg"><button type="button" data-j="" aria-pressed="${!join}">로그인</button><button type="button" data-j="1" aria-pressed="${join}">처음이에요</button></div>
  <form><label>아이디<input id="li" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="20"></label><label>비밀번호${join?' (6자 이상)':''}<span class="pwf"><input id="lp" type="password" autocomplete="${join?'new':'current'}-password" minlength="6" required><button type="button" id="ls" aria-pressed="false">보기</button></span></label>${join?'<label>친구 코드 (안 넣어도 돼요)<input id="lf" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="20"></label><p class="hint mute" style="margin-top:7px">드래곤빌리지 친구 코드예요. 관리자만 볼 수 있고, 나중에 설정에서 넣을 수도 있어요.</p>':''}
  <p class="bad" id="le" role="alert"></p><button class="b p" id="lb">${join?'가입하고 시작하기':'로그인'}</button><p class="hint mute">${join?'비밀번호 찾기가 없어요. 잊지 않게 적어 두세요.':''}</p></form></div>`;
 $('#li').value=n;if(!d.open)d.showModal();if(matchMedia('(hover:hover)').matches)$(n?'#lp':'#li').focus();
 $('#lc').onclick=()=>{if(!busy)d.close();};d.oncancel=e=>{if(busy)e.preventDefault();};d.onclose=()=>{after=null;d.innerHTML='';};
 d.querySelector('.seg').onclick=e=>{const b=e.target.closest('button');if(b&&!busy)login(a,!!b.dataset.j,$('#li').value);};
 $('#ls').onclick=()=>{const p=$('#lp'),o=p.type==='password';p.type=o?'text':'password';$('#ls').textContent=o?'숨기기':'보기';$('#ls').setAttribute('aria-pressed',o);};
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();if(busy)return;const n=$('#li').value.trim().toLowerCase(),p=$('#lp').value,b=$('#lb');$('#le').textContent='';busy=true;b.disabled=true;b.textContent='확인하는 중이에요…';
  try{if(join){if(!idOk(n))throw new Error(IDMSG);const fc=$('#lf').value.trim();if(fc&&!/^[0-9A-Za-z가-힣_-]{2,20}$/.test(fc))throw new Error('친구 코드를 다시 확인해 주세요. 비워 두고 가입해도 돼요.');const d=await F.doc('ids/'+n).get();if(d.exists)throw new Error('이미 있는 아이디예요.');pendId=n;pendFc=fc;await A.createUserWithEmailAndPassword(enc(n)+DOM,p);}
   else{let m=enc(n)+DOM;try{const d=await F.doc('ids/'+n).get();if(d.exists)m=d.data().e;}catch{}await A.signInWithEmailAndPassword(m,p);}}
  catch(x){pendId=pendFc='';busy=false;const q=$('#le');if(q)q.textContent=ERR(x);b.disabled=false;b.textContent=join?'가입하고 시작하기':'로그인';}};}
// 계정이 바뀌거나 로그아웃하면 앞 계정의 화면과 저장 내용을 모두 지운다
let unGrant=null,unWeek=null,weekT=0;
// 이번 주(화요일 0시 시작)와, 미리 넣어 둔 다음 주 값이 이번 주가 되었는지
const wkNow=()=>{const k=new Date(Date.now()+324e5);return new Date(Date.UTC(k.getUTCFullYear(),k.getUTCMonth(),k.getUTCDate()-(k.getUTCDay()+5)%7)).toISOString().slice(0,10);},wkPick=d=>{const n=d.next;return n&&n.wk&&n.wk<=wkNow()&&n.wk>(d.wk||'')?{t:Date.parse(n.wk)-324e5,txt:n.txt}:d;};
// 아레나 잠금 스위치: 들어올 때 한 번 읽고, 관리자가 바꾸면 바로 따라간다
let unLock=null;
function watchLock(u){return new Promise(r=>{unLock?.();setTimeout(r,4000);unLock=F.doc('site/arena').onSnapshot(d=>{if(me?.uid!==u.uid)return r();const was=arenaOn();lockA=d.exists&&d.data().lock===true;r();arenaSee(was);},()=>r());});}
function watch(u){unWeek?.();unWeek=F.doc('site/week').onSnapshot(d=>{clearInterval(weekT);const D=d.exists&&d.data(),put=()=>{const w=D&&wkPick(D),o=jget('dv-week0',null);if(!w||!w.txt||o&&o.t===w.t)return;jset('dv-week0',{t:w.t,txt:w.txt});jset('dv-week',w.txt);if(weekOn())menu();else if(cur==='my'&&!mods.guild)mine();};put();if(D&&D.next)weekT=setInterval(put,30000);},()=>{});unGrant?.();unGrant=F.doc('access/'+u.uid).onSnapshot(d=>{if(!on||me?.uid!==u.uid)return;const g=d.exists?d.data():{};if(g.ban!==true||admin)giftIn(g);if(admin)return;if(g.ban===true){cloudSave().catch(()=>{}).then(kicked);return;}if((g.arena===true)!==(grant.arena===true)){const was=arenaOn();grant={...grant,arena:g.arena===true};arenaSee(was);}const K=Object.keys(TIER).filter(k=>k!=='arena'),up=K.some(k=>g[k]===true&&!open(k)),down=K.some(k=>g[k]!==true&&grant[k]===true);if(!up&&!down)return;
  const re=async()=>{await cloudSave();try{await mods.guild?.api?.save();}catch{}location.reload();};if(down)re();else bar('승인됐어요. 잠긴 기능을 쓸 수 있어요.',[['지금 열기',re]]);},()=>{});}
// 관리자가 바꾼 닉네임. nt 마지막으로 받은 때. 한 번만 받으므로 그 뒤에 다시 지을 수 있다
async function nickIn(q){if(!q||!q.n||!(q.t>nickT))return;const u=me.uid,was=nickT;nickT=q.t;try{await F.doc('users/'+u).set({id,nick:q.n,nt:q.t},{merge:true});if(me?.uid!==u)return;const same=nick===q.n;nick=q.n;localStorage.setItem('dv-nick',nick);note({nk:nick}).catch(console.error);if(same)return;menu();if(cur==='set')go('set');bar('관리자가 닉네임을 <b>'+esc(nick)+'</b>(으)로 바꿨어요.',[['확인',()=>bar('')]]);}catch(e){nickT=was;console.error(e);}}
// 관리자가 보낸 메시지: 아직 안 본 것을 오래된 것부터 하나씩 보여 준다. mt 마지막으로 본 때. 다른 창이 열려 있거나 전투 중이면 기다린다
let msgQ=[];async function msgIn(L){msgQ=Array.isArray(L)?L:[];if(msgOn)return;msgOn=true;const u=me.uid;try{for(;;){const x=msgQ.filter(q=>q&&q.t>msgT&&q.m).sort((a,b)=>a.t-b.t)[0];if(!x||me?.uid!==u)break;if($('dialog[open]')||DVArena.busy()){await new Promise(r=>setTimeout(r,700));continue;}await ask(`<b>관리자가 보낸 메시지</b><small class="mute" style="display:block">${new Date(x.t).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})}</small><span class="msg">${esc(x.m)}</span>`,'','확인');if(me?.uid!==u)break;msgT=x.t;F.doc('users/'+u).set({mt:msgT},{merge:true}).catch(console.error);}}finally{msgOn=false;}}
function giftIn(g){nickIn(g.nn);msgIn(g.ms);const L=DVPet.gift(g.gv),n=DVPet.setName(g.pn),T=[n&&'관리자가 도우미 이름을 <b>'+esc(n)+'</b>(으)로 바꿨어요.',L.length&&'선물이 도착했어요: <b>'+esc(L.join(', '))+'</b>. 도우미 인벤토리에 넣어 뒀어요.'].filter(Boolean);if(T.length)bar(T.join('<br>'),[['확인',()=>bar('')]]);}
function leave(){DVArena.reset();localStorage.removeItem('dv-week');localStorage.removeItem('dv-week0');unWeek?.();unWeek=null;clearInterval(weekT);unGrant?.();unGrant=null;for(const m in mods){mods[m].el.remove();mods[m].wait?.remove();}mods={};clearTimeout(saveT);cloud={t:0,ok:false,h:''};grant={};admin=mst=two=false;on=false;id=nick=fcode='';unLock?.();unLock=null;lockA=false;clearInterval(arenaT);after=null;bar('');}
const again=()=>{if(!shown)return;if(cur==='home'){const y=$('#page').scrollTop;menu();home();$('#page').scrollTop=y;}else if(cur==='set')go('set');else menu();};
async function start(u){const was=me;if(was&&(!u||u.uid!==was.uid))leave();me=u;
 if(!u){ready=true;forget(LOCKED);if(localStorage.getItem('dv-uid')){wipe();localStorage.removeItem('dv-uid');localStorage.removeItem('dv-id');localStorage.removeItem('dv-nick');localStorage.removeItem('dv-sp-look');localStorage.removeItem('dv-dirty');}
  if(was){go('home');toast(bye||'로그아웃했어요');bye='';}else{const a=after;after=null;again();if(a)a.p?go(a.p,a.arg):gate(a);}return;}
 try{const box=doc().get();box.catch(()=>{});const [d,g,a,v]=await Promise.all([F.doc('users/'+u.uid).get(),F.doc('access/'+u.uid).get().catch(()=>null),F.doc('admins/'+u.uid).get().catch(()=>null),F.doc('arena/'+u.uid).get().catch(()=>null),watchLock(u)]);mst=!!v&&v.exists&&isMst(v.data());id=d.exists&&d.data().id||pendId||dec(u.email.replace(DOM,''));pendId='';nick=d.exists&&d.data().nick||'';nickT=d.exists&&+d.data().nt||0;msgT=d.exists&&+d.data().mt||0;fcode=d.exists&&d.data().fc||'';grant=g&&g.exists?g.data():{};admin=!!(a&&a.exists);if(!admin&&grant.ban===true)return void await kicked();forget(LOCKED.filter(n=>n!==codeOf(n.split('_')[0])));
  localStorage.setItem('dv-id',id);localStorage.setItem('dv-nick',nick);if(cur)menu();{const r=F.doc('ids/'+id);r.get().then(d=>d.exists||r.set({uid:u.uid,e:u.email})).then(()=>{const c=pendFc;pendFc='';return c&&codeSave(c);}).catch(e=>{console.error(e);}).then(()=>joinNote(u));}
  const pu=localStorage.getItem('dv-uid'),pr=!pu||pu===u.uid?DVPet.rec():null;await cloudLoad(box);DVPet.merge(pr);}
 catch(e){console.error(e);ready=true;fail='내 정보를 불러오지 못했어요. '+(e.code?ERR(e):'');busy=false;const d=$('#login');if(d.open)d.close();if(!shown)go('home');again();failBar();return;}
 ready=on=true;watch(u);if(mst)mstNote();busy=false;const a=after,d=$('#login'),pop=d.open;after=null;if(pop)d.close();for(const m of FREE)try{mods[m]?.api?.refresh?.();}catch(e){console.error(e);}
 if(a?.p)await go(a.p,a.arg);else if(!shown)await go('home');else again();if(pop)toast(`${nick||id}님, 반가워요`);a?.fn?.();}
const curEl=()=>$('#frames').hidden?null:Object.values(mods).find(m=>!m.el.hidden)||null;
// 처음 마스터가 되면 전투 화면이 끝난 뒤에 알리고, 새로 열린 기능의 코드를 다음에 열 때 받는다
// 마스터로 열린 계정은 관리자가 볼 수 있게 아이디와 날짜를 한 번만 적어 둔다
// 가입한 때를 승인 창에서 볼 수 있게 한 번만 적어 둔다
async function joinNote(u){const j=Date.parse(u.metadata?.creationTime||'');if(!j||me?.uid!==u.uid||localStorage.getItem('dv-join')===u.uid)return;try{const d=await F.doc('requests/'+u.uid).get();if(me?.uid!==u.uid)return;if(!d.exists||d.data().j!==j)await note({j});localStorage.setItem('dv-join',u.uid);}catch(e){console.error(e);}}
async function mstNote(){const u=me?.uid;if(!u||admin||localStorage.getItem('dv-mst')===u+id)return;try{const r=F.doc('requests/'+u),d=await r.get(),x=d.exists?d.data():{};if(x.k!=='master'||x.id!==id)await r.set({id,k:'master',t:x.k==='master'?x.t:Date.now()},{merge:true});localStorage.setItem('dv-mst',u+id);}catch(e){console.error(e);}}
function master(){if(mst)return;const had=open('two')&&open('colo'),u=me?.uid;mst=true;mstNote();if(had)return;const t=setInterval(async()=>{if(me?.uid!==u)return clearInterval(t);if(DVArena.busy())return;clearInterval(t);await cloudSave();const see=curEl();for(const m of ['jorm','colo'])if(mods[m]){mods[m].el.remove();mods[m].wait?.remove();delete mods[m];}if(see&&!see.el.isConnected)go(cur);else menu();bar('마스터 달성! 2군과 콜로세움 모의전투가 열렸어요.',[['확인',()=>bar('')]]);},700);}
const arenaHost={get F(){return F;},master,admin:()=>admin,locked:()=>lockA,lock:lockSet,ban:(u,x)=>banSet(u,x,true),inf:()=>open('inf'),uid:()=>me?.uid||'',err:ERR,toast,now:()=>firebase.firestore.FieldValue.serverTimestamp(),sync:()=>DVPet.sync()};
const petHost={uid:()=>me?.uid||'',on:()=>on,known:()=>ready,toast,go,login:()=>loginHere(),
 page:()=>!shown||cur==='home'&&cover||DVArena.busy()?'':cur,locked:()=>{const x=find(cur);return cur==='arena'&&!arenaOn()?'code':two||x?.lock&&x.p==='colo/sim'?'mst':!x?.lock?'':x.k==='war'?'soon':'lock';},loading:()=>{if(peepAt(cur))return true;if($('#frames').hidden)return false;const m=curEl();return !m||!!m.wait||!m.el.contentDocument?.body;},frame:()=>curEl()?.el||null,
 tabs:()=>Object.entries(MENU).flatMap(([k,v])=>v.t?v.t.filter(t=>t[0]).map(([n,L])=>({k:k+'/'+n,n,p:k+'/'+L[0][0]})):k==='home'?[]:[{k,n:v.n,p:k}]),tab:p=>{const x=p==='home'?null:find(p);return !x?'':x.s?(x.tab?x.k+'/'+x.tab:''):x.k;},
 filled:()=>{const v=jget(INV,{}),any=o=>Object.values(o||{}).some(q=>q&&typeof q==='object'?any(q):+q>0);return ['dragons','accessories','spirits','pendants'].some(k=>(v[k]||[]).length)||any(v.gems)||any(v.potions)||+v.pendantConfig?.moonQty>0||+v.pendantConfig?.sunQty>0;},area:k=>{const v=MENU[k];return {n:v.n,p:v.t?k+'/'+v.t[0][1][0][0]:k};}};
(async()=>{if(!(DVC.hosts||[]).includes(location.hostname))return;if(!location.hash)history.replaceState(null,'','#home');$('#app').hidden=false;menu();DVPet.start(petHost);go(location.hash.slice(1));
 try{if(LOCAL&&new URLSearchParams(location.search).has('test')){await js('/dev/mock.js');window.firebase=window.DVMock(window);}else{await js(DVC.sdk+'app-compat.js');await Promise.all([js(DVC.sdk+'auth-compat.js'),js(DVC.sdk+'firestore-compat.js')]);}
 firebase.initializeApp(DVC.fb);A=firebase.auth();F=firebase.firestore();A.onAuthStateChanged(u=>{if(u&&me&&u.uid===me.uid){me=u;return;}start(u);});}catch(e){fail=ERR(e);if(!shown)go('home');failBar();}})();
})();
