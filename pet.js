/*! 제작·권리자: 몰라모르겠다고. 허락 없는 복제·추출·재구현 금지. */
// 고대신룡·다크닉스 도우미. 처음 가는 화면을 설명해 주고, 사이트를 쓸수록 자란다. app.js가 DVPet.start(H)로 켠다
window.DVPet=(()=>{'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),KEY='dv-box-pet',OFF='dv-pet-off',RM=matchMedia('(prefers-reduced-motion:reduce)'),DAYS=5;
const rnd=(a,b)=>a+Math.random()*(b-a),pickOne=L=>L[Math.random()*L.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;

// 용마다 단계별: 이름, 그림 크기, 화면 높이(PC), 빠르기, 날개로 나는지, 보이는 범위, 눈 모양과 감은 선, 움직이는 부분
// 부분: [종류, 자르는 모양, 관절 x, y, 방향이나 차례, 관절 반지름, 몸 앞인지, 뺄 모양]. wg 날개, tl 꼬리, lg 다리, fa 가리키는 앞발. 좌표는 그림의 픽셀
const N=['알','해치','해츨링','성체','캡슐','각성'],EG={w:100,h:128,H:66,v:170};
const K={w:{n:'고대신룡',lid:['#fff','#26222e'],S:[EG,
 {w:287,h:237,H:84,v:120,box:[18,5,254,220],eye:'M136 104 145 85 162 73 192 71 197 85 194 100 183 112 162 116 146 113z',lid:'M137 103q26 18 57-3',P:[['tl','M35 76 29 50 35 30 50 15 67 8 72 20 78 38 86 47 62 55 42 73z',58,62,1],['lg','M31 153 40 200 58 205 81 201 75 172 62 166 45 163z',56,166,1],['lg','M117 170 121 192 135 200 164 199 166 188 156 180 151 168z',136,170,0],['lg','M157 166 169 200 176 214 216 215 221 205 211 192 201 180 197 156 180 162z',181,166,1],['lg fa','M66 150 79 190 83 212 94 223 131 221 139 211 131 198 122 192 118 170 114 166 102 170 84 158z',92,156,0,27,1]]},
 {w:458,h:438,H:122,v:190,fly:1,box:[16,5,428,427],eye:'M69 112 80 97 100 88 110 90 113 105 108 121 95 131 78 129z',lid:'M70 112q20 16 42-6',P:[['wg','M178 168 200 145 215 115 224 80 226 34 250 18 290 12 370 18 446 40 444 49 400 97 322 91 397 105 392 117 360 144 298 139 348 149 344 157 315 175 224 180 223 162 200 171 184 180z',196,172,1],['lg fa','M67 290 60 340 44 385 21 400 19 413 45 418 93 411 99 360 109 305 100 295z',88,292,0],['lg','M263 338 265 380 255 395 257 406 300 409 314 400 308 310 300 325 285 340z',288,328,0],['lg','M162 312 161 380 151 400 154 419 185 429 214 421 213 390 206 350 209 308z',186,308,1,20,1]]},
 {w:667,h:539,H:138,v:200,fly:1,box:[14,6,630,522],P:[['wg','M13 24 80 22 130 40 175 66 196 86 196 150 202 180 206 215 196 200 180 170 164 159 160 170 133 161 151 138 104 124 80 96 110 91 46 60z',200,190,-1],['wg','M312 188 330 140 345 100 362 58 395 28 450 16 520 11 600 25 645 47 556 90 582 97 542 136 497 139 527 152 487 177 434 173 463 192 430 205 385 218 326 249 316 237 354 210 358 196 378 165 376 151 345 174z',322,205,1],['lg','M299 468 309 501 340 508 374 503 374 480 350 466 330 472z',335,466,0],['lg fa','M185 398 186 468 148 477 135 508 170 513 226 502 226 476 229 455 238 416 238 398z',210,394,0,29,1],['lg','M246 400 241 440 234 468 220 490 218 516 250 526 292 522 293 485 286 440 290 397z',268,396,1,26,1]]},
 {w:214,h:274,H:104,v:130,box:[15,3,198,270],eye:'M73 118 79 96 96 83 120 75 140 72 148 90 145 118 130 140 110 148 86 145 74 130z',lid:'M74 122q32 26 71-8',P:[['lg fa','M60 191 45 209 28 199 19 204 21 226 40 237 55 229 63 215z',62,205,0,9],['lg','M58 222 30 229 23 238 31 253 50 263 80 261 68 245z',66,245,1,9],['lg','M121 215 125 204 140 203 166 211 171 235 166 261 148 270 129 263 125 240z',148,238,0,8,1]]},
 {w:404,h:338,H:128,v:210,fly:1,box:[46,3,358,333],eye:'M164 179 180 146 215 122 243 126 245 150 226 184 196 188z',lid:'M165 178q36 14 76-16',P:[['wg','M58 116 80 130 103 143 104 165 102 185 110 205 125 218 143 224 145 243 115 240 90 224 96 219 68 201 64 187 74 185 50 155 50 130z',118,208,-1],['wg','M278 153 330 149 370 142 393 126 402 140 397 165 372 185 383 192 372 209 347 223 354 226 341 240 305 245 296 252 265 236 268 215 262 197 305 192 312 180 300 172 277 163z',270,212,1],['lg fa','M140 239 128 262 109 278 111 291 125 295 139 281 147 268z',145,250,0,10],['lg','M144 311 144 327 158 331 180 326 191 310 165 305z',172,308,1,8],['lg','M204 290 211 315 221 329 250 332 259 322 250 300 240 294z',227,294,0,14,1]]}]},
d:{n:'다크닉스',lid:['#261a1c','#d8492f'],S:[EG,
 {w:486,h:378,H:82,v:120,box:[10,3,472,365],eye:'M77 231 94 190 115 167 129 180 132 200 115 226 95 234z',lid:'M80 226q28 2 48-28',P:[['wg','M218 36 300 50 387 84 352 93 348 130 330 106 310 104 301 123 286 126 283 141 250 146 241 125 253 100 250 70z',262,138,1],['tl','M430 212 450 225 480 234 469 251 432 263 425 240z',428,238,1],['lg','M335 318 317 338 311 361 391 361 431 336 437 315 415 294 400 285 365 310z',378,300,1,27,1],['lg fa','M190 300 165 325 150 340 121 355 119 366 206 366 226 346 259 339 263 315 281 300 235 292z',228,297,0,28,1]]},
 {w:639,h:570,H:122,v:190,fly:1,box:[8,8,628,550],eye:'M127 357 145 313 159 302 165 320 155 346z',lid:'M130 352q18-6 30-36',P:[['wg','M194 30 215 14 250 13 300 37 420 74 540 114 606 151 565 137 547 152 542 175 582 250 634 344 570 266 520 201 480 166 455 156 436 175 430 208 395 235 352 235 350 185 335 140 300 90 255 42 215 31z',390,215,1],['wg','M110 70 126 110 150 140 176 165 140 225 110 256 82 292 70 279 45 301 12 347 50 265 85 180 100 110z',145,215,-1],['lg','M440 450 409 480 409 499 476 501 483 465 479 435 500 420 470 425z',468,434,1,24,1],['lg fa','M285 425 240 455 185 470 165 505 105 508 74 524 69 551 110 546 160 554 211 549 226 515 270 486 310 456 332 430z',310,428,0,30,1]]},
 {w:894,h:861,H:150,v:200,fly:1,box:[28,8,860,828],P:[['wg','M302 33 265 59 245 89 150 229 90 339 45 449 30 560 39 640 85 755 69 650 73 601 110 591 131 622 126 560 141 491 180 453 205 517 240 466 275 461 300 537 330 490 345 420 305 375 262 320 250 250 252 130 262 90z',335,430,-1],['wg','M576 12 615 34 640 74 760 219 840 349 881 480 885 580 855 709 866 600 845 541 820 546 798 582 790 500 765 426 745 419 726 486 700 431 670 433 652 470 615 395 640 300 650 200 645 100 615 50z',630,430,1,0,0,'M625 418 655 355 690 303 740 260 714 330 692 392 660 450z'],['lg fa','M285 690 270 740 250 775 180 795 136 815 140 832 270 832 276 790 300 760 333 715 320 680z',305,696,0,26,1],['lg','M630 690 660 765 623 775 626 796 670 803 730 796 721 770 700 740 695 690 668 655z',665,690,1,25,1]]},
 {w:420,h:540,H:108,v:130,box:[22,22,380,502],eye:'M134 251 150 205 180 175 220 167 251 190 263 235 246 276 205 298 160 291z',lid:'M137 254q62 40 122-10',P:[['wg','M340 284 371 299 392 330 400 352 380 343 365 331 360 346 345 326 335 310z',345,318,1],['lg fa','M166 394 130 407 100 404 81 415 84 441 125 448 156 441 171 425z',166,415,0,13],['lg','M175 465 165 490 146 500 149 519 186 519 206 500 226 487 200 478z',198,474,0,17,1],['lg','M345 458 363 490 356 503 321 504 309 485z',332,472,1,15,1]]},
 {w:471,h:540,H:134,v:210,fly:1,box:[3,0,466,540],eye:'M189 296 215 245 255 211 301 202 317 240 313 276 285 296 245 301z',lid:'M192 291q62 14 120-40',P:[['wg','M47 268 63 295 85 298 100 330 115 355 150 365 145 385 125 400 90 416 55 447 23 456 32 508 13 496 8 440 19 380 44 320 29 326 34 314 49 311z',125,370,-1],['wg','M335 330 390 311 411 340 432 380 442 420 435 442 429 411 400 386 385 402 350 386 340 391 335 360z',340,348,1],['tl','M322 489 370 480 410 452 426 435 412 476 370 502 330 507z',325,496,1],['lg','M275 495 271 521 285 533 342 529 336 514 305 511 300 495z',289,495,1,13,1],['lg','M178 490 163 520 167 538 213 538 209 508 197 494z',198,494,0,15,1],['lg fa','M150 395 144 420 110 449 103 456 119 487 146 476 181 446 211 426 196 380z',196,403,0,18,1]]}]}};
let kind='w',S=K.w.S;
const SH='M50 4C73 4 95 43 95 77S75 124 50 124 5 111 5 77 27 4 50 4z',CR='<path class="cr" d="M12 62 27 54 36 68 48 55 59 70 71 57 88 66" fill="none" stroke="#STK" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>';
const egg=k=>k==='w'?`<svg viewBox="0 0 100 128"><defs><radialGradient id="pg" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#e3eaf8"/><stop offset="1" stop-color="#9fb0d4"/></radialGradient><clipPath id="pe"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="url(#pg)"/><g clip-path="url(#pe)" fill="#f7a93b"><path d="m55 8 17 1 6 15-10 7-12-7zM57 33l13-3 6 9-7 16-13-4zM80 30l9-2 4 14-9 2zM81 48l8-1 2 10-6 2zM15 75l8-4 4 7-7 6zM27 71l8-3 4 7-5 9-8-2zM23 86l7-1 1 6-6 1zM73 89l14-6 6 8-7 10-12-1zM64 101l12 1 12-1 4 9-14 12-16 3 2-13z"/></g>${CR.replace('#STK','#2b2430')}<path d="${SH}" fill="none" stroke="#2b2430" stroke-width="3.6"/></svg>`
 :`<svg viewBox="0 0 100 128"><defs><radialGradient id="qg" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#4a3a3e"/><stop offset=".5" stop-color="#211819"/><stop offset="1" stop-color="#0d0909"/></radialGradient><linearGradient id="ql" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="84"><stop offset="0" stop-color="#ff2f16"/><stop offset=".55" stop-color="#ffb526"/><stop offset="1" stop-color="#c23a12"/></linearGradient><clipPath id="qe"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="url(#qg)"/><g clip-path="url(#qe)" fill="none" stroke="url(#ql)" stroke-width="4" stroke-linejoin="round"><path d="M28 14 40 10 50 4 62 12 76 20M40 10 36 30 24 42 8 48M36 30 50 46 24 54 24 42M62 12 70 40 54 52 50 46M70 40 92 56 82 68 70 40M54 52 48 70 24 72 24 54M54 52 62 80 76 78 82 68M48 70 46 80 62 80M24 72 14 78M46 80 34 88"/></g>${CR.replace('#STK','#ffe08a')}<path d="${SH}" fill="none" stroke="#0c0808" stroke-width="3.6"/></svg>`;
// 그림 한 장을 몸, 날개, 다리로 나눠 겹친다. 모양대로 자르고 남은 얇은 테두리 선은 가까운 부분에 붙인다
const RIG={};
// 다리: 잘라서 돌리지 않고 휜다. 관절 둘레(R0)는 몸에 붙어 있고 발끝으로 갈수록 많이 돈다. 각도마다 한 번만 그려 둔다
function limb(A,cw,ch,own,jx,jy,R0,wing,ext){let L=0,a=cw,b=ch,c=0,d=0;for(let q=0;q<cw*ch;q++)if(own(q)){const X=q%cw,Y=q/cw|0;L=Math.max(L,Math.hypot(X-jx,Y-jy));a=Math.min(a,X);c=Math.max(c,X);b=Math.min(b,Y);d=Math.max(d,Y);}
 const sw=c-a+3,sh=d-b+3,S=new Float32Array(sw*sh*4);for(let Y=b;Y<=d;Y++)for(let X=a;X<=c;X++){const q=Y*cw+X;if(own(q)){const z=((Y-b+1)*sw+X-a+1)*4,o=A[q*4+3];S[z]=A[q*4]*o/255;S[z+1]=A[q*4+1]*o/255;S[z+2]=A[q*4+2]*o/255;S[z+3]=o;}}
 const pad=Math.ceil(L*(wing?.34:.55)),x0=a-pad,y0=b-pad,W=c-a+pad*2,H=d-b+pad*2,e=document.createElement('canvas'),g=e.getContext('2d'),F={};e.width=W;e.height=H;e.style.cssText=`left:${x0/cw*100}%;top:${y0/ch*100}%;width:${W/cw*100}%;height:${H/ch*100}%`;R0=wing?L*.06:Math.min(R0||L*.28,L*.6);const E1=L*(wing?.4:.92);e.style.transformOrigin=`${(jx-x0)/W*100}% ${(jy-y0)/H*100}%`;
 const bend=v=>{const I=new ImageData(W,H),D=I.data,T=v*Math.PI/180,mx=L+2;for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const dx=X+x0-jx,dy=Y+y0-jy,r=Math.hypot(dx,dy);if(r>mx)continue;let t=Math.max(0,Math.min(1,(r-R0)/(E1-R0)));t=t*t*(3-2*t)*.45+t*.55*Math.min(1,t*4);const u=-T*t,co=Math.cos(u),si=Math.sin(u),fx=jx+dx*co-dy*si-a+1,fy=jy+dx*si+dy*co-b+1,ix=Math.floor(fx),iy=Math.floor(fy);if(ix<0||iy<0||ix>=sw-1||iy>=sh-1)continue;
   const p=fx-ix,q=fy-iy,k=(iy*sw+ix)*4,n=k+sw*4,w0=(1-p)*(1-q),w1=p*(1-q),w2=(1-p)*q,w3=p*q,al=S[k+3]*w0+S[k+7]*w1+S[n+3]*w2+S[n+7]*w3;if(al<1)continue;let cut=1;const eq=(iy+b-1)*cw+ix+a-1;if(ext[eq]||ext[eq+1]||ext[eq+cw]||ext[eq+cw+1]){const U=X+x0,V=Y+y0;cut=U>=0&&V>=0&&U<cw&&V<ch?A[(V*cw+U)*4+3]/255:0;if(!cut)continue;}const z=(Y*W+X)*4;for(let h=0;h<3;h++)D[z+h]=(S[k+h]*w0+S[k+4+h]*w1+S[n+h]*w2+S[n+4+h]*w3)*255/al;D[z+3]=al*cut;}
  const o=document.createElement('canvas');o.width=W;o.height=H;o.getContext('2d').putImageData(I,0,0);return o;};
 let cur=null;const set=v=>{v=Math.round(v/3)*3;if(v===cur)return;cur=v;g.clearRect(0,0,e.width,e.height);g.imageSmoothingQuality='high';g.drawImage(F[v]??=bend(v),0,0,e.width,e.height);},res=q=>{const w=Math.max(1,Math.round(W*q)),v=cur;if(e.width===w)return;e.width=w;e.height=Math.max(1,Math.round(H*q));cur=null;set(v);};set(0);const warm=()=>{for(let v=0;v<=(wing?15:36);v+=3)for(const u of [v,-v])if(u>=-21&&!F[u]){F[u]=bend(u);return true;}return false;};return {c:e,set,res,warm,v:0,still:q=>q%cw>=a&&own(q)&&Math.hypot(q%cw-jx,(q/cw|0)-jy)<R0};}
function rig(k,i){return RIG[k+i]??=(async()=>{const D=K[k],s=D.S[i],P=s.P||[],[bx,by,bw,bh]=s.box,z=Math.min(1,440/bh),cw=Math.round(bw*z),ch=Math.round(bh*z),n=cw*ch,im=new Image();im.src=`art/pet/${k}${i}.webp`;await im.decode();
 const mk=()=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;return c;},pen=c=>{const g=c.getContext('2d',{willReadFrequently:true});g.setTransform(z,0,0,z,-bx*z,-by*z);return g;},src=pen(mk());src.imageSmoothingQuality='high';src.drawImage(im,0,0);const px=src.getImageData(0,0,cw,ch),A=px.data,lab=new Int8Array(n).fill(-1);
 const shape=f=>{const g=pen(mk());f(g);return g.getImageData(0,0,cw,ch).data;};
 for(let q=0;q<n;q++)if(A[q*4+3]>6)lab[q]=0;
 P.forEach((p,j)=>{const m=shape(g=>g.fill(new Path2D(p[1]+(p[7]||'')),'evenodd'));for(let q=0;q<n;q++)if(lab[q]===0&&m[q*4+3]>127)lab[q]=j+1;});
 // 가까운 칸부터 퍼뜨려 거리를 잰다
 const spread=(seed,max)=>{const d=new Int16Array(n).fill(9999),o=new Int32Array(n).fill(-1),Q=[];for(let q=0;q<n;q++)if(seed(q)){d[q]=0;o[q]=q;Q.push(q);}for(let h=0;h<Q.length;h++){const q=Q[h],v=d[q]+1;if(v>max)continue;const X=q%cw;for(const r of [X?q-1:-1,X<cw-1?q+1:-1,q-cw,q+cw,X?q-cw-1:-1,X<cw-1?q-cw+1:-1,X?q+cw-1:-1,X<cw-1?q+cw+1:-1])if(r>=0&&r<n&&d[r]>v){d[r]=v;o[r]=o[q];Q.push(r);}}return {d,o};};
 const r=Math.max(2,Math.round(bh*z/110)),R=r*3+2,near=spread(q=>lab[q]>0,R),thick=spread(q=>lab[q]!==0,r+1),keep=spread(q=>lab[q]===0&&thick.d[q]>r,r+1),out=lab.slice();
 for(let q=0;q<n;q++)if(lab[q]===0&&keep.d[q]>r+1&&near.d[q]<=R)out[q]=lab[near.o[q]];
 const LG=j=>P[j][0].startsWith('lg');
 // 몸에서 떨어진 작은 조각도 가까운 부분에 붙인다
 const isl=new Int32Array(n);let big=0,bigN=0,id=0;const cnt=[0];for(let q=0;q<n;q++)if(out[q]===0&&!isl[q]){const Q=[q];isl[q]=++id;for(let h=0;h<Q.length;h++){const v=Q[h],X=v%cw;for(const r of [X?v-1:-1,X<cw-1?v+1:-1,v-cw,v+cw])if(r>=0&&r<n&&out[r]===0&&!isl[r]){isl[r]=id;Q.push(r);}}cnt[id]=Q.length;if(Q.length>bigN){bigN=Q.length;big=id;}}
 const far=spread(q=>lab[q]>0,999);for(let q=0;q<n;q++)if(isl[q]&&isl[q]!==big&&(cnt[isl[q]]<bigN*.004||!LG(lab[far.o[q]]-1))&&far.o[q]>=0)out[q]=lab[far.o[q]];
 const ink=q=>A[q*4]+A[q*4+1]+A[q*4+2]<230&&A[q*4+3]>60,E=r*2+1,body=spread(q=>out[q]===0,E),
  // 맞닿은 선 가운데 나란히 길게 붙은 것만 고른다. 옆으로 뻗은 짧은 토막은 버린다
  along=(own,can)=>{const d=spread(own,E).d,ok=new Uint8Array(n),no=new Uint8Array(n),is=q=>k==='w'&&q>=0&&q<n&&d[q]>0&&d[q]<=E&&lab[q]>=0&&ink(q)&&can(q);for(let q=0;q<n;q++){if(own(q)){ok[q]=1;continue;}if(!is(q)||no[q])continue;const Q=[q];no[q]=1;for(let h=0;h<Q.length;h++){const v=Q[h];for(const t of [v-1,v+1,v-cw,v+cw,v-cw-1,v-cw+1,v+cw-1,v+cw+1])if(is(t)&&!no[t]&&d[t]===d[q]){no[t]=1;Q.push(t);}}if(Q.length>=E*2.4)for(const v of Q)ok[v]=1;}
   const Q=[],hit=new Uint8Array(n);for(let q=0;q<n;q++)if(ok[q]&&own(q)){hit[q]=1;Q.push(q);}for(let h=0;h<Q.length;h++){const v=Q[h];for(const t of [v-1,v+1,v-cw,v+cw])if(t>=0&&t<n&&ok[t]&&!hit[t]){hit[t]=1;Q.push(t);}}return hit;},lay=f=>{const c=mk(),g=c.getContext('2d'),e=g.createImageData(cw,ch);for(let q=0;q<n;q++)if(lab[q]>=0&&f(q))e.data.set(A.subarray(q*4,q*4+4),q*4);g.putImageData(e,0,0);return c;};
 const bodyG=f=>{const c=lay(f),g=c.getContext('2d'),I=g.getImageData(0,0,cw,ch),B=I.data;
  // 다리가 비킨 자리에 구멍이 나지 않게, 양옆이 몸인 곳은 몸 색으로 메운다
  for(let Y=0;Y<ch;Y++)for(let X=1;X<cw;X++){const q=Y*cw+X,o=out[q];if(!(lab[q]>=0&&o>0&&P[o-1][6]&&lab[q-1]>=0&&out[q-1]===0))continue;let E=X;while(E<cw&&lab[Y*cw+E]>=0&&out[Y*cw+E]===o)E++;if(E<cw&&lab[Y*cw+E]>=0&&out[Y*cw+E]===0){const a=(Y*cw+Math.max(0,X-r*3))*4,b=(Y*cw+Math.min(cw-1,E+r*3))*4;for(let t=X;t<E;t++){const z=(Y*cw+t)*4,k=t-X<E-t?a:b;if(A[k+3]>200&&!still(Y*cw+t)){B[z]=A[k];B[z+1]=A[k+1];B[z+2]=A[k+2];B[z+3]=255;}}}X=E;}g.putImageData(I,0,0);return c;},still=q=>L.some(l=>l.o.still(q));
 // 몸 뒤나 다른 다리 뒤에 가려진 자리까지 그림을 이어 그린다. 가만히 있을 때는 안 보이고, 움직이면 빈 곳 대신 이 부분이 보인다
 const calm=q=>{for(const t of [q,q-2,q+2,q-cw*2,q+cw*2])if(t<0||t>=n||A[t*4]+A[t*4+1]+A[t*4+2]<430||A[t*4+3]<200)return false;return true;},rank=o=>o===0?100:P[o-1][6]?200+o:o,L=[],rest=()=>new Promise(r=>setTimeout(r)),claim=[along(q=>lab[q]>=0&&out[q]===0,()=>true)];
 for(let j=1;j<=P.length;j++){await rest();claim[j]=along(q=>lab[q]>=0&&out[q]===j,q=>rank(out[q])<rank(j));}
 for(let j=0;j<P.length;j++){await rest();const p=P[j],me=j+1,rk=rank(me),own=q=>lab[q]>=0&&out[q]===me,hi=q=>lab[q]>=0&&out[q]!==me&&rank(out[q])>rk,jx=(p[2]-bx)*z,jy=(p[3]-by)*z,over=claim.map((c,o)=>[c,o]).filter(([c,o])=>o!==me&&rank(o)>rk).map(x=>x[0]),
   top=spread(hi,E+2).d,gone=q=>own(q)&&top[q]<=E+2&&(k==='w'?ink(q)||over.some(c=>c[q]):top[q]<=1),near=spread(q=>own(q)&&!gone(q)&&A[q*4+3]>200&&(k!=='w'||calm(q)),Math.ceil(66*z)),B=A.slice(),use=new Uint8Array(n),ext=new Uint8Array(n),far=p[0]==='wg'?.3:p[0]==='tl'?.08:.05;
  for(let q=0;q<n;q++){if(claim[j+1][q])use[q]=1;const t=near.o[q];if(t<0)continue;if(gone(q)){if(near.d[q]<=E*2&&over.some(c=>c[q])){B[q*4]=A[t*4];B[q*4+1]=A[t*4+1];B[q*4+2]=A[t*4+2];}}
   else if(hi(q)&&A[q*4+3]>200&&near.d[q]<=Math.hypot(q%cw-jx,(q/cw|0)-jy)*far+3){use[q]=ext[q]=1;B[q*4]=A[t*4];B[q*4+1]=A[t*4+1];B[q*4+2]=A[t*4+2];B[q*4+3]=255;}}
  {const seen=new Uint8Array(n),G=[];for(let q=0;q<n;q++)if(use[q]&&!seen[q]){const Q=[q];seen[q]=1;for(let h=0;h<Q.length;h++){const v=Q[h];for(const t of [v-1,v+1,v-cw,v+cw])if(t>=0&&t<n&&use[t]&&!seen[t]){seen[t]=1;Q.push(t);}}G.push(Q);}const m=Math.max(0,...G.map(Q=>Q.length));for(const Q of G)if(Q.length<m*.04&&Q.every(q=>ext[q]||over.some(c=>c[q])))for(const q of Q)use[q]=0;}
  const wing=p[0]==='wg',o=limb(B,cw,ch,q=>use[q]===1,jx,jy,(p[5]||0)*z,wing,ext);o.c.className=p[0];o.c.style.setProperty('--d',p[4]);o.wing=wing;o.tail=p[0]==='tl';o.fa=p[0]==='lg fa';o.d=p[4];o.m=o.fa&&k==='d'&&i<4?.5:1;if(o.tail)o.still=()=>false;if(!p[6])o.still=()=>false;L.push({c:o.c,f:!!p[6],o});}
 const has=new Uint8Array(n);for(let q=0;q<n;q++)if(claim[0][q]||lab[q]>=0&&body.d[q]<=1||still(q))has[q]=1;
 {const seen=new Uint8Array(n),G=[];for(let q=0;q<n;q++)if(has[q]&&!seen[q]){const Q=[q];seen[q]=1;for(let h=0;h<Q.length;h++){const v=Q[h];for(const t of [v-1,v+1,v-cw,v+cw])if(t>=0&&t<n&&has[t]&&!seen[t]){seen[t]=1;Q.push(t);}}G.push(Q);}const m=Math.max(0,...G.map(Q=>Q.length));for(const Q of G)if(Q.length<m*.003)for(const q of Q)has[q]=0;}
 const b0=bodyG(q=>has[q]===1),b=mk(),e=document.createElement('div');b.getContext('2d').drawImage(b0,0,0);e.className='rig';e.legs=L.map(o=>o.o);
 // 화면에 보이는 크기에 맞춰 곱게 줄인다. 브라우저가 줄이면 윤곽선이 점선처럼 깨진다
 e.res=px=>{const q=Math.min(1,px/ch);for(const o of e.legs)o.res(q);const w=Math.max(1,Math.round(cw*q));if(b.width!==w){b.width=w;b.height=Math.max(1,Math.round(ch*q));const g=b.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b0,0,0,b.width,b.height);}};
e.append(...L.filter(o=>!o.f).map(o=>o.c),b,...L.filter(o=>o.f).map(o=>o.c));
 if(s.eye)e.insertAdjacentHTML('beforeend',`<svg viewBox="${s.box.join(' ')}"><g class="ey"><path d="${s.eye}" fill="${D.lid[0]}" stroke="${D.lid[0]}" stroke-width="${s.w/32}" stroke-linejoin="round"/><path d="${s.lid}" fill="none" stroke="${D.lid[1]}" stroke-width="${s.w/95}" stroke-linecap="round"/></g></svg>`);
 return e;})().catch(e=>{delete RIG[k+i];throw e;});}
function put(e,k,i){if(!i){e.innerHTML=egg(k);return;}const s=K[k].S[i],[a,b,w,h]=s.box,key=e._k=k+i;e.innerHTML=`<svg viewBox="${s.box.join(' ')}"><svg x="${a}" y="${b}" width="${w}" height="${h}" viewBox="${s.box.join(' ')}"><image href="art/pet/${key}.webp" width="${s.w}" height="${s.h}"/></svg></svg>`;rig(k,i).then(r=>{if(e._k===key){e.replaceChildren(r);if(e===pic){sharp(box.classList.contains('boo')?9:1);legs();const go=()=>{if(e._k===key&&!RM.matches&&r.legs.some(o=>o.warm()))setTimeout(go,40);};setTimeout(go,300);}}}).catch(()=>{});}

// 처음 가는 화면에서 하는 말. at: 화면에서 짚어 줄 단추의 글자
const TALK={
 home:[{t:'안녕하세요! 저희는 이 사이트 도우미예요. 처음 가는 화면마다 옆에서 설명해 드릴게요.'},{t:'누르면 도움말이 나오고, 잡아서 끌거나 던질 수도 있어요. 살살 부탁해요!'}],
 dex:[{t:'모든 용의 모습과 능력치를 찾아보는 곳이에요. 용을 누르면 단계별 모습이 나와요.'},{t:'초월하면 등급이 얼마나 떨어지는지는 여기서 한눈에 볼 수 있어요.',at:/^초월 등급표$/}],
 'box/inv':[{t:'가진 용과 장비를 넣는 곳이에요. 여기에 한 번만 넣으면 모든 메뉴에서 같이 써요.'},{t:'하나씩 적기 힘들면 게임 화면을 찍어서 넣어 보세요. 제가 읽어 드릴게요.',at:/^사진으로 추가/}],
 'box/mine':[{t:'길드전에 나갈 용의 능력치와 콜렉션을 적는 곳이에요. 부계도 여기서 바꿀 수 있어요.'},{t:'용은 도감에서 바로 고르면 속성, 타입, 기본 능력치가 알아서 들어가요.'}],
 'box/spirit':[{t:'정령이 쓸 만한지 바로 알려 드리는 곳이에요. 정령 화면을 찍은 사진이나 영상을 넣어 주세요.',at:/^사진이나 영상 넣기/},{t:'사진이 없으면 옵션 4칸을 직접 골라도 결과가 나와요.'}],
 'jorm/team':[{t:'잠식된 요르문간드에 데려갈 팀을 짜는 곳이에요. 처음에 보이는 건 예시 팀이에요.'},{t:'용마다 젬, 정령, 장신구를 바꿀 수 있어요. 전체 세팅은 여기서 한눈에 봐요.',at:/^세팅 한눈에 보기/}],
 'jorm/opt':[{t:'가진 장비로 가장 센 팀을 찾아 드려요. 인벤토리를 먼저 채워야 제대로 나와요.'},{t:'준비가 되면 이 단추만 누르면 돼요.',at:/^최적 조합 계산$/}],
 'jorm/battle':[{t:'지금 팀으로 싸우면 피해가 얼마나 나올지 미리 돌려 보는 곳이에요.'},{t:'여기를 누르면 여러 번 싸워 보고 평균을 알려 드려요.',at:/^전투 시뮬레이션 실행$/}],
 'jorm/growth':[{t:'다음에 무엇을 키우면 피해가 가장 많이 오르는지 순서대로 알려 드려요.'},{t:'추천 범위에서 키울 생각이 없는 건 꺼 두세요. 더 빨리 끝나요.'}],
 'jorm/peak':[{t:'아직 없는 장비까지 넣어 보고, 팀이 가장 세졌을 때의 모습을 찾아요.'},{t:'내 장비로만 찾을지, 모든 장비를 가졌다고 볼지 먼저 골라 주세요.'}],
 'colo/solo':[{t:'콜로세움에 한 마리로 나갈 때 어떤 용이 유리한지 찾아 드려요. 정령까지 넣어서 계산해요.'},{t:'인벤토리를 채웠다면 이 단추만 누르면 돼요.',at:/^최적 세팅 찾기$/}],
 'colo/tag':[{t:'세 마리가 장비를 겹치지 않게 나누고, 나가는 순서까지 정해 드려요.'},{t:'상대 팀 속성을 알면 골라 보세요. 거기에 맞춰 순서를 다시 정해요.'}],
 'colo/tour':[{t:'토너먼트에 나갈 용과 세팅을 찾아요. 여기는 정령이 적용되지 않아요.'},{t:'여기를 누르면 가장 센 세팅을 찾아 드려요.',at:/^최적 세팅 찾기$/}],
 'war/atk':[{t:'길드전 공격팀 3마리의 세팅을 맞추는 곳이에요. 이번 주 버프에 맞춰 계산해요.'},{t:'내 용과 장비를 넣은 뒤 여기를 누르면 가장 센 조합을 찾아 드려요.',at:/^최적화하기$/}],
 'war/bb':[{t:'버프를 고르면 그 버프에서 어떤 타입과 젬이 가장 센지 순서대로 보여 드려요.'}],
 'war/sa':[{t:'정령 하나를 넣으면 어떤 버프에서 어느 용에게 끼울 때 가장 좋은지 알려 드려요.',at:/^분석하기$/}],
 'war/road':[{t:'길뚫기에서 어느 칸을 누가 칠지 정하는 곳이에요.'},{t:'먼저 배치판을 한 번 만들어 주세요. 그다음 칸을 눌러 상대를 넣으면 돼요.',at:/^배치판 설정하기$/}],
 'war/three':[{t:'우리 팀과 상대 팀을 넣고 미리 싸워 보는 곳이에요.'},{t:'여기를 누르면 승률이 나와요.',at:/^모의전투 돌리기$/}],
 'war/gm':[{t:'길드원과 함께 쓰는 곳이에요. 길드장에게 받은 코드를 넣으면 가입돼요.'}],
 'war/gdr':[{t:'길드 드래곤의 젬을 어떻게 넣을지 정하는 곳이에요. 상대 공격팀에 맞춰 찾아 드려요.'}],
 'war/week':[{t:'이번 주 버프를 넣는 곳이에요. 여기서 바꾸면 길드전 화면 전체에 적용돼요.'}],
 my:[{t:'최근 전투 결과와 내 용, 이번 주 버프를 한곳에 모아 두었어요.'}],
 set:[{t:'밝기를 바꾸거나 저장한 내용을 파일로 받는 곳이에요. 저를 쉬게 하거나 다시 부르는 것도 여기서 해요.'}]
};
const LOCKED=[{t:'여기는 잠긴 기능이에요.'}];
const LINE={back:['으앙, 어지러워요!','휴, 겨우 돌아왔어요.','꽤 멀리 날아갔다 왔어요!','또 던질 거예요?'],mad:['자꾸 던지면 삐질 거예요!','이번엔 좀 아팠어요…'],boo:['까꿍!','뭐 하고 있어요?','저 좀 봐 주세요!'],peek:['빼꼼','아직 여기 있어요?'],drop:['영차!','여기도 좋네요.'],dizzy:['어질어질…','세상이 빙글빙글 돌아요…','별이 보여요…'],thud:['쿵!','쾅!','우당탕!','콩!'],plod:['터벅터벅…','걸어서 갈게요…','조금만 기다려요…'],egg:['톡톡…','데구루루…']};

let halo,gm,H,box,pet,spin,face,pic,shade,bub,ring,ready=false,vis=false,mode='off';
let x=0,y=0,rot=0,sq=0,sc=1,dir=-1,st=0,w=0,h=0,job=null,raf=0,prev=0,act=0;
let page='',since=0,nextMove=0,lastBoo=0,boos=0,lastIn=0,throws=0,guide=null,bubT=0,arrow=null,aim=null,perch=null,heard=new WeakSet();

// ---- 기록: 계정 저장 내용(dv-box-)에 함께 들어간다 ----
const blank=()=>({s:0,t:[],g:[],d:[]});
const rec=()=>{try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&Array.isArray(r.t)&&Array.isArray(r.g)&&Array.isArray(r.d))return {...r,s:clamp(r.s|0,0,5),...(r.b?{b:clamp(r.b|0,0,99999)}:{})};}catch{}return blank();};
const luck=()=>Math.random()<.5?'w':'d',save=r=>{try{localStorage.setItem(KEY,JSON.stringify(r));}catch{}};
const add=(k,v)=>{const r=rec();if(!r[k].includes(v)){r[k].push(v);save(r);}};
function merge(o){if(!o||!Array.isArray(o.t))return;const a=rec(),b=JSON.stringify(a),u=(p,q)=>[...new Set([...p,...(q||[])])];const r={...a,...(a.k||o.k?{k:a.k||o.k}:{}),s:Math.max(a.s,o.s|0),...(a.b||o.b?{b:Math.max(a.b|0,o.b|0)}:{}),t:u(a.t,o.t),g:u(a.g,o.g),d:u(a.d,o.d).slice(0,DAYS)};if(JSON.stringify(r)!==b)save(r);}
// 자라는 조건. 재미를 위해 화면 어디에도 알려 주지 않는다(사용자 결정)
const goal=r=>[H.on(),H.filled(),H.tabs().every(t=>r.t.includes(t.k)),H.fought(),r.d.length>=DAYS];
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;};

// ---- 그리기와 움직임 ----
const W=()=>innerWidth,small=()=>W()<=860;
const floor=()=>{const m=$('#main');if(small()&&m){const t=m.getBoundingClientRect().top;if(t>innerHeight/2&&t<innerHeight)return t-1;}return innerHeight-6;};
const left=()=>small()?w/2+6:($('#app').classList.contains('land')?0:$('#side').getBoundingClientRect().right)+w/2+10,right=()=>W()-w/2-(small()?8:26),corner=()=>right();
function size(){const s=S[st],b=s.box||[0,0,s.w,s.h];h=Math.round(s.H*(small()?.8:1));w=Math.round(h*b[2]/b[3]);pic.style.width=w+'px';pic.style.height=h+'px';pic.style.left=-w/2+'px';pic.style.top=-h+'px';shade.style.width=w*.8+'px';shade.style.marginLeft=-w*.4+'px';sharp(1);}
const sharp=k=>pic.firstElementChild?.res?.(h*(devicePixelRatio||1)*1.2*k);
function dress(i,k){if(k&&K[k]){kind=k;S=K[k].S;}st=i;pet.dataset.k=kind;pic._k='';put(pic,kind,i);pet.dataset.s=i;pic.setAttribute('aria-label',`도우미 ${K[kind].n} (${N[i]}). 누르면 도움말이 나와요`);size();}
function draw(){pet.style.transform=`translate(${x}px,${y}px)`;spin.style.transform=`rotate(${rot}deg) scale(${sc*(1+sq)},${sc*(1-sq)})`;face.style.transform=`scaleX(${dir>0?-1:1})`;const f=floor(),k=clamp(1-(f-y)/260,.25,1);shade.style.transform=`translate(${x}px,${f}px) scale(${k})`;shade.style.opacity=y>f+4||sc>1.3?0:k*.9;if(!bub.hidden)place();}
function loop(t){raf=0;const dt=Math.min(.08,(t-prev)/1000);prev=t;const j=job;if(!j)return;const end=j.f(dt);if(end&&job===j)job=null;draw();if(end)j.r();if(job&&!raf)raf=requestAnimationFrame(loop);}
// 다리 흔들기: 자세(걷기, 날기, 들림, 가리키기)에 맞는 각도로 옮겨 가고, 자세가 끝나면 제자리로 돌아와 멈춘다
let legRaf=0;const POSE={wk:(t,o)=>Math.sin(t*15.7+o.d*Math.PI)*15,fl:(t,o)=>(o.fa?-6:-13)+Math.sin(t*9.2+o.d*2)*7,pl:(t,o)=>Math.sin(t*6.6+o.d*Math.PI)*13,up:(t,o)=>Math.sin(t*18+o.d*Math.PI)*15};
function legs(){if(legRaf||RM.matches)return;let a=performance.now();const f=t=>{legRaf=0;const dt=Math.min(.08,(t-a)/1000),L=pic.firstElementChild?.legs,C=spin.classList;a=t;if(!L)return;const P=['pl','wk','up','fl'].find(k=>C.contains(k)),X=C.contains('pnx'),Y=C.contains('pny');let live=!!(P||X||Y);
  const flap=C.contains('fl')||C.contains('up'),fs=X?7.5:10.5;for(const o of L){const v=o.wing?(flap?o.d*(-3+Math.sin(t/1000*fs)*12):0):o.tail?0:o.fa&&(X||Y)?o.m*(X?25+Math.sin(t/120)*9:13+Math.sin(t/112)*11):P?POSE[P](t/1000,o):0;o.v+=(v-o.v)*Math.min(1,dt*16);if(!live&&Math.abs(o.v)<1)o.v=0;else if(!live)live=o.v!==0||live;o.set(o.v);}
  if(live||L.some(o=>o.v))legRaf=requestAnimationFrame(f);};legRaf=requestAnimationFrame(f);}
const run=f=>new Promise(r=>{job={f,r};if(!raf){prev=performance.now();raf=requestAnimationFrame(loop);}});
const nap=ms=>{const a=act;return new Promise(r=>setTimeout(()=>{if(a===act)r();},ms));};
function stop(){if(box.classList.contains('boo'))sharp(1);act++;job=null;sc=1;box.classList.remove('boo','gr');spin.classList.remove('fl','up','wk','pl','pnx','pny');stars(false);perch=null;sq=0;}
const tw=(ms,f)=>{let t=0;return run(dt=>{t=Math.min(1,t+dt*1000/ms);f(t);return t>=1;});};
const upright=async()=>{const a=rot,b=Math.round(rot/360)*360;if(Math.abs(a-b)>1)await tw(260,t=>{rot=a+(b-a)*ease(t);});rot=0;draw();};
const squash=()=>tw(260,t=>{sq=Math.sin(t*Math.PI*2)*.13*(1-t);});
async function walk(tx){tx=clamp(tx,left(),right());const d=Math.sign(tx-x)||1,egg=!st,s=S[st];if(RM.matches){x=tx;y=floor();return draw();}if(Math.abs(tx-x)<6)return;dir=d;let p=0;spin.classList.add('wk');
 await run(dt=>{const m=Math.min(s.v*dt,Math.abs(tx-x));x+=m*d;p+=dt*(st===4?9:11);const f=floor();if(egg){rot+=m*d/(h*.44)*57.3;y=f;}else{y=f-Math.abs(Math.sin(p))*h*(st===4?.2:.1);rot=Math.sin(p)*(st===4?5:3);}return Math.abs(tx-x)<1;});
 spin.classList.remove('wk');y=floor();if(!egg)rot=0;await upright();}
async function fly(tx,ty,ms){const x0=x,y0=y,d=Math.hypot(tx-x,ty-y),T=ms||clamp(d*2.6,650,2000),cx=(x0+tx)/2,cy=Math.min(y0,ty)-clamp(d*.3,50,170);if(RM.matches){x=tx;y=ty;return draw();}if(Math.abs(tx-x)>8)dir=Math.sign(tx-x);spin.classList.add('fl');const r0=rot;
 await tw(T,t=>{const e=ease(t),q=1-e;x=q*q*x0+2*q*e*cx+e*e*tx;y=q*q*y0+2*q*e*cy+e*e*ty;rot=r0*(1-t)+Math.sin(t*Math.PI)*dir*9;});rot=0;spin.classList.remove('fl');}
// 떨어지기. out이면 벽이 없어서 화면 밖까지 날아간다. 끝나면 밖으로 나갔는지 알려 준다
async function drop(vx,vy,out){let gone=false,turn=out?vx*.45:vx*.2,n=0;const G=out?1300:2300,R=!st;if(RM.matches&&!out){y=floor();return false;}
 await run(dt=>{vy+=G*dt;x+=vx*dt;y+=vy*dt;rot+=(R?vx*1.1:turn)*dt;const f=floor();if(y>f&&vy>0){y=f;n++;if(vy<170||n>5){vy=0;}else vy*=-(R?.5:.36);vx*=.68;turn*=.4;sq=.12;}sq*=.86;
  if(out){if(x<-w||x>W()+w||y<-h*3)return gone=true;}else if(x<w/2){x=w/2;vx=Math.abs(vx)*.5;}else if(x>W()-w/2){x=W()-w/2;vx=-Math.abs(vx)*.5;}
  return y>=f&&vy===0&&Math.abs(vx)<60||(y>=f&&vy===0&&(vx*=.9,false));});sq=0;if(!gone)await upright();return gone;}

// 터벅터벅: 살살 던져져 바닥에 떨어지면 고개를 숙이고 느릿느릿 제자리로 돌아온다
async function plod(tx){tx=clamp(tx,left(),right());const d=Math.sign(tx-x)||1,W0=Math.abs(tx-x);if(W0<24)return;if(RM.matches){x=tx;y=floor();return draw();}if(!st)return walk(tx);dir=d;const v=clamp(W0/3.4,46,S[st].v*.62);let p=0;spin.classList.add('pl');
 await run(dt=>{const push=.55+.45*Math.abs(Math.sin(p)),m=Math.min(v*push*1.25*dt,Math.abs(tx-x));x+=m*d;p+=dt*6.6;const k=Math.sin(p);y=floor()-Math.abs(k)*h*.035;rot=d*4+k*4.5;sq=Math.abs(k)<.25?.035:0;return Math.abs(tx-x)<1;});sq=0;spin.classList.remove('pl');y=floor();await upright();}
// 어지러움: 머리 위로 별이 돌고 비틀거린다. n은 어지러운 정도(0~1)
function stars(on){if(!halo)return;halo.hidden=!on;box.classList.toggle('dz',on);if(on){const s=S[st],b=s.box||[0,0,s.w,s.h],m=(s.eye||'').match(/-?[\d.]+/g),ex=m?(+m[0]+ +m[Math.floor(m.length/4)*2])/2:b[0]+b[2]*(st?.38:.5);halo.style.setProperty('--x',((ex-b[0])/b[2]-.5)*w*(dir>0?-1:1)+'px');halo.style.setProperty('--y',-h*1.02+'px');halo.style.setProperty('--r',clamp(w*.3,24,44)+'px');}}
async function dizzy(n=1){mode='dizzy';rot=0;y=floor();stars(true);draw();if(bub.hidden&&!guide)say(pickOne(st?LINE.dizzy:LINE.egg),2300);const x0=x,T=1.7+n*1.5;if(RM.matches){await nap(1800);}else{let t=0;const a=rnd(0,6);await run(dt=>{t+=dt;const q=Math.min(1,t*4)*clamp((T-t)*1.6,0,1);rot=Math.sin(t*4.6+a)*13*q;x=clamp(x0+Math.sin(t*2.3+a)*w*.16*q,w/2,W()-w/2);sq=Math.sin(t*9.2)*.03*q;return t>=T;});sq=0;}
 stars(false);await upright();if(!RM.matches){let k=0;await run(dt=>{k+=dt;rot=Math.sin(k*34)*6*(1-k/.42);return k>=.42;});rot=0;}}
function bump(a,b){const e=document.createElement('i');e.className='bump';e.style.cssText=`left:${clamp(a,20,W()-20)}px;top:${clamp(b,20,innerHeight-20)}px`;e.innerHTML='<b></b><b></b><b></b><b></b><b></b>';box.append(e);setTimeout(()=>e.remove(),500);}
// 화면을 흔들면 벽에 우당탕 부딪히다가 떨어져서 어지러워한다
async function tumble(ax=0){if(!vis||!['idle','busy'].includes(mode)||RM.matches)return;if(guide||bub.dataset.k==='menu'&&!bub.hidden)shut();stop();mode='tumble';bub.hidden=true;spin.classList.add('up');box.classList.add('tb');let vx=(ax?Math.sign(ax):Math.random()<.5?-1:1)*rnd(1000,1350),vy=-rnd(900,1200),t=0,spinV=vx*.5,c=0;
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
async function enter(){stop();mode='busy';vis=true;box.classList.add('on');sc=1;rot=0;size();if(RM.matches){x=corner();y=floor();draw();}
 else if(!st){x=clamp(W()*.62,left(),right());y=-20;await drop(rnd(40,110),120);await nap(250);await walk(corner());}
 else if(S[st].fly){x=-w;y=innerHeight*.28;dir=1;await fly(corner(),floor(),1700);await squash();}
 else{x=W()+w;y=floor();dir=-1;spin.classList.add('wk');await run(dt=>{x-=S[st].v*1.6*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.16;return x<=corner();});spin.classList.remove('wk');y=floor();await squash();}
 rest();}
function rest(){mode='idle';spin.classList.remove('wk','fl','pl');rot=0;sc=1;y=floor();draw();nextMove=Date.now()+rnd(12e3,26e3);}
function hide(){if(!vis)return;quitGame?.();twinOff();stop();vis=false;mode='off';shut();box.classList.remove('on');}

// ---- 끌기, 던지기, 누르기 ----
function hands(){let g=null,P=[],rev=[],sg=0,sg2=0,woozy=0;
 pic.addEventListener('pointerdown',e=>{if(e.button||['boo','grow','tumble','game'].includes(mode))return;rev=[];sg=sg2=woozy=0;pic.setPointerCapture(e.pointerId);g={id:e.pointerId,x:e.clientX,y:e.clientY,ox:x-e.clientX,oy:y-e.clientY,on:false};P=[[e.clientX,e.clientY,e.timeStamp]];});
 pic.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(!g.on){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return;g.on=true;stop();mode='held';unmark();if(guide&&bub.hidden)guide=null;spin.classList.add('up');}
  P.push([e.clientX,e.clientY,e.timeStamp]);P=P.filter(p=>e.timeStamp-p[2]<110);const v=e.clientX-(P[0]?.[0]??e.clientX);x=e.clientX+g.ox;y=e.clientY+g.oy;rot=clamp(rot*.8+v*.12,-32,32);if(Math.abs(v)>14)dir=Math.sign(v);
  // 꽉 잡고 마구 흔들면 어지러워진다
  {const n=e.timeStamp,vy=e.clientY-(P[0]?.[1]??e.clientY),a=Math.abs(v)>26?Math.sign(v):0,b=Math.abs(vy)>26?Math.sign(vy):0;if(a&&a!==sg){if(sg)rev.push(n);sg=a;}if(b&&b!==sg2){if(sg2)rev.push(n);sg2=b;}rev=rev.filter(t=>n-t<1300);if(rev.length>=5&&!woozy||rev.length>=9&&woozy<1){woozy=rev.length>=9?1:.5;stars(true);}}draw();});
 const up=async e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.on)return;const wz=woozy;woozy=0;stop();mode='busy';const a=P[0],dt=a?(e.timeStamp-a[2])/1000:0,fast=dt>.012&&e.type==='pointerup'&&!RM.matches,vx=fast?(e.clientX-a[0])/dt:0,vy=fast?(e.clientY-a[1])/dt:0,sp=Math.hypot(vx,vy);
  if(wz){stars(true);await drop(clamp(vx*.25,-260,260),clamp(vy*.2,-160,160));await dizzy(wz);if(Math.abs(x-corner())>w*.8)await plod(corner());return rest();}
  if(sp>850){shut();const k=Math.min(1,2600/sp)*1.15;if(await drop(vx*k,vy*k,true))return away();}
  else if(S[st].fly&&floor()-y>150&&sp<90){spin.classList.add('fl');const y0=y;await tw(clamp((floor()-y0)*2.4,400,1100),t=>{y=y0+(floor()-y0)*ease(t);x+=Math.sin(t*9)*.7;rot*=.9;});spin.classList.remove('fl');await squash();}
  else await drop(clamp(vx*.4,-300,300),clamp(vy*.3,-200,200));
  {const far=Math.abs(x-corner());if(sp>=90&&far>w*.8){await nap(420);if(bub.hidden&&Math.random()<.5)say(pickOne(st?LINE.plod:LINE.egg),1700);await plod(corner());return rest();}}
  rest();if(bub.hidden&&Math.random()<.35)say(pickOne(st?LINE.drop:LINE.egg));};
 pic.addEventListener('pointerup',up);pic.addEventListener('pointercancel',up);
 let moved=0;pic.addEventListener('pointerdown',e=>{moved=0;});pic.addEventListener('pointermove',()=>{if(g&&g.on)moved=1;});
 pic.addEventListener('click',()=>{if(moved){moved=0;return;}if(['boo','grow','away','tumble','game','dizzy'].includes(mode))return;if(mode==='teach')return;if(!bub.hidden&&bub.dataset.k==='menu')return shut();hello();menu();});}
async function away(){mode='away';throws++;await nap(1300);const L=throws%3===0?LINE.mad:LINE.back;if(!st){await enter();}else{const s=x<W()/2?1:-1;mode='busy';sc=1;rot=0;if(S[st].fly){x=s>0?W()+w:-w;y=rnd(.1,.35)*innerHeight;await fly(corner(),floor(),1500);await squash();}else{x=s>0?W()+w:-w;y=floor();if(x<0)await inFrom(left()+40);await walk(corner());}rest();}if(bub.hidden)say(st?pickOne(L):'데구루루… 돌아왔어요!',3200);}
const inFrom=tx=>(spin.classList.add('wk'),run(dt=>{dir=1;x+=S[st].v*1.8*dt;y=floor()-Math.abs(Math.sin(x/16))*h*.16;return x>=tx;}));
async function hello(){if(mode!=='idle'||RM.matches)return;stop();mode='busy';const y0=floor();await tw(420,t=>{y=y0-Math.sin(t*Math.PI)*h*.22;});await squash();rest();}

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
const play=()=>{shut();pickOne(RM.matches?[()=>say('헤헤, 고마워요!')]:[boo,peek,flip])();};
function cry(t){const e=document.createElement('div');e.className='cry';e.textContent=t;box.append(e);setTimeout(()=>e.remove(),1700);}

// ---- 말풍선 ----
function place(){const bw=bub.offsetWidth,bh=bub.offsetHeight,m=10,z=Math.min(sc,1),L=x-w*z/2,R=x+w*z/2,T=y-h*z,F=innerHeight,cx=clamp(x-bw/2,m,Math.max(m,W()-bw-m)),cy=clamp((T+y)/2-bh/2,m,Math.max(m,F-bh-m));
 const C=[['u',cx,T-14-bh],['d',cx,y+16],['r',R+16,cy],['l',L-16-bw,cy],...(aim?[['u',cx,aim.t-12-bh],['d',cx,Math.max(aim.b,y)+14]]:[])],hit=(a,b)=>aim?Math.max(0,Math.min(a+bw,aim.r)-Math.max(a,aim.l))*Math.max(0,Math.min(b+bh,aim.b)-Math.max(b,aim.t)):0;
 const cost=([k,a,b])=>(Math.max(0,m-a)+Math.max(0,a+bw+m-W())+Math.max(0,m-b)+Math.max(0,b+bh+m-F))*400+hit(a,b)*5+(k==='u'?0:1),best=C.map(q=>[cost(q),q]).sort((a,b)=>a[0]-b[0])[0][1];
 const l=clamp(best[1],m,Math.max(m,W()-bw-m)),t=clamp(best[2],m,Math.max(m,F-bh-m));bub.dataset.at=best[0];bub.style.transform=`translate(${l}px,${t}px)`;bub.style.setProperty('--tx',clamp(x-l,24,bw-24)+'px');bub.style.setProperty('--ty',clamp((T+y)/2-t,24,bh-24)+'px');}
function open(k,html,on={}){clearTimeout(bubT);if(k!=='guide')unmark();bub.dataset.k=k;bub.innerHTML=html;bub.hidden=false;bub.onclick=e=>{const b=e.target.closest('[data-a]');if(b)on[b.dataset.a]?.();};place();bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in');}
function shut(){clearTimeout(bubT);unmark();if(bub)bub.hidden=true;guide=null;if(mode==='teach')back();}
function say(t,ms=2400){if(guide||!vis)return;open('say',`<p>${esc(t)}</p>`);bubT=setTimeout(shut,ms);}
const X='<button class="bx" data-a="x" aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>';
// 짚을 것이 따로 없으면 지금 화면의 탭을 가리킨다
const tabEl=p=>{if(p==='home')return null;const L=small()?['#head .tabs [aria-selected=true]','#main .low[aria-current]','#me']:['#main .hi[aria-current]','#me'];return L.map(q=>$(q)).find(e=>e&&e.getClientRects().length&&e.getBoundingClientRect().bottom>8)||null;};
const findAt=re=>{const f=H.frame(),d=f?f.contentDocument:document,e=[...d.querySelectorAll('button,summary,label,[role=tab],[role=button],h2,h3,b')].find(e=>re.test(e.textContent.trim().replace(/\s+/g,' '))&&e.getClientRects().length);return e?{e,f}:null;};
function rect({e,f}){if(!e.isConnected)return null;const r=e.getBoundingClientRect(),o=f?f.getBoundingClientRect():{left:0,top:0,bottom:innerHeight},t=o.top+r.top;if(!r.width||t<o.top-4||t+r.height>Math.min(o.bottom,f?floor():innerHeight)+4)return null;return {l:Math.max(4,o.left+r.left-6),t:t-6,r:Math.min(W()-4,o.left+r.right+6),b:t+r.height+6};}
// 설 자리: 날개가 있으면 옆에 떠서, 없으면 단추 위에 올라서서 가리킨다. 자리가 없으면 아래로 간다
function spot(r){const cx=(r.l+r.r)/2,cy=(r.t+r.b)/2,fx=v=>clamp(v,w/2+6,W()-w/2-6),low=innerHeight-4;
 if(S[st].fly){const yy=clamp(cy+h/2,h+8,low);if(r.r+w+16<W())return {x:r.r+10+w/2,y:yy,d:-1,k:'x'};if(r.l-w-16>0)return {x:r.l-10-w/2,y:yy,d:1,k:'x'};}
 if(r.t-h>8)return {x:fx(r.r-Math.min(w/2+8,(r.r-r.l)/2)),y:r.t+1,d:-1,k:'y'};return {x:fx(cx+Math.min(60,(r.r-r.l)/3)),y:Math.min(low,r.b+h+12),d:-1,k:'y'};}
async function reach(q){if(RM.matches){x=q.x;y=q.y;return draw();}if(S[st].fly)return fly(q.x,q.y);
 if(y<floor()-4)await drop(0,0);await walk(q.x);const x0=x,y0=y,H0=Math.max(40,(y0-q.y)*.16);await tw(clamp((y0-q.y)*1.6,380,900),t=>{const e=1-(1-t)*(1-t);x=x0+(q.x-x0)*t;y=y0+(q.y-y0)*e-Math.sin(t*Math.PI)*H0;rot=st?Math.sin(t*Math.PI)*-10:360*e;});rot=0;await squash();}
async function back(){stop();mode='busy';rot=0;if(RM.matches);else if(S[st].fly){await fly(corner(),floor());await squash();}else{if(y<floor()-4)await drop(0,0);await walk(corner());}if(RM.matches)x=corner();rest();}
async function teach(p,i=0){const L=H.locked()?LOCKED:TALK[p];if(!L)return;const s=L[i],end=i>=L.length-1,guest=p==='home'&&end&&!H.on()&&H.known();stop();mode='teach';clearTimeout(bubT);unmark();bub.hidden=true;guide={p,i};
 let m=s.at?findAt(s.at):null;if(m&&!rect(m)&&i){m.e.scrollIntoView({block:'center',behavior:RM.matches?'auto':'smooth'});await nap(550);}
 if(!m||!rect(m)){const e=i&&!s.at?null:tabEl(p);m=e?{e,f:null}:null;}const r=m&&rect(m);
 if(r){mark(m);const q=spot(r);await reach(q);dir=q.d;perch={m,q};spin.classList.add(q.k==='x'?'pnx':'pny');if(S[st].fly)spin.classList.add('fl');draw();}
 else if(Math.abs(y-floor())>4){if(S[st].fly){await fly(corner(),floor());}else{await drop(0,0);await walk(corner());}}
 open('guide',`${X}<p>${esc(s.t)}</p><div class="ba">${L.length>1?`<small>${i+1} / ${L.length}</small>`:'<small></small>'}${guest?'<button class="b s" data-a="x">둘러볼게요</button><button class="b p s" data-a="in">로그인</button>':`<button class="b p s" data-a="n">${end?'알겠어요':'다음'}</button>`}</div>`,{x:shut,in:()=>{shut();H.login();},n:()=>end?shut():teach(p,i+1)});}
// 가리키는 것에 테두리를 두른다. 화면이 움직이면 도우미도 따라가고, 화면 밖으로 나가면 테두리를 숨긴다
function mark(m){unmark();const go=()=>{const r=rect(m);aim=r;ring.hidden=!r;if(!r)return;ring.style.transform=`translate(${r.l}px,${r.t}px)`;ring.style.width=r.r-r.l+'px';ring.style.height=r.b-r.t+'px';if(perch&&mode==='teach'&&!job){const q=spot(r);if(Math.abs(q.x-x)+Math.abs(q.y-y)>2){x=q.x;y=q.y;draw();}}};go();arrow=setInterval(go,60);}
function unmark(){clearInterval(arrow);aim=null;if(ring)ring.hidden=true;}
// ---- 간식 받기 ----
// [이름, 좋아하는 속성, 점수]. 그림은 food.png에 이 순서로 4칸씩 3줄
const FOOD=[['파오파오 열매','땅,여명',10],['칠면조 구이','불',10],['피래미오','물,악몽',10],['유그드라실','바람',10],['자몽','땅,여명',5],['닭다리','불',5],['피라냐','물,악몽',5],['풀잎','바람',5],['멜론','빛,여명,황혼',10],['포도','빛,여명,황혼',5],['어둠의 멜론','어둠,황혼,악몽',10],['튤립','어둠,황혼,악몽',5]].map(([n,e,p])=>[n,e.split(','),p]),PLAY=60,STEP=[30,80];
let sheet=null,quitGame=null;
const foodPic=()=>sheet??=(async()=>{const i=new Image();i.src='art/pet/food.png';await i.decode();return i;})().catch(e=>{sheet=null;throw e;});
function drawFood(g,im,k,cx,cy,z){g.drawImage(im,k%4*150,(k/4|0)*150,150,150,cx-z/2,cy-z/2,z,z);}
const foodIcon=(im,k,z)=>{const c=document.createElement('canvas'),r=Math.min(3,devicePixelRatio||1);c.width=c.height=z*r;c.style.cssText=`width:${z}px;height:${z}px`;const g=c.getContext('2d');g.scale(r,r);g.imageSmoothingQuality='high';drawFood(g,im,k,z/2,z/2,z*.88);return c;};
// 보고 있던 화면 위로 간식이 떨어진다. 용이 말한 속성은 점수를 얻고, 다른 속성은 잃고, 놓치면 그대로다.
// 처음에는 자기 속성을 그림과 함께 알려 주고 천천히 떨어진다. 점수가 오르면 속성이 늘고 바뀌며, 나중에는 이름만 말하고 점점 빨라진다
async function game(){if(!st||mode==='grow'||mode==='game')return;let im;try{im=await foodPic();}catch{return H.toast('간식 그림을 불러오지 못했어요');}
 shut();stop();mode='game';box.classList.add('play');gm.hidden=false;const best=()=>rec().b|0,own=kind==='w'?'빛':'어둠',ELS=[...new Set(FOOD.flatMap(f=>f[1]))],off=[];let on=true,keys={l:0,r:0},tx=null,cw=0,ch=0;
 const hear=(t,e,fn)=>{t.addEventListener(e,fn);off.push(()=>t.removeEventListener(e,fn));};
 gm.innerHTML='<canvas></canvas><div class="hud"><b class="gs">0</b><span class="gl"></span><button class="b p gr" hidden>한 번 더</button><button class="gx" aria-label="게임 끝내기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><i class="gt"><i></i></i></div>';
 const cv=gm.querySelector('canvas'),g=cv.getContext('2d'),sEl=gm.querySelector('.gs'),lab=gm.querySelector('.gl'),re=gm.querySelector('.gr'),tEl=gm.querySelector('.gt i');
 const fit=()=>{const r=Math.min(2.5,devicePixelRatio||1);cw=innerWidth;ch=innerHeight;cv.width=cw*r;cv.height=ch*r;g.setTransform(r,0,0,r,0,0);g.imageSmoothingQuality='high';y=floor();x=clamp(x,w/2,cw-w/2);draw();};fit();hear(window,'resize',fit);
 const close=()=>{if(!on)return;on=false;off.forEach(f=>f());quitGame=null;gm.hidden=true;gm.innerHTML='';box.classList.remove('play','over');spin.classList.remove('wk');if(mode==='game'){stop();mode='idle';x=clamp(x,left(),right());y=floor();rest();}};quitGame=close;
 gm.querySelector('.gx').onclick=close;
 hear(document,'keydown',e=>{if(e.key==='Escape')return close();if(box.classList.contains('over'))return;if(e.key==='ArrowLeft'){keys.l=1;tx=null;e.preventDefault();}if(e.key==='ArrowRight'){keys.r=1;tx=null;e.preventDefault();}});hear(document,'keyup',e=>{if(e.key==='ArrowLeft')keys.l=0;if(e.key==='ArrowRight')keys.r=0;});
 const aimAt=e=>{if(!e.target.closest('.hud'))tx=e.clientX;};hear(gm,'pointerdown',aimAt);hear(gm,'pointermove',aimAt);
 re.onclick=()=>{bub.hidden=true;play1();};
 async function play1(){box.classList.remove('over');re.hidden=true;mode='game';const r=await round();if(!on)return;
  const old=best(),nw=r.s>old;if(nw){const c=rec();c.b=r.s;save(c);}lab.textContent='최고 '+Math.max(old,r.s)+'점';re.hidden=false;box.classList.add('over');say(nw?'최고 기록이에요!':r.s>=200?'배가 빵빵해요!':r.s>=80?'잘 먹었어요!':'조금 더 먹고 싶어요.',2600);}
 play1();
 // 한 판
 async function round(){let t=0,next=1.1,score=0,peak=0,lv=0,want=[],love=[],bad=[],calm=0,ban=0,combo=0,sad=0,vx=0,walkT=0,last=-1;const it=[],pop=[],bits=[];
  const ask=()=>{love=[];bad=[];FOOD.forEach((q,i)=>(q[1].some(e=>want.includes(e))?love:bad).push(i));const pics=lv<STEP.length;lab.replaceChildren(...(pics?(love.length>4?love.filter(k=>FOOD[k][2]>5):love).map(k=>foodIcon(im,k,love.length>2?31:36)):[]),Object.assign(document.createElement('b'),{textContent:want.join(', ')}),pics&&love.length>2?'':'속성만');lab.classList.remove('new');lab.offsetWidth;lab.classList.add('new');ban=1.7;};
  // 먹고 싶은 속성은 처음에 자기 속성을 넣어 하나나 둘, 나중에는 하나에서 셋. 바로 앞과 같은 것은 피한다
  const pick=()=>{const was=want.slice().sort().join(),n=lv<STEP.length?(lv?2:Math.random()<.5?1:2):[1,2,2,3,3][Math.random()*5|0];for(let i=0;i<20;i++){const o=ELS.filter(e=>lv>=STEP.length||e!==own).sort(()=>Math.random()-.5);want=lv<STEP.length?[own,...o.slice(0,n-1)]:o.slice(0,n);if(want.slice().sort().join()!==was)break;}ask();},up=()=>{lv++;calm=1.3;pick();};pick();
  sEl.textContent='0';y=floor();draw();
  await run(dt=>{if(!on)return true;t+=dt;const T=t/PLAY,hard=clamp(peak/320,0,1),F=floor(),Z=clamp(Math.min(cw,760)*.15,54,78),lane=Math.min(cw,820),L0=clamp(x-lane/2,0,cw-lane);
   next-=dt;if(next<=0&&t<PLAY-1.6){next=(1.15-.75*hard)*rnd(.85,1.15);let k;if(Math.random()<.52)k=pickOne(love);else do k=pickOne(bad);while(k===last);last=k;const m=Z*.6;it.push({k,x:L0+m+Math.random()*(lane-m*2),y:-Z*.6,v:ch*(.22+.36*hard)*rnd(.9,1.12),r:rnd(-.3,.3),w:rnd(-1.4,1.4),z:FOOD[k][2]>5?Z:Z*.82,sw:rnd(0,6)});}
   // 용 움직이기
   sad=Math.max(0,sad-dt);calm=Math.max(0,calm-dt);const lo=w*.42,hi=cw-w*.42;let to=0;if(keys.l||keys.r)to=(keys.r-keys.l)*clamp(cw*.75,420,820);else if(tx!==null){const d=clamp(tx,lo,hi)-x;to=Math.abs(d)<3?0:clamp(d*11,-1250,1250);}vx+=(to-vx)*Math.min(1,dt*14);x=clamp(x+vx*dt,lo,hi);const mv=Math.abs(vx)>40;spin.classList.toggle('wk',mv);if(mv){dir=Math.sign(vx);walkT+=dt*13;}
   sq*=Math.pow(.001,dt);rot+=((sad?Math.sin(t*38)*9:mv?clamp(vx/90,-9,9):0)-rot)*Math.min(1,dt*(sad?30:10));y=mv?F-Math.abs(Math.sin(walkT))*h*.07:F;
   for(const o of it){o.y+=o.v*dt;o.r+=o.w*dt;o.x+=Math.sin(t*2+o.sw)*14*dt;if(!o.done&&Math.abs(o.x-x)<w*.3+o.z*.22&&o.y+o.z*.3>F-h*.82&&o.y<F-h*.12){o.done=1;const yes=love.includes(o.k);let p=FOOD[o.k][2],c='#ffe27a',more='';
     if(yes){if(++combo%5===0){p+=10;more='  '+combo+'개 연속!';}sq=.17;}else{p=calm?0:-Math.min(p,score);combo=0;sad=.45;c='#ff9c8f';navigator.vibrate?.(40);}
     score+=p;peak=Math.max(peak,score);sEl.textContent=score;if(score>=(STEP[lv]??STEP[1]+(lv-1)*60)&&t<PLAY-4)up();pop.push({x:o.x,y:F-h-6,t:0,s:yes?'+'+p+more:p?'−'+-p:'퉤!',c});for(let i=0;i<7;i++)bits.push({x:o.x,y:o.y,vx:rnd(-170,170),vy:rnd(-240,-40),t:0,c:yes?'#ffc93c':'#a79bb4'});}}
   for(let i=it.length;i--;){const o=it[i];if(o.y>F-o.z*.3&&!o.done){o.done=2;o.f=0;}if(o.done===2)o.f+=dt;if(o.done===1||o.f>.5)it.splice(i,1);}
   g.clearRect(0,0,cw,ch);for(const o of it){g.save();g.globalAlpha=o.done===2?Math.max(0,1-o.f*2):1;g.translate(o.x,Math.min(o.y,F-o.z*.3));g.rotate(Math.sin(o.r)*.3);g.shadowColor='#2a153055';g.shadowBlur=10;g.shadowOffsetY=3;drawFood(g,im,o.k,0,0,o.z);g.restore();}
   for(const b of bits){b.t+=dt;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.globalAlpha=Math.max(0,1-b.t/.55);g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,3.4,0,7);g.fill();}for(let i=bits.length;i--;)if(bits[i].t>.55)bits.splice(i,1);
   g.textAlign='center';g.lineJoin='round';if(ban>0){ban-=dt;g.globalAlpha=clamp(ban*3,0,1);g.font='800 '+(cw<700?32:42)+'px Pretendard Variable,Pretendard,sans-serif';g.lineWidth=8;g.strokeStyle='#2a1530';g.fillStyle='#fff';const m=want.join(', ')+' 속성!',by=ch*.26-Math.sin(clamp((1.7-ban)*6,0,Math.PI))*14;g.strokeText(m,cw/2,by);g.fillText(m,cw/2,by);g.globalAlpha=1;}g.font='800 22px Pretendard Variable,Pretendard,sans-serif';g.lineJoin='round';for(const p of pop){p.t+=dt;g.globalAlpha=clamp((.95-p.t)*3,0,1);g.lineWidth=5;g.strokeStyle='#2a1530';const px=clamp(p.x,72,cw-72),py=p.y-p.t*46;g.strokeText(p.s,px,py);g.fillStyle=p.c;g.fillText(p.s,px,py);}for(let i=pop.length;i--;)if(pop[i].t>.95)pop.splice(i,1);g.globalAlpha=1;
   tEl.style.transform='scaleX('+Math.max(0,1-T)+')';tEl.parentNode.classList.toggle('low',PLAY-t<8);return t>=PLAY;});
  spin.classList.remove('wk');rot=0;sq=0;if(on){y=floor();draw();g.clearRect(0,0,cw,ch);const y0=y;await tw(420,q=>{y=y0-Math.sin(q*Math.PI)*h*.24;});y=y0;draw();}return {s:score};}}
const MOOD=['안에서 톡톡 소리가 나요. 언제 깨어날까요?','아직 모르는 게 많아요. 같이 다녀요!','요즘 부쩍 크는 것 같아요.','이 모습이 끝이 아닐지도 몰라요.','작아 보여도 힘은 더 세졌어요.','다 자랐어요. 여기까지 함께해 줘서 고마워요!'];
function menu(){const can=!!(H.locked()||TALK[page]);
 open('menu',`${X}<h3>${st?K[kind].n:'두 개의 알'} <span>${st?N[st]:''}</span></h3><ol aria-label="성장 단계">${N.map((s,i)=>`<li${i===st?' class="now" aria-current="step"':i<st?' class="ok"':''}>${i<=st?s:'?'}</li>`).join('')}</ol><p>${MOOD[st]}</p>${can?'<button class="b p s wide" data-a="h">이 화면 설명 듣기</button>':''}<div class="bl">${st?'<button data-a="g">간식 받기</button>':''}<button data-a="p">놀아 주기</button>${askMotion()?'<button data-a="m">흔들기 켜기</button>':''}<button data-a="z">쉬게 하기</button></div>`,
  {x:shut,h:()=>teach(page),p:play,g:()=>{shut();game();},m:()=>DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted'){motionOn();shut();say('이제 휴대폰을 흔들어 보세요!',3000);}else H.toast('흔들기를 허락하지 않았어요');}).catch(()=>H.toast('이 기기에서는 흔들기를 쓸 수 없어요')),z:()=>{set(false);H.toast('설정에서 다시 부를 수 있어요');}});}

// ---- 성장 ----
async function grow(){const to=st+1;stop();mode='grow';shut();y=floor();rot=0;draw();const born=!st;if(born){const r=rec();if(!r.k){r.k=luck();save(r);}if(r.k!==kind){const a=[x,floor()];if(T.on&&!T.out){x=clamp(T.x,left(),right());[T.x,T.y]=a;T.rot=0;T.k=kind;tw2.dataset.k=T.k;tw2.innerHTML=egg(T.k);twinDraw();}dress(0,r.k);}y=floor();draw();}box.classList.add('gr');const pre=rig(rec().k||kind,to).catch(()=>{});if(born)pic.classList.add('hatch');
 if(!RM.matches){let k=0;await run(dt=>{k+=dt;rot=Math.sin(k*(born?22:30))*(born?9:4);sc=1+k*.05;return k>1.5;});}rot=0;sc=1;await Promise.race([pre,nap(4000)]);
 const fl=document.createElement('i');fl.className='flash';fl.style.left=x+'px';fl.style.top=y-h/2+'px';fl.innerHTML=[...Array(10)].map((_,i)=>`<b style="--a:${i*36+rnd(-9,9)}deg;--r:${rnd(70,130)}px"></b>`).join('');box.append(fl);setTimeout(()=>fl.remove(),1300);await nap(RM.matches?0:170);
 pic.classList.remove('hatch');const r=rec();r.s=to;save(r);dress(to);x=clamp(x,left(),right());draw();if(!RM.matches)await tw(620,t=>{sc=1+Math.sin(t*Math.PI*2.5)*.16*(1-t);});sc=1;box.classList.remove('gr');if(born){dir=x>W()/2?-1:1;draw();cry('응애!');await nap(900);if(!RM.matches)await toss();twinOff();}rest();
 const HI=['','안녕하세요! 이제 제가 도와드릴게요.','저 많이 컸죠? 이제 조금 날 수 있어요!','어엿한 성체가 됐어요! 멋있죠?','어라, 작아졌어요! 그래도 더 자란 거예요.','드디어 각성했어요! 계속 옆에 있을게요.'];
 say(HI[to],goal(rec())[to]?1500:4200);}

// ---- 매초 살피기 ----
const typing=()=>{const f=H.frame(),a=document.activeElement===f&&f?f.contentDocument?.activeElement:document.activeElement;return !!a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/^(checkbox|radio|range|file|button)$/.test(a.type);};
const listen=d=>{if(!d||heard.has(d))return;heard.add(d);for(const e of ['pointerdown','keydown','wheel','touchmove'])d.addEventListener(e,()=>{lastIn=Date.now();},{passive:true,capture:true});};
function sync(){if(!ready)return;const p=H.page();if(p!==page){page=p;since=Date.now();quitGame?.();if(bub.dataset.k!=='grow')shut();}
 if(!p)return hide();if(H.known()||H.on()){const k=H.tab(p);if(k&&!H.loading())add('t',k);}
 if(H.on()){const r=rec(),d=today();if(r.d.length<DAYS&&!r.d.includes(d))add('d',d);}
 if(localStorage.getItem(OFF)){if(H.on()||H.known()){const r=rec(),G=goal(r);let s=r.s;while(s<5&&G[s])s++;if(s!==r.s||s&&!r.k){r.s=s;r.k=r.k||luck();save(r);}}return hide();}
 const R0=rec(),s=R0.s;if((s!==st||s&&(R0.k||'w')!==kind)&&mode!=='grow'&&(H.known()||H.on()||s>st)){dress(s,R0.k||'w');if(vis&&mode==='idle')rest();}
 if(st&&T.on&&!T.gone&&mode!=='grow'&&mode!=='busy')twinOff();if(!vis){enter();if(!st)setTimeout(()=>{if(vis&&!st)twinOn();},180);}else if(!st&&!T.on&&mode==='idle')twinOn();}
function tick(){if(document.hidden)return;sync();if(!vis)return;if(T.on)twinGo();let d;try{d=H.frame()?.contentDocument;}catch{}listen(document);listen(d);const now=Date.now(),dlg=!!$('dialog[open]');
 box.classList.toggle('duck',matchMedia('(pointer:coarse)').matches&&typing());if(mode==='teach'&&H.on()&&!st)return shut();if(mode!=='idle'||dlg||box.classList.contains('duck'))return;
 if(Math.abs(y-floor())>2||x>W()-w/3){x=clamp(x,left(),right());y=floor();draw();}
 const r=rec();if(H.on()&&st<5&&now-since>700&&(bub.hidden||!st||bub.dataset.k==='grow')&&goal(r)[st])return void grow();
 if(!bub.hidden){nextMove=Math.max(nextMove,now+6e3);return;}
 if((H.known()||H.on())&&!H.loading()&&now-since>1100&&!r.g.includes(H.locked()?'lock':page)&&(H.locked()||TALK[page])){add('g',H.locked()?'lock':page);return teach(page);}
 if(RM.matches||now<nextMove)return;nextMove=now+rnd(14e3,30e3);
 if(boos<3&&now-lastBoo>24e4&&now-lastIn>5e3&&now-lastIn<12e4&&!typing()&&Math.random()<.5){boos++;lastBoo=now;return void pickOne([boo,peek])();}
 const v=Math.random();if(v<.2)flip();else stroll(v);}
async function stroll(v){stop();mode='busy';const span=(right()-left())*(small()?.55:.45);const far=Math.abs(corner()-x)>span*.5,tx=far?corner():corner()-rnd(.25,1)*span;if(S[st].fly&&v>.6)await fly(clamp(tx,left(),right()),floor());else await walk(tx);rest();}
function set(on){if(on){localStorage.removeItem(OFF);sync();}else{localStorage.setItem(OFF,'1');hide();}}

return {
 start(o){H=o;box=document.createElement('div');box.id='pet';box.innerHTML='<i class="sh"></i><div class="ring" hidden></div><button class="tw" type="button" tabindex="-1" aria-label="또 다른 알" hidden></button><div class="gm" hidden></div><div class="pt"><div class="sp"><div class="fc"><button class="pi" type="button"></button></div></div><div class="halo" hidden><i></i><i></i><i></i><i></i></div></div><div class="pb" role="status" hidden></div>';document.body.append(box);pet=box.querySelector('.pt');spin=box.querySelector('.sp');face=box.querySelector('.fc');pic=box.querySelector('.pi');shade=box.querySelector('.sh');bub=box.querySelector('.pb');ring=box.querySelector('.ring');tw2=box.querySelector('.tw');halo=box.querySelector('.halo');gm=box.querySelector('.gm');if(!askMotion())motionOn();else DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted')motionOn();}).catch(()=>{});setInterval(()=>{const a=screenX-winAt[0],b=screenY-winAt[1];winAt=[screenX,screenY];const v=Math.abs(a)>Math.abs(b)?a:b;if(vis&&Math.abs(v)>24)shook(v,-a);},70);lastBoo=Date.now()-15e4;{const r=rec();dress(r.s,r.k||'w');}hands();twinHands();new MutationObserver(legs).observe(spin,{attributes:true,attributeFilter:['class']});ready=true;setInterval(()=>{try{tick();}catch(e){console.error(e);}},700);addEventListener('resize',()=>{if(!vis)return;size();if(mode==='teach')return shut();if(mode==='idle'){x=clamp(x,left(),right());y=floor();draw();}});sync();},
 sync(){try{sync();}catch(e){console.error(e);}},merge,rec:()=>{try{return JSON.parse(localStorage.getItem(KEY));}catch{return null;}},on:()=>!localStorage.getItem(OFF),set,put,play:n=>({boo,peek,flip,tumble,game,dizzy:async()=>{stop();await dizzy();rest();}}[n]?.())};
})();
