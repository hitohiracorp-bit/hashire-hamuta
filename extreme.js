'use strict';
/* 極端な特訓。週末と遠征のあいだに行ける。大まじめにやるほど、マラソンから遠ざかる。
   ふつうの特訓と同じ形（init / down / up / step / draw、score は 0〜1） */
LOOKS.osho={skin:'#f0c8a2',hair:'none',hc:'#999',top:'#6b4a8c',bot:'#e0a800',shoe:'#fff'};
const XT=['taki','goma','bat','tire','kouchi'];
/* 落ちてくる物。0,0 が真ん中 */
const FALL={
 log(c){c.rotate(.12);rr(c,-46,-17,92,34,9);fs(c,'#8f5f38',INK,3);ln(c,2.5,'#6d4526',-28,-6,20,-6);ln(c,2.5,'#6d4526',-10,6,30,6);ell(c,40,0,10,17,'#e5bf8d',INK,3);ell(c,40,0,4,8,null,'#a9774a',2)},
 fish(c){c.rotate(1.2+Math.sin(V.t*16)*.25);c.beginPath();c.moveTo(-26,0);c.lineTo(-48,-16);c.lineTo(-44,16);c.closePath();fs(c,'#d96f5c',INK,3);ell(c,0,0,34,16,'#8f9fb0',INK,3);el(c,0,7,28,7,'#f2d9d0');ell(c,20,-4,3.4,3.4,INK,null);ln(c,2,INK,10,-12,10,11)},
 tarai(c){c.rotate(-.1);c.beginPath();c.moveTo(-44,-14);c.lineTo(44,-14);c.lineTo(36,18);c.lineTo(-36,18);c.closePath();fs(c,'#d8dde2',INK,3);ell(c,0,-14,44,9,'#aeb7bf',INK,3)},
 bear(c){ell(c,0,4,30,22,'#5a3a22',INK,3);ell(c,-24,-12,16,15,'#5a3a22',INK,3);ell(c,-32,-25,5,5,'#5a3a22',INK,3);ell(c,-16,-25,5,5,'#5a3a22',INK,3);ell(c,-32,-8,8,6,'#8a6242',null);ell(c,-27,-15,2,2,'#fff',null);c.save();c.translate(-40,0);c.rotate(.5);ell(c,0,0,15,6,'#d96f5c',INK,2.4);c.restore()},
 kacho(c){man(c,0,44,LOOKS.kacho,{s:1.05,pose:'cheer',face:'happy',ph:V.t*9,rot:Math.sin(V.t*5)*.15})}
};
const FNAME={log:'丸太',fish:'鮭',tarai:'たらい',bear:'木彫りの熊',kacho:'課長'};
/* 大きな目盛り。黄色の帯の中なら点が入る */
const bandBar=(c,W,y,v,a,b,l,r)=>{const w=Math.min(W-60,420),x=W/2-w/2;rr(c,x,y,w,28,14);fs(c,'#22303d',INK,3);c.fillStyle='#ffe14d';c.fillRect(x+w*a,y+3,w*(b-a),22);ell(c,x+w*clamp(v,0,1),y+14,12,19,'#fff',INK,3);txt(c,l,x+4,y-14,14,'#fff',{a:'left',st:INK,sw:5});txt(c,r,x+w-4,y-14,14,'#fff',{a:'right',st:INK,sw:5})};
/* 炎。k＝勢い */
const flame=(c,x,y,h,w)=>{for(const[q,col]of[[1,'#d8452e'],[.74,'#ff8a1f'],[.46,'#ffe14d']]){c.beginPath();c.moveTo(x-w*q,y);for(let i=0;i<=6;i++){const u=i/6,px=x-w*q+2*w*q*u,tip=i%2,e=1-Math.abs(u-.5)*1.5;c.lineTo(px+Math.sin(V.t*9+i*2)*5,y-h*q*(tip?.45+e*.55:.2+e*.3)*(1+Math.sin(V.t*13+i*1.7)*.1))}c.lineTo(x+w*q,y);c.closePath();fs(c,col,q===1?INK:null,3)}};

Object.assign(ROOMS,{
 taki:(c,W,H,G)=>{c.fillStyle='#35504a';c.fillRect(0,0,W,H);for(let y=-20;y<G+40;y+=58)for(let x=-60;x<W+80;x+=96){const n=hash(x*.13+y*.71);c.fillStyle=['#4b5a5c','#56686a','#414f52'][n*3|0];c.beginPath();c.roundRect(x+(y/58&1)*44+n*16,y+n*10,86+n*14,52,18);c.fill()}
  for(const s of[-1,1])for(let i=0;i<6;i++){const x=s<0?i*11-8:W-i*11+8,y=40+i*G*.15;el(c,x,y,46,26,['#3f7d4e','#4f9460','#356b43'][i%3])}
  c.fillStyle='#4d93ad';c.fillRect(0,G-6,W,H);c.fillStyle='#ffffff55';for(let i=0;i<14;i++){const x=(hash(i)*W+Math.sin(V.t+i)*14),y=G+8+hash(i+30)*(H-G);c.fillRect(x-20,y,40,3)}},
 goma:(c,W,H,G)=>{c.fillStyle='#3a1d18';c.fillRect(0,0,W,H);for(let x=10;x<W;x+=120){c.fillStyle='#5a2c22';c.fillRect(x,0,18,G)}c.fillStyle='#7a2f22';c.fillRect(0,64,W,30);for(let x=26;x<W;x+=78){ell(c,x+40,124,17,22,'#ffcf6b',INK,2.4);txt(c,'灯',x+40,124,15,'#7a2f22')}c.fillStyle='#8a5a38';c.fillRect(0,G,W,H-G);c.fillStyle='#744829';for(let y=G+18;y<H;y+=30)c.fillRect(0,y,W,3)},
 bat:(c,W,H,G)=>{const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#1d2b57');g.addColorStop(1,'#4a6398');c.fillStyle=g;c.fillRect(0,0,W,G);c.strokeStyle='#ffffff2e';c.lineWidth=1.5;c.beginPath();for(let x=-G;x<W;x+=26){c.moveTo(x,0);c.lineTo(x+G,G);c.moveTo(x+G,0);c.lineTo(x,G)}c.stroke();for(let x=W*.1;x<W;x+=W*.4){c.fillStyle='#8a93a3';c.fillRect(x,0,7,G);rr(c,x-24,74,55,16,4);fs(c,'#fff9d0',INK,2.4)}c.fillStyle='#4a8a52';c.fillRect(0,G-8,W,H);c.fillStyle='#b88a5a';c.fillRect(0,G+10,W,H)},
 river:(c,W,H,G,px=0)=>{sky(c,W,G,20);town(c,W,G-30,px,6,1);c.fillStyle='#7cb07a';c.fillRect(0,G-32,W,H);c.fillStyle='#d8c7a0';c.fillRect(0,G-8,W,64);c.fillStyle='#c2ae83';for(let i=-1;i<W/60+1;i++)c.fillRect(i*60-px%60,G+18,26,4)},
 roof:(c,W,H,G)=>{sky(c,W,G,30);for(let i=-1;i<W/64+1;i++){const h=40+hash(i+4)*90;c.fillStyle=['#8ba2b8','#9db2c4','#7c94ab'][Math.abs(i)%3];c.fillRect(i*64,G-30-h,60,h+30);c.fillStyle='#dbe7ef';for(let y=0;y<h-16;y+=20)for(let x=0;x<3;x++)c.fillRect(i*64+9+x*16,G-20-h+y,9,10)}c.strokeStyle='#f1f3f5';c.lineWidth=4;c.beginPath();c.moveTo(0,G-44);c.lineTo(W,G-44);for(let x=8;x<W;x+=26){c.moveTo(x,G-44);c.lineTo(x,G)}c.stroke();c.fillStyle='#b9bfc4';c.fillRect(0,G,W,H-G)}
});

Object.assign(MINI,{
 taki:{name:'滝行',when:'山奥の滝',stat:'gut',sub:'core',bg:'taki',bgm:'wall',time:18,x:1,lead:'水温4度。気持ちは、もう帰っている。',
  how:'滝の<b>真ん中</b>で打たれるほど、根性がつく。<br>上から<b>流れてくる物</b>は、左右によける。',bs:LR,
  say:['「冷たいのは、知っていた」','「3秒は、打たれた」','「何かが、落ちた。たぶん煩悩」','「悟った。あしたも会社だ」'],
  init(g){g.l=0;g.x=0;g.o=[];g.next=1.8;g.v=0;g.stun=0;g.k=0;g.goal=14.2+g.lv*.3},
  down(g,id){if(g.stun>0)return;g.l=clamp(g.l+(id==='l'?-1:1),-1,1);SND.step()},up(){},
  step(g,dt){g.stun-=dt;g.x+=(g.l-g.x)*Math.min(1,dt*13);g.next-=dt;
   if(g.next<=0&&g.t<g.def.time-1.5){g.next=Math.max(.75,rnd(1.15,1.75)-g.lv*.09);const boss=!g.k&&g.t>8;if(boss)g.k=1;g.o.push({l:Math.random()<.62?g.l:pick([-1,0,1]),y:-40,w:.5,k:boss?'kacho':pick(['log','fish','tarai','bear'])});SND.tick()}
   for(const o of g.o){if(o.w>0){o.w-=dt;continue}o.y+=(470+g.lv*18)*dt;if(!o.d&&o.y>V.G-96&&o.y<V.G-10&&Math.abs(o.l-g.x)<.5){o.d=1;o.hit=1;g.stun=.7;g.v=Math.max(0,g.v-1.3);SND.hit();shake=9;pop(o.k==='kacho'?'「お、腰野も来てたのか」':FNAME[o.k]+'が来た',V.W/2,V.G-200,'#d8452e',20)}}
   g.o=g.o.filter(o=>!o.hit&&o.y<V.H+60);if(g.stun<=0)g.v+=dt*(Math.abs(g.x)<.35?1:.42);g.score=g.v/g.goal},
  draw(g,c,W,H,G){ROOMS.taki(c,W,H,G);const L=Math.min(96,W*.25),X=l=>W/2+l*L,fw=L*1.5;
   const wat=(a,n,w)=>{for(let i=0;i<n;i++){const x=W/2+(hash(i+3)-.5)*2*fw*.97,k=1-Math.abs(x-W/2)/fw,l=60+hash(i+8)*120,y=((V.t*(760+hash(i)*260)+hash(i+5)*900)%(G+l+40))-l;c.globalAlpha=a*(.35+k*.65);c.fillStyle='#fff';c.fillRect(x,y,w+k*3,Math.min(l,G+6-y))}c.globalAlpha=1};
   c.fillStyle='#8cc8dc';c.fillRect(W/2-fw,0,fw*2,G+4);c.fillStyle='#b5e0ec';c.fillRect(W/2-L*.5,0,L,G+4);wat(.85,46,4);
   for(const o of g.o){if(o.w>0){txt(c,'！',X(o.l),104,40,'#d8452e',{st:'#fff',sw:9});continue}c.save();c.translate(X(o.l),o.y);FALL[o.k](c);c.restore()}
   man(c,X(g.x),G+22,LOOKS.omo,{s:1.6,pose:g.stun>0?'brace':'pray',face:g.stun>0?'x':Math.abs(g.x)<.35?'hard':'sad',belly:belly(),rot:g.stun>0?Math.sin(g.stun*20)*.2:rnd(-.012,.012)*(CALM?0:1)});
   c.save();c.beginPath();c.rect(0,0,W,G-84);c.clip();wat(.5,16,4);c.restore();for(let i=0;i<9;i++){const q=(V.t*2.2+i*.37)%1,a=-2.9+i*.33;el(c,X(g.x)+Math.cos(a)*(26+q*48),G-82+Math.sin(a)*(10+q*34)+q*q*34,4.5-q*3,6-q*3,'#fff')}
   for(let i=0;i<9;i++)el(c,W/2-fw+i*fw/4,G+10+Math.sin(V.t*7+i)*4,26,13,'#ffffffcc');
   if(g.stun<=0)txt(c,Math.abs(g.x)<.35?'効いている':'ちょっと逃げている',W/2,H>W?G+64:G+50,17,'#fff',{st:INK,sw:6})}},

 goma:{name:'護摩行',when:'山のお寺',stat:'gut',sub:'lung',bg:'goma',bgm:'wall',time:18,x:1,lead:'たまった言い訳を、火で清める。よく燃える。',
  how:'押しているあいだ、火に近づく。<br>熱さを<b>黄色の帯</b>に保つと、言い訳が燃える。<br>近づきすぎると、毛がこげる。',bs:[Object.assign({label:'火に近づく',sub:'押しっぱなし'},HOLD)],
  say:['「あたたかかった」','「まゆ毛が、半分ある」','「言い訳が、煙になった」','「心は、からっぽ。腹も、からっぽ」'],
  init(g){g.h=.2;g.hv=0;g.up=false;g.v=0;g.stun=0;g.next=3.4;g.fl=0;g.warn=0;g.tk=0;g.n=0;g.st=[];g.ch=0;g.goal=12.6+g.lv*.3},
  down(g){g.up=true},up(g){g.up=false},
  step(g,dt){g.stun-=dt;g.fl-=dt;if(g.warn>0){g.warn-=dt;if(g.warn<=0){g.fl=1.4;SND.fire();shake=4}}else if(g.fl<=0){g.next-=dt;if(g.next<=0){g.warn=.6;g.next=rnd(2.2,3.6)}}
   const f=g.fl>0?1.55+g.lv*.06:1,up=g.up&&g.stun<=0;g.hv+=((up?.62*f:g.fl>0?-.36:-.5)-g.hv)*Math.min(1,dt*6);g.h+=g.hv*dt;if(g.h<0){g.h=0;g.hv=0}
   if(g.h>=1){g.h=.5;g.hv=-.5;g.stun=1;g.ch=Math.min(3,g.ch+1);g.v=Math.max(0,g.v-1.1);SND.bad();SND.hit();shake=9;pop(pick(['アチチチ','和尚「近い、近い」','しっぽに火が']),V.W/2,V.G-196,'#ffe14d',22,{st:INK})}
   if(g.h>=.58&&g.h<=.8){g.v+=dt;g.tk+=dt;if(g.tk>.75){g.tk=0;g.st.push({q:0,t:EXC[(g.n*7+g.lv*3)%EXC.length]});g.n++;SND.smash()}}
   for(const s of g.st)s.q+=dt/.95;g.st=g.st.filter(s=>s.q<1);g.score=g.v/g.goal},
  draw(g,c,W,H,G){ROOMS.goma(c,W,H,G);const fx=W/2+Math.min(40,W*.1),near=Math.min(104,W*.27),far=Math.min(170,W*.4),hx=fx-far+(far-near)*clamp(g.h*1.15,0,1),fh=(g.fl>0?215:125)+g.h*30,gl=c.createRadialGradient(fx,G-50,10,fx,G-50,fh*1.5);gl.addColorStop(0,g.fl>0?'#ffb04488':'#ff8a1f55');gl.addColorStop(1,'#ff8a1f00');c.fillStyle=gl;c.fillRect(0,0,W,H);
   man(c,fx+Math.min(124,W*.285),G+16,LOOKS.osho,{s:1.5,dir:-1,pose:'pray',face:g.stun>0?'wow':'zzz',ph:V.t*3});flame(c,fx,G-12,Math.min(fh,G-190),44);rr(c,fx-54,G-18,108,34,5);fs(c,'#6b6f78',INK,3);rr(c,fx-62,G-26,124,14,4);fs(c,'#8b909a',INK,3);
   const hot=g.h>.8;man(c,hx,G+18,LOOKS.omo,{s:1.5,pose:g.stun>0?'brace':'pray',face:g.stun>0?'x':hot?'wow':g.h>.55?'fire':'n',belly:belly(),sweat:g.h>.4?4:0,ph:V.t*9});
   if(g.ch)for(let i=0;i<g.ch*3;i++){const q=(V.t*.6+i*.23)%1;c.globalAlpha=.55*(1-q);el(c,hx-14+i*5,G-106-q*34,5+q*7,5+q*6,'#23262e');c.globalAlpha=1}
   for(const s of g.st){const q=s.q,x=hx+30+(fx-hx-30)*Math.min(1,q*2.2),y=q<.45?G-80-Math.sin(q*7)*52:G-70-(q-.45)*210;c.save();c.translate(x,y);c.rotate(q<.45?q*3-.6:Math.sin(q*12)*.1);c.globalAlpha=q<.45?1:1-(q-.45)/.55;c.font='900 14px '+FONT;const w=c.measureText(s.t).width+20;rr(c,-w/2,-13,w,26,3);fs(c,q<.45?'#e9c795':'#ff8a1f',INK,2.4);txt(c,s.t,0,1,14,INK);c.restore();c.globalAlpha=1}
   if(g.warn>0)txt(c,'和尚「強火にします」',W/2,G-224,18,'#ffe14d',{st:INK,sw:6});bandBar(c,W,H>W?G+64:G+46,g.h,.58,.8,'ぬるい','こげる');txt(c,`燃やした言い訳 ${g.n}`,W/2,158,16,'#fff',{st:INK,sw:6})}},

 bat:{name:'なぜかバッティングセンター',when:'国道ぞい',stat:'core',sub:'leg',bg:'bat',time:20,x:1,lead:'マラソンとの関係は、だれも聞かない。',
  how:'球が<b>黄色の丸</b>に重なった瞬間に打つ。<br>おにぎりが来たら、<b>打たずに食べる</b>。',bs:[Object.assign({label:'打つ',sub:'丸に重なったら'},HOLD)],
  say:['「風は、起こした」','「バットは、重かった」','「腰が入ってきた。なんの腰だろう」','「プロから声がかかったら、断る」'],
  init(g){g.ball=null;g.next=.9;g.n=0;g.sc=0;g.sw=0;g.fly=[];g.pn=null;g.hr=0;g.goal=8.8;g.rice=0},
  nextPitch(g){const i=g.n;return i===2||i===6||(i>7&&Math.random()<.22)?{rice:1,T:1.05,km:'具は 梅'}:i===0?{T:1.35,km:'42.195km/h'}:pick([{T:1.15,km:'70km/h'},{T:.92,km:'100km/h'},{T:.74,km:'130km/h'}].concat(g.n>4?[{T:.6,km:'160km/h'}]:[]))},
  down(g){if(g.sw>0)return;g.sw=.34;const b=g.ball;if(!b||b.q<.35){SND.jump();return}const e=Math.abs(b.q-1)*b.T;if(e>.16){SND.jump();pop('ブンッ',V.W/2,V.G-200,'#fff',19,{st:INK});return}
   const y=V.G-62,x=g.hx||90;g.ball=null;g.next=.62;if(b.rice){SND.bad();shake=5;burst(x,y,['#fff','#fff','#2b2b30'],18);pop('もったいない！',V.W/2,V.G-200,'#d8452e',21);return}
   SND.bat();if(e<.055){g.sc++;g.hr++;g.fly.push({x,y,vx:330,vy:-560,big:1});SND.fan();shake=7;burst(x,y,CONF,16,320);pop('場外！',V.W/2,V.G-210,'#ffe14d',34,{d:1,st:INK})}else if(e<.11){g.sc+=.72;g.fly.push({x,y,vx:420,vy:-300});SND.ok();pop(pick(['いい当たり','ヒット性']),V.W/2,V.G-205,'#fff',22,{st:INK})}else{g.sc+=.3;g.fly.push({x,y,vx:-60,vy:-520});pop('ファウル',V.W/2,V.G-200,'#fff',18,{st:INK})}},up(){},
  step(g,dt){g.sw=Math.max(0,g.sw-dt);g.rice-=dt;if(g.ball){const b=g.ball;b.q+=dt/b.T;if(b.rice&&b.q>=1.06){g.ball=null;g.next=.6;g.sc+=.8;g.rice=.6;SND.coin();pop('ぱくっ',V.W/2,V.G-200,'#8fe0a8',24,{st:INK})}else if(b.q>1.35){g.ball=null;g.next=.55;pop('見送り',V.W/2,V.G-200,'#fff',17,{st:INK})}}
   else{g.next-=dt;if(!g.pn&&g.next<.5){g.pn=g.def.nextPitch(g)}if(g.next<=0&&g.t<g.def.time-.9){g.ball=Object.assign({q:0},g.pn);g.pn=null;g.n++;SND.tick()}}
   for(const f of g.fly){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=620*dt}g.fly=g.fly.filter(f=>f.y<V.G&&f.x<V.W+60&&f.x>-60);g.score=g.sc/g.goal},
  draw(g,c,W,H,G){ROOMS.bat(c,W,H,G);const w=Math.min(W,620),x0=W/2-w/2,hx=x0+Math.max(66,w*.16),zx=hx+84,mx=x0+w-54,y=G-62;g.hx=zx;
   rr(c,x0+w*.5-92,G-322,184,62,6);fs(c,'#fff',INK,3);txt(c,'ホームラン賞',x0+w*.5,G-303,17,'#d8452e');txt(c,'缶ビール1本（それはそれ）',x0+w*.5,G-279,13,INK,{w:700});
   rr(c,mx-34,G-118,74,130,8);fs(c,'#3f6ea8',INK,3);ell(c,mx-32,y,12,14,'#1b2540',INK,3);const s=g.ball||g.pn;rr(c,mx-58,G-160,104,32,5);fs(c,'#15171f',INK,3);txt(c,s?s.km:'――',mx-6,G-143,15,s&&s.rice?'#8fe0a8':'#ffe14d');
   c.setLineDash([7,6]);ell(c,zx,y,20,20,'#ffe14d55','#ffe14d',4);c.setLineDash([]);
   const draw1=(x,y,r)=>{if(r){c.save();c.translate(x,y);c.rotate(V.t*4);c.beginPath();c.moveTo(0,-16);c.quadraticCurveTo(4,-17,17,9);c.quadraticCurveTo(16,14,0,14);c.quadraticCurveTo(-16,14,-17,9);c.closePath();fs(c,'#fff',INK,3);c.fillStyle='#23302a';c.fillRect(-7,2,14,11);c.restore()}else{ell(c,x,y,10,10,'#fff',INK,3);c.strokeStyle='#d8452e';c.lineWidth=2;c.beginPath();c.arc(x-6,y,7,-.9,.9);c.stroke()}};
   const k=g.sw>0?1-g.sw/.34:0;man(c,hx,G+16,LOOKS.omo,{s:1.5,belly:belly(),face:g.rice>0?'happy':g.sw>0?'fire':'hard',ph:V.t*4,lean:g.sw>0?.14:-.06});c.save();c.translate(hx+25,G-44);c.rotate(g.sw>0?-1.9+Math.min(1,k*1.9)*2.5:-1.9);c.beginPath();c.moveTo(0,-3.5);c.lineTo(46,-7);c.quadraticCurveTo(56,0,46,7);c.lineTo(0,3.5);c.closePath();fs(c,'#e0b070',INK,3);c.restore();ell(c,hx+25,G-44,7,7,'#ffc9c0',HAM,2.6);
   if(g.sw>.1){c.strokeStyle='#ffffffaa';c.lineWidth=7;c.beginPath();c.arc(hx+25,G-44,50,-1.6,.5);c.stroke()}
   if(g.ball){const b=g.ball;draw1(mx-32+(zx-mx+32)*b.q,y-Math.sin(Math.min(1,b.q)*3.14)*(b.T>1?34:10),b.rice)}for(const f of g.fly)draw1(f.x,f.y);if(g.hr)txt(c,`場外 ${g.hr}本`,x0+w*.5,G-238,16,'#ffe14d',{st:INK,sw:6})}},

 tire:{name:'タイヤ引き（社長つき）',when:'川べり',stat:'leg',sub:'gut',bg:'river',time:20,x:1,lead:'タイヤだけのはずが、社長が乗っていた。',
  how:'<b>左・右・左・右</b>と交互に押して、42.195メートル引く。<br>社長の<b>電話中は、止まる</b>。',bs:[Object.assign({},LR[0],{label:'◀ 左足'}),Object.assign({},LR[1],{label:'右足 ▶'})],
  say:['「動かない。社長が、動かない」','「社長の腹は、資産より重い」','「社長が景色をほめた」','「タイヤより先に、会社を引っぱっている」'],
  init(g){g.v=0;g.d=0;g.last='';g.stun=0;g.next=4.6;g.warn=0;g.tel=0;g.px=0;g.ph=0;g.say='';g.st=0;g.kk=0;g.dg=0;g.goal=24+g.lv*.9},
  down(g,id){if(g.stun>0)return;if(g.tel>0){g.stun=.6;g.v=0;g.d=Math.max(0,g.d-1);SND.bad();shake=6;g.say='「いま電話中！」';g.st=1;return}if(id===g.last){g.stun=.3;g.v*=.5;SND.hit();pop('足がもつれた',V.W/2,V.G-200,'#d8452e',18);return}g.last=id;g.v+=.58;g.ph+=1.57;SND.step()},up(){},
  step(g,dt){g.stun-=dt;g.st-=dt;if(g.warn>0){g.warn-=dt;if(g.warn<=0){g.tel=rnd(1,1.5);g.say=pick(['「もしもし、今？　運動中！」','「例の件、明日にしてくれ」','「うん、走ってる。きみは？」']);g.st=g.tel}}else if(g.tel>0)g.tel-=dt;else{g.next-=dt;if(g.next<=0){g.warn=Math.max(.5,.75-g.lv*.04);g.next=rnd(3.2,4.8);SND.bell();g.say='♪♪♪';g.st=.75}}
   g.v*=Math.exp(-dt*(1.55+(g.kk?.12:0)));g.d+=g.v*dt;g.px+=g.v*dt*46;const q=g.d/g.goal;if(!g.kk&&q>.36){g.kk=1;g.say='課長「失礼します」';g.st=1.4;SND.stamp();shake=6}if(!g.dg&&q>.7){g.dg=1;g.say='おはぎ「ワン！」';g.st=1.3;SND.stamp()}g.score=q},
  draw(g,c,W,H,G){ROOMS.river(c,W,H,G,g.px);const hx=W/2+Math.min(104,W*.27),tx=W/2-Math.min(96,W*.24),bob=Math.sin(g.ph)*Math.min(3,g.v),go=g.v>.25;
   ln(c,8,INK,tx+54,G-4,hx-14,G-36);ln(c,4,'#d9b98a',tx+54,G-4,hx-14,G-36);
   if(g.kk)man(c,tx-38,G-12+bob,LOOKS.kacho,{s:1.25,pose:'sit',hip:-14,face:'happy'});man(c,tx+10,G-14+bob,LOOKS.shacho,{s:1.45,pose:g.tel>0?'sit':'cheer',hip:-14,face:'happy',ph:V.t*5});if(g.tel>0||g.warn>0){c.save();c.translate(tx+42,G-82+bob);c.rotate(.2+(g.warn>0?Math.sin(V.t*50)*.15:0));rr(c,-7,-13,14,26,3);fs(c,'#23262e','#fff',2);c.restore()}
   ell(c,tx,G+4+bob*.4,62,20,'#2b2d33',INK,4);ell(c,tx,G-2+bob*.4,34,8,'#4a4d56',INK,3);if(g.dg)dog(c,tx-64,G+2+bob,{s:1.1});if(go)for(let i=0;i<5;i++){const q=(V.t*2+i*.21)%1;c.globalAlpha=.6*(1-q);el(c,tx-60-q*50,G+14-q*16,6+q*10,5+q*8,'#b89f72');c.globalAlpha=1}
   man(c,hx,G+18,LOOKS.omo,{s:1.5,pose:go?'run':'brace',ph:g.ph,lean:go?.3:.1,face:g.stun>0?'x':g.tel>0?'gasp':'fire',belly:belly(),sweat:4});rr(c,hx-34,G-40,12,10,3);
   if(g.st>0){const s=g.say;c.font='900 16px '+FONT;const w=c.measureText(s).width+24,x=clamp(tx+10,w/2+8,W-w/2-8);rr(c,x-w/2,G-212,w,34,8);fs(c,'#fff',g.tel>0||g.warn>0?'#d8452e':INK,3);txt(c,s,x,G-194,16)}
   if(g.tel>0)txt(c,'止まれ！',W/2,G-244,28,'#d8452e',{st:'#fff',sw:8,d:1});txt(c,`${Math.min(42.195,g.d/g.goal*42.195).toFixed(1)} / 42.195m`,W/2,H>W?G+70:G+46,19,'#fff',{st:INK,sw:6})}},

 kouchi:{name:'高地トレーニング（脚立の上）',when:'会社の屋上',stat:'lung',sub:'core',bg:'roof',time:19,x:1,lead:'標高1.8メートル。空気は、まだ濃い。',
  how:'押しているあいだ息を吸って、体がふくらむ。<br><b>点線の丸</b>と同じ大きさで、はなす。<br>吸いすぎると、飛んでいく。',bs:[Object.assign({label:'吸う',sub:'丸の大きさで、はなす'},HOLD)],
  say:['「空気は、うまかった」','「高さは、足りていたと思う」','「肺が、ひと回り大きくなった気がする」','「富士山は、いらなかった」'],
  init(g){g.b=0;g.up=false;g.stun=0;g.sc=0;g.n=0;g.tg=.6;g.rest=0;g.fly=0;g.goal=8+g.lv*.2},
  next(g){g.tg=rnd(.4,.92);g.n++},
  down(g){if(g.stun<=0&&g.rest<=0&&g.b<=.04)g.up=true},
  up(g){if(!g.up)return;g.up=false;const e=Math.abs(g.b-g.tg);SND.gasp();if(e<.05){g.sc++;SND.ok();burst(V.W/2,V.G-150,['#fff','#bfe6f5','#ffe14d'],12);pop('見事な深呼吸',V.W/2,V.G-262,'#1463c8',23,{d:1})}else if(e<.12){g.sc+=.6;pop('いい呼吸',V.W/2,V.G-256,INK,20)}else pop(g.b<g.tg?'浅い':'吸いすぎ',V.W/2,V.G-256,'#5c6670',17);g.rest=.34;g.def.next(g)},
  step(g,dt){g.stun-=dt;g.rest-=dt;if(g.up){g.b+=dt*(.62+g.lv*.05)*(1+g.b*.55);if(g.b>=1.14){g.up=false;g.fly=1.25;g.stun=1.25;g.b=0;g.sc=Math.max(0,g.sc-.5);SND.bad();SND.jump();shake=6;pop('ぷしゅーっ',V.W/2,V.G-270,'#d8452e',24,{d:1});g.def.next(g)}}else g.b=Math.max(0,g.b-dt*4.4);g.fly=Math.max(0,g.fly-dt);g.score=g.sc/g.goal},
  draw(g,c,W,H,G){ROOMS.roof(c,W,H,G);const x=W/2,ty=G-66;for(const s of[-1,1]){ln(c,12,INK,x+s*14,ty,x+s*46,G+24);ln(c,7,'#e0a800',x+s*14,ty,x+s*46,G+24)}for(let i=1;i<4;i++){const y=ty+i*24,q=14+i*9;ln(c,9,INK,x-q,y,x+q,y);ln(c,4.5,'#ffd45e',x-q,y,x+q,y)}rr(c,x-30,ty-5,60,12,3);fs(c,'#ffd45e',INK,3);
   const sx=x+Math.min(124,W*.31);ln(c,6,'#57606a',sx,G+20,sx,G-40);rr(c,sx-48,G-84,96,46,5);fs(c,'#fff',INK,3);txt(c,'屋上山 頂上',sx,G-70,14,'#2f7d48');txt(c,'標高 1.8m',sx,G-51,14);
   const S=b=>1+b*.95,cyy=b=>ty-5-41*S(b)*1.1,R=b=>43*S(b)*1.1;if(g.stun<=0){c.setLineDash([9,7]);c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();c.arc(x,cyy(g.tg),R(g.tg),0,7);c.stroke();c.lineWidth=3;c.strokeStyle='#d8452e';c.stroke();c.setLineDash([])}
   if(g.fly>0){const q=1-g.fly/1.25,a=q*13,r=Math.sin(q*3.14)*Math.min(150,W*.34);for(let i=1;i<5;i++){const a2=a-i*.35;el(c,x+Math.cos(a2)*r,ty-120+Math.sin(a2)*r*.6,12-i*2,10-i*1.6,'#ffffffaa')}man(c,x+Math.cos(a)*r,ty-70+Math.sin(a)*r*.6,LOOKS.omo,{s:1,face:'wow',belly:1,roll:a*1.4,pose:'cheer'})}
   else man(c,x,ty-4,LOOKS.omo,{s:S(g.b),belly:1.15,me:g.b>.12?Math.min(4,g.b*4.4):0,face:g.up?'hard':g.rest>0?'happy':'n',pose:g.up?'cheer':'stand',ph:V.t*2})}}
});
MINI.kouchi.init=(f=>g=>{f(g);g.tg=.62})(MINI.kouchi.init);

/* えらぶ画面。5つとも、いつでも行ける */
const pickExtreme=()=>new Promise(r=>{roomScene('park',{day:1,face:'wow'});
 setUI(`<div class="week"><header class="wkhd"><div><small>極端な</small><b>特訓</b></div><p>「ふつうの練習で速くなるなら、みんな速い」</p></header><section class="panel"><h2>どこまでやる？<small>のびる。そのぶん疲れる</small></h2><div class="cards xc">${XT.map((id,i)=>{const d=MINI[id];return`<button data-n="${i}" class="card"><small>${d.when}</small><b>${d.name}</b><span>${STAT[d.stat][0]} ↑↑${P.done[id]?`　Lv${P.done[id]+1}`:''}</span></button>`}).join('')}<button data-n="5" class="card back"><b>やめておく</b></button></div><p class="dont">ゲームの中だけの練習です。まねはしないでください。</p></section></div>`);
 $$('.card').forEach((b,i)=>b.onclick=()=>{SND.init();SND.tap();r(XT[i]||'')})});
/* 行かなかったら false */
const doExtreme=async()=>{const id=await pickExtreme();if(!id)return false;const d=MINI[id],lv=(P.done[id]||0)+1;setUI('');roomScene(d.bg,{dog:0,face:'wow'});
 await cut(d.name,d.lead,{cls:'red',ms:1900,snd:'boom'});const sc=await runMini(id,lv),n=stars(sc),k=1-Math.max(0,P.tired-30)/160;P.done[id]=lv;P.xt=(P.xt||0)+1;
 const f={[d.stat]:(4+sc*9)*k,[d.sub]:(1+sc*3)*k,wt:-.6,tired:P.tour?15:24};roomScene(d.bg,{dog:0,face:n>1?'happy':n?'n':'sad',pose:n===3?'cheer':'stand'});n?SND.fan():SND.bad();
 await ask({tag:d.name,title:d.say[n],html:`<div class="stars">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></div>`,opts:[{t:'つぎへ'}]});await gain(f);return true};
