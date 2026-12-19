'use strict';
/* 画面の土台：キャンバス、入力、会話、カットイン、保存 */
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const cv=$('#cv'),cx=cv.getContext('2d'),ui=$('#ui'),fxl=$('#fx');
const V={W:390,H:700,s:1,G:460,t:0};const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fit=()=>{const w=innerWidth||390,h=innerHeight||700,d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;V.s=Math.min(w/390,h/560);V.W=w/V.s;V.H=h/V.s;V.d=d;V.G=V.H>V.W?V.H*.64:V.H-150};addEventListener('resize',fit);fit();
let SC=null,lastT=0,shake=0;const PARTS=[];
const setScene=s=>{SC=s;PARTS.length=0};
const frame=dt=>{V.t+=dt;const k0=window.DEVSPEED||1;for(let i=0;i<k0;i++)if(SC&&SC.step)SC.step(dt);shake=Math.max(0,shake-dt*30);cx.setTransform(V.d*V.s,0,0,V.d*V.s,0,0);if(shake>0&&!CALM)cx.translate(rnd(-shake,shake)*.5,rnd(-shake,shake)*.5);cx.lineCap='round';if(SC&&SC.draw)SC.draw(cx,V.W,V.H,V.G);
 for(const p of PARTS){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;const k=1-p.t/p.l;if(k<=0)continue;cx.globalAlpha=Math.min(1,k*2);if(p.txt)txt(cx,p.txt,p.x,p.y,p.sz,p.col,{st:p.st||'#fff',sw:5,d:p.d});else{cx.fillStyle=p.col;cx.save();cx.translate(p.x,p.y);cx.rotate(p.t*6);cx.fillRect(-p.sz/2,-p.sz/2,p.sz,p.sz*.7);cx.restore()}cx.globalAlpha=1}
 for(let i=PARTS.length;i--;)if(PARTS[i].t>=PARTS[i].l)PARTS.splice(i,1)};
const loop=now=>{const dt=Math.min(.04,(now-lastT)/1000||0);lastT=now;requestAnimationFrame(loop);frame(dt)};requestAnimationFrame(loop);
const pop=(t,x,y,col=INK,sz=20,o={})=>PARTS.push(Object.assign({txt:t,x:clamp(x,70,V.W-70),y,vx:0,vy:-55,t:0,l:1,col,sz},o));
const burst=(x,y,cols,n=14,v=260)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,q=v*rnd(.4,1);PARTS.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-90,g:700,t:0,l:rnd(.5,1),col:pick(cols),sz:rnd(5,11)})}};
const CONF=['#d8452e','#ffe14d','#1463c8','#fff','#2f9d6a'];
const wait=ms=>new Promise(r=>setTimeout(r,ms/(window.DEVSPEED||1)));
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* アプリ版の広告と買い切り。ウェブには window.APP_STORE が無いので、どれも何もしない。
   ADBREAK は区切りのいい所でだけ呼ぶ。出すかどうか（初回まで・前の広告からの間）は向こうが決める。 */
const INAPP=()=>!!window.APP_STORE;
const ADBREAK=()=>window.APP_STORE?window.APP_STORE.next():Promise.resolve(false);
const ADSHOP=()=>{if(window.APP_STORE)window.APP_STORE.open()};
/* Android の戻るボタン。走っているあいだ（ボタン帯が出ているあいだ）は、押しても下がらない */
window.appBack=()=>!!$('.bar');
const setUI=h=>{KEYS={};ui.innerHTML=h;return ui};
/* ボタン帯。押した瞬間に反応、キーボードも同じ動き */
let KEYS={};
const noBar=()=>{const e=$('.bar');if(e)e.remove();KEYS={}};
const bar=(bs,down,up=()=>{})=>{noBar();const el=document.createElement('div');el.className='bar n'+bs.length;
 for(const b of bs){const e=document.createElement('button');e.className='pad '+(b.cls||'');e.dataset.id=b.id;e.innerHTML=`<b>${b.label}</b><small>${b.sub||''}<i class="kbd">${b.kl||''}</i></small>`;let on=false;const d=()=>{if(on)return;on=true;e.classList.add('on');SND.init();down(b.id)},u=()=>{if(!on)return;on=false;e.classList.remove('on');up(b.id)};
  e.addEventListener('pointerdown',v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(_){}d()});for(const n of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,u);e.addEventListener('contextmenu',v=>v.preventDefault());for(const k of b.keys||[])KEYS[k]={d,u};el.appendChild(e)}
 ui.appendChild(el);return el};
addEventListener('keydown',e=>{const k=KEYS[e.code];if(k&&!$('.modal')){e.preventDefault();if(!e.repeat)k.d()}else if(/^Digit[1-6]$/.test(e.code)){const b=$$('[data-n]',$('.modal')||document)[+e.code[5]-1];if(b&&!b.disabled)b.click()}else if((e.code==='Space'||e.code==='Enter')&&$('.talk')&&!$('.modal')){e.preventDefault();$('.talk').click()}});
addEventListener('keyup',e=>{const k=KEYS[e.code];if(k)k.u()});addEventListener('pointerdown',()=>SND.init(),{capture:true});
/* 大きな選択カード（ゼッケンの形） */
const ask=o=>new Promise(r=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="bibcard" role="dialog" aria-label="${esc(o.title)}"><i class="pin a"></i><i class="pin b"></i><i class="pin c"></i><i class="pin d"></i>${o.tag?`<p class="tag">${o.tag}</p>`:''}<h2>${o.title}</h2>${o.html||''}<div class="opts">${o.opts.map((x,i)=>`<button data-n="${i}" class="${x.cls||(i?'sub':'main')}"><b>${x.t}</b>${x.s?`<small>${x.s}</small>`:''}</button>`).join('')}</div></div>`;
 fxl.appendChild(m);$$('button[data-n]',m).forEach((b,i)=>b.onclick=()=>{SND.init();SND.tap();if(o.opts[i].no){b.disabled=true;b.innerHTML=`<b>${o.opts[i].no}</b>`;SND.bad();return}m.remove();r(i)})});
/* 全画面の帯 */
const cut=async(t,s='',o={})=>{const d=document.createElement('div');d.className='cut '+(o.cls||'');d.innerHTML=`<div class="band"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>`;fxl.appendChild(d);SND[o.snd||'stamp']();await wait(o.ms||1500);d.classList.add('out');await wait(200);d.remove()};
const telop=(who,t,ms=3200)=>{$$('.telop').forEach(e=>e.remove());const d=document.createElement('div');d.className='telop';d.innerHTML=`<b>${who}</b><span>${t}</span>`;fxl.appendChild(d);setTimeout(()=>d.remove(),ms)};
/* 会話の場面。行＝[話す人, せりふ, 変えること, 音] */
const NAME={omo:'腰野 ハムタ',kacho:'木田課長',shacho:'社長',tsuru:'鶴田ツル子（78）',ie:'家の人',doryo:'同僚',dog:'おはぎ（犬）',bus:'収容バスの人',w1:'世界の強豪',w2:'世界の強豪',w3:'世界の強豪',v:'頭の中の声'};
let BANNER='ひとまず市民マラソン';
const ROOMS={
 office:(c,W,H,G)=>{c.fillStyle='#d7e3e4';c.fillRect(0,0,W,G);for(let x=10;x<W;x+=130){rr(c,x,G*.2,110,G*.36,4);fs(c,'#a8d3e6','#8aa4ad',4);c.fillStyle='#8fb0bf';c.fillRect(x+12,G*.36,26,G*.2);c.fillRect(x+50,G*.3,34,G*.26)}c.fillStyle='#9aa7ab';c.fillRect(0,G,W,H-G);c.fillStyle='#8b999e';for(let x=0;x<W;x+=60)c.fillRect(x,G,2,H-G)},
 party:(c,W,H,G)=>{c.fillStyle='#8a3b2a';c.fillRect(0,0,W,G);c.fillStyle='#a24a33';for(let x=0;x<W;x+=44)c.fillRect(x,0,22,G);for(let x=30;x<W;x+=80){ell(c,x,90,20,25,'#ffd45e',INK,2.4);txt(c,'祝',x,90,17,'#8a3b2a')}txt(c,'大 忘 年 会',W/2,G*.38,34,'#ffe9b0',{d:1});c.fillStyle='#5d3a2a';c.fillRect(0,G,W,H-G);c.fillStyle='#e8dcc0';c.fillRect(0,G+30,W,14)},
 home:(c,W,H,G)=>{c.fillStyle='#e9dfc9';c.fillRect(0,0,W,G);rr(c,W*.62,G*.3,100,90,4);const day=SC&&SC.day;fs(c,day?'#a8d8ee':'#2b3a66','#7b6a50',5);ell(c,W*.62+70,G*.3+26,11,11,day?'#fff3b0':'#ffe9a0',null);c.fillStyle='#c9a877';c.fillRect(0,G,W,H-G);c.fillStyle='#b99563';for(let y=G+20;y<H;y+=34)c.fillRect(0,y,W,2);rr(c,14,G-74,104,74,10);fs(c,'#6d8f86');rr(c,4,G-40,124,40,10);fs(c,'#7ea39a')},
 veranda:(c,W,H,G)=>{const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#1b2350');g.addColorStop(1,'#4d4f86');c.fillStyle=g;c.fillRect(0,0,W,G);for(let i=0;i<40;i++){c.fillStyle='#fff9d8';c.fillRect(hash(i)*W,hash(i+50)*G*.6,2,2)}ell(c,W*.78,G*.28,24,24,'#fff1b8',null);for(let i=0;i<W/50+1;i++){const h=40+hash(i+9)*80;c.fillStyle='#2b2f55';c.fillRect(i*50,G-h,46,h);c.fillStyle='#ffd870';if(hash(i)>.4)c.fillRect(i*50+12,G-h+14,9,8)}c.fillStyle='#c8ccd6';c.fillRect(0,G,W,H-G);c.strokeStyle='#e6e8ee';c.lineWidth=4;c.beginPath();c.moveTo(0,G-46);c.lineTo(W,G-46);for(let x=8;x<W;x+=22){c.moveTo(x,G-46);c.lineTo(x,G)}c.stroke()},
 park:(c,W,H,G)=>{sky(c,W,G,30);c.fillStyle='#7cb07a';c.fillRect(0,G-30,W,H);for(let x=20;x<W;x+=110){c.fillStyle='#7a5a3f';c.fillRect(x+26,G-90,10,64);ell(c,x+31,G-112,36,34,'#4f9460',INK,2)}c.fillStyle='#d8c7a0';c.fillRect(0,G,W,60)},
 start:(c,W,H,G)=>{sky(c,W,G,10);town(c,W,G-20,0,1,1);crowd(c,W,G-14,0,1,1,V.t);c.fillStyle='#5b6069';c.fillRect(0,G-14,W,H);c.fillStyle='#d8452e';c.fillRect(W*.08,G-260,W*.84,40);c.fillRect(W*.08,G-260,9,250);c.fillRect(W*.92-9,G-260,9,250);txt(c,BANNER,W/2,G-239,Math.min(20,W*.78/BANNER.length),'#fff',{d:1})},
 world:(c,W,H,G)=>{sky(c,W,G,60);landmark(c,W,G-6,0,'world',V.t);crowd(c,W,G-10,0,1,1,V.t);c.fillStyle='#c5432d';c.fillRect(0,G-10,W,H);c.strokeStyle='#ffffffcc';c.lineWidth=3;for(let i=0;i<6;i++){const y=G+26+i*i*9+i*14;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}},
 bus:(c,W,H,G)=>{c.fillStyle='#e8e2d2';c.fillRect(0,0,W,G);for(let x=14;x<W;x+=150){rr(c,x,G*.28,132,G*.3,10);c.save();c.clip();const g=c.createLinearGradient(0,G*.28,0,G*.58);g.addColorStop(0,'#5a4d86');g.addColorStop(1,'#ff9a56');c.fillStyle=g;c.fillRect(x,G*.28,132,G*.3);c.fillStyle='#3b3550';for(let i=0;i<5;i++){const q=((i*90-V.t*70+x)%450+450)%450-90,h=20+hash(i+x)*50;c.fillRect(x+q,G*.58-h,50,h)}c.restore();rr(c,x,G*.28,132,G*.3,10);fs(c,null,'#8d8673',5)}c.fillStyle='#b4ab95';c.fillRect(0,G,W,H-G);for(let x=W*.32-70;x<W*.55;x+=W){rr(c,x,G-60,26,86,8);fs(c,'#3f6ea8');rr(c,x,G-14,104,26,8);fs(c,'#4f82c2')}},
 night:(c,W,H)=>{c.fillStyle='#15171f';c.fillRect(0,0,W,H)}
};
const talk=(room,cast,lines)=>new Promise(r=>{let i=-1,cur=null;const who={};for(const a of cast)who[a.id]=a;
 setScene({draw(c,W,H,G){ROOMS[room](c,W,H,G);for(const a of cast){if(a.hide)continue;const sp=cur&&cur[0]===a.id,x=W*a.x;if(a.id==='dog')dog(c,x,G+26,{s:H>W?1.9:1.5,ph:V.t*6,dir:a.dir||1,run:sp});else{man(c,x,G+24,LOOKS[a.look||a.id],{s:(a.s||(H>W?(cast.length>3?1.6:2.1):1.55))*(sp?1.03:1),ph:V.t*(sp?9:2),pose:a.pose||'stand',dir:a.dir||1,face:a.face,belly:a.id==='omo'?belly():undefined,hold:a.hold,cig:a.cig,rot:a.rot||0,sweat:a.sweat})}}}});
 setUI(`<button class="skip">とばす ▶▶</button><button class="talk" aria-label="つぎへ"><b></b><p></p><i>▼</i></button>`);
 const end=()=>{setUI('');r()},go=()=>{i++;if(i>=lines.length)return end();cur=lines[i];if(cur[2])for(const k in cur[2])Object.assign(who[k]||{},cur[2][k]);$('.talk b').textContent=NAME[cur[0]]||'';$('.talk').classList.toggle('nar',!NAME[cur[0]]);$('.talk p').innerHTML=cur[1];SND[cur[3]||'tick']()};
 $('.talk').onclick=go;$('.skip').onclick=end;go()});
/* 保存 */
const KEY='kusoge_marathon_v1';let DB={best:0,runs:0,fin:0,ends:{},cur:null,pref:{},sen:0,wld:0,lastPref:0,rk:{}};try{DB=Object.assign(DB,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const setRk=(id,n)=>{if(!DB.rk[id]||n<DB.rk[id])DB.rk[id]=n};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
let P=null;const belly=()=>P?clamp(1.1-clamp((P.leg+P.lung+P.core+P.gut-38)/150,0,1)*.7-(84.2-P.wt)*.03,0,1.25):1.1;
const hm=m=>`${m/60|0}:${String(m%60|0).padStart(2,'0')}:${String(m*60%60|0).padStart(2,'0')}`;
