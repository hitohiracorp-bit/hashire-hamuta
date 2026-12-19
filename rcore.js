'use strict';
/* 走る部分の計算だけ（画面なし）。sim.js から自動プレイで難しさを測る */
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* 頭の中の声。赤＝言い訳（言い返す）、青＝体の本当の声（聞く） */
const EXC=['明日から本気出す','雨が降りそう','もう十分がんばった','歩いても完走は完走','今日は暦がわるい','靴がなじんでない','カレーが呼んでいる','タクシーが見えた','42歳だし','誰も見てないし','体育は2だった','月曜がつらくなる','寝不足だし','電車のほうが速い','健康のために休む','来年でもよくない？','靴ひもが気になる','まだ慌てる時間じゃない','おなかが冷える','むしろ休むのも練習','会費は払ったし','前の人も歩いてる','参加に意義がある','筋肉は裏切るし','冬は冬眠の季節','Tシャツはもうもらった','昔は速かったし','気圧のせい','湯船が待っている','人間は歩く生き物','あと5分だけ寝たい','マラトンの人も倒れた'];
const REAL=['ひざが変だ','のどがカラカラ','くつずれが痛い','ふくらはぎピクピク','寒気がする','塩分がほしい'];

/* 飛んでくる声のあつかい。ミニゲーム・本番・30キロの壁で同じものを使う */
const mkRush=o=>{const R={L:[],n:o.n,made:0,cd:0,wait:.5,range:o.range||175,spd:o.spd,gap:o.gap,real:o.real||0,lane:0,last:'',lastReal:false};
 R.step=(dt,hx,W,on)=>{R.cd-=dt;R.wait-=dt;
  if(R.wait<=0&&R.made<R.n){const real=R.made>1&&!R.lastReal&&Math.random()<R.real;let t;do t=pick(real?REAL:o.exc&&Math.random()<.35?o.exc:EXC);while(t===R.last);R.last=t;R.lastReal=real;R.made++;R.lane=(R.lane+1)%3;
   R.L.push({x:W+90,t,real,lane:R.lane,sp:R.spd*rnd(.92,1.08)});R.wait=R.gap*rnd(.85,1.2)}
  for(const b of R.L){b.x-=b.sp*dt;if(!b.dead&&b.x<hx+26){b.dead=1;on('reach',b)}}
  R.L=R.L.filter(b=>!b.dead)};
 R.near=hx=>{let n=null;for(const b of R.L)if(!b.dead&&b.x-hx<R.range&&(!n||b.x<n.x))n=b;return n};
 R.press=(hx,on)=>{if(R.cd>0)return;const b=R.near(hx);if(!b){R.cd=.28;on('whiff');return}b.dead=1;R.cd=.08;on('smash',b)};
 R.done=()=>R.made>=R.n&&!R.L.length;return R};

const OBS={cup:{w:34,h:22},cone:{w:26,h:38},puddle:{w:66,h:10},dog:{w:40,h:30,mv:70},box:{w:44,h:46},pigeon:{w:38,air:1,mv:40}};

/* cfg: {km, k(時間の進み), limit(分), ev:[{km,type}], diff, dash}  st: {leg,lung,core,gut,wt,tired} */
const mkRace=(cfg,st,on=()=>{})=>{
 // たばこの分だけ、心肺が落ちる（本人はやめない）
 st=Object.assign({},st,{lung:Math.max(0,st.lung-(st.yani||0)*2.5)});
 const heavy=Math.max(0,st.wt-65);
 const S={cfg,st,km:0,t:0,v:0,breath:100,legs:clamp(100-(st.tired||0)*.25,60,100),high:0,highT:0,y:0,vy:0,hold:false,objs:[],mode:'run',burden:[],stun:0,inv:0,gasp:0,combo:0,maxCombo:0,hits:0,smash:0,coins:0,bus:-2,evI:0,px:0,next:420,hill:null,rush:null,wall:null,W:390,hx:97,buf:0,time:0,top:0,snap:null,retry:0,over:false};
 const base=6.1+st.leg*.026+st.lung*.013-heavy*.028,push=2.1+st.lung*.02+st.leg*.008;
 S.base=base;
 const gutK=1+st.gut*.007,coreK=1-st.core*.006;
 const addHigh=n=>{if(S.highT>0)return;S.high+=n*gutK;if(S.high>=100){S.high=0;S.highT=5.5+st.gut*.03;S.breath=100;S.gasp=0;S.burden=[];on('high')}};
 const hit=(o)=>{if(S.inv>0||S.highT>0)return;S.hits++;S.combo=0;S.stun=.75*coreK+.15;S.inv=1.3;S.legs-=5*coreK;S.high=Math.max(0,S.high-12);on('hit',o)};
 const rushOn=(k,b)=>{
  if(k==='smash'){if(b.real){S.legs-=7;S.combo=0;on('badsmash',b)}else{S.smash++;S.combo++;addHigh(6);if(S.combo%4===0&&S.burden.length)S.burden.pop();on('smash',b);
    if(S.mode==='wall'){S.wall.hp-=9+st.gut*.05;on('wallhit')}}}
  else if(k==='reach'){if(b.real){S.legs=Math.min(100,S.legs+4);S.breath=100;on('listen',b)}else{if(S.highT>0){on('smash',b);return}S.combo=0;if(S.burden.length<5)S.burden.push(b.t);S.legs-=1.5;on('burden',b)}}
  else on('whiff')};
 const put=(type,x,e)=>S.objs.push(Object.assign({type,x,id:Math.random()},OBS[type]||{},e));
 const arc=(x,n=5)=>{const sp=S.v*28*.62/(n+1);for(let i=0;i<n;i++){const u=(i+1)/(n+1);put('coin',x+(i-(n-1)/2)*sp,{cy:40+Math.sin(u*Math.PI)*78})}};
 const spawn=()=>{const x=S.W+60,D=cfg.diff+S.km/60,r=Math.random(),pxs=Math.max(S.v,6)*28;let len=0;
  const g=()=>pick(D>.35?['cup','cone','puddle','dog','box']:['cup','cone','puddle','cup']);
  if(r<.46){const o=g();put(o,x);if(Math.random()<.65)arc(x)}
  else if(r<.46+D*.3){const a=g(),b=g();len=pxs*1.02;put(a,x);put(b,x+len);arc(x)}
  else if(r<.80&&D>.22){put('pigeon',x);for(let i=0;i<4;i++)put('coin',x-45+i*30,{cy:36})}
  else if(r<.92){for(let i=0;i<5;i++)put('coin',x+i*32,{cy:40})}
  else{put(pick(['water','banana']),x,{cy:pick([45,112])})}
  S.next=len+pxs*rnd(1.25,2.2)*(1.25-D*.35)};
 const fire=e=>{
  if(e.type==='aid'){for(let i=0;i<3;i++)put(i===1?'banana':'water',S.W+200+i*110,{cy:45});S.objs=S.objs.filter(o=>!OBS[o.type]||o.x<S.W);S.next=620;put('table',S.W+300)}
  else if(e.type==='rush'){S.mode='rush';S.rush=mkRush({exc:cfg.exc,n:e.n,spd:e.spd||235,gap:e.gap||.95,real:e.real||.2});S.objs=S.objs.filter(o=>o.x<S.W*.8)}
  else if(e.type==='five'){S.objs=S.objs.filter(o=>o.x<S.W);for(let i=0;i<12;i++)put('coin',S.W+120+i*74,{cy:i%4===3?112:44,hand:1});S.next=1150}
  else if(e.type==='hill')S.hill={to:e.km+e.len,dir:e.dir};
  else if(e.type==='wall'){S.mode='wall';S.objs=[];S.wall={hp:100,phase:'talk',t:0,sh:0};S.rush=null}
  else if(e.type==='gate')S.snap={km:S.km,t:S.t,evI:S.evI,legs:S.legs};
  else if(e.type==='last'){S.mode='last';S.objs=[];S.rush=null;S.hill=null;S.burden=[]}
  on('ev',e)};
 S.press=()=>{if(S.over)return;
  if(S.mode==='last'){S.km+=.0033;on('step');return}
  if(S.mode==='wall'){const w=S.wall;if(w.phase==='throw')S.rush.press(S.hx,rushOn);else if(w.phase==='mash'){w.hp-=1.5+st.leg*.012;w.sh=.12;on('punch')}return}
  if(S.mode==='rush'){S.rush.press(S.hx,rushOn);return}
  S.buf=.14};
 S.wallGo=()=>{S.wall.phase='throw';S.rush=mkRush({exc:cfg.exc,n:1e9,spd:265,gap:.82,real:.13})};
 S.restart=()=>{const n=S.snap||{km:0,t:0,evI:0,legs:100};Object.assign(S,{km:n.km+.001,t:n.t,evI:n.evI,legs:Math.max(n.legs,55),breath:100,v:base,high:60,highT:0,objs:[],mode:'run',burden:[],stun:0,gasp:0,rush:null,wall:null,hill:null,y:0,vy:0,next:500,over:false,retry:S.retry+1});
  // バスに近すぎる所から始まらないよう、少しだけ時間を戻す
  const need=S.km-1.6;if(busAt(S.t)>need)S.t=Math.max(0,12+(need/cfg.km)*(cfg.limit-12))};
 const lag=cfg.limit*.03;const busAt=t=>(t-lag)/(cfg.limit-lag)*cfg.km;
 S.step=dt=>{if(S.over)return;S.time+=dt;S.inv-=dt;S.stun-=dt;S.buf-=dt;S.gasp-=dt;if(S.highT>0){S.highT-=dt;if(S.highT<=0)on('highend')}
  const inWall=S.mode==='wall';
  if(S.mode==='last'){S.km+=.0075*dt;S.t+=.35*dt;S.v=5;S.px+=S.v*28*dt;if(S.km>=cfg.km){S.km=cfg.km;S.over=true;on('goal')}return}
  // 足の残り
  S.legs=clamp(S.legs,0,100);const legK=S.legs<35?.66+.34*S.legs/35:1;
  let hold=S.hold&&S.gasp<=0&&!inWall;
  let tv=(base+(cfg.wind||0)+(hold?push:0))*legK*(1-S.burden.length*.055);
  if(S.hill)tv+=S.hill.dir>0?-1.3:1.4;
  if(S.gasp>0)tv=3.6;if(S.highT>0)tv=base+push+1.6;if(S.stun>0)tv=2.2;if(inWall)tv=0;
  S.v+=(tv-S.v)*Math.min(1,dt*(S.stun>0?9:3.2));
  if(S.highT>0)S.breath=100;
  else if(hold){S.breath-=dt*25*(cfg.brK||1)*(1-st.lung*.0058)*(S.hill&&S.hill.dir>0?1.35:1);if(S.breath<=0){S.breath=0;S.gasp=2.4;on('gasp')}}
  else S.breath=Math.min(100,S.breath+dt*(14+st.lung*.09)*(S.gasp>0?1.6:1));
  const dk=S.v/36*cfg.k*dt;S.km+=dk;S.t+=dt*1.6667*cfg.k*(inWall?.35:1);S.px+=S.v*28*dt;S.top=Math.max(S.top,S.v);
  S.legs-=dk*3.15*(cfg.legK||1)*(1-st.leg*.0052)*(1+heavy*.016)*(hold?1.55:1)*(S.highT>0?.7:1)*(S.hill&&S.hill.dir>0?1.4:1);
  if(S.hill&&S.km>S.hill.to){S.hill=null;on('hillend')}
  // ジャンプ
  if(S.buf>0&&S.y<=0&&S.mode==='run'){S.vy=630-heavy*3;S.y=.1;S.buf=0;on('jump')}
  if(S.y>0||S.vy>0){S.y+=S.vy*dt;S.vy-=1900*dt;if(S.y<=0){S.y=0;S.vy=0;on('land')}}
  // 置き物
  if(S.mode==='run'&&cfg.km-S.km>.3){S.next-=S.v*28*dt;if(S.next<=0)spawn()}
  for(const o of S.objs){o.x-=(S.v*28+(o.mv||0))*dt;const dx=o.x-S.hx;
   if(o.cy!=null){if(Math.abs(dx)<26&&Math.abs(S.y+45-o.cy)<42){o.dead=1;
     if(o.type==='coin'){S.coins++;addHigh(2.2);on('coin',o)}else if(o.type==='water'){S.breath=100;S.gasp=0;S.legs=Math.min(100,S.legs+2);on('water',o)}else{S.legs=Math.min(100,S.legs+5);on('banana',o)}}}
   else if(o.w&&!o.hit){if(Math.abs(dx)<o.w/2+6&&(o.air?S.y>34:S.y<o.h-7)){o.hit=1;if(S.highT>0)on('blow',o);hit(o)}
     else if(dx<-o.w/2-14){o.hit=1;S.combo++;S.maxCombo=Math.max(S.maxCombo,S.combo);addHigh(3.5);on('dodge',o)}}}
  S.objs=S.objs.filter(o=>!o.dead&&o.x>-160);
  if(S.mode==='rush'){S.rush.step(dt,S.hx,S.W,rushOn);if(S.rush.done()){S.mode='run';S.rush=null;S.next=420;on('rushend')}}
  if(inWall){const w=S.wall;w.t+=dt;w.sh-=dt;
   if(w.phase==='throw'){S.rush.step(dt,S.hx,S.W-70,rushOn);if(w.hp<=35){w.phase='mash';S.rush=null;w.hp=35;on('wallmash')}}
   else if(w.phase==='mash'){w.hp=Math.min(35,w.hp+3.2*dt);if(w.hp<=0){S.mode='run';S.wall=null;S.next=600;S.high=0;S.highT=7;S.burden=[];S.breath=100;S.legs=Math.min(100,S.legs+6);on('wallbreak')}}}
  S.maxCombo=Math.max(S.maxCombo,S.combo);
  // 残り195mは、声の途中でも必ず始める
  const la=cfg.ev&&cfg.ev[cfg.ev.length-1];if(la&&la.type==='last'&&S.mode!=='last'&&S.km>=la.km){S.evI=cfg.ev.length;fire(la)}
  while(!S.over&&cfg.ev&&S.evI<cfg.ev.length&&S.km>=cfg.ev[S.evI].km&&S.mode==='run')fire(cfg.ev[S.evI++]);
  S.bus=busAt(S.t);
  if(!cfg.dash&&S.bus>=S.km&&S.km>.5){S.over=true;on('dnf');return}
  if(S.km>=cfg.km){S.km=cfg.km;S.over=true;on('goal')}};
 return S};

const COURSE={
 dash:{km:1.2,k:.25,limit:999,diff:.2,dash:1,name:'弁当買い出しダッシュ'},
 ten:{km:10,k:.72,limit:100,diff:.15,legK:1.2,ent:324,name:'町内会10キロ走',ev:[{km:1,type:'say',id:'t1'},{km:3,type:'aid'},{km:4.2,type:'say',id:'t2'},{km:5,type:'rush',n:6,gap:1.15,spd:215,real:.15},{km:7,type:'hill',len:1,dir:1},{km:8.2,type:'say',id:'t3'}]},
 half:{km:21.0975,k:.95,limit:210,diff:.35,legK:1.05,ent:2860,name:'川ぞいハーフ',ev:[{km:2,type:'say',id:'h1'},{km:5,type:'aid'},{km:6.5,type:'rush',n:8,gap:1,spd:230,real:.22},{km:9,type:'hill',len:1.4,dir:1},{km:10.5,type:'hill',len:1.2,dir:-1},{km:12,type:'aid'},{km:13.5,type:'say',id:'h2'},{km:15,type:'rush',n:10,gap:.95,spd:240,real:.25},{km:18,type:'aid'},{km:19,type:'say',id:'h3'}]},
 full:{km:42.195,k:1,limit:420,diff:.35,ent:12042,name:'第42回 ひとまず市民マラソン',ev:[
  {km:.6,type:'say',id:'f0'},{km:3,type:'say',id:'f3'},{km:5,type:'aid'},{km:6.2,type:'say',id:'f5'},{km:7.2,type:'toilet'},{km:8,type:'hill',len:1.3,dir:1},{km:9.4,type:'hill',len:1.1,dir:-1},
  {km:10,type:'gate',n:10},{km:10.4,type:'aid'},{km:12,type:'phone'},{km:13.2,type:'fridge'},{km:14,type:'rush',n:9,gap:1,spd:235,real:.2},{km:16,type:'aid'},{km:17.5,type:'say',id:'f17'},{km:18.5,type:'five'},{km:19.3,type:'balloon'},
  {km:20,type:'gate',n:20},{km:21.0975,type:'cut',id:'half'},{km:21.6,type:'aid'},{km:22.4,type:'hill',len:1.1,dir:1},{km:23.8,type:'stand'},{km:25,type:'smoke'},{km:26.5,type:'rush',n:11,gap:.92,spd:250,real:.25},{km:27.8,type:'boss'},{km:28.6,type:'aid'},
  {km:29.6,type:'gate',n:30},{km:30,type:'wall'},{km:31.5,type:'say',id:'f31'},{km:32.4,type:'lost'},{km:33,type:'aid'},{km:34.9,type:'gate',n:35},{km:35,type:'bus'},{km:36.3,type:'hill',len:1.6,dir:1},{km:38,type:'aid'},{km:38.4,type:'say',id:'f38'},{km:38.9,type:'rush',n:6,gap:.85,spd:260,real:.12},{km:40.3,type:'lantern'},{km:42,type:'last'}]}
};
if(typeof module!=='undefined')module.exports={mkRace,mkRush,COURSE,EXC,REAL};
