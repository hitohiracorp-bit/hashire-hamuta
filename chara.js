'use strict';
/* 人物。man(c,x,y,見た目,o) x,y＝足もと。o: s大きさ ph位相 pose dir belly face lean rot d hip hold cig sweat me(ほおぶくろの言い訳) roll */
const ang=o=>{const pose=(!o.pose||o.pose==='stand')&&(o.hold||o.cig)?'smoke':o.pose||'stand',ph=o.ph||0,A={run:.95,walk:.42}[pose];let up=0,lean=o.lean||0,legs,arms,sq=0;
 if(A){const r=pose==='run';up=Math.abs(Math.sin(ph))*(r?6:2);legs=[0,Math.PI].map(k=>{const a=ph+k;return[Math.sin(a)*A,(r?.25:.1)+(r?1.2:.55)*Math.max(0,Math.cos(a))]});arms=[0,Math.PI].map(k=>{const a=ph+k+Math.PI;return[Math.sin(a)*A*.95,r?1.5:.5]});lean+=r?.12:.04}
 else if(pose==='squat'){const d=o.d==null?.7:o.d;sq=d;legs=[[1.15*d,2.0*d],[1.0*d,1.9*d]];arms=[[1.4,.1],[1.3,.1]];lean+=.12*d}
 else if(pose==='smoke'){legs=[[.1,.02],[-.1,.02]];arms=[[o.hold?.6:.75,o.hold?.75:1.9],[-.15,.2]]}
 else if(pose==='jump'){up=3;legs=[[1.1,1.2],[-.5,.7]];arms=[[-1.9,.4],[1.6,.8]]}
 else if(pose==='sit'){legs=[[1.45,1.4],[1.35,1.42]];arms=[[.9,.7],[.8,.8]]}
 else if(pose==='tip'){up=4;legs=[[.04,.02],[-.04,.02]];arms=[[2.75,.2],[.2,.2]]}
 else if(pose==='fold'){legs=[[.12,.02],[-.12,.02]];arms=[[.5,1.9],[.3,2]]}
 else if(pose==='pray'){legs=[[.1,.02],[-.1,.02]];arms=[[1.05,1.25],[1.35,1.1]]}
 else if(pose==='cheer'){legs=[[.14,.05],[-.14,.05]];const w=Math.sin(ph)*.25;arms=[[2.6+w,.2],[-2.6+w,-.2]]}
 else if(pose==='brace'){legs=[[.75,.1],[-.15,.3]];arms=[[-.9,-.4],[-1.2,-.3]];lean-=.28}
 else{const w=Math.sin(ph)*.05;legs=[[.07,.02],[-.07,.02]];arms=[[.16+w,.14],[-.16+w,.14]]}
 return{up,lean,legs,arms,sq}};
/* 輪郭は外側だけ。全部の線を先に、色を後に塗る */
const grp=(c,ol,ink)=>{const q=[];const tr=i=>{c.beginPath();if(i.pts){const[a,b,d]=i.pts;c.moveTo(a[0],a[1]);if(d){if(i.sharp){c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1])}else c.quadraticCurveTo(b[0],b[1],d[0],d[1])}else c.lineTo(b[0],b[1])}else i.path()};
 return{p(path,fill,after){q.push({path,fill,after})},l(pts,w,col,sharp){q.push({pts,w,col,sharp})},done(){c.lineJoin=c.lineCap='round';if(ol)for(const i of q){tr(i);c.strokeStyle=ink;c.lineWidth=(i.pts?i.w:0)+ol*2;c.stroke()}
  for(const i of q){tr(i);if(i.pts){c.strokeStyle=i.col;c.lineWidth=i.w;c.stroke()}else{c.fillStyle=i.fill;c.fill();if(i.after){c.save();c.clip();i.after();c.restore()}}}}}};
const el=(c,x,y,a,b,f,r)=>{c.beginPath();c.ellipse(x,y,a,b,r||0,0,7);c.fillStyle=f;c.fill()};
const ln=(c,w,col,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
const two=(x,y,[t,k],a,b)=>{const ex=x+Math.sin(t)*a,ey=y+Math.cos(t)*a;return[[x,y],[ex,ey],[ex+Math.sin(t+k)*b,ey+Math.cos(t+k)*b]]};
const low=(x,y,[t,k],a,b)=>two(x,y,[t,-k],a,b);
/* 持ち物と煙 */
const prop=(c,h,o)=>{if(o.hold==='beer'){c.save();c.translate(h[0]+4,h[1]-5);c.beginPath();c.roundRect(-6,-9,12,17,2);c.fillStyle='#f2b21e';c.fill();c.fillStyle='#c98707';c.fillRect(-6,-9,4,17);el(c,0,-10,8,4.5,'#fff');c.restore()}};
const smokeAt=(c,x,y)=>{ln(c,3.4,'#fff',x,y,x+11,y+1);el(c,x+12,y+1,2.2,2.2,'#ff5a1f');for(let k=0;k<3;k++){const q=(performance.now()/1400+k/3)%1;c.globalAlpha=.5*(1-q);el(c,x+14+Math.sin(q*7+k)*5,y-4-q*34,3+q*6,3+q*5,'#fff');c.globalAlpha=1}};
const drops=(c,o,x,y)=>{if(!o.sweat)return;for(let i=0;i<o.sweat;i++){const q=((o.ph||0)*.12+i*.37)%1;c.globalAlpha=1-q;el(c,x-q*22,y+i*5-q*8,2.2,3.6,'#3fa9e0',1);c.globalAlpha=1}};

/* 主人公ハムタ。体がほぼ球のハムスター。きたえる（belly が減る）と、ひきしまる。言い訳（me）はほおぶくろにたまり、転ぶと（roll）転がる */
const HAM='#272545';
const drawHam=(c,x,y,L,o)=>{const s=(o.s||1)*1.1,g=ang(o),b=o.belly==null?.9:o.belly,f=o.face||'n',run=L.run,ph=o.ph||0,q=clamp((1.05-b)/.8,0,1),sit=o.pose==='sit';
 c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.rotate(o.rot||0);if(o.roll){c.translate(0,-42);c.rotate(o.roll);c.translate(0,42)}
 const leg=13+q*3,hip=sit?(o.hip||-24)-3:-leg-g.up+g.sq*6,tilt=a=>{c.translate(0,hip);c.rotate(a);c.translate(0,-hip)};
 const w=39-q*10,cy=hip-32,tp=cy-36-q*3,side=w*.72,me=Math.min(4,o.me||0);
 const arm=(G,i)=>{const p=two(i?-side-1:side-2,hip-17,g.arms[i],9+q*2,8+q*2);G.l(p,9,i?'#7480bd':'#8f9ad6');G.p(()=>c.ellipse(p[2][0],p[2][1],5,4.8,0,0,7),'#ffc9c0');return p[2]};
 tilt(g.lean);const bk=grp(c,2.3,HAM);arm(bk,1);bk.p(()=>c.ellipse(-w+1,hip-7,4.5,4.5,0,0,7),'#fff6ea');bk.done();tilt(-g.lean);
 const lg=grp(c,2.3,HAM);for(const i of[1,0]){const p=low(i?-11:11,hip-1,g.legs[i],leg*.5,leg*.52);lg.l(p,11,i?'#7480bd':'#8f9ad6');const u=p[2];lg.p(()=>c.ellipse(u[0]+4,u[1]+1,10,5.5,-(g.legs[i][0]-g.legs[i][1])*.5,0,7),run?'#fff':'#ffc9c0',()=>{if(run){c.fillStyle='#ff4d4d';c.fillRect(u[0]-12,u[1]+2,40,9)}})}lg.done();
 tilt(g.lean);const bd=grp(c,2.5,HAM);for(const e of[-21+q*3,23-q*3])bd.p(()=>c.ellipse(e,tp+8,7.5,8,0,0,7),'#5f6aa8',()=>el(c,e+1,tp+10,4,4.6,'#ffb3b0'));
 bd.p(()=>{const h=hip+5;c.moveTo(0,tp);c.bezierCurveTo(w*.72,tp-1,w*.9,cy-14,w,cy+4);c.bezierCurveTo(w*1.12,cy+24,w*.6,h,0,h);c.bezierCurveTo(-w*.6,h,-w*1.12,cy+24,-w,cy+4);c.bezierCurveTo(-w*.9,cy-14,-w*.72,tp-1,0,tp)},'#9aa6e0',()=>{el(c,-w,cy+4,w*.6,46,'#6672b544');el(c,-5,cy+10,17-q*3,13,'#fff6ea');el(c,25-q*4,cy+10,16,13,'#fff6ea');el(c,9,cy+27,w*.62,16,'#fff6ea');c.beginPath();c.moveTo(-3,tp-4);c.quadraticCurveTo(6,cy-22,10,cy-10);c.quadraticCurveTo(14,cy-22,18,tp-4);c.fillStyle='#5f6aa8';c.fill()});bd.done();
 const ex=[-6+q*2,25-q*4],ey=cy-5,r=4.8,wide=f==='gasp'||f==='wow';
 if(run){const v=Math.sin(ph*2)*4,x0=-w*.79,y0=cy-18;for(const[lw,col]of[[9.5,HAM],[5.5,'#ff4d4d']]){ln(c,lw,col,x0,y0,x0-17,y0-5+v);ln(c,lw,col,x0,y0,x0-14,y0+9+v);c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(0,y0-13,w*.82,y0);c.strokeStyle=col;c.lineWidth=lw;c.stroke()}}
 if(me){const k=6+me*2.6;for(const[px,d]of[[-9-me*2.2,1],[27-q*3+me*1.8,.9]]){el(c,px,cy+12,(k+3)*d+2,k*d+2,HAM);el(c,px,cy+12,(k+3)*d,k*d,'#fff6ea')}}
 c.strokeStyle=HAM;for(const e of ex){c.lineWidth=3.2;
  if(f==='fire'){c.fillStyle='#ff5a1f';c.beginPath();c.moveTo(e-7,ey+2);c.quadraticCurveTo(e-6,ey-11,e-1,ey-20-Math.random()*6);c.quadraticCurveTo(e+7,ey-9,e+7,ey+2);c.fill();el(c,e,ey+1,5.5,5.5,'#ffd93d');el(c,e,ey+1,2.6,3,HAM)}
  else if(f==='x'){ln(c,3.2,HAM,e-r,ey-3.4,e+r,ey+3.4);ln(c,3.2,HAM,e+r,ey-3.4,e-r,ey+3.4)}
  else if(f==='happy'){c.beginPath();c.arc(e,ey+2,r,3.4,6);c.stroke()}else if(f==='zzz'){c.beginPath();c.arc(e,ey-2,r,.3,2.8);c.stroke()}
  else{const k=wide?1.25:1;el(c,e,ey,r*k,r*1.15*k,HAM);el(c,e+1.7,ey-2.2,1.8,1.8,'#fff')}}
 if(f==='hard'||f==='fire'||f==='sad'||wide){const d=f==='hard'||f==='fire'?3:-3,[a,z]=ex;ln(c,3.6,HAM,a-5,ey-9.5-d,a+6,ey-9.5+d);ln(c,3.6,HAM,z-6,ey-9.5+d,z+5,ey-9.5-d)}
 el(c,-17+q*4-me*2,cy+6,5.4,3.8,'#ff9aa0');el(c,w-5+me*2,cy+6,3.6,3.6,'#ff9aa0');el(c,10,cy,3.6,2.5,'#ff6f78');
 const my=cy+5;if(wide||f==='x')el(c,10,my+4,4,5.2,'#a32638');else{c.strokeStyle=HAM;c.lineWidth=2.6;c.beginPath();if(f==='sad'){c.moveTo(5,my+4);c.quadraticCurveTo(10,my,15,my+4)}else{const d=f==='happy'||f==='fire'?5:3;c.moveTo(3,my);c.quadraticCurveTo(7,my+d,10,my);c.quadraticCurveTo(13,my+d,17,my)}c.stroke();if(f!=='sad'){rr(c,6,my+2,8,8,1.5);fs(c,'#fff',HAM,1.7);ln(c,1.4,HAM,10,my+2,10,my+10)}}
 if(run){rr(c,-9,cy+18,24,15,3);fs(c,'#fff',HAM,1.8);txt(c,'42',3,cy+26,11.5,'#ff4d4d')}else{const sw=o.pose==='run'?-13+Math.sin(ph*2)*4:0,ty=cy+17;c.beginPath();c.moveTo(4,ty);c.lineTo(12,ty);c.lineTo(10.4,ty+4);c.lineTo(13+sw,ty+15);c.lineTo(8+sw,ty+20);c.lineTo(3+sw,ty+15);c.lineTo(5.6,ty+4);c.closePath();fs(c,'#ff4d4d',HAM,2)}
 if(o.cig)smokeAt(c,15,my+1);drops(c,o,-w*.85,cy-16);const fr=grp(c,2.3,HAM),hd=arm(fr,0);fr.done();prop(c,[hd[0],hd[1]+3],o);c.restore()};
/* 体形の名前。完走証に出す */
const shape=b=>b>.95?'まんまる':b>.7?'ころころ':b>.42?'ひきしまり中':'流線形';

/* まわりの人間 */
const drawMan=(c,x,y,L,o)=>{const s=(o.s||1)*1.02*(L.small||1),g=ang(o),run=L.bare,b=o.belly==null?L.fat||.15:o.belly,f=o.face||'n',ink='#2b2320';
 const top=L.top,pant=L.bot,sk=L.skin;
 c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.rotate(o.rot||0);const hip=o.pose==='sit'?(o.hip||-24)-4:-25-g.up+g.sq*10;
 const tilt=a=>{c.translate(0,hip);c.rotate(a);c.translate(0,-hip)};
 const arm=(G,i)=>{const p=two(i?-14:11,hip-25,g.arms[i],13,12);G.l([p[0],p[1],p[2]],8.5,sk);G.l([p[0],[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2],p[1]],12,top);G.p(()=>c.ellipse(p[2][0],p[2][1],5.6,5.4,0,0,7),sk);return p[2]};
 tilt(g.lean);const bk=grp(c,2.2,ink);arm(bk,1);bk.done();tilt(-g.lean);
 const lg=grp(c,2.2,ink);for(const i of[1,0]){const p=low(i?-7:8,hip-2,g.legs[i],12,12);lg.l(p,run?8:12,run?sk:pant);if(run)lg.l([p[0],p[1]].map((q,k)=>k?[p[0][0]+(q[0]-p[0][0])*.8,p[0][1]+(q[1]-p[0][1])*.8]:q),15,pant);const q=p[2];lg.p(()=>c.ellipse(q[0]+4,q[1]+1,10,5,-(g.legs[i][0]-g.legs[i][1])*.5,0,7),o.shoe||L.shoe)}lg.done();tilt(g.lean);
 const sh=hip-35,B=b*13,bd=grp(c,2.4,ink);
 bd.p(()=>{c.moveTo(-13,sh);c.quadraticCurveTo(0,sh-5,13,sh);c.bezierCurveTo(19+B*.5,sh+10,19+B,sh+26,14+B*.6,hip+5);c.lineTo(-15,hip+5);c.bezierCurveTo(-21,sh+24,-19,sh+8,-13,sh)},top,()=>{c.fillStyle=pant;c.beginPath();c.moveTo(-30,hip-4);c.quadraticCurveTo(0,hip+1,40,hip-4+b*3);c.lineTo(40,hip+9);c.lineTo(-30,hip+9);c.fill();c.fillStyle='#1b254020';c.beginPath();c.moveTo(-30,sh-9);c.quadraticCurveTo(-6,sh+20,-8,hip+9);c.lineTo(-30,hip+9);c.fill()});bd.done();
 if(L.suit){c.beginPath();c.moveTo(0,sh-2);c.lineTo(8+B*.4,sh+24);c.lineTo(15,sh+1);c.fillStyle='#fff';c.fill()}
 if(L.bib){c.beginPath();c.roundRect(-3+B*.3,sh+10,22,14,2);c.fillStyle='#fff';c.fill();txt(c,L.bib,8+B*.3,sh+17.5,10,'#d8452e')}
 else if(L.tie){const sw=o.pose==='run'?-20:0;c.beginPath();c.moveTo(5,sh);c.lineTo(12,sh);c.lineTo(12+B*.35+sw,sh+20+(sw?-9:0));c.lineTo(8+B*.35+sw,sh+25+(sw?-9:0));c.lineTo(4+B*.3+sw,sh+20+(sw?-9:0));c.closePath();c.fillStyle=L.tie;c.fill();c.strokeStyle=ink;c.lineWidth=1.5;c.stroke()}
 // 大きな頭
 const hy=sh-20;c.save();c.translate(3,hy);c.rotate(Math.sin((o.ph||0)*2)*(o.pose==='run'?.05:.01));const hd=grp(c,2.4,ink);
 if(L.hair==='bun')hd.p(()=>c.ellipse(-20,-21,10,10,0,0,7),L.hc);if(L.hair==='bob')hd.p(()=>{c.moveTo(-20,-14);c.bezierCurveTo(-35,-4,-33,16,-28,23);c.quadraticCurveTo(-10,29,0,20);c.lineTo(4,-16)},L.hc);
 hd.p(()=>{c.moveTo(-23,-6);c.bezierCurveTo(-23,-30,24,-30,24,-6);c.bezierCurveTo(25,4,30,12,23,19);c.bezierCurveTo(14,27,-14,26,-20,17);c.bezierCurveTo(-25,10,-23,2,-23,-6)},sk,()=>{if(L.hige){c.fillStyle='#6b7d8c30';c.beginPath();c.moveTo(-8,8);c.quadraticCurveTo(8,14,32,7);c.lineTo(32,30);c.lineTo(-22,30);c.fill()}c.fillStyle='#8a3a1c1c';c.beginPath();c.ellipse(-24,8,12,26,0,0,7);c.fill()});
 if(L.hair==='short')hd.p(()=>{c.moveTo(-24,5);c.bezierCurveTo(-31,-38,26,-39,26,-9);c.bezierCurveTo(16,-11,7,-15,3,-19);c.bezierCurveTo(-1,-10,-9,-8,-14,-7);c.lineTo(-14,5)},L.hc);
 else if(L.hair==='bald')hd.p(()=>{c.moveTo(-23,8);c.bezierCurveTo(-30,-4,-26,-16,-19,-17);c.lineTo(-13,-5);c.lineTo(-14,8)},L.hc);
 else if(L.hair==='white')hd.p(()=>{c.moveTo(-23,8);c.bezierCurveTo(-36,-2,-30,-31,-12,-31);c.bezierCurveTo(6,-40,27,-27,25,-11);c.bezierCurveTo(12,-16,-4,-16,-13,-6);c.lineTo(-14,8)},L.hc);
 else if(L.hair==='bun')hd.p(()=>{c.moveTo(-24,4);c.bezierCurveTo(-31,-34,24,-38,25,-12);c.bezierCurveTo(10,-18,-8,-16,-14,4)},L.hc);
 else if(L.hair==='bob')hd.p(()=>{c.moveTo(-25,12);c.bezierCurveTo(-35,-38,28,-40,27,-8);c.bezierCurveTo(16,-10,4,-12,-4,-15);c.bezierCurveTo(-8,-6,-10,2,-11,14)},L.hc);
 else if(L.hair==='cap')hd.p(()=>{c.moveTo(-24,-5);c.bezierCurveTo(-29,-35,24,-37,25,-11);c.lineTo(37,-7);c.lineTo(25,-5);c.quadraticCurveTo(0,-13,-24,-5)},L.hc);
 hd.done();if(L.visor){const v=grp(c,2.2,ink);v.p(()=>{c.moveTo(-24,-13);c.quadraticCurveTo(0,-23,24,-15);c.lineTo(38,-9);c.lineTo(24,-7);c.quadraticCurveTo(0,-14,-24,-6)},L.visor);v.done()}if(L.hair==='bald'){c.strokeStyle='#ffffffb0';c.lineWidth=4;c.beginPath();c.arc(2,0,17,-1.5,-.8);c.stroke()}
 el(c,-14,4,4.6,6,sk);c.strokeStyle='#a55f3d';c.lineWidth=2;c.beginPath();c.arc(-14,4,4.6,1.4,5);c.stroke();
 const wide=f==='gasp'||f==='wow',ol=L.hige||L.lid;for(const e of[4,20]){if(f==='zzz'){c.beginPath();c.arc(e,-3,4.4,.3,2.8);c.strokeStyle=ink;c.lineWidth=2.8;c.stroke()}else if(f==='x'){ln(c,2.8,ink,e-4,-5,e+4,1);ln(c,2.8,ink,e+4,-5,e-4,1)}else if(f==='happy'){c.beginPath();c.arc(e,0,4.4,3.4,6);c.strokeStyle=ink;c.lineWidth=2.8;c.stroke()}else if(!ol&&!wide){el(c,e,-1,2.9,3.9,ink);el(c,e+1,-2.4,1.1,1.1,'#fff');if(L.fem)ln(c,2,ink,e-2.6,-2.6,e-5.4,-3.4)}else{el(c,e,-1,5.2,wide?6.6:4.6,'#fff');el(c,e+1.4,-.2,2.3,2.6,ink);if(!wide){c.fillStyle='#c98a63';c.beginPath();c.ellipse(e,-1.2,5.6,5,0,3.14,6.28);c.fill();ln(c,2.2,ink,e-5.4,-1.2,e+5.4,-1.2)}}}
 const bw=f==='hard'?2.6:f==='sad'||wide?-2.6:0,bl=ol||L.mus?4:L.fem?2.2:3,by=L.hair==='cap'||L.visor?-7.5:-10,up=L.fem&&!bw?-.8:bw;ln(c,bl,ink,-1,by-up,8,by+up);ln(c,bl,ink,16,by+up,24,by-up);
 const nz=ol||L.mus?1:L.fem?.5:.72;el(c,15.5,6,6.2*nz,5*nz,'#e08f6c');el(c,17,4.4,2*nz,1.3*nz,'#ffffff90');if(L.fem){el(c,-3,10,4.6,2.8,'#f2938780');el(c,24,9,3.4,2.6,'#f2938780')}if(L.mus){c.beginPath();c.moveTo(4,13);c.quadraticCurveTo(15,7,27,13);c.quadraticCurveTo(15,17,4,13);c.fillStyle=L.hc;c.fill()}
 const my=L.mus?18:15;if(wide||f==='x')el(c,14,my+2,5.5,5,'#7c2430');else{c.strokeStyle=ink;c.lineWidth=2.4;c.beginPath();if(f==='happy'){c.arc(14,my-3,7,.4,2.7)}else{c.moveTo(8,my+(f==='sad'?2:0));c.quadraticCurveTo(14,my+(f==='sad'?-3:1),20,my+(f==='sad'?2:0))}c.stroke()}
 if(o.cig)smokeAt(c,19,my+1);drops(c,o,-24,-20);c.restore();
 const fr=grp(c,2.2,ink),h=arm(fr,0);fr.done();prop(c,h,o);c.restore()};
const man=(c,x,y,L,o={})=>(L.ham?drawHam:drawMan)(c,x,y,L,o);
