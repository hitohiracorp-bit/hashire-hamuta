'use strict';
/* 音はすべて WebAudio で合成（オリジナル曲） */
const SND=(()=>{let ac,out,nb,cur='',step=0,next=0,mute=false,inten=1;try{mute=localStorage.getItem('marathon_mute')==='1'}catch(e){}
 const init=()=>{if(ac){if(ac.state==='suspended')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=mute?0:.42;const l=ac.createDynamicsCompressor();l.threshold.value=-12;out.connect(l).connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(tick,50)};
 const hz=m=>440*2**((m-69)/12);
 const tone=(f,t,d,ty,v,f2,lp)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);let n=o;if(lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=lp;o.connect(q);n=q}n.connect(g).connect(out);o.start(t);o.stop(t+d+.02)};
 const noise=(t,d,v,f,q=1)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.5);s.stop(t+d)};
 /* 曲：chは小節ごとの和音（根音, 長短）、melは8分音符の並び（.は休み、-はのばす） */
 const T={
  title:{bpm:112,ch:[[48,1],[45,0],[41,1],[43,1]],mel:'67 . 67 69 67 . 64 .|60 . 64 . 69 - - .|65 . 65 67 69 . 65 .|67 - 71 - 74 - - .',ty:'square',sw:.16,d:1},
  work:{bpm:96,ch:[[45,0],[50,0],[43,1],[48,1]],mel:'. 64 . 64 69 . 67 .|. 65 . 65 69 . . .|. 62 . 62 67 . 65 .|64 . 60 . . . . .',ty:'triangle',sw:.3,d:.6},
  mini:{bpm:138,ch:[[45,0],[45,0],[41,1],[43,1]],mel:'69 . 69 72 . 69 . 67|69 . 69 72 . 76 . .|65 . 69 . 72 . 69 .|67 . 71 . 74 . 71 .',ty:'square',sw:0,d:1},
  race:{bpm:156,ch:[[48,1],[43,1],[45,0],[41,1],[48,1],[43,1],[41,1],[43,1]],mel:'72 - . 67 72 - 74 -|71 - - . 67 - . .|72 - . 69 72 - 76 -|74 - 72 - 69 - . .|67 - . 72 76 - 74 -|74 - 71 - 67 - 71 -|72 - 69 - 65 - 69 -|71 - 72 - 74 - - .',ty:'square',sw:0,d:1.1},
  wall:{bpm:148,ch:[[40,0],[40,0],[41,1],[39,0]],mel:'64 . 64 . 67 . 64 .|70 - 69 - 67 - 64 .|65 . 65 . 69 . 65 .|66 - 67 - 66 - 63 .',ty:'sawtooth',sw:0,d:1.3},
  last:{bpm:164,ch:[[41,1],[43,1],[45,0],[48,1],[41,1],[43,1],[48,1],[48,1]],mel:'77 - - 76 74 - 72 -|74 - - 72 71 - 67 -|72 - - 71 72 - 76 -|79 - - - 76 - 72 -|77 - - 76 74 - 72 -|74 - 76 - 79 - 83 -|84 - - - - - - -|. . 79 - 81 - 83 -',ty:'square',sw:0,d:1.3},
  end:{bpm:84,ch:[[48,1],[45,0],[41,1],[43,1]],mel:'76 - - 74 72 - - -|72 - 74 - 76 - - -|77 - - 76 74 - 72 -|74 - - - - - . .',ty:'triangle',sw:0,d:.4}};
 for(const k in T)T[k].m=T[k].mel.split('|').map(b=>b.trim().split(/\s+/));
 const tick=()=>{if(!cur||mute||document.hidden)return;const c=T[cur],e=30/c.bpm;if(next<ac.currentTime-.3)next=ac.currentTime+.05;
  while(next<ac.currentTime+.16){const i=step%8,b=(step>>3)%c.ch.length,[r,maj]=c.ch[b],t=next+(i&1?c.sw*e:0),m=c.m[b][i],v=c.d;
   if(m!=='.'&&m!=='-'){let l=1;while(i+l<8&&c.m[b][i+l]==='-')l++;tone(hz(+m),t,e*l*.95,c.ty,.075,0,2600);if(inten>1)tone(hz(+m+12),t,e*l*.8,'triangle',.05)}
   if(i%2===0||cur==='race'||cur==='last'||cur==='wall')tone(hz(r-(i===6?5:0)),t,e*.8,'triangle',.2);
   if(i%4===2||(i===7&&v>1)){for(const q of[0,maj?4:3,7])tone(hz(r+12+q),t,e*.7,'triangle',.05)}
   if(i%4===0||(v>1&&i===5&&b%2))tone(120,t,.16,'sine',.42*v,42);if(i%4===2)noise(t,.12,.2*v,1900,.7);if(v>.5)noise(t,.03,.07*v,8000);
   next+=e;step++}};
 const S={init,bgm:(n,k=1)=>{inten=k;if(n===cur)return;cur=n;step=0;if(ac)next=ac.currentTime+.06},toggle:()=>{mute=!mute;try{localStorage.setItem('marathon_mute',mute?'1':'0')}catch(e){}if(out)out.gain.value=mute?0:.42;return mute},muted:()=>mute};
 const F={tap:t=>tone(620,t,.05,'square',.1,760),jump:t=>tone(330,t,.14,'square',.12,760),land:t=>noise(t,.05,.14,300),coin:t=>{tone(1180,t,.05,'square',.07);tone(1580,t+.05,.1,'square',.07)},water:t=>{for(let i=0;i<3;i++)tone(500+i*180,t+i*.05,.08,'sine',.2,900+i*200)},hit:t=>{noise(t,.2,.5,500,.6);tone(190,t,.25,'sawtooth',.2,60)},smash:t=>{noise(t,.09,.4,1500,.6);tone(260,t,.1,'square',.2,90)},bad:t=>{tone(220,t,.16,'sawtooth',.16,180);tone(165,t+.14,.26,'sawtooth',.16,120)},ok:t=>{tone(660,t,.08,'square',.12);tone(990,t+.08,.16,'square',.12)},high:t=>{[60,64,67,72,76,79,84].forEach((m,i)=>tone(hz(m),t+i*.045,.25,'square',.12))},stamp:t=>{tone(95,t,.3,'sine',.9,38);noise(t,.12,.5,700,.5)},gun:t=>{noise(t,.35,.9,1300,.4);tone(140,t,.2,'sine',.7,45)},gasp:t=>{noise(t,.28,.24,1100,1.5);noise(t+.35,.3,.2,700,1.5)},boom:t=>{noise(t,1,.9,260,.4);tone(80,t,.9,'sine',.9,26);noise(t+.1,.6,.4,1800,.4)},bell:t=>{for(const k of[1,2.76,5.4])tone(880*k,t,1.2/k,'sine',.16/k)},step:t=>noise(t,.04,.22,420),lighter:t=>{noise(t,.04,.4,5200,2);noise(t+.14,.04,.4,5200,2);noise(t+.3,.7,.1,900,.5)},can:t=>{noise(t,.05,.6,3800,1);noise(t+.06,.5,.18,5200,.6)},fan:t=>{[67,67,67,72].forEach((m,i)=>{const d=[0,.13,.26,.4][i];for(const k of[0,4,7])tone(hz(m+k),t+d,i===3?.8:.12,'square',.09)})},clap:t=>{for(let i=0;i<28;i++)noise(t+Math.random()*1.5,.03,.14,1400+Math.random()*1400,1)},tick:t=>tone(1400,t,.03,'square',.08)};
 for(const k in F)S[k]=()=>{if(ac&&!mute)try{F[k](ac.currentTime+.005)}catch(e){}};
 return S})();
