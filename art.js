'use strict';
/* 絵はすべてコードで描く。人物は chara.js */
const INK='#23262e';
const LOOKS={
 // 主人公ハムタはハムスター。だれも、つっこまない
 omo:{ham:1},omoRun:{ham:1,run:1},
 kacho:{skin:'#dfa57c',hair:'bald',hc:'#4a4340',top:'#68707f',bot:'#474e5e',tie:'#16936a',mus:1,hige:1,lid:1,shoe:'#23262e'},
 kachoRun:{skin:'#dfa57c',hair:'bald',hc:'#4a4340',top:'#16936a',bot:'#23262e',mus:1,hige:1,lid:1,bib:'7',shoe:'#16d08a',bare:1},
 shacho:{skin:'#f0bd95',hair:'white',hc:'#f1f1f4',top:'#4b2f5e',bot:'#3b254b',suit:1,tie:'#e0a800',fat:1.15,mus:1,shoe:'#111'},
 tsuru:{skin:'#f4cfb2',hair:'bun',hc:'#dcdde6',top:'#ff6f9c',bot:'#5a3d7a',visor:'#fff',shoe:'#fff',small:.88,bib:'78',fem:1},
 ie:{skin:'#f6d0b2',hair:'bob',hc:'#5a3524',top:'#f2b84b',bot:'#4d6b8a',shoe:'#fff',fem:1},
 doryo:{skin:'#f2c8a4',hair:'short',hc:'#6b4528',top:'#bfe0f5',bot:'#54575f',tie:'#2e5bd7',shoe:'#23262e'},
 a:{skin:'#f5d0b0',hair:'short',hc:'#333',top:'#58a6a6',bot:'#333a4a',bib:'128',shoe:'#fff',bare:1},
 b:{skin:'#d9a27a',hair:'bob',hc:'#2a2220',top:'#e88a3a',bot:'#2a2d36',bib:'305',shoe:'#eee',bare:1,fem:1},
 w1:{skin:'#7a4a30',hair:'short',hc:'#1d1715',top:'#2f9d6a',bot:'#23262e',bib:'1',shoe:'#ffe14d',bare:1},
 w2:{skin:'#f3cdb0',hair:'short',hc:'#c98a3a',top:'#8a5aa0',bot:'#23262e',bib:'2',shoe:'#fff',bare:1},
 w3:{skin:'#c98f63',hair:'bob',hc:'#2a1c18',top:'#e0a800',bot:'#23262e',bib:'3',shoe:'#d8452e',bare:1,fem:1},
 bus:{skin:'#f0c4a0',hair:'cap',hc:'#1c3f94',top:'#1c3f94',bot:'#1c3f94',tie:'#e0a800',shoe:'#111'}
};
const FONT='"Zen Kaku Gothic New","BIZ UDPGothic","Hiragino Kaku Gothic ProN",sans-serif',DISP='"Dela Gothic One","Zen Kaku Gothic New","BIZ UDPGothic",sans-serif';
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const fs=(c,f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s!==null){c.strokeStyle=s||INK;c.lineWidth=w||2.4;c.stroke()}};
const ell=(c,x,y,a,b,f,s,w)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);fs(c,f,s,w)};
const txt=(c,t,x,y,sz,col,o={})=>{c.font=`${o.w||900} ${sz}px ${o.d?DISP:FONT}`;c.textAlign=o.a||'center';c.textBaseline='middle';if(o.st){c.lineWidth=o.sw||5;c.strokeStyle=o.st;c.lineJoin='round';c.strokeText(t,x,y)}c.fillStyle=col||INK;c.fillText(t,x,y)};
const dog=(c,x,y,o={})=>{const s=o.s||1,ph=o.ph||0;c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.lineCap='round';
 const col=o.col||'#4a3a35';for(const[i,lx]of[[0,-11],[1,-7],[2,8],[3,12]]){const a=Math.sin(ph+i*1.8)*6*(o.run?1:0);c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(lx,-10);c.lineTo(lx+a,-1);c.stroke();c.strokeStyle=i%2?'#f3e6d2':col;c.lineWidth=4.6;c.stroke()}
 c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(-18,-21+Math.sin(ph*2)*2,5,1,5.4);c.stroke();c.strokeStyle=col;c.lineWidth=5;c.stroke();
 ell(c,0,-15,17,9,col);ell(c,16,-24,10,9,col);ell(c,21,-21,6,4.6,'#f3e6d2');ell(c,26,-22,2.2,1.8,INK,null);ell(c,17,-26,1.6,1.9,'#fff',null);c.beginPath();c.moveTo(8,-30);c.lineTo(11,-39);c.lineTo(17,-32);c.closePath();fs(c,col);c.strokeStyle='#d8452e';c.lineWidth=3;c.beginPath();c.moveTo(8,-18);c.lineTo(13,-14);c.stroke();c.restore()};
/* 声のふきだし。赤い四角＝言い訳、青い丸＝体の声 */
const voice=(c,b,y,t,hot)=>{c.font='900 16px '+FONT;const w=c.measureText(b.t).width+26,col=b.real?'#1463c8':'#d8452e',wy=Math.sin(t*4+b.lane*2)*4;c.save();c.translate(b.x,y+wy);c.rotate(b.real?0:Math.sin(t*9+b.lane)*.03);
 rr(c,-20,-19,w,38,b.real?19:5);fs(c,b.real?'#e4f1ff':'#fff',hot?INK:col,hot?4:3);if(!b.real){c.beginPath();c.moveTo(-18,-6);c.lineTo(-33,3);c.lineTo(-18,8);fs(c,'#fff',hot?INK:col,3)}txt(c,b.t,-7,1,16,col,{a:'left'});
 if(b.real)txt(c,'体',-18,-21,13,'#fff',{st:'#1463c8',sw:7});c.restore()};
const bus=(c,x,y,s,o={})=>{c.save();c.translate(x,y);c.scale(s,s);rr(c,-150,-96,190,84,12);fs(c,'#f6f3ea',INK,3);c.fillStyle='#e0a800';c.fillRect(-149,-40,188,14);for(let i=0;i<3;i++){rr(c,-140+i*42,-84,34,30,5);fs(c,o.door?'#ffe9a8':'#a9d8ea')}
 if(o.door){rr(c,-8,-84,40,72,4);fs(c,'#fff4c9')}else{rr(c,-8,-84,40,36,6);fs(c,'#a9d8ea');ell(c,8,-68,3,4,INK,null);ell(c,22,-68,3,4,INK,null);c.beginPath();c.arc(15,-60,7,.2,2.9);c.strokeStyle=INK;c.lineWidth=2.5;c.stroke()}
 txt(c,'収容バス',-88,-33,12,INK);for(const w of[-112,6]){ell(c,w,-10,15,15,INK);ell(c,w,-10,6,6,'#b8bcc6',null)}ell(c,38,-30,5,7,'#ffe14d');c.restore()};
const wallArt=(c,x,y,h,w,t)=>{c.save();c.translate(x+(w.sh>0?rnd(-5,5):0),y);const W=150,H=Math.min(330,h),rows=9,bh=H/rows,f=1-w.hp/100;
 c.fillStyle='#8e2f20';c.fillRect(0,-H,W,H);c.save();c.beginPath();c.rect(0,-H,W,H);c.clip();
 for(let r=0;r<rows;r++)for(let k=-1;k<3;k++){const bx=k*62+(r%2?31:0),n=r*4+k+1;if((n*37%100)/100<f*.35)continue;c.fillStyle=['#c4492f','#b8412a','#cf5638'][(n*7)%3];c.fillRect(bx,-H+r*bh,60,bh-3);txt(c,EXC[(n*5+3)%EXC.length].slice(0,5),bx+30,-H+r*bh+bh/2,10,'#ffd9c8',{w:700})}
 c.restore();c.strokeStyle=INK;c.lineWidth=4;c.strokeRect(0,-H,W,H);
 const ey=-H*.62,an=w.hp<=35;for(const e of[45,100]){ell(c,e,ey,17,an?19:14,'#fff',INK,3);ell(c,e-6,ey+Math.sin(t*2)*2,5,6,INK,null);c.lineWidth=6;c.beginPath();const k=e<70?1:-1;c.moveTo(e-18*k,ey-(an?15:27));c.lineTo(e+18*k,ey-(an?27:14));c.stroke()}
 c.beginPath();c.ellipse(72,ey+52,28,an?20:8+Math.abs(Math.sin(t*7))*9,0,0,7);fs(c,'#3a0f0a',INK,3);
 c.beginPath();c.rect(0,-H,W,H);c.clip();c.strokeStyle=INK;c.lineWidth=3;for(let i=0;i<f*9;i++){const a=(i*53)%W,b=-(i*71)%H;c.beginPath();c.moveTo(a,b);c.lineTo(a+18,b+24);c.lineTo(a+6,b+44);c.lineTo(a+24,b+62);c.stroke()}c.restore()};
const hash=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return'rgb('+x.map((v,i)=>v+(y[i]-v)*k|0).join()+')'};
/* 時刻で変わる空。9時スタート、16時半ごろに夕焼け */
const sky=(c,W,G,min)=>{const k=clamp((min-250)/170,0,1),e=clamp(1-min/60,0,1);const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,k>0?mix('#58b4e0','#3f3f7a',k):mix('#58b4e0','#8fc4dc',e));g.addColorStop(1,k>0?mix('#dff3f5','#ff9a56',k):mix('#dff3f5','#ffe3c0',e));c.fillStyle=g;c.fillRect(-20,-20,W+40,G+22);
 ell(c,W*(.2+.6*Math.min(1,min/420)),G*(.3+k*.4),26,26,k>.3?'#ffdf9a':'#fff6cf',null)};
/* 町なみ。0ビル街 1下町 2海ぞい 3なにもない道 */
const town=(c,W,G,px,km,full,pf)=>{const q=pf&&(ZONE[pf.land]||[1,3,1]),z=full?(km>=30&&km<38?3:q?q[km<12?0:km<24?1:2]:km<10?0:km<20?1:km<30?2:0):km<5?1:2;
 const layer=(sp,w,f)=>{const o=px*sp,i0=Math.floor(o/w);for(let i=i0-1;i<=i0+W/w+1;i++)f(i*w-o,i)};
 c.globalAlpha=.45;layer(.08,120,(x,i)=>{const h=60+hash(i)*90;c.fillStyle=z===3?'#8fb08f':'#7f9bb5';if(z>=2){c.beginPath();c.moveTo(x-40,G);c.lineTo(x+60,G-h*.8);c.lineTo(x+170,G);c.fill()}else c.fillRect(x,G-h-40,90,h+40)});c.globalAlpha=1;
 if(pf&&(pf.we==='rain'||pf.we==='snow'))for(let i=0;i<9;i++){const x=((i*97-V.t*7)%(W+240)+W+240)%(W+240)-120,y=G*(.3+hash(i)*.13);el(c,x,y,82,26,pf.we==='rain'?'#8b9bb0':'#e3ebf2');el(c,x+22,y-17,44,24,pf.we==='rain'?'#98a7bb':'#eef4f8')}
 if(pf)landmark(c,W,G,px,pf.land,V.t);
 layer(.3,z===3?260:130,(x,i)=>{const r=hash(i+7),h=(50+r*80)*(pf?.55:1),u=Math.abs(i);if(pf&&z<2&&r>.55)return;
  if(z===0){const q=h+70;c.fillStyle=['#c9d3dc','#e4ddd0','#b7c7cf','#d9c3b4'][u&3];c.fillRect(x,G-q,112,q);c.fillStyle='#6f8798';for(let a=0;a<4;a++)for(let b=0;b<(q-20)/24;b++)c.fillRect(x+10+a*25,G-q+12+b*24,16,12)}
  else if(z===1){c.fillStyle=['#f1e7d4','#e6d2c0','#dfe6e0'][u%3];c.fillRect(x+4,G-h*.8,104,h*.8);c.fillStyle=['#a04a3a','#48637d','#5f6a50'][u*5%3];c.beginPath();c.moveTo(x-4,G-h*.8);c.lineTo(x+56,G-h*.8-32);c.lineTo(x+116,G-h*.8);c.fill();c.fillStyle='#8ba6b5';c.fillRect(x+20,G-h*.6,24,20);c.fillRect(x+64,G-h*.6,24,20)}
  else if(z===2){c.fillStyle='#5f9fc0';c.fillRect(x,G-46,132,46);c.fillStyle='#ffffff88';c.fillRect(x+r*80,G-30,30,2);if(u%3===0){c.fillStyle='#d0563c';c.fillRect(x+30,G-140,8,140);c.fillRect(x+30,G-140,70,7);c.fillRect(x+78,G-140,5,40)}}
  else{c.fillStyle='#93b27a';c.fillRect(x,G-18,262,18);c.fillStyle='#57606a';c.fillRect(x+60,G-130,5,130);c.fillRect(x+44,G-120,37,4);if(u%3===0){rr(c,x+106,G-74,134,30,3);fs(c,'#fff','#57606a',3);txt(c,pf&&km<30?pf.ex.slice(0,8):'この先 なにもなし',x+173,G-58,13,'#3a4048',{w:700});c.fillStyle='#57606a';c.fillRect(x+171,G-44,4,44)}}})};
const crowd=(c,W,G,px,km,full,t)=>{const d=full?(km<3?.95:km<10?.6:km<20?.45:km<30?.3:km<38?.04:km<41?.7:1):.4,o=px*.62,w=34,i0=Math.floor(o/w);for(let i=i0-1;i<i0+W/w+2;i++){if(hash(i+31)>d)continue;const x=i*w-o,j=Math.abs(Math.sin(t*5+i))*5,u=Math.abs(i);rr(c,x-11,G-34-j,22,34+j,7);fs(c,['#d8452e','#1463c8','#e0a800','#58a6a6','#8a5aa0'][u%5],INK,1.8);ell(c,x,G-42-j,9,9,'#f3cfae',INK,1.8);c.fillStyle=['#2b2b30','#6a4a30','#c9c9cf'][u*5%3];c.beginPath();c.arc(x,G-44-j,9,3.1,6.3);c.fill();c.fillStyle=INK;c.fillRect(x-4,G-42-j,2,3);c.fillRect(x+2,G-42-j,2,3);if(u%3===0){c.fillStyle='#fff';c.fillRect(x+9,G-62-j,20,13);ell(c,x+19,G-55.5-j,4,4,'#d8452e',null);c.fillStyle=INK;c.fillRect(x+8,G-62-j,2,26)}}};
