'use strict';
/* 走る画面。計算は rcore.js、ここは見た目と見せ場 */
const SAY={
 t1:['同僚','「え、ほんとに走ってる。賭け、負けたかも」'],t2:['鶴田ツル子（78）','「お先に〜」'],t3:['腰野 ハムタ','「10キロって、遠いな……単位がちがうのかな……」'],
 h1:['腰野 ハムタ','「ネクタイを頭に巻いたら、急にやれる気がしてきた」'],h2:['鶴田ツル子（78）','「あら、あなたまだ上りなの？」（折り返してきた）'],h3:['腰野 ハムタ','「これの、2回ぶん……？」'],
 f0:['沿道','みんな速い。つられると、あとで泣く。'],f3:['腰野 ハムタ','「ビルの窓に、走るおじさんが映ってる。……おれか」'],f5:['鶴田ツル子（78）','「今年もよろしくね〜」ものすごい速さで抜かれた'],
 f17:['木田課長','「腰野！？　……見なかったことにしろ」（毎年こっそり出ていた）'],f31:['','音が消えた。沿道に、だれもいない。'],f38:['おはぎ（犬）','「ワン！！」　家の人と、ここまで来ていた']};
/* 冷蔵庫の着ぐるみ。何県に行っても、いる */
const fridge=(c,x,y,ph)=>{const b=Math.abs(Math.sin(ph))*5;for(const k of[0,1]){const a=Math.sin(ph+k*3.14)*15;ln(c,12,INK,x-9+k*18,y-34,x-9+k*18+a,y-4);ln(c,7,'#ffd9b0',x-9+k*18,y-34,x-9+k*18+a,y-6);ell(c,x-5+k*18+a,y-2,11,6,'#1463c8')}
 for(const k of[-1,1]){const a=Math.sin(ph+k)*12;ln(c,11,INK,x+k*31,y-72-b,x+k*46,y-58-b+a);ln(c,6,'#ffd9b0',x+k*31,y-72-b,x+k*46,y-58-b+a)}
 rr(c,x-33,y-138-b,66,108,8);fs(c,'#eef3f6');c.fillStyle='#cfd9e0';c.fillRect(x+22,y-134-b,8,100);c.fillStyle=INK;c.fillRect(x-32,y-88-b,64,3);c.fillRect(x-26,y-80-b,5,26);c.fillRect(x-26,y-108-b,5,14);ell(c,x+2,y-114-b,16,14,'#ffd9b0');ell(c,x-3,y-116-b,2,2.6,INK,null);ell(c,x+8,y-116-b,2,2.6,INK,null);ln(c,2,INK,x-2,y-107-b,x+7,y-107-b);rr(c,x-12,y-72-b,32,22,2);fs(c,'#fff',INK,2);txt(c,'冷',x+4,y-61-b,15,'#1463c8')};
const RUNNER=['a','b','doryo'];
const runRace=async(id,o)=>{const cfg=o.cfg||COURSE[id],full=cfg.km>42,dash=!!cfg.dash,pf=cfg.pref,rk=cfg.rank,ent=cfg.ent||0,pos=()=>rk?place(rk,S.km,S.t):fieldPos(ent,cfg.km,S.km,S.t);let rkT=-1,rk0=0,rkW=0,met=0,frT=0,five=0,fiveN=0;const FR=8.6;
 const lw=P?{leg:P.leg,lung:P.lung,core:P.core,gut:P.gut,wt:P.wt,yani:P.yani,tired:P.tired}:{leg:40,lung:40,core:40,gut:40,wt:74,yani:3,tired:10};
 let pause=true,fin,pace=0,pack=[],face='n',faceT=0,ghost=null,flash=0,voiceY=0;const done=new Promise(r=>fin=r);
 const setF=(f,t)=>{face=f;faceT=t};
 const on=(k,b)=>{const hx=S.hx,G=V.G;
  if(k==='coin'){SND.coin();if(b.hand){fiveN++;pop('パチン！',b.x,G-b.cy-16,'#d8452e',18,{l:.6})}else pop('+',b.x,G-b.cy-10,'#d8452e',15,{l:.5})}
  else if(k==='jump')SND.jump();else if(k==='land'){SND.land()}
  else if(k==='water'){SND.water();pop('水！ 息が全快',hx+40,G-120,'#1463c8',19);setF('happy',.7)}
  else if(k==='banana'){SND.water();pop('バナナ！ 足+5',hx+40,G-120,'#9a7400',19);setF('happy',.7)}
  else if(k==='hit'){SND.hit();shake=12;setF('x',.9);pop(pick({dog:['犬にはかなわない'],puddle:['くつが水没'],cup:['紙コップで転ぶ42歳'],pigeon:['鳩と目が合った'],cone:['コーン！'],box:['弁慶の泣きどころ']}[b.type]),hx+50,G-130,'#d8452e',18)}
  else if(k==='blow'){SND.smash();burst(b.x,G-30,CONF,12);b.dead=1}
  else if(k==='dodge'){if(S.combo%5===0&&S.combo)pop(S.combo+'連続！',hx+30,G-140,'#1463c8',20,{d:1})}
  else if(k==='smash'){SND.smash();shake=4;burst(b.x,voiceY,['#d8452e','#fff','#ffe14d'],12);pop(pick(['うるさい！','知らん！','まだ走る！','それは昨日も聞いた','だから何だ！']),b.x+20,voiceY-24,'#d8452e',20);setF('hard',.5);if(P)P.smash=(P.smash||0)+1}
  else if(k==='badsmash'){SND.bad();pop('足が…「聞いてって言ったのに」',b.x,voiceY-24,'#1463c8',17);setF('sad',1)}
  else if(k==='listen'){SND.ok();pop('少しゆるめた。足+4',hx+60,voiceY-30,'#1463c8',18)}
  else if(k==='burden'){SND.bad();shake=5;pop('重くなった',hx+40,G-130,'#5c6670',18);setF('sad',.9)}
  else if(k==='whiff')SND.tap();
  else if(k==='gasp'){SND.gasp();pop(lw.yani>2?'ゼェ…ゼェ…（たばこ）':'ゼェ…ゼェ…',hx+50,G-130,'#1463c8',20);setF('gasp',2.4)}
  else if(k==='high'){SND.high();shake=8;flash=1;SND.bgm(dash?'mini':full?'race':'race',2);pop('ランナーズハイ！！',V.W/2,G-210,'#d8452e',30,{d:1,l:1.6,sz:30});if(P)P.highs=(P.highs||0)+1}
  else if(k==='highend')SND.bgm(dash?'mini':'race',1);
  else if(k==='wallhit'){pop('バキッ',V.W-90,G-200,'#fff',26,{st:INK,d:1})}
  else if(k==='punch'){SND.smash();shake=7;burst(S.wx||V.W-120,G-rnd(40,200),['#c4492f','#ffd9c8','#fff'],6)}
  else if(k==='wallmash'){SND.stamp();buttons();telop('腰野 ハムタ','「言い訳は、もう全部、聞いた！！」',2500)}
  else if(k==='wallbreak'){SND.boom();shake=26;flash=1;for(let i=0;i<60;i++)PARTS.push({x:S.wx+rnd(0,150),y:G-rnd(0,320),vx:rnd(-260,320),vy:rnd(-420,-60),g:900,t:0,l:rnd(.8,1.6),col:pick(['#c4492f','#b8412a','#f0d6c4']),sz:rnd(14,32)});hold(async()=>{await cut('30キロの壁、突破','壁は言い訳でできていた。',{cls:'red',ms:1700,snd:'fan'})});SND.bgm('race',2);buttons();const up=rk?0:rkW-fieldPos(ent,cfg.km,30.3,S.t*30.3/S.km);if(rk)telop('実況','強豪たちが、壁の前で止まっている！　ハムスターだけが、通った！',3000);else if(up>0)telop('壁の前',`言い訳を聞いている${nf(up)}人を、抜いた。`,3000)}
  else if(k==='rushend'){buttons();telop('','静かになった。',1500)}
  else if(k==='step'){SND.step()}
  else if(k==='ev')event(b);
  else if(k==='goal')goal();
  else if(k==='dnf')dnf()};
 const S=mkRace(cfg,lw,on);window.RS=S;S.busOn=!dash;
 const hold=async f=>{pause=true;$$('.telop').forEach(e=>e.remove());S.hold=false;await f();pause=false};
 const buttons=()=>{const w=S.mode==='wall'&&S.wall&&S.wall.phase==='mash',l=S.mode==='last',r=S.mode==='rush'||S.mode==='wall';
  if(l||w)bar([{id:'j',label:l?'一歩！':'ぶつかる！',sub:'連打',cls:'main big',keys:['Space','ArrowRight','ArrowUp'],kl:'Space'}],()=>S.press());
  else bar([{id:'j',label:r?'言い返す':'ジャンプ',sub:r?'青い声は聞く':'',cls:r?'red':'sub',keys:['Space','ArrowUp'],kl:'Space'},{id:'h',label:'ペースUP',sub:'押すほど息が減る',cls:'main',keys:['ArrowRight','KeyD'],kl:'→'}],i=>{if(i==='j')S.press();else S.hold=true},i=>{if(i==='h')S.hold=false})};
 const event=async e=>{
  if(e.type==='say'){telop(...(e.msg||SAY[e.id]));if(e.id==='f31')SND.bgm('work',1);if(/f5|t2|h2/.test(e.id))ghost={look:'tsuru',x:-60,v:150};if(e.id==='f17')ghost={look:'kachoRun',x:-60,v:70}}
  else if(e.type==='aid')telop('給水所','「がんばってー！」　水は息、バナナは足',2200);
  else if(e.type==='hill')telop('',e.dir>0?'上り坂。ペースUPは息をたくさん使う。':'下り坂。休みながら進める。',2200);
  else if(e.type==='rush'){SND.bad();buttons();telop('頭の中の声','赤い言い訳は言い返す。青い体の声は、聞く。',2600)}
  else if(e.type==='gate'){SND.bell();pop(`第${{10:1,20:2,30:3,35:4}[e.n]}関門 通過　${nf(pos())}位`,V.W/2,V.G-200,'#1463c8',22,{d:1,l:1.8})}
  else if(e.type==='cut')hold(()=>cut('やっと、半分。','（まだ、半分。）',{ms:1700,snd:'bell'}));
  else if(e.type==='lost')telop('場内放送',pick(['「頭にネクタイを巻いた方、落とし物です」　12人が、頭をさわった。','「車の移動をお願いします。42.195キロ先です」','「迷子のお知らせです。……42歳の、会社員です」','「ただいま先頭がゴールしました」　ハムタの先は、まだ長い。']),3600);
  else if(e.type==='five'){five=1;fiveN=0;telop('沿道','ハイタッチの列だ！　高い手は、ジャンプで。',2400)}
  else if(e.type==='toilet')hold(async()=>{const q=Math.max(8,ent/160|0),w=2+ent/9000;SND.bell();const r=await ask({tag:`仮設トイレ　ただいま ${q}人待ち`,title:'「……いま、行きたい」',html:`<p class="how">参加者 ${nf(ent)}人。<br>トイレは、8つ。</p>`,opts:[{t:'ならぶ',s:`${Math.round(w)}分かかる／足 +12`,cls:'main'},{t:'がまんする',s:'気分は上がるが、息が減る'},{t:'「お先にどうぞ」を待つ',s:'待つのは、得意だ'}]});
   if(r===0){S.t+=w;S.legs=Math.min(100,S.legs+12);S.breath=100;telop('腰野 ハムタ',pick(['「列で、前の人と名刺交換をしてしまった」','「すっきりした。1キロ、軽くなった気がする」']))}
   else if(r===1){S.high=Math.min(99,S.high+45);S.breath=35;telop('腰野 ハムタ','「考えるな。水の音を、考えるな」　次は、給水所である。')}
   else if(Math.random()<.5){S.legs=Math.min(100,S.legs+12);telop('先頭の人','「その顔は、もう限界の顔だ。お先にどうぞ」　顔で、勝った。')}
   else{S.t+=1;S.burden.push('トイレが先');telop('先頭の人','「どうぞ、って言うと思いました？」　1分、見つめ合った。')}});
  else if(e.type==='balloon')hold(async()=>{const q=Math.max(30,ent/90|0);ghost={look:'balloon',x:V.W*.8,v:0};await wait(1300);const r=await ask({tag:'「5時間」の風船をつけた人',title:`うしろに、${q}人いる`,html:'<p class="how">目標タイムで走ってくれる、案内役の人。<br>みんな、風船だけを見ている。</p>',opts:[{t:'集団にまぎれる',s:'風よけになる。足 +8',cls:'main'},{t:'風船の前に出る',s:'ハイがたまる'},{t:'風船を持たせてもらう',s:'一度、やってみたかった'}]});ghost=null;
   if(r===0){S.legs=Math.min(100,S.legs+8);S.breath=100;telop('腰野 ハムタ','「満員電車と同じだ。立っているだけで、進む」')}
   else if(r===1){S.high=Math.min(99,S.high+50);telop('うしろの'+q+'人','「速い！　あのハムスターについて行け！」　まちがえられた。')}
   else{S.high=99;S.t+=1.5;telop('風船の人','「助かります、トイレに行きたくて」　そのまま、帰ってこなかった。')}});
  else if(e.type==='boss')hold(async()=>{rkT=-1;hud();const n=pos(),b=ent-n+1,pc=Math.max(1,Math.ceil(n/ent*100));SND.bell();const r=await ask({tag:'沿道　社長',title:'「いま、何位だ！」',html:`<p class="how">いま <b>${nf(n)}位</b>／${nf(ent)}人</p>`,opts:[{t:`「${nf(n)}位です」`,s:'正直に言う',cls:'main'},{t:`「うしろに、${nf(ent-n)}人います」`,s:'言い方を工夫する'},{t:'「1位は、もう帰りました」',s:'話をそらす'}]});
   if(r===0){S.high=Math.min(99,S.high+50);telop('社長',n<=100?'「2けたじゃないか！　きみ、本当に腰野くんか！？」':pick(['「すごい！　うちの売上より多い！！」','「よし！　来期の目標は、その半分だ！」','「ケタが多いほど、えらいんだな！？」']),3600)}
   else if(r===1){S.legs=Math.min(100,S.legs+8);telop('社長',b<200?'「……その'+nf(b-1)+'人に、抜かれるなよ」':'「'+nf(b-1)+'人の上に立つ男か！！　部長にしよう！！」（しない）',3600)}
   else{S.breath=100;S.high=Math.min(99,S.high+25);telop('社長','「なに、早退か！　けしからん！！」',3600)}});
  else if(e.type==='fridge')hold(async()=>{met=1;ghost={look:'fridge',x:-50,v:V.W*.7,to:V.W*.66};SND.gasp();await wait(1400);const r=await ask({tag:id==='wld'?'家電代表':'となりのランナー',title:'冷蔵庫に、抜かれた。',html:`<p class="how">${id==='wld'?'四年に一度の世界大会にも、出ていた。':'重さ12キロの着ぐるみ。息ひとつ、乱れていない。'}</p>`,opts:[{t:'ついていく',s:'ハイがたまる',cls:'main'},{t:'「開けてもいいですか」',s:'中身が気になる'},{t:'見なかったことにする',s:'息が整う'}]});ghost={look:'fridge',x:V.W*.66,v:120};
   if(r===0){S.high=Math.min(99,S.high+50);telop('冷蔵庫','「ブーン……」　話しかけるなという音だ。')}
   else if(r===1){S.high=99;S.t+=.5;if(P)P.beer++;telop('冷蔵庫','「ゴールのあとに、どうぞ」　缶ビールを1本くれた。それは、それ。',3800)}
   else{S.breath=100;telop('腰野 ハムタ','「家電には、家電の道がある」')}});
  else if(e.type==='phone')hold(async()=>{SND.bell();const r=await ask({tag:'12km　着信　取引先・大河原様',title:'「腰野さん、今どこ？」',opts:[{t:'「走ってます」',s:'正直は軽い'},{t:'「会議中です、ハァハァ」',s:'うそは重い'}]});if(r===0){S.high=Math.min(99,S.high+45);telop('取引先','「……契約、増やしとくよ」　気分が上がった')}else{S.burden.push('会議中です');S.breath=30;telop('取引先','「すごい会議だね」　息が切れた')}});
  else if(e.type==='stand')hold(async()=>{await cut('魅惑の私設エイド',pf?`${pf.f1}・${pf.f2}`:'カレー・ラーメン・こたつ',{ms:1300});const g=await refuse(cfg.food||[['「カレー、大盛あるよ」',['大盛で','走りながら断る']],['「こたつ、空いてるよ」',['5分だけ入る','入ったら終わる']],['「冷えたコーラと漫画」',['何巻まで？','ゴールで読む']],['「足湯でーす」',['つかる','つからない']]],3,3.6,{yes:['ふり切った！','目をつぶって通過！'],no:['10分とけた。','「うまい……うまい……」']});S.t+=(1-g)*24;S.high=Math.min(99,S.high+g*70);telop('腰野 ハムタ',g>.9?'「誘惑には、勝つ男だ」':'「……今のはカウントしない」');if(rk)telop('実況','ハムスターが、弁当に目もくれません！')});
  else if(e.type==='smoke')hold(async()=>{const r=await ask({tag:'25km　コース脇の喫煙所',title:'「それはそれ」',html:'<p class="how">カレーもこたつも断った男が、<br>喫煙所の前で止まった。</p>',opts:[{t:'一服する',s:'足 +16／6分かかる／息が上がりやすくなる',cls:'sub'},{t:'ゴールまで取っておく',s:'ゴール後の一服のために、気力が満タン',cls:'main'}]});if(r===0){SND.lighter();S.t+=6;S.legs=Math.min(100,S.legs+16);S.breath=40;S.smoked=1;S.leak=1;telop('腰野 ハムタ','「ふぅー……。よし、健康のために走るか」')}else{S.high=99;S.kept=1;telop('腰野 ハムタ','「ゴールの一服が、いちばんうまい」')}});
  else if(e.type==='wall'){S.hold=false;rkW=rk?0:fieldPos(ent,cfg.km,30.1,S.t*30.1/S.km);buttons();hold(async()=>{SND.bgm('wall');await cut('30キロの壁','「ほんとうに、壁だった。」',{cls:'red',ms:1700,snd:'boom'});await ask({tag:'30km',title:'壁「もう、やめておけ」',html:'<p class="how">壁が<b class="r">言い訳</b>を投げてくる。<br>近くまで引きつけて<b>言い返す</b>と、壁にひびが入る。</p>',opts:[{t:'どいてもらう'}]});S.wallGo();buttons()})}
  else if(e.type==='bus')hold(async()=>{S.busScene=1;SND.bgm('work');await cut('収容バス、横づけ','冷房・毛布・おにぎり付き',{ms:1500});const g=await refuse(BUSQ,6,3.3,{cls:'busq',yes:['「走ります」','「まだ走れます」','目をそらした。'],no:['片足、乗った。','毛布のやわらかさを知った。']});S.busScene=0;S.t+=(1-g)*12;S.legs-=(1-g)*12;S.high=99*g;if(P)P.busWin=g;SND.bgm('race',2);await cut(g>.8?'「乗りません。」':'「……降ります。」',g>.8?'バスの人は、少し笑った。':'一度、座ってしまった。',{ms:1500})});
  else if(e.type==='lantern')hold(()=>lantern());
  else if(e.type==='last'){SND.bgm('last',2);buttons();hold(()=>cut('ラスト195メートル',met?'となりに、あの冷蔵庫がいる。':'42キロは、もう走った。',{cls:'red',ms:1700,snd:'gun'}))}};
 const goal=async()=>{noBar();pause=true;SND.fan();SND.clap();shake=12;if(met)telop(frT<FR?'腰野 ハムタ':'冷蔵庫',frT<FR?'「冷蔵庫に、勝った……！」　人生で、初めてだ。':'先にゴールして、もう冷えていた。',2600);if(!dash){for(let i=0;i<50;i++)PARTS.push({x:rnd(0,V.W),y:rnd(-120,40),vx:rnd(-40,40),vy:rnd(60,160),g:60,t:0,l:rnd(1.5,3),col:pick(CONF),sz:rnd(6,12)});await wait(full?2600:1500)}else await wait(700);fin({ok:1,t:S.t})};
 const dnf=async()=>{noBar();pause=true;SND.bad();const sn=S.snap;await cut('収容','うしろから、静かにバスが来た。',{ms:1900});
  if(o.norefund)return fin({ok:0,t:S.t});
  const r=await ask({tag:`${S.km.toFixed(1)}km地点`,title:'「お疲れさまでした。冷房、きいてますよ」',html:'<p class="how">バスの座席は、とてもやわらかい。</p>',opts:full?[{t:sn?`${sn.km|0}km関門からもう一度`:'スタートからもう一度',s:'足は少し回復している'},{t:'バスに乗って帰る',s:'今年はここまで'}]:[{t:'もう一度走る'},{t:'今日は帰る',s:'記録なしで先へ進む'}]});
  if(r===0){S.restart();pause=false;buttons();SND.bgm('race')}else fin({ok:0,t:S.t})};
 const lantern=async()=>{SND.bgm('end');const L=[['はじめての空気イス','3秒で座った。','chair'],['満員電車','となりの人に、12回あやまった。','train'],['朝5時半の布団','あれが、いちばん強い敵だった。','bed'],['ことわった誘い','断るたびに、足が軽くなった。','nomi'],['ベランダの一服と、缶ビール','それだけは、最後までやめなかった。','']];const d=document.createElement('div');d.className='lantern';fxl.appendChild(d);const g=L.filter(x=>!x[2]||!P||P.done[x[2]]).slice(-4);for(const x of g){d.innerHTML=`<div><small>走馬灯</small><b>${x[0]}</b><span>${x[1]}</span></div>`;SND.bell();await wait(1500)}d.remove();SND.bgm('last',1);S.legs=Math.min(100,S.legs+8);S.high=80};
 // 見た目
 const crowdN=ent>=20000?9:ent>=10000?7:ent>=4000?5:4;for(let i=0;i<crowdN;i++)pack.push({x:rnd(0,V.W),k:id==='wld'?'w'+(i%3+1):RUNNER[i%2],v:rnd(-26,34),ph:rnd(0,6)});
 const step=dt=>{flash=Math.max(0,flash-dt*2);faceT-=dt;S.W=V.W;S.hx=Math.min(V.W*.25,190);
  if(S.leak&&S.breath>70&&S.highT<=0)S.breath=70;
  if(five&&!pause&&!S.objs.some(o=>o.hand)){five=0;telop('ハイタッチ',fiveN===12?'12人、全員！　最後の1人は、ただの通行人だった。':fiveN>5?`${fiveN}人と、パチン！　うち1人は、手をあげてタクシーを呼んでいた。`:`${fiveN}人。　手は、全部見えていた。心が、届かなかった。`)}
  if(ghost){ghost.x+=ghost.v*dt;if(ghost.to&&ghost.x>ghost.to)ghost.x=ghost.to;if(ghost.x>V.W+80)ghost=null}
  for(const p of pack){p.x+=(p.v-(S.v-S.base)*9)*dt;p.ph+=dt*10;if(p.x<-60)p.x=V.W+50;if(p.x>V.W+70)p.x=-50}
  if(S.busScene){S.px+=170*dt;pace+=dt*11}if(pause)return;if(S.mode==='last')frT+=dt;S.step(dt);pace+=dt*(3+S.v*1.05);hud()};
 const hud=()=>{const q=(k,v)=>{const e=$('.'+k+' i');if(e)e.style.transform=`scaleX(${clamp(v/100,0,1)})`};q('br',S.breath);q('lg',S.legs);q('hi',S.highT>0?100:S.high);const e=$('.rhud');if(!e)return;e.classList.toggle('danger',S.breath<22||S.gasp>0);e.classList.toggle('legdown',S.legs<25);e.classList.toggle('high',S.highT>0);
  $('.km').textContent=S.km.toFixed(S.km>=42?3:1);const c=$('.clk');if(c&&!dash)c.textContent=hm(S.t);$('.trk .me').style.left=S.km/cfg.km*100+'%';const b=$('.trk .bs');if(b){b.style.left=clamp(S.bus/cfg.km*100,0,100)+'%';const gap=S.km-S.bus;$('.gap').textContent=gap<2.2?`バスが${Math.max(0,gap).toFixed(1)}km後ろ`:'';}
  if(ent&&Math.abs(V.t-rkT)>.25){rkT=V.t;const n=pos();if(!rk0)rk0=n;$('.rk .pl').textContent=nf(n);$('.rk em').textContent=S.km>1&&rk0>n?`${nf(rk0-n)}人 抜いた`:''}};
 const draw=(c,W,H,G)=>{const hx=S.hx;c.save();if(S.hill){c.translate(W/2,G);c.rotate(S.hill.dir>0?-.07:.06);c.translate(-W/2,-G);c.translate(0,S.hill.dir>0?6:6)}
  sky(c,W,G,dash?60:S.t);town(c,W,G-44,S.px,S.km,full,pf);crowd(c,W,G-22,S.px,S.km,full,V.t);
  c.fillStyle='#8d949c';c.fillRect(-40,G-24,W+80,8);c.fillStyle=full&&S.km>30&&S.km<38?'#6d6a66':'#5b6069';c.fillRect(-60,G-16,W+120,H);c.fillStyle='#4a9be8';c.fillRect(-60,G+32,W+120,4);c.fillStyle='#fff';const m=S.px%90;for(let x=-m-90;x<W+90;x+=90)c.fillRect(x,G+70,46,6);
  // キロ表示
  if(!dash){const nk=Math.ceil(S.km),sx=hx+(nk-S.km)/cfg.k*36*28;if(sx<W+60&&nk<=cfg.km&&nk>0){c.fillStyle=INK;c.fillRect(sx,G-120,4,104);rr(c,sx-26,G-140,56,34,4);fs(c,nk%10===0?'#ffe14d':'#fff');txt(c,nk+'km',sx+2,G-123,16)}}
  for(const p of pack)if(!dash&&!(full&&S.km>30&&S.km<38)&&S.mode!=='wall')man(c,p.x,G-6,LOOKS[p.k],{s:.92,pose:'run',ph:p.ph,face:'n'});
  if(S.busScene){bus(c,W*.62,G+14,Math.min(1.5,W/300),{door:1});man(c,W*.62+14,G-12,LOOKS.bus,{s:.95,face:'happy',dir:-1,pose:'cheer',ph:V.t*3})}
  else if(!dash){const gap=S.km-S.bus;if(gap<1.4&&S.mode!=='last')bus(c,hx-70-gap*110,G+6,.95)}
  if(ghost){if(ghost.look==='fridge')fridge(c,ghost.x,G+4,V.t*14);else if(ghost.look==='balloon'){const x=ghost.x,y=G-6;for(let i=3;i>0;i--)man(c,x-i*44,y,LOOKS[RUNNER[i%2]],{s:.92,pose:'run',ph:V.t*14+i,face:'gasp'});man(c,x,y,LOOKS.b,{s:1,pose:'run',ph:V.t*14,face:'happy'});ln(c,2,INK,x,y-96,x+8,y-132);ell(c,x+10,y-158,32,28,'#ffe14d');txt(c,'5時間',x+10,y-157,16,INK)}else man(c,ghost.x,G+4,LOOKS[ghost.look],{s:1.2,pose:'run',ph:V.t*16,face:'happy'})}
  if(met&&S.mode==='last')fridge(c,hx+(42+.195*Math.min(1.04,frT/FR)-S.km)*2100-30,G-2,V.t*18);
  if(S.wall){S.wx=W-Math.min(165,W*.4);wallArt(c,S.wx,G+10,G-150,S.wall,V.t)}
  for(const o of S.objs){const x=o.x,y=G+18;if(o.hand){const y=G+12-o.cy,w=Math.sin(V.t*9+o.x*.03)*.22;c.save();c.translate(x,y);c.rotate(w);ln(c,11,INK,0,10,0,o.cy>90?24:40);ln(c,7,'#ffd9b0',0,10,0,o.cy>90?24:40);for(let i=-1.5;i<2;i++){ln(c,8,INK,i*6,0,i*8,-15);ln(c,4.5,'#ffd9b0',i*6,0,i*8,-15)}ln(c,8,INK,9,6,17,0);ln(c,4.5,'#ffd9b0',9,6,17,0);ell(c,0,3,12,11,'#ffd9b0');c.restore()}
   else if(o.type==='coin'){const b=Math.sin(V.t*6+o.x*.02)*3;ell(c,x,G+12-o.cy+b,11,11,'#ffe14d');txt(c,'♪',x,G+12-o.cy+b,15,'#d8452e')}
   else if(o.type==='water'){rr(c,x-11,G-o.cy-2,22,28,3);fs(c,'#e9f7ff');c.fillStyle='#5fb7ea';c.fillRect(x-8,G-o.cy+8,16,15);txt(c,'水',x,G-o.cy-14,14,'#1463c8',{st:'#fff'})}
   else if(o.type==='banana'){c.strokeStyle=INK;c.lineWidth=13;c.beginPath();c.arc(x,G-o.cy,13,.3,2.5);c.stroke();c.strokeStyle='#ffd928';c.lineWidth=8.5;c.stroke()}
   else if(o.type==='table'){rr(c,x-30,G-50,320,10,3);fs(c,'#fff');c.fillStyle='#1463c8';c.fillRect(x-24,G-40,308,24);txt(c,'給 水 所',x+130,G-28,14,'#fff')}
   else if(o.type==='cup'){for(let i=0;i<3;i++){c.save();c.translate(x-12+i*12,y-7-(i===1?8:0));c.rotate(i*1.3);rr(c,-6,-7,12,14,2);fs(c,'#fff');c.restore()}}
   else if(o.type==='cone'){c.beginPath();c.moveTo(x-4,y-38);c.lineTo(x+4,y-38);c.lineTo(x+13,y-3);c.lineTo(x-13,y-3);c.closePath();fs(c,'#ff6a2b');c.fillStyle='#fff';c.fillRect(x-8,y-22,16,7);rr(c,x-17,y-5,34,6,2);fs(c,'#ff6a2b')}
   else if(o.type==='puddle'){ell(c,x,y-1,36,8,'#6fb8de','#2f6f96',2.4);ell(c,x-9,y-3,10,2,'#cdeafa',null)}
   else if(o.type==='dog')dog(c,x,y,{s:1.05,dir:-1,run:1,ph:V.t*17,col:'#c98544'});
   else if(o.type==='box'){rr(c,x-23,y-46,46,46,3);fs(c,'#c79a62');c.fillStyle='#e9d3a8';c.fillRect(x-5,y-46,10,46);txt(c,'忘れ物',x,y-22,12)}
   else if(o.type==='pigeon'){const f=Math.sin(V.t*18)*12;ell(c,x,G-92,15,9,'#8f9bb0');ell(c,x-14,G-98,7,7,'#7a86a0');ell(c,x-16,G-99,1.8,1.8,'#ffb03a',null);c.beginPath();c.moveTo(x-4,G-94);c.lineTo(x+7,G-94-f-6);c.lineTo(x+12,G-92);c.closePath();fs(c,'#aeb8ca');txt(c,'跳ぶな',x,G-122,13,'#d8452e',{st:'#fff'})}}
  // 主役
  const y=G+18-S.y,hi=S.highT>0;if(hi){for(let i=0;i<9;i++){const q=(V.t*3.4+i*.37)%1,yy=y-16-hash(i)*112,l=60*(1-q)+14;c.globalAlpha=1-q;c.strokeStyle=['#d8452e','#ffb02e','#ffe14d'][i%3];c.lineWidth=11*(1-q)+3;c.beginPath();c.moveTo(hx-12-q*46,yy);c.lineTo(hx-12-q*46-l,yy+5);c.stroke()}c.globalAlpha=1}
  const st=S.stun>0,f=hi?'fire':faceT>0?face:S.legs<25?'x':S.breath<30?'gasp':S.hold?'hard':'n',lk=LOOKS[dash?'omo':'omoRun'],slow=S.gasp>0||S.legs<12;
  const lunge=S.wall&&S.wall.phase==='mash'?(S.wx-hx-34)*(S.wall.sh>0?1:.45):0;
  man(c,hx+lunge,y,lk,{s:1.3,pose:S.mode==='wall'&&!pause?(S.wall&&S.wall.phase==='mash'?(S.wall.sh>0?'jump':'run'):'fold'):S.y>2?'jump':pause&&!S.busScene?'stand':slow?'walk':'run',ph:S.wall?V.t*15:pace,belly:belly(),face:f,roll:st?V.t*13:0,lean:S.legs<25?.22:0,me:S.burden.length,sweat:S.km>cfg.km*.15||S.breath<50?(S.legs<40?5:3):0});
  S.burden.forEach((t,i)=>{c.save();c.translate(hx+2,y-146-i*21);c.rotate(Math.sin(pace+i)*.08);rr(c,-44,-10,88,20,3);fs(c,'#fff','#d8452e',2.4);txt(c,t.length>6?t.slice(0,6)+'…':t,0,1,13,'#d8452e');c.restore()});
  voiceY=G-165;if(S.rush){const n=S.rush.near(hx);c.strokeStyle='#23262e66';c.setLineDash([6,7]);c.lineWidth=2.5;c.beginPath();c.moveTo(hx+175,G-230);c.lineTo(hx+175,G-70);c.stroke();c.setLineDash([]);for(const b of S.rush.L)voice(c,b,voiceY+(b.lane-1)*44,V.t,b===n)}
  c.restore();
  if(S.km>42&&full){const gx=hx+(cfg.km-S.km)*1000*2.1;c.fillStyle='#d8452e';c.fillRect(gx,G-230,10,250);c.fillRect(gx+150,G-230,10,250);c.fillRect(gx,G-230,160,44);txt(c,'GOAL',gx+80,G-207,28,'#fff',{d:1});c.fillStyle='#fff';c.fillRect(gx+6,G-34,150,5);txt(c,`のこり ${Math.max(0,(cfg.km-S.km)*1000|0)}m`,W/2,G-262,30,INK,{st:'#fff',sw:8,d:1})}
  if(hi||(S.mode==='last'&&!pause)){c.strokeStyle='#ffffffaa';c.lineWidth=3;for(let i=0;i<12;i++){const yy=hash(i)*G,xx=(hash(i+5)*W*2-V.t*1500%(W*2)+W*4)%(W*2)-W*.4;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+90,yy);c.stroke()}}
  if(pf)weather(c,W,H,G,pf.we,V.t);
  if(flash>0&&!CALM){c.fillStyle=`rgba(255,255,255,${flash*.7})`;c.fillRect(0,0,W,H)}};
 setUI(`<div class="rhud ${dash?'dash':''}"><div class="r1"><span class="dist"><b class="km">0.0</b>km</span><span class="clk">${dash?'':'0:00:00'}</span><span class="gap"></span></div>
  <div class="trk"><i class="me"></i>${dash?'':'<i class="bs"></i>'}${full?[10,20,30,35].map(k=>`<u style="left:${k/cfg.km*100}%"></u>`).join(''):''}</div>
  <div class="gs"><div class="gg br"><em>息</em><div><i></i></div></div><div class="gg lg"><em>足</em><div><i></i></div></div><div class="gg hi"><em>ハイ</em><div><i></i></div></div></div>${ent?`<div class="rk"><span>いま <b class="pl">-</b>位</span><small>／${nf(ent)}人</small><em></em></div>`:''}</div>`);
 setScene({step,draw});S.W=V.W;S.hx=Math.min(V.W*.25,190);hud();buttons();
 if(!dash){SND.bgm('race');await cut(cfg.name,(cfg.sub?cfg.sub:full?(pf?pf.full+'　':'')+'42.195km　制限時間7時間':`${cfg.km}km　制限時間${cfg.limit}分`)+`<br>参加者 ${nf(ent)}人`,{ms:1400});if(id==='ten'||o.first)await ask({tag:'走り方',title:'足は、使うと減る。',html:'<ul class="rule"><li><b>ペースUP</b>…速いが<b class="u">息</b>が減る。0になると歩く</li><li><b>足</b>…距離と転倒で減る。無くなると遅くなる</li><li><b>♪（声援）</b>をためると<b class="r">ランナーズハイ</b></li><li>うしろから<b>収容バス</b>が来る</li></ul>',opts:[{t:'スタート'}]});await cut('よーい……','ドン！',{ms:700,snd:'gun'})}
 pause=false;const r=await done;noBar();return Object.assign(r,{coins:S.coins,hits:S.hits,maxCombo:S.maxCombo,smash:S.smash,retry:S.retry,km:S.km,kept:S.kept,smoked:S.smoked,legs:S.legs,rank:dash?0:pos(),ent,fr:met?frT<FR?1:2:0})};
const BUSQ=[['「お疲れさまです。乗りませんか？」',['乗る','走る']],['「冷房、きいてますよ」',['涼む','汗をかく']],['「あと7キロもありますよ」',['7キロも','7キロしか']],['「みなさん、乗ってますよ」（1人）',['みんなと乗る','ひとりで走る']],['「途中でやめるのも勇気です」',['勇気を出す','勇気がない']],['「おにぎり、鮭とツナです」',['鮭で','ゴールで食べる']],['「走らないとは言いませんよね？」',['走らない','走る']],['「足、痛くないですか？」',['痛いから乗る','痛いけど走る']]];
