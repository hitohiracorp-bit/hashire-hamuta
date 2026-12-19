'use strict';
/* 週のイベント。一目で笑える絵を見せて、短いせりふで落とす */
const ease=k=>{k=clamp(k,0,1);return 1-(1-k)**3},seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
/* 場面を1拍ずつ進める。w＝話す人、t＝せりふ（文字か関数）、auto＝秒で進む、act＝押して遊ぶ拍 */
let stageHook=null;const stage=async(title,beats,draw,st={})=>{if(stageHook)return stageHook(title,beats,draw,st);await cut(title,P.tour?'四年に一度の世界大会':`第${P.wk}週のできごと`,{ms:800});return new Promise(r=>{let i=-1,bt=0,over=0;
 const end=()=>{if(over)return;over=1;noBar();setUI('');r(st)};
 const go=()=>{if(over)return;if(i+1>=beats.length)return end();i++;bt=0;const b=beats[i],k=$('.talk'),s=$('.skip');noBar();if(b.go)b.go(st);const t=typeof b.t==='function'?b.t(st):b.t;k.style.display=t?'':'none';s.style.display=b.act?'none':'';
  if(t){$('b',k).textContent=NAME[b.w]||'';k.classList.toggle('nar',!b.w);$('p',k).innerHTML=t}if(b.act)bar([Object.assign({id:'a',cls:'main big',keys:['Space','Enter','ArrowRight'],kl:'Space'},b.btn)],()=>b.act(st,bt));SND[b.snd||'tick']()};
 setUI('<button class="skip">とばす ▶▶</button><button class="talk" aria-label="つぎへ"><b></b><p></p><i>▼</i></button>');
 setScene({step(dt){if(over||i<0)return;const b=beats[i];bt+=dt;if(b.step)b.step(st,dt,bt,go);if(b.auto&&bt>b.auto&&b===beats[i])go()},draw(c,W,H,G){draw(c,W,H,G,Math.max(0,Math.min(i,beats.length-1)),bt,st,H>W?2:1.5)}});
 $('.talk').onclick=()=>{if(bt>.25&&!beats[i].act)go()};$('.skip').onclick=()=>{const a=beats.findIndex((b,k)=>b.act&&k>i);if(a<0)return end();i=a-1;go()};go()})};
/* 能力の変化。札が棒へ飛んで、棒がのびる */
const gain=f=>new Promise(r=>{const ks=Object.keys(f),val=k=>P[k],old=ks.map(val);apply(f);keep();
 const pc=(k,v)=>{const[a,b]={wt:[60,90],yani:[0,10]}[k]||[0,100];return clamp((v-a)/(b-a),.02,1)},NM={leg:'脚力',lung:'心肺',core:'体幹',gut:'根性',wt:'体重',tired:'疲れ',yani:'ヤニ'},F=(k,v)=>k==='wt'?v.toFixed(1):v|0,bad=k=>k==='wt'||k==='tired'||k==='yani';
 const d=document.createElement('button');d.className='gain';d.setAttribute('aria-label','つぎへ');d.innerHTML=ks.map((k,i)=>`<span class="gr ${(bad(k)?f[k]<0:f[k]>0)?'up':'dn'}" style="--i:${i}"><em>${NM[k]}</em><span class="gb"><i style="transform:scaleX(${pc(k,old[i])})"></i></span><b>${F(k,old[i])}</b><u>${f[k]>0?'+':'−'}${k==='wt'?Math.abs(f[k]).toFixed(1):Math.round(Math.abs(f[k]))}</u></span>`).join('');
 fxl.appendChild(d);let done=0;const fin=()=>{if(done)return;done=1;d.remove();r()};d.onclick=fin;
 ks.forEach((k,i)=>wait(650+i*260).then(()=>{if(done)return;const e=$$('.gr',d)[i];e.classList.add('go');$('.gb i',e).style.transform=`scaleX(${pc(k,val(k))})`;$('b',e).textContent=F(k,val(k));SND[e.classList.contains('up')?'coin':'bad']()}));wait(1800+ks.length*260).then(fin)});
const rays=(c,W,H,x,y,col,n=40)=>{c.fillStyle=col;const q0=CALM?0:V.t*10|0,r=Math.hypot(W,H);for(let i=0;i<n;i++){const a=i/n*6.283+hash(i+q0)*.06,q=.36+hash(i+q0*3)*.12;c.beginPath();c.moveTo(x+Math.cos(a)*r*q,y+Math.sin(a)*r*q);c.lineTo(x+Math.cos(a-.025)*r*1.2,y+Math.sin(a-.025)*r*1.2);c.lineTo(x+Math.cos(a+.025)*r*1.2,y+Math.sin(a+.025)*r*1.2);c.fill()}};
const hero=(c,x,y,s,o)=>man(c,x,y,LOOKS.omo,Object.assign({s,ph:V.t*2,belly:belly()},o));
const limit=(c,W,k,t,col)=>{const w=Math.min(W-60,300),x=W/2-w/2;rr(c,x,78,w,18,5);fs(c,'#fff',INK,3);c.fillStyle='#c5432d';c.fillRect(x+3,81,(w-6)*clamp(k,0,1),12);txt(c,t,W/2,122,22,col||INK,{st:'#fff',sw:6})};

const donutArt=(c,x,y,r)=>{if(r<2)return;c.save();c.translate(x,y);c.scale(r/66,r/66);c.rotate(V.t*.3);el(c,0,0,68,66,INK);el(c,0,0,64,62,'#e0a05a');c.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=55+Math.sin(a*7)*4;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.fillStyle='#e8447c';c.fill();for(let i=0;i<22;i++){const a=i*2.4,q=32+hash(i)*16;c.save();c.translate(Math.cos(a)*q,Math.sin(a)*q);c.rotate(i);c.fillStyle=['#fff','#ffd93d','#5fd0e0'][i%3];c.fillRect(-5,-1.7,10,3.4);c.restore()}el(c,0,0,21,20,INK);el(c,0,0,18,17,'#ffc0b0');c.restore()};
const shirtArt=(c,x,y,s,k,ph)=>{c.save();c.translate(x,y);c.scale(s,s);const w=q=>Math.sin(ph+q*2.2)*4*q,pants=k>=0&&k%3===1,col=['#ffd02e','#e2402b','#16936a','#2e8fd0','#23262e','#ff7fa8'][Math.abs(k)%6];c.lineJoin='round';c.beginPath();
 if(pants){c.moveTo(-17,0);c.lineTo(17,0);c.lineTo(22+w(1),32);c.lineTo(3+w(1),34);c.lineTo(w(.5),15);c.lineTo(-3+w(1),34);c.lineTo(-22+w(1),32)}else{c.moveTo(-15,0);c.quadraticCurveTo(0,8,15,0);c.lineTo(30+w(.4),13);c.lineTo(22+w(.5),23);c.lineTo(16+w(.5),17);c.lineTo(17+w(1),50);c.lineTo(-17+w(1),50);c.lineTo(-16+w(.5),17);c.lineTo(-22+w(.5),23);c.lineTo(-30+w(.4),13)}
 c.closePath();fs(c,k<0?'#fff':col,INK,2.6);if(k<0){c.beginPath();c.moveTo(-6,3);c.lineTo(0,11);c.lineTo(6,3);c.moveTo(0,11);c.lineTo(w(1),48);c.strokeStyle='#8a93a3';c.lineWidth=2;c.stroke()}else if(!pants)txt(c,'42',w(.5),30,15,'#fff',{st:INK,sw:3});for(const q of[-11,11]){rr(c,q-2,-7,4,12,1);fs(c,'#e9cf9a',INK,1.4)}c.restore()};

const EVS=[
 {id:'shoes',run:async()=>{await stage('魔法の靴',[
   {auto:1.2,snd:'lighter'},
   {w:'omo',t:'「見ろ。<b>厚底</b>だ。3万2千円」',snd:'high'},
   {w:'omo',t:'「走りが変わるぞ。たぶん、人生も」',snd:'jump'},
   {w:'doryo',t:'「で、走ったの？」',snd:'bell'},
   {w:'omo',t:'「……今日は、靴のほうを慣らす日だ」',snd:'bad'}],(c,W,H,G,i,t,st,s)=>{
   if(i<2){const k=i?ease(t/.3):0,x=W/2+(i?0:Math.sin(V.t*60)*4*t),b=s*.95;c.fillStyle=i?'#ffd93d':'#1c2036';c.fillRect(0,0,W,H);if(i)rays(c,W,H,W/2,G-70*b,'#fff3b8',26);
    if(i)for(const q of[-26,16]){c.save();c.translate(W/2+q*b,G-(46+k*60)*b+q*.25*b+Math.sin(V.t*3)*6);c.rotate(-.18);c.scale(b*1.2,b*1.2);rr(c,-19,0,40,17,6);fs(c,'#fff',INK,2.6);c.fillStyle='#ffb02e';c.fillRect(-17,5,36,3);c.beginPath();c.moveTo(-18,1);c.lineTo(-16,-17);c.lineTo(-3,-16);c.quadraticCurveTo(6,-5,21,-2);c.lineTo(21,1);c.closePath();fs(c,'#ff5a36',INK,2.6);c.restore()}
    c.fillStyle=i?'#fff8d8':'#ffd93d';c.fillRect(x-46*b,G-52*b,92*b,i?20*b:4*b);rr(c,x-50*b,G-48*b,100*b,50*b,5);fs(c,'#d8452e',INK,3);txt(c,'アツゾコ',x,G-23*b,17*b,'#fff',{d:1});if(k<1){c.save();c.translate(x-k*130*b,G-52*b-k*190*b);c.rotate(-k*1.4);rr(c,-55*b,-12*b,110*b,16*b,4);fs(c,'#b93524',INK,3);c.restore()}return}
   ROOMS.office(c,W,H,G);const h=Math.min(G*.5,G-125*s)*(i===2?ease(t/1.4):i===3?1:1-ease(t/.6)),x=W*.32,y=G+22;for(const q of[-5,13]){rr(c,x+(q-11)*s,y-h-2,25*s,h+6,5);fs(c,'#fff',INK,2.6);c.fillStyle='#ffb02e';for(let j=12;j<h;j+=18)c.fillRect(x+(q-9)*s,y-j,21*s,4)}
   hero(c,x,y-h+(i===4&&t<.6?Math.sin(t*50)*4:0),s,{face:i===4?'sad':i===3?'wow':'happy'});man(c,W*.74,y,LOOKS.doryo,{s,dir:-1,ph:V.t*2,face:i===2?'wow':'n'})});await gain({leg:3})}},

 {id:'kenshin',run:async()=>{const g=belly()<.8,y2=P.yani>2,rows=[['身長',g?'腰が、見えた':'前回と同じ','よし',1],['体重',P.wt.toFixed(1)+'kg',g?'よし':'要観察',g],['肺活量',y2?'むせた':'ふつう',y2?'一服した？':'よし',!y2],['間食','種','ほおに残留',0],['肝臓','黙秘','それはそれ',0]];
  await stage('健康診断の結果',[
   {auto:3.1,step(st,dt,t){const n=Math.floor((t-.1)/.5);if(n>(st.n||0)&&n<=5){st.n=n;SND.stamp();shake=6}}},
   {w:'omo',t:g?'「『再検査』が、『まあ、よし』になってる！」':'「『大きく息を吸って』で、むせただけだ」',snd:g?'fan':'bad',go(st){st.n=6;shake=12}}],(c,W,H,G,i,t,st,s)=>{ROOMS.office(c,W,H,G);const tall=H>W,w=Math.min(W-36,400),h=Math.min(G*.62,330),x=tall?W/2-w/2:W*.62-w/2,y=tall?70:24,n=st.n||0,q=h/7.4;c.save();rr(c,x+6,y+7,w,h,4);c.fillStyle='#00000033';c.fill();rr(c,x,y,w,h,4);fs(c,'#fff',INK,3);txt(c,'健康診断 結果',x+16,y+q*.75,20,INK,{a:'left'});txt(c,'腰野 ハムタ 様',x+w-14,y+q*.78,14,'#555b66',{a:'right',w:700});
   rows.forEach((r,k)=>{const yy=y+q*(1.95+k);c.fillStyle='#d9dce1';c.fillRect(x+14,yy+q*.48,w-28,1.5);txt(c,r[0],x+18,yy,16,INK,{a:'left'});txt(c,r[1],x+w*.25,yy,15,'#3d434e',{a:'left',w:700});if(n>k){const z=k===n-1&&i===0?1+(1-ease((t-.1-(k+1)*.5)/.15))*1.4:1,col=r[3]?'#1257ad':'#c8371f';c.save();c.translate(x+w-64,yy);c.rotate(-.08);c.scale(z,z);rr(c,-52,-14,104,28,4);c.strokeStyle=col;c.lineWidth=3;c.stroke();txt(c,r[2],0,1,15,col);c.restore()}});
   if(n>5){const z=1+(1-ease(t/.2))*2;c.save();c.translate(x+w/2,y+h*.98);c.rotate(-.1);c.scale(z,z);rr(c,-98,-27,196,54,7);fs(c,'#fff','#c8371f',6);txt(c,g?'まあ、よし':'再検査',0,2,30,'#c8371f',{d:1});c.restore()}c.restore();
   hero(c,tall?W*.5:W*.16,G+24,tall?1.2:1.4,{face:i?g?'happy':'sad':n>3?'gasp':'n',sweat:g?0:n})});await gain({gut:4})}},

 {id:'donut',run:async()=>{const st=await stage('魅惑のお誘い',[
   {w:'doryo',t:'「ドーナツ、余ってるよ」',snd:'high'},
   {act(st){st.x-=.052;SND.step();shake=2},btn:{label:'踏んばる！',sub:'連打（押さなければ、食べる）'},go(st){st.x=.3;st.tm=5},step(st,dt,t,go){st.tm-=dt;st.x=Math.max(.2,st.x+dt*(.17-P.gut*.0004));if(st.x>.62){st.eat=1;go()}else if(st.tm<=0){st.eat=0;go()}}},
   {w:'omo',t:st=>st.eat===0?'「おれの目には、回し車に見える」':'「外側だけにしておく」（全部、ほおの中）',go(st){st.eat===0?SND.fan():SND.bad()}}],(c,W,H,G,i,t,st,s)=>{const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#ff8fb0');g.addColorStop(1,'#ffd9a0');c.fillStyle=g;c.fillRect(0,0,W,G);c.fillStyle='#7c4b7a';c.fillRect(0,G,W,H);const big=Math.min(W*.3,G*.3),dx=W*.8,win=i===2&&st.eat===0,r=i===0?big*ease(t*1.5):win?big*(1-ease(t*1.4)):i===2?0:big+Math.sin(V.t*5)*4,dy=G-big*.9;
   if(i<2){c.globalAlpha=.6;rays(c,W,H,dx,dy,'#fff',34);c.globalAlpha=1}donutArt(c,dx,dy,r);if(i===1)for(let k=0;k<9;k++){const q=(V.t*1.6+k/9)%1;ln(c,3,'#ffffffc0',W*q*.72,G-190+k*20,W*q*.72+36,G-188+k*18)}
   hero(c,W*(i===0?.3:i===1?st.x:win?.3:.5),G+22,s,{pose:i===1?'brace':'stand',me:i===2&&!win?4*ease(t):0,face:i===0?'wow':i===1?'gasp':win?'hard':'happy',sweat:i===1?5:0,ph:V.t*(i===1?9:2)});if(i===1)limit(c,W,st.tm/5,'目を、合わせるな……！')},{x:.3});
  await gain(st.eat===0?{gut:6}:{tired:-15,wt:1.2})}},

 {id:'tsuru',run:async()=>{await stage('河川敷の風',[...['「息、<b>吐く</b>のを忘れてるわよ〜」','「腕は、<b>うしろ</b>に引くの〜」','「78年やってると、わかるの〜」'].map((t,k)=>({w:'tsuru',t,snd:'smash',go(){shake=5+k*3}})),{w:'omo',t:'「……いま、3回、抜かされた」',snd:'gasp'}],(c,W,H,G,i,t,st,s)=>{const px=V.t*70;sky(c,W,G,30);town(c,W,G-30,px,12,1);c.fillStyle='#7cb07a';c.fillRect(0,G-34,W,40);c.fillStyle='#d8c7a0';c.fillRect(0,G,W,H);c.fillStyle='#c4b084';for(let x=-(px*2%80);x<W;x+=80)c.fillRect(x,G+50,40,4);
   const e=Math.exp(-t*(2+i)),x=-90+(W*.8+90)*(1-e);hero(c,W*.36,G+20,s,{pose:'run',ph:V.t*7,face:i===3?'x':'gasp',sweat:5});
   if(i<3){for(let k=5;k>0;k--){c.globalAlpha=Math.min(.5,e*2)*(1-k/6);man(c,x-k*46*Math.min(1,e*3),G+34,LOOKS.tsuru,{s,pose:'run',ph:V.t*26-k,face:'happy'})}c.globalAlpha=1;man(c,x,G+34,LOOKS.tsuru,{s,pose:'run',ph:V.t*26,face:'happy'});if(e>.06)for(let k=0;k<12;k++)ln(c,3,'#ffffffcc',x-120-hash(k)*200,G-170+k*17,x-40-hash(k+4)*60,G-170+k*17);txt(c,(i+1)+'回目',84,100,36,'#fff',{st:INK,sw:7,d:1})}});await gain({lung:4})}},

 {id:'kacho',run:async()=>{await stage('課長の足もと',[
   {w:'kacho',t:'「腰野がマラソンねえ。バスの席、予約しとくか？」'},
   {t:'ズボンのすそから、<b>本気のランニングシューズ</b>。',snd:'boom',go(){shake=14}},
   {w:'kacho',t:'「……み、見たか？」',snd:'gasp'},
   {w:'omo',t:'「いえ。なにも」'}],(c,W,H,G,i,t,st,s)=>{const k=i===1?ease(t/.28):i===2?1-ease(t/.3):0,kx=W*.72,z=1+k*2.2,fy=G*.55;c.save();c.translate(W/2,fy);c.scale(z,z);c.translate(-(W/2+(kx-W/2)*k),-(fy+(G+10-fy)*k));ROOMS.office(c,W,H,G);hero(c,W*.27,G+22,s,{face:i===0?'sad':i===3?'n':'wow'});man(c,kx,G+22,LOOKS.kacho,{s,dir:-1,ph:V.t*2,face:i>1?'gasp':'n',sweat:i>1?4:0,shoe:i?'#16d08a':'#23262e'});if(i)for(const q of[-12,4])ln(c,2.6,'#fff',kx+(q-3)*s,G+22+s,kx+(q+7)*s,G+22+s);c.restore();
   if(i===1&&k>.8){rays(c,W,H,W/2,fy,INK,46);if(t>.25){const p=1+(1-ease((t-.25)/.2))*2;c.save();c.translate(W*.32,G*.2);c.rotate(-.14);c.scale(p,p);txt(c,'ドン！',0,0,Math.min(84,W*.2),'#fff',{d:1,st:'#c5432d',sw:16});c.restore()}}});await gain({gut:5})}},

 {id:'ie',run:async()=>{await stage('ベランダの旗',[
   {w:'ie',t:'「洗濯物、最近ぜんぶ<b>運動着</b>なんだけど」',snd:'smash'},
   {w:'omo',t:'「……すまん」',snd:'bad'},
   {w:'ie',t:'「ほめてるの」',snd:'clap'}],(c,W,H,G,i,t,st,s)=>{const k=i===2?ease(t/1.2):0,g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,mix('#58b4e0','#f2805a',k));g.addColorStop(1,mix('#dff3f5','#ffd98a',k));c.fillStyle=g;c.fillRect(0,0,W,G);el(c,W*.5,G*(.2+k*.42),44,44,k?'#fff0b8':'#fff6cf');for(let j=0;j<W/70+1;j++){const h=30+hash(j+3)*60;c.fillStyle=mix('#a9c6d6','#b8705f',k);c.fillRect(j*70,G-h,62,h)}
   const tall=H>W,rows=tall?3:2,gp=G*.19;for(let a=0;a<rows;a++){const y=(tall?76:30)+a*gp,n=Math.max(4,Math.round(W/92));ln(c,3,INK,-5,y-4,W+5,y-4);for(let b=0;b<n;b++)shirtArt(c,(b+.5)*W/n,y,Math.min(1.35,gp/70),a===rows-1&&b===n-1?-1:a*4+b*5,V.t*4+b+a)}
   c.fillStyle='#c8ccd6';c.fillRect(0,G,W,H-G);c.strokeStyle='#e6e8ee';c.lineWidth=5;c.beginPath();c.moveTo(0,G-34);c.lineTo(W,G-34);for(let x=8;x<W;x+=26){c.moveTo(x,G-34);c.lineTo(x,G)}c.stroke();man(c,W*.3,G+26,LOOKS.ie,{s:s*.88,ph:V.t*2,face:i===2?'happy':'n'});hero(c,W*.7,G+26,s*.88,{dir:-1,face:['wow','sad','happy'][i]})});await gain({tired:-12,gut:3})}},

 {id:'sauna',run:async()=>{const st=await stage('駅前の誘惑',[
   {w:'kacho',t:'「<b>ゴルフ＋焼肉</b>のコースができたぞ。ほおに詰めて帰っていいぞ」',snd:'fan'},
   {act(st){st.d+=.05;SND.step()},btn:{label:'逃げる！',sub:'連打（止まると、焼肉）'},go(st){st.d=.34;st.tm=5},step(st,dt,t,go){st.tm-=dt;st.px=(st.px||0)+dt*420;st.d=Math.min(.6,st.d-dt*(.2-P.lung*.0005));if(st.d<.1){st.eat=1;go()}else if(st.tm<=0){st.eat=0;go()}}},
   {w:'omo',t:st=>st.eat===0?'「ほおぶくろが、空でよかった……！」':'「カルビは、足の筋肉になる」（ならない）',go(st){st.eat===0?SND.fan():SND.bad()}}],(c,W,H,G,i,t,st,s)=>{const px=st.px||0;sky(c,W,G,i?170:60);town(c,W,G-30,px,0,1);c.fillStyle='#8d949c';c.fillRect(0,G-30,W,30);c.fillStyle='#5b6069';c.fillRect(0,G-4,W,H);c.fillStyle='#fff';for(let x=-(px%90);x<W;x+=90)c.fillRect(x,G+58,46,6);
   const win=i===2&&st.eat===0,run=i===1,D=i===0?-1:1,kx=W*(i===0?.72:run?.2:win?.2-t*.5:.28),y=G+22,hx=W*(i===0?.26:run?.26+st.d:win?.56:.72),K=s*.95;
   if(kx>-160){c.save();c.translate(kx-D*26*K,y-36*K);c.rotate(-D*.3+(run?Math.sin(V.t*16)*.08:0));for(const q of[-6,1,8]){ln(c,4,INK,q*K,-28*K,q*K*1.3,-62*K);el(c,q*K*1.3+3,-64*K,6*K,4*K,INK)}rr(c,-11*K,-30*K,24*K,58*K,7);fs(c,'#2e5bd7',INK,3);c.restore();
    man(c,kx,y,LOOKS.kacho,{s:K,dir:D,pose:run?'run':'stand',ph:V.t*(run?15:2),face:'happy',sweat:run?4:0});const mx=kx+D*40*K,my=y-38*K+(run?Math.sin(V.t*15)*5:0);ln(c,5,INK,kx+D*17*K,y-28*K,mx,my);rr(c,mx-19*K,my-5*K,38*K,9*K,3);fs(c,'#6d7480',INK,2.4);for(const q of[-11,0,11]){el(c,mx+q*K,my-9*K,7*K,4.6*K,INK);el(c,mx+q*K,my-9*K,5.4*K,3.2*K,'#c8503f');ln(c,1.6,'#ffd9c8',mx+(q-3)*K,my-9*K,mx+(q+3)*K,my-10*K)}for(let k=0;k<3;k++){const q=(V.t*.8+k/3)%1;c.globalAlpha=.6*(1-q);el(c,mx+(k-1)*12*K,my-16*K-q*40,5+q*9,4+q*7,'#fff');c.globalAlpha=1}}
   hero(c,hx,y,s,{pose:run?'run':'stand',ph:V.t*(run?17:2),me:i===2&&!win?4*ease(t):0,face:i===0?'wow':run?'gasp':win?'x':'happy',sweat:run||win?5:0});if(run)limit(c,W,st.tm/5,'焼肉が、来る','#c5432d')},{d:.34});
  await gain(st.eat===0?{lung:4,gut:2,tired:4}:{tired:-12,wt:1})}}];
const event=async()=>{const L=EVS.filter(e=>!P.ev.includes(e.id));if(!L.length)return;const e=pick(L);P.ev.push(e.id);SND.bgm('work');await e.run()};
