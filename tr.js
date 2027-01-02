// 다른 언어로 보기: 설정에서 언어를 골랐을 때만 구글 번역을 부른다. 한국어일 때는 아무것도 하지 않는다
(function(){
 const L={en:'English',ja:'日本語','zh-CN':'简体中文','zh-TW':'繁體中文'},src=document.currentScript.src,H=document.documentElement;
 let l='';try{l=localStorage.getItem('dv-lang')||'';}catch(e){}if(!L[l])l='';
 const cook=v=>{for(const p of ['/',location.pathname.replace(/[^/]*$/,'')||'/'])for(const d of ['',';domain='+location.hostname,';domain=.'+location.hostname])if(!v||!d&&p==='/')document.cookie='googtrans='+v+';path='+p+d+(v?'':';max-age=0');};
 window.DVTr={L,src,now:()=>l,set(v){try{v?localStorage.setItem('dv-lang',v):localStorage.removeItem('dv-lang');}catch(e){}if(!v)cook('');location.reload();},
  // 안쪽 화면에도 같은 파일을 붙인다
  frame:h=>l?h.replace(/<html[^>]*>/i,t=>t.replace(' translate="no"','').replace(' class="notranslate"','')).replace('<meta name="google" content="notranslate">','').replace(/<\/head>/i,()=>`<script src="${src}"><\/script></head>`):h};
 if(!l)return;
 H.removeAttribute('translate');cook('/ko/'+l);
 const st=document.createElement('style');st.textContent='body>.skiptranslate,#goog-gt-tt,.goog-te-banner-frame,.goog-te-spinner-pos,[class^="VIpgJd-"]{display:none!important}body{top:0!important}font{background:none!important;box-shadow:none!important}';document.head.append(st);
 // 게임 말과 짧은 메뉴 이름은 번역기가 자주 틀려서 정해 둔다. 글자 전체가 똑같을 때만 바꾼다
 const W={홈:'Home|ホーム|首页|首頁',동굴:'Cave|洞窟|洞穴|洞穴',잠욜문:'Jörm|ヨルム|耶梦|耶夢',길드전:'Guild|ギルド戦|公会战|公會戰',콜로세움:'Colo|コロシアム|竞技场|競技場',아레나:'Arena|アリーナ|擂台|擂台',도감:'Dex|図鑑|图鉴|圖鑑',
  체:'HP|HP|HP|HP',공:'ATK|ATK|ATK|ATK',방:'DEF|DEF|DEF|DEF',체력:'HP|HP|HP|HP',공격:'ATK|ATK|ATK|ATK',방어:'DEF|DEF|DEF|DEF',
  정령:'Spirit|精霊|精灵|精靈',젬:'Gem|ジェム|宝石|寶石',장신구:'Accessory|アクセサリー|饰品|飾品',펜던트:'Pendant|ペンダント|吊坠|吊墜',물약:'Potion|ポーション|药水|藥水',용:'Dragon|ドラゴン|龙|龍','1군':'Team 1|1軍|1队|1隊','2군':'Team 2|2軍|2队|2隊','잠식된 요르문간드':'Jörmungandr|ヨルムンガンド|耶梦加得|耶夢加得','도우미 아레나':'Arena|アリーナ|擂台|擂台',설정:'Settings|設定|设置|設定','내 현황':'My status|マイ状況|我的状态|我的狀態','부계 관리':'Alt accounts|サブ垢管理|小号管理|小號管理',비벨:'BP|BP|BP|BP','실질 비벨':'Real BP|実質BP|实际BP|實際BP'},wi=Object.keys(L).indexOf(l);
 const ST=/(^|\s)([체공방])(?=\s*[+\d%]|$)/,keep=p=>{for(let i=0;i<3&&p&&!/^(BODY|NAV|ASIDE|MAIN)$/.test(p.tagName)&&!p.closest('#ttl')&&p.textContent.length<30&&!/[가-힣]/.test(p.textContent);i++,p=p.parentElement)p.classList.add('notranslate');};
 const word=n=>{const t=n.data.trim(),p=n.parentElement;if(!t||!p||/^(SCRIPT|STYLE|OPTION)$/.test(p.tagName))return;
  if(Object.hasOwn(W,t)){n.data=n.data.replace(t,()=>W[t].split('|')[wi]);keep(p);}
  else if(t.length<16&&ST.test(t)){n.data=n.data.replace(ST,(_,a,x)=>a+W[x].split('|')[wi]).replace(/^(\s*)추가(?= )/,'$1+');keep(p);}};
 const words=r=>{if(r.nodeType===3)return word(r);if(r.nodeType!==1)return;const t=document.createTreeWalker(r,4),q=[];while(t.nextNode())q.push(t.currentNode);q.forEach(word);};
 // 사람 이름과 아이디, 관리자 메뉴는 번역하지 않고 보내지도 않는다
 const NO=window.parent===window?'#me,.idl b,.row .mute>b,#adm,#msl,.langs,.n>b,.nm b,.mine b,.hp b':'',mark=()=>{if(NO)for(const e of document.querySelectorAll(NO))if(!e.classList.contains('notranslate'))e.classList.add('notranslate');};
 const go=()=>{mark();words(document.body);new MutationObserver(Q=>{mark();for(const q of Q)q.type==='childList'?q.addedNodes.forEach(words):word(q.target);}).observe(document.body,{childList:true,subtree:true,characterData:true});
  const d=document.createElement('div');d.id='gtr';d.className='skiptranslate';document.body.append(d);
  window.DVTrOn=()=>new google.translate.TranslateElement({pageLanguage:'ko',includedLanguages:l,autoDisplay:false},'gtr');
  const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=DVTrOn';document.body.append(s);};
 document.body?go():addEventListener('DOMContentLoaded',go);
})();