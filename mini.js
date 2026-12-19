'use strict';
/* すきま時間の特訓。どれも15〜18秒。score は 0〜1 */
const HOLD={id:'go',keys:['Space','ArrowRight'],kl:'Space'},LR=[{id:'l',label:'◀ 左',keys:['ArrowLeft','KeyA'],kl:'←',cls:'sub'},{id:'r',label:'右 ▶',keys:['ArrowRight','KeyD'],kl:'→',cls:'sub'}];
const MINI={
 chair:{name:'会議中の空気イス',when:'午後の定例会議',stat:'leg',time:18,how:'押しているあいだ、イスから腰を浮かす。<br><b>課長がふり向いたら、すぐ座る。</b>',bs:[Object.assign({label:'腰を浮かす',sub:'押しっぱなし'},HOLD)],
  init(g){g.v=0;g.up=false;g.look=0;g.next=2.2;g.warn=0;g.stun=0;g.run=0;g.goal=12.4+g.lv*.6},
  down(g){if(g.stun<=0)g.up=true},up(g){g.up=false},
  step(g,dt){g.stun-=dt;if(g.look>0){g.look-=dt;g.warn=0;if(g.up&&g.stun<=0){g.up=false;g.stun=1.1;g.v=Math.max(0,g.v-1.6);g.run=0;SND.bad();shake=8;pop('「君、浮いてない？」',V.W*.6,V.G-190,'#d8452e',19);g.caught=(g.caught||0)+1}if(g.look<=0)g.next=rnd(1.3,3)}
   else if(g.warn>0){g.warn-=dt;if(g.warn<=0){if(g.fake){g.next=rnd(.8,1.8)}else{g.look=rnd(.8,1.5);SND.tick()}}}
   else{g.next-=dt;if(g.next<=0){g.warn=Math.max(.36,.62-g.lv*.06);g.fake=g.lv>1&&Math.random()<.3}}
   if(g.up){g.run+=dt;g.v+=dt*(1+Math.min(.5,g.run*.2))}else g.run=0;g.score=g.v/g.goal},
  draw(g,c,W,H,G){ROOMS.office(c,W,H,G);const bx=W/2+Math.min(120,W*.3),hx=W/2-Math.min(95,W*.24);rr(c,bx-70,G-235,140,90,4);fs(c,'#fff','#7b8a90',5);txt(c,'売上を、上げる',bx,G-205,15,'#1463c8');txt(c,'（具体策は来週）',bx,G-180,13,'#5c6670',{w:700});
   const L=g.look>0;man(c,bx+10,G+14,LOOKS.kacho,{s:1.5,dir:L?-1:1,pose:L?'fold':'stand',face:L?'hard':'n'});if(g.warn>0)txt(c,'ん？',bx+20,G-150,24,'#d8452e',{st:'#fff',sw:7});if(L)txt(c,'ジーッ',bx-50,G-122,18,'#d8452e',{st:'#fff',sw:6});
   c.fillStyle='#5b6472';rr(c,hx-44,G-30,42,7,3);fs(c,'#54719a');c.fillStyle=INK;c.fillRect(hx-25,G-22,5,34);rr(c,hx-46,G-74,8,48,4);fs(c,'#54719a');
   const q=g.up?Math.min(3,g.run*1.1):0;man(c,hx-8+rnd(-q,q)*.6,G+14,LOOKS.omo,{s:1.5,pose:'sit',hip:g.up?-31:-24,face:g.stun>0?'sad':g.up?'hard':'n',belly:belly(),sweat:g.up?3:0,ph:V.t*9});
   rr(c,hx+20,G-52,W,12,4);fs(c,'#b98a5a');c.fillStyle='#8f673f';c.fillRect(hx+44,G-40,10,56);rr(c,hx+32,G-70,34,18,2);fs(c,'#fff');if(g.up)txt(c,'プルプル',Math.max(40,hx-40),G-176,15,INK,{st:'#fff'})}},
 train:{name:'満員電車つま先立ち',when:'朝の通勤',stat:'core',time:17,how:'揺れに負けず、つま先立ちで<b>まっすぐ</b>を保つ。<br>倒れる方と<b>反対</b>を押す。',bs:LR,
  init(g){g.a=.06;g.w=0;g.in={l:0,r:0};g.f=0;g.next=2;g.v=0;g.msg='';g.tilt=0},
  down(g,id){g.in[id]=1;g.w+=(id==='l'?-1:1)*.5},up(g,id){g.in[id]=0},
  step(g,dt){g.next-=dt;if(g.next<=0){const m=pick([['急カーブです',1],['ガタンッ',1.2],['ブレーキです',1.4],['となりのリュック',1]]);g.msg=m[0];g.f=(Math.random()<.5?-1:1)*m[1]*(1.5+g.lv*.28);g.next=rnd(1.5,2.6);g.mt=1;SND.tick()}g.mt-=dt;g.f*=Math.exp(-dt*2.4);
   g.w+=(Math.sin(g.a)*5.2+g.f+(g.in.r-g.in.l)*6.4)*dt;g.w*=Math.exp(-dt*1.1);g.a+=g.w*dt;g.tilt+=(g.f*.04-g.tilt)*dt*5;
   if(Math.abs(g.a)<.24)g.v+=dt;if(Math.abs(g.a)>.85){SND.hit();shake=8;pop('「す、すみません…」',V.W/2,V.G-180,'#d8452e',19);g.a=.04;g.w=0;g.f=0;g.v=Math.max(0,g.v-1.2);g.next=1.4}g.score=g.v/(g.def.time*.8)},
  draw(g,c,W,H,G){c.save();c.translate(W/2,G);c.rotate(g.tilt);c.translate(-W/2,-G);c.fillStyle='#e6e3da';c.fillRect(-60,-60,W+120,G+60);for(let x=-40-(V.t*0);x<W+60;x+=150){rr(c,x,G*.3,124,G*.3,8);c.save();c.clip();c.fillStyle='#a5d2e4';c.fillRect(x,G*.3,124,G*.3);c.fillStyle='#7892a6';for(let i=-1;i<4;i++){const b=((i*60-V.t*260)%240+240)%240-60;c.fillRect(x+b,G*.42+hash(i+9)*20,40,200)}c.restore();rr(c,x,G*.3,124,G*.3,8);fs(c,null,'#8d9298',5)}
   c.fillStyle='#8d9298';c.fillRect(-60,G*.22,W+120,6);c.fillStyle='#9c9484';c.fillRect(-60,G,W+120,H);
   for(let i=0;i<7;i++){const x=W/2+(i-3)*64;if(i===3)continue;man(c,x,G-8,[LOOKS.doryo,LOOKS.kacho,LOOKS.ie,LOOKS.a][i%4],{s:1.4,dir:i<3?1:-1,face:'zzz',rot:g.a*.12})}
   const bx=W/2;c.fillStyle='#d8452e22';c.beginPath();c.moveTo(bx,G+12);c.arc(bx,G+12,170,-Math.PI/2-.24,-Math.PI/2+.24);c.fill();
   man(c,bx,G+12,LOOKS.omo,{s:1.6,pose:'tip',rot:g.a,face:Math.abs(g.a)>.4?'wow':'hard',belly:belly(),sweat:Math.abs(g.a)>.24?3:0,ph:V.t*9});c.restore();if(g.mt>0)txt(c,g.msg,W/2,G*.24+24,20,'#d8452e',{st:'#fff',sw:7})}},
 stairs:{name:'駅の階段ダッシュ',when:'朝の通勤',stat:'lung',time:15,how:'エスカレーターには乗らない。<br>次の段がある方を、<b>左・右</b>すばやく押す。',bs:LR,
  init(g){g.s=[];let x=0;for(let i=0;i<160;i++){const d=Math.random()<.5?-1:1;const q=Math.abs(x+d)>2?-d:d;x+=q;g.s.push([x,q])}g.i=-1;g.stun=0;g.cx=0;g.goal=34+g.lv*4;g.cy=0;g.hop=0},
  down(g,id){if(g.stun>0)return;const d=id==='l'?-1:1;g.dir=d;if(g.s[g.i+1][1]===d){g.i++;g.hop=1;SND.step();if((g.i+1)%10===0){pop((g.i+1)+'段！',V.W/2,V.G-190,'#1463c8',24,{d:1});SND.ok()}}else{g.stun=.55;SND.hit();shake=7;pop('ふみ外した',V.W/2,V.G-170,'#d8452e',19)}g.score=(g.i+1)/g.goal},up(){},
  step(g,dt){g.stun-=dt;g.hop=Math.max(0,g.hop-dt*8);const t=g.i<0?0:g.s[g.i][0];g.cx+=(t-g.cx)*Math.min(1,dt*12);g.cy+=(g.i-g.cy)*Math.min(1,dt*14)},
  draw(g,c,W,H,G){c.fillStyle='#dfe3e6';c.fillRect(0,0,W,H);c.fillStyle='#cfd5d9';for(let y=0;y<H;y+=40)for(let x=(y/40%2)*40;x<W;x+=80)c.fillRect(x,y,38,38);
   const ex=W/2+Math.min(150,W*.4);c.save();c.globalAlpha=.9;c.fillStyle='#6d7680';c.fillRect(ex-24,0,60,H);for(let i=0;i<14;i++){const y=H-((i*58+V.t*60)%(H+80));c.fillStyle='#4e565f';c.fillRect(ex-20,y,52,5);if(i%2===0)man(c,ex+6,y,[LOOKS.doryo,LOOKS.ie,LOOKS.kacho][i/2%3],{s:.75,face:'n',dir:-1})}c.restore();
   const base=G+20,stp=46,sw=52,by=i=>base-(i-g.cy)*stp,bx=i=>W/2-30+((i<0?0:g.s[i][0])-g.cx)*sw;
   for(let i=Math.min(g.s.length-1,g.i+11);i>=Math.max(-1,g.i-5);i--){const x=bx(i),y=by(i),nx=i===g.i+1;rr(c,x-32,y,64,18,4);fs(c,nx?'#ffe14d':i<=g.i?'#b7bdc3':'#fff');if(nx)txt(c,g.s[i][1]<0?'◀':'▶',x,y+9,13)}
   const hy=by(g.i)-Math.sin(g.hop*3.1)*16;man(c,bx(g.i),hy+1,LOOKS.omo,{s:1.25,pose:g.hop>.1?'jump':'stand',dir:g.dir||1,face:g.stun>0?'x':g.i>20?'gasp':'hard',belly:belly(),sweat:g.i>12?3:0,ph:V.t*9})}},
 lunch:{name:'ランチの誘惑よけ',when:'昼休み',stat:'wt',time:17,how:'お弁当箱を動かして、<b>体にいい物だけ</b>受ける。<br>画面をなぞっても動かせる。',bs:LR,
  init(g){g.x=V.W/2;g.in={l:0,r:0};g.o=[];g.next=.4;g.good=0;g.bad=0;g.tot=0},
  down(g,id){g.in[id]=1},up(g,id){g.in[id]=0},move(g,x){g.x=x},
  step(g,dt){g.x=clamp(g.x+(g.in.r-g.in.l)*370*dt,40,V.W-40);const w=Math.min(V.W-70,420),x0=V.W/2-w/2;g.next-=dt;if(g.next<=0&&g.t<g.def.time-1.6){g.next=Math.max(.3,.58-g.lv*.05);const good=Math.random()<.5;if(good)g.tot++;g.o.push({x:x0+Math.random()*w,y:70,good,e:good?pick(['🥗','🍌','🐟','🥚','🍙','🍎']):pick(['🍜','🍔','🍰','🍟','🍩','🍛']),v:rnd(190,250)+g.lv*18})}
   for(const o of g.o){o.y+=o.v*dt;if(!o.d&&o.y>V.G-34&&o.y<V.G+6&&Math.abs(o.x-g.x)<42){o.d=1;if(o.good){g.good++;SND.coin();pop(pick(['えらい','軽い！','消化にいい']),o.x,V.G-70,'#2f7d48',17)}else{g.bad++;SND.bad();shake=5;pop(pick(['ほおに入れた（だめ）','うまい（だめ）','幸せ（だめ）','つい…']),o.x,V.G-70,'#d8452e',17)}}}
   g.o=g.o.filter(o=>!o.d&&o.y<V.H+20);g.score=(g.good*1.25-g.bad*1.4)/Math.max(8,g.tot)},
  draw(g,c,W,H,G){ROOMS.office(c,W,H,G);txt(c,'「おごるよ〜」',W*.22+10,108,16,'#5c4a3a',{st:'#fff'});for(const o of g.o){ell(c,o.x,o.y,23,23,o.good?'#e2f5e2':'#ffe1dc',o.good?'#2f7d48':'#d8452e',3);c.font='27px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.fillText(o.e,o.x,o.y+1)}
   man(c,g.x,G+44,LOOKS.omo,{s:1.35,pose:'cheer',belly:belly(),face:'hard',ph:0});rr(c,g.x-42,G-22,84,24,5);fs(c,'#b23b2c');rr(c,g.x-36,G-18,72,11,3);fs(c,'#2b2b30',null)}},
 copy:{name:'コピー機スクワット',when:'仕事中',stat:'leg',time:18,how:'光が<b>黄色の帯</b>に来た瞬間に押すと、深くしゃがめる。<br>だんだん速くなる。',bs:[Object.assign({label:'しゃがむ',sub:'光に合わせて'},HOLD)],
  init(g){g.p=0;g.dir=1;g.sp=.95+g.lv*.07;g.hit=0;g.n=0;g.d=0;g.did=0;g.good=0},
  down(g){if(g.did)return;g.did=1;const e=Math.abs(g.p-.5);g.d=1;if(e<.07){g.good+=1;pop('深い！',V.W/2,V.G-200,'#1463c8',26,{d:1});SND.ok();burst(V.W/2-60,V.G-40,CONF,8,160)}else if(e<.17){g.good+=.6;pop('まあまあ',V.W/2,V.G-200,INK,20);SND.tap()}else{pop('ひざが鳴った',V.W/2,V.G-200,'#d8452e',19);SND.hit()}},up(){},
  step(g,dt){g.p+=g.dir*g.sp*dt;if(g.p>1||g.p<0){g.p=clamp(g.p,0,1);g.dir*=-1;g.n++;g.sp*=1.045;if(!g.did&&g.n>1)pop('サボり',V.W/2,V.G-190,'#5c6670',16);g.did=0}g.d=Math.max(0,g.d-dt*2.6);g.score=g.good/(g.n*.88+2.4)*Math.min(1,g.t/5)},
  draw(g,c,W,H,G){ROOMS.office(c,W,H,G);const x=W/2+70;rr(c,x-70,G-80,150,94,6);fs(c,'#e9ebee');rr(c,x-76,G-104,162,26,6);fs(c,'#5b6472');const bw=146;c.fillStyle='#22303d';c.fillRect(x-68,G-99,bw,15);c.fillStyle='#ffe14d';c.fillRect(x-68+bw*.4,G-99,bw*.2,15);c.fillStyle='#7dffb8';c.fillRect(x-70+bw*g.p,G-104,6,26);
   const w=Math.min(W-60,440),y=G-250;rr(c,W/2-w/2,y,w,30,15);fs(c,'#22303d');c.fillStyle='#8a7a22';c.fillRect(W/2-w*.17,y+3,w*.34,24);c.fillStyle='#ffe14d';c.fillRect(W/2-w*.07,y+3,w*.14,24);ell(c,W/2-w/2+w*g.p,y+15,13,20,'#7dffb8',INK,3);
   for(let i=0;i<Math.min(12,g.n);i++){c.fillStyle='#fff';c.fillRect(x+84,G+2-i*4,40,3);c.fillStyle='#aab';c.fillRect(x+84,G+5-i*4,40,1)}
   man(c,W/2-70,G+14,LOOKS.omo,{s:1.55,pose:'squat',d:Math.sin(g.d*3.14),face:g.d>.1?'hard':'n',belly:belly(),sweat:g.n>6?3:0,ph:V.t*8})}},
 nomi:{name:'飲みの誘いを断る',when:'仕事の帰り',stat:'gut',ui:'refuse',time:20,how:'大きくて押しやすい方が、正解とはかぎらない。<br><b>帰る方</b>を選びつづける。',rounds:[['「一杯だけ、どう？」',['行く','帰る']],['「おごるよ？」',['ごちになる','走って帰る']],['「ラーメンで締めよう」',['締める','締めない']],['「新しい店、できたって」',['見るだけ見る','見ずに帰る']],['「今日、誕生日なんだよ」（先月も聞いた）',['祝いに行く','おめでとう、帰る']],['「断らないよね？」',['断らない','断る']],['「みんな来るよ」（2人）',['みんな行くなら','みんなによろしく']],['「唐揚げ、食べ放題」',['……行く','……帰る']],['「課長も来ないよ」',['じゃあ行く','じゃあ帰る']],['「カラオケ、1時間だけ」',['2時間なら','0時間なら']],['「帰らないとは言わないよね？」',['帰らない','帰る']]]},
 bed:{name:'朝5時半、布団の中の会議',when:'早朝',stat:'gut',time:17,how:'<b class="r">赤い言い訳</b>が近づいたら言い返す。<br><b class="u">青い体の声</b>は、言い返さずに聞く。',bs:[Object.assign({label:'言い返す',sub:'近づいた声に'},HOLD)],
  init(g){g.R=mkRush({n:99,spd:205+g.lv*16,gap:1.02-g.lv*.05,real:.24});g.ok=0;g.ng=0;g.hx=V.W<500?88:V.W/2-190;g.on=(k,b)=>{const y=V.G-150;if(k==='smash'&&!b.real){g.ok++;SND.smash();burst(b.x,y,['#d8452e','#fff','#ffe14d'],10);pop(pick(['うるさい！','知らん！','それでも行く','だから何だ']),b.x+20,y-20,'#d8452e',20)}else if(k==='smash'){g.ng++;SND.bad();pop('今のは聞くところ…',b.x+30,y-20,'#1463c8',17)}else if(k==='reach'&&b.real){g.ok++;SND.ok();pop('聞いておく',g.hx+50,y-40,'#1463c8',18)}else if(k==='reach'){g.ng++;SND.bad();shake=4;pop('…たしかに',g.hx+50,y-40,'#5c6670',18)}}},
  down(g){g.R.press(g.hx,g.on)},up(){},
  step(g,dt){g.R.step(dt,g.hx,Math.min(V.W,g.hx+420),g.on);g.score=(g.ok-g.ng*.7)/Math.max(6,g.R.made-1)},
  draw(g,c,W,H,G){ROOMS.home(c,W,H,G);txt(c,'5:30',g.hx+10,G-200,26,'#d8452e',{d:1,st:'#fff'});rr(c,g.hx-60,G+2,W*.5,20,8);fs(c,'#fff');man(c,g.hx,G+8,LOOKS.omo,{s:1.5,pose:'sit',hip:-12,face:g.ng>g.ok?'zzz':'hard',belly:belly()});rr(c,g.hx-24,G-26,130,40,16);fs(c,'#7f9bd0');for(let i=0;i<4;i++)ell(c,g.hx+i*28,G-6,5,5,'#fff',null);c.strokeStyle='#23262e55';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(g.hx+175,G-200);c.lineTo(g.hx+175,G-20);c.stroke();c.setLineDash([]);const n=g.R.near(g.hx);for(const b of g.R.L)voice(c,b,G-150+(b.lane-1)*44,V.t,b===n)}},
 dash:{name:'弁当買い出しダッシュ',when:'昼休み',stat:'lung',ui:'dash',time:20,how:'昼休みは60分、弁当屋まで走る。<br><b>障害物をジャンプ</b>、声援は拾う。'}
};
const STAT={leg:['脚力','速さと、足のもち'],lung:['心肺','息つぎなしで走れる長さ'],core:['体幹','つまずいてもすぐ立ち直る'],gut:['根性','言い訳に強い・ランナーズハイ'],wt:['体重','軽いほど楽に走れる']};

/* 大きい誘惑ボタンと、小さい正解ボタン */
const refuse=(list,n,limit,o={})=>new Promise(r=>{const qs=list.slice().sort(()=>Math.random()-.5).slice(0,n);let i=-1,ok=0,tm;const el=document.createElement('div');el.className='refuse '+(o.cls||'');ui.appendChild(el);
 const go=()=>{i++;if(i>=qs.length){el.remove();return r(ok/qs.length)}const[q,[bad,good]]=qs[i],L=Math.max(1.5,limit-i*.12),f=Math.random()<.5,sz=i<1?1:Math.max(0,1-i*.18);
  const B=(t,g)=>`<button data-n class="${g?'good':'bad'}" data-g="${g?1:0}" style="${g?`font-size:${15+sz*5}px;flex:${.38+sz*.5}`:`font-size:${22+i}px;flex:${1.1+i*.1}`}">${t}</button>`;
  el.innerHTML=`<p>${q}</p><div class="tm"><i style="animation-duration:${L}s"></i></div><div class="two">${f?B(good,1)+B(bad,0):B(bad,0)+B(good,1)}</div>`;let used=0;
  const ans=g=>{if(used)return;used=1;clearTimeout(tm);if(g){ok++;SND.ok();o.ok&&o.ok(i)}else{SND.bad();shake=8;o.ng&&o.ng(i)}el.innerHTML=`<p class="${g?'yes':'no'}">${g?pick(o.yes||['帰った。','断った。','目も合わせない。']):pick(o.no||['座ってしまった。','「とりあえず…」'])}</p>`;setTimeout(go,620)};
  $$('button',el).forEach(b=>b.onclick=()=>ans(b.dataset.g==='1'));tm=setTimeout(()=>ans(false),L*1000)};go()});

const miniHud=d=>`<div class="mhud"><b>${d.name}</b><div class="g"><i></i></div><span class="tmr"></span></div>`;
const runMini=async(id,lv)=>{const d=MINI[id];
 setScene({draw(c,W,H,G){({chair:ROOMS.office,copy:ROOMS.office,lunch:ROOMS.office,bed:ROOMS.home,nomi:ROOMS.veranda,dash:ROOMS.park}[id]||ROOMS[d.bg]||ROOMS.start)(c,W,H,G);man(c,W/2,G+16,LOOKS.omo,{s:1.8,belly:belly(),face:d.x?'wow':'sad',ph:V.t*2})}});setUI('');SND.bgm(d.bgm||'mini');
 await ask({tag:`${d.when}　→　${STAT[d.stat][0]}`,title:d.name,html:`<p class="how">${d.how}</p>`,opts:[{t:'はじめる'}]});
 let score=0;
 if(d.ui==='dash'){const r=await runRace('dash',{});score=clamp(.45+r.coins*.016-r.hits*.17+r.maxCombo*.02,.05,1)}
 else if(d.ui==='refuse'){let say='',sg=1;setUI('');setScene({draw(c,W,H,G){ROOMS.veranda(c,W,H,G);for(let i=0;i<3;i++){const x=W/2+60+i*52;ell(c,x,G-165,18,22,'#e2574a');txt(c,'酒',x,G-165,17,'#fff')}const s=1.6;man(c,W/2-70,G+18,LOOKS.omo,{s,belly:belly(),face:sg?'hard':'happy',dir:-1,ph:V.t*8,pose:sg?'walk':'stand'});man(c,W/2+50,G+18,LOOKS.doryo,{s,dir:-1,face:'happy',pose:'cheer',ph:V.t*7});man(c,W/2+110,G+18,LOOKS.kacho,{s,dir:-1,face:'happy',hold:'beer',ph:V.t*2})}});score=await refuse(d.rounds,7,3.5-lv*.15,{ok(){sg=1},ng(){sg=0}})}
 else{const g={def:d,t:0,lv,score:0};setUI(miniHud(d));d.init(g);let fin;const done=new Promise(r=>fin=r);
  setScene({step(dt){if(g.end)return;g.t+=dt;d.step(g,dt);const e=$('.mhud .g i');if(e){e.style.transform=`scaleX(${clamp(g.score,0,1)})`;$('.tmr').textContent=Math.max(0,Math.ceil(d.time-g.t))}if(g.t>=d.time||g.score>=1.02){g.end=1;fin()}},draw(c,W,H,G){d.draw(g,c,W,H,G)}});
  bar(d.bs,i=>{if(!g.end)d.down(g,i)},i=>d.up(g,i));window.MG=g;
  const mv=e=>{if(d.move&&!g.end&&(e.buttons||e.pointerType==='touch'))d.move(g,e.clientX/V.s)};cv.addEventListener('pointermove',mv);cv.addEventListener('pointerdown',mv);await done;cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerdown',mv);noBar();score=clamp(g.score,0,1)}
 return clamp(score,0,1)};
