// 다른 언어로 보기: 언어를 골랐을 때만 구글 번역을 부른다. 한국어일 때는 아무것도 하지 않는다
// 화면을 번역기에 통째로 맡기면 다시 그린 글을 놓친다. 그래서 보이지 않는 작은 창에서 글 조각만 번역하고, 받은 말을 여기서 화면에 넣는다
(function(){
 const L={en:'English',ja:'日本語','zh-CN':'简体中文','zh-TW':'繁體中文'},src=document.currentScript.src,H=document.documentElement;
 let l='';try{l=localStorage.getItem('dv-lang')||'';}catch(e){}if(!L[l])l='';
 const cook=v=>{for(const p of ['/',location.pathname.replace(/[^/]*$/,'')||'/'])for(const d of ['',';domain='+location.hostname,';domain=.'+location.hostname])if(!v||!d&&p==='/')document.cookie='googtrans='+v+';path='+p+d+(v?'':';max-age=0');};
 const top=window.parent===window,KEY='dv-tr-'+l;
 window.DVTr={L,now:()=>l,set(v){try{v?localStorage.setItem('dv-lang',v):localStorage.removeItem('dv-lang');}catch(e){}if(!v)cook('');location.reload();},
  // 안쪽 화면에도 같은 파일을 붙인다
  frame:h=>l?h.replace(/<\/head>/i,()=>`<script src="${src}"><\/script></head>`):h};
 if(!l)return;
 // ---- 번역 창: 맨 바깥 화면에만 하나 둔다 ----
 let ask;
 if(top){
  cook('/ko/'+l);
  const C=new Map(),wait=new Map(),Q=[],live=new Map();let box,tm=0,sv=0;
  try{for(const [k,v] of JSON.parse(localStorage.getItem(KEY)||'[]'))C.set(k,v);}catch(e){}
  const save=()=>{clearTimeout(sv);sv=setTimeout(()=>{let a=[...C],s=JSON.stringify(a);while(s.length>400000)s=JSON.stringify(a=a.slice(a.length>>2));try{localStorage.setItem(KEY,s);}catch(e){}},1500);};
  const done=(k,v)=>{C.set(k,v);save();const w=wait.get(k);wait.delete(k);w&&w.forEach(f=>{try{f(v);}catch(e){}});};
  const pump=()=>{tm=0;if(!box)return;for(let c=0;Q.length&&live.size<100&&c<100;c++){const k=Q.pop(),e=box.createElement('p');e.textContent=k;live.set(e,{k,n:0,t:Date.now()});box.body.append(e);}};
  const kick=()=>{tm=tm||setTimeout(pump,30);};
  ask=(k,f)=>{if(C.has(k))return f(C.get(k));if(wait.has(k))return void wait.get(k).push(f);wait.set(k,[f]);Q.push(k);kick();};
  const look=()=>{for(const [e,x] of live){const v=e.textContent;if(v!==x.k&&e.querySelector('font')){if(x.v===v){live.delete(e);e.remove();done(x.k,v.trim());}else x.v=v;}
    else if(Date.now()-x.t>2500+x.n*2500){e.remove();live.delete(e);if(x.n<5){const q=box.createElement('p');q.textContent=x.k;live.set(q,{k:x.k,n:x.n+1,t:Date.now()});box.body.append(q);}else wait.delete(x.k);}}
   if(Q.length)kick();};
  const start=()=>{const i=document.createElement('iframe');i.id='trbox';i.tabIndex=-1;i.setAttribute('aria-hidden','true');i.style.cssText='position:fixed;left:0;top:0;width:320px;height:240px;border:0;opacity:0;pointer-events:none;z-index:-1';
   i.srcdoc=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>body{margin:0;display:grid}body>p{grid-area:1/1;margin:0;font-size:12px}body>.skiptranslate{display:none!important}</style></head><body><div id="g" class="skiptranslate"></div><p>안녕하세요</p><script>function on(){new google.translate.TranslateElement({pageLanguage:'ko',includedLanguages:'${l}',autoDisplay:false},'g')}<\/script><script src="https://translate.google.com/translate_a/element.js?cb=on"><\/script></body></html>`;
   i.onload=()=>{box=i.contentDocument;pump();setInterval(look,70);};document.body.append(i);};
  document.body?start():addEventListener('DOMContentLoaded',start);
  window.DVTr.ask=ask;
 }else ask=(k,f)=>{try{window.parent.DVTr.ask(k,f);}catch(e){}};
 // ---- 화면의 글 바꾸기 ----
 // 게임 말과 짧은 메뉴 이름은 번역기가 자주 틀려서 정해 둔다. 글자 전체가 똑같을 때만 바꾼다
 const W={마리:' dragons|頭| 条| 條',홈:'Home|ホーム|首页|首頁',동굴:'Cave|洞窟|洞穴|洞穴',잠욜문:'Jörm|ヨルム|耶梦|耶夢',길드전:'Guild|ギルド戦|公会战|公會戰',콜로세움:'Colo|コロシアム|竞技场|競技場',아레나:'Arena|アリーナ|擂台|擂台',도감:'Dex|図鑑|图鉴|圖鑑',
  체:'HP|HP|HP|HP',공:'ATK|ATK|ATK|ATK',방:'DEF|DEF|DEF|DEF',체력:'HP|HP|HP|HP',공격:'ATK|ATK|ATK|ATK',방어:'DEF|DEF|DEF|DEF',
  정령:'Spirit|精霊|精灵|精靈',젬:'Gem|ジェム|宝石|寶石',장신구:'Accessory|アクセサリー|饰品|飾品',펜던트:'Pendant|ペンダント|吊坠|吊墜',물약:'Potion|ポーション|药水|藥水',용:'Dragon|ドラゴン|龙|龍','1군':'Team 1|1軍|1队|1隊','2군':'Team 2|2軍|2队|2隊','잠식된 요르문간드':'Jörmungandr|ヨルムンガンド|耶梦加得|耶夢加得','도우미 아레나':'Arena|アリーナ|擂台|擂台',가능:'Yes|可|可|可',불가능:'No|不可|不可|不可',일반:'Normal|一般|普通|普通',중립:'Neutral|中立|中立|中立',로그인:'Log in|ログイン|登录|登入',설정:'Settings|設定|设置|設定','내 현황':'My status|マイ状況|我的状态|我的狀態','부계 관리':'Alt accounts|サブ垢管理|小号管理|小號管理',비벨:'BP|BP|BP|BP','실질 비벨':'Real BP|実質BP|实际BP|實際BP'},wi=Object.keys(L).indexOf(l);
 const KO=/[가-힣]/,TY={체방:'HP/DEF',체공:'HP/ATK',공방:'ATK/DEF'},ST=/(^|\s)([체공방])(?=\s*[+\d%]|$)/;
 const fix=t=>{const k=t.trim();if(Object.hasOwn(W,k))return t.replace(k,()=>W[k].split('|')[wi]);if(k.length<24)t=t.replace(/(^|[\s·])(체방|체공|공방)(?=$|[\s·])/g,(_,a,x)=>a+TY[x]);if(k.length<16)t=t.replace(ST,(_,a,x)=>a+W[x].split('|')[wi]);return t;};
 // 숫자만 다른 글은 한 번만 묻는다. 날짜와 순서처럼 숫자에 따라 말이 바뀌는 것은 그대로 묻는다
 const get=(t,f)=>{const N=t.match(/\d[\d,.]*\d|\d/g)||[];if(!N.length||N.length>6||/\d\s*(년|월|일|시|분|초|위|등|번째|차)/.test(t))return ask(t,f);
  let i=0;ask(t.replace(/\d[\d,.]*\d|\d/g,()=>7001+i++),v=>{let bad=false;const r=N.reduce((s,n,j)=>{const a=s.split(new RegExp('7[,. ]?00'+(j+1)+'(?!\\d)'));if(a.length!==2){bad=true;return s;}return a.join('\u0001'+j+'\u0001');},v);bad?ask(t,f):f(r.replace(/\u0001(\d)\u0001/g,(_,j)=>N[j]));});};
 // 사람 이름과 아이디, 관리자 메뉴는 번역하지 않고 보내지도 않는다
 const NO='.langs,#lng,#gtr'+(top?',#me,.idl b,.row .mute>b,#adm,#msl,.n>b,.nm b,.mine b,.hp b':''),made=new WeakMap(),orig=new WeakMap();
 // 사이트 코드가 글자를 읽을 때는 번역 전의 글을 준다. 도우미 안내와 접기 칸이 글자로 자리를 찾는다
 {const D=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');Object.defineProperty(Node.prototype,'textContent',{...D,get(){if(this.nodeType!==1||!this.firstChild)return D.get.call(this);let o='';const t=document.createTreeWalker(this,4);while(t.nextNode()){const n=t.currentNode,x=orig.get(n);o+=x&&x.now===n.data?x.src:n.data;}return o;}});}
 const word=n=>{const d=n.data,p=n.parentElement;if(!KO.test(d)||!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)||p.isContentEditable||made.get(n)===d)return;const a=fix(d);if(a!==d){orig.set(n,{src:d,now:a});n.data=a;}const k=a.trim().replace(/\s+/g,' ');if(!KO.test(k)||p.closest(NO))return;
  const now=n.data;get(k,v=>{if(n.data!==now)return;const r=(/^\s/.test(now)?' ':'')+v+(/\s$/.test(now)?' ':'');made.set(n,r);orig.set(n,{src:d,now:r});n.data=r;});};
 const AT=['placeholder','title','aria-label'],attr=e=>{for(const a of AT){const d=e.getAttribute(a);if(!d||!KO.test(d)||e.closest(NO))continue;const x=fix(d);if(!KO.test(x)){e.setAttribute(a,x);continue;}get(d.trim(),v=>{if(e.getAttribute(a)===d&&!KO.test(v))e.setAttribute(a,v);});}};
 const words=r=>{if(r.nodeType===3)return word(r);if(r.nodeType!==1||r.id==='trbox')return;attr(r);r.querySelectorAll('[placeholder],[title],[aria-label]').forEach(attr);const t=document.createTreeWalker(r,4),q=[];while(t.nextNode())q.push(t.currentNode);q.forEach(word);};
 if(!top){const c=document.createElement('style');c.textContent='dl{grid-template-columns:auto minmax(0,1fr)!important}dd,dt{word-break:normal!important}';document.head.append(c);}
 const go=()=>{words(document.body);new MutationObserver(Q=>{for(const q of Q)q.type==='childList'?q.addedNodes.forEach(words):q.type==='attributes'?attr(q.target):word(q.target);}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});};
 document.body?go():addEventListener('DOMContentLoaded',go);
})();
