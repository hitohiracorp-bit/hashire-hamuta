'use strict';
/* 本編：8週間の特訓と本番 */
const WEEKS=8,RACES={3:'ten',6:'half',8:'full'},DAY=['train','stairs','lunch','dash'],NIGHT=['chair','copy','nomi','bed'];
const newP=prev=>prev?{leg:prev.leg*.35+8,lung:prev.lung*.35+8,core:prev.core*.35+8,gut:prev.gut*.4+8,wt:Math.min(84.2,prev.wt+9),tired:10,yani:Math.min(3,prev.yani/2|0),wk:1,ph:0,year:prev.year+1,done:{},ev:[],beer:0,cig:0}:{leg:10,lung:8,core:10,gut:5,wt:84.2,tired:10,yani:0,wk:1,ph:0,year:1,done:{},ev:[],beer:0,cig:0};
const keep=()=>{DB.cur=P;save()};
const stars=s=>s>=.85?3:s>=.5?2:s>=.2?1:0;
const BARS=['leg','lung','core','gut'];
const statHTML=()=>`<div class="stats">${BARS.map(k=>`<div class="st"><em>${STAT[k][0]}</em><div><i style="transform:scaleX(${clamp(P[k]/100,0,1)})"></i></div><b>${P[k]|0}</b></div>`).join('')}<div class="st two"><span>体重 <b>${P.wt.toFixed(1)}</b>kg</span><span class="${P.tired>60?'r':''}">疲れ <b>${P.tired|0}</b>${P.tired>60?'（たまりすぎ）':''}</span></div></div>`;
const roomScene=(room,o={})=>setScene({day:o.day,draw(c,W,H,G){ROOMS[room](c,W,H,G);const g=V.H>V.W?G*.74:G;man(c,V.H>V.W?W*.36:W*.2,g+20,LOOKS[o.look||'omo'],Object.assign({s:V.H>V.W?1.9:1.5,belly:belly(),ph:V.t*2,face:P&&P.tired>60?'sad':'n'},o));if(o.dog!==0)dog(c,V.H>V.W?W*.72:W*.87,g+22,{s:1.3,dir:-1,ph:V.t*5})}});
const MUT={1:'「とりあえず、靴は買った。もう半分走ったようなものだ」',2:'「階段を見ると、ひざが先に返事をする」',3:'「今週末は10キロ走か。車で下見しておこう」',4:'「ベルトの穴が、ひとつ減った」',5:'「ほおぶくろの種を、家に置いてくるようになった」',6:'「週末はハーフ。半分だから、半分の気持ちで」',7:'「会議が終わると、太ももが熱い」',8:'「ついに今週末だ。言い訳は、まだ128個ある」'};
const TMUT=['「旅行かばんの半分が、靴だ」','「切符は、うしろ向きに降りやすい席で取った」','「名物は、ゴールのあと。名物は、ゴールのあと」','「県が変わっても、階段は階段だ」','「おみやげの箱を、重りにしている」'];
const addStat=(k,v)=>{if(k==='wt')P.wt=clamp(P.wt+v,61,90);else if(k==='tired')P.tired=clamp(P.tired+v,0,100);else P[k]=clamp(P[k]+v,0,100)};
const fxt=f=>Object.entries(f).map(([k,v])=>`<span class="chip ${(k==='wt'||k==='tired'||k==='yani'?v<0:v>0)?'up':'dn'}">${{leg:'脚力',lung:'心肺',core:'体幹',gut:'根性',wt:'体重',tired:'疲れ',yani:'ヤニ'}[k]} ${v>0?'+':''}${k==='wt'?v.toFixed(1):Math.round(v)}</span>`).join('');
const apply=f=>{for(const k in f)k==='yani'?P.yani+=f[k]:addStat(k,f[k])};

const pickTrain=part=>new Promise(r=>{const pool=part?NIGHT:DAY,w=P.wk+(P.trip||0),ids=pool.slice().sort((a,b)=>hash(w*13+P.year*7+pool.indexOf(a)*3+part)-hash(w*13+P.year*7+pool.indexOf(b)*3+part)).slice(0,3);
 roomScene(part?'office':'home',{dog:part?0:1,day:1});SND.bgm('work');
 setUI(`<div class="week"><header class="wkhd"><div>${P.tour?`<small>遠征中</small><b>${prefN()}／47県</b>`:`<small>本番まで</small><b>あと${WEEKS-P.wk+1}週</b>`}</div><p>${P.tour?TMUT[P.trip%TMUT.length]:MUT[P.wk]}</p></header><section class="panel"><h2>${part?'仕事中・帰りのすきま':'朝・昼のすきま'}<small>1つ選ぶ${P.tour?'':`（${part?2:1}／2）`}</small></h2><div class="cards">${ids.map((id,i)=>{const d=MINI[id];return`<button data-n="${i}" class="card"><small>${d.when}</small><b>${d.name}</b><span>${STAT[d.stat][0]}${d.stat==='wt'?' ↓':' ↑'}${P.done[id]?`　Lv${P.done[id]+1}`:''}</span></button>`}).join('')}${P.tour?'<button data-n="3" class="card hot"><small>休みをとって</small><b>極端な特訓へ行く</b><span>滝行など5つ</span></button>':''}</div>${statHTML()}</section></div>`);
 $$('.card').forEach((b,i)=>b.onclick=()=>{SND.init();SND.tap();r(ids[i]||'x')})});

const doTrain=async part=>{let id;while((id=await pickTrain(part))==='x')if(await doExtreme()){P.tph=2;keep();return}const lv=(P.done[id]||0)+1,d=MINI[id],sc=await runMini(id,lv),n=stars(sc),k=1-Math.max(0,P.tired-30)/160;P.done[id]=lv;if(P.tour)P.tph=1;
 const f=d.stat==='wt'?{wt:-(.5+sc*2.5)*k,core:2}:{[d.stat]:(3+sc*8.5)*k,wt:-.35};f.tired=9;apply(f);if(!P.tour)P.ph++;keep();roomScene(part?'office':'home',{face:n>1?'happy':n?'n':'sad',pose:n===3?'cheer':'stand',dog:0,day:1,ph:V.t});n?SND.fan():SND.bad();
 await ask({tag:d.name,title:['「準備運動だった、ということで」','「やらないよりは、やった」','「……いまの、見た？」','「おれ、才能あるかも」'][n],html:`<div class="stars">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></div><div class="chips">${fxt(f)}</div>${P.tired>60?'<p class="how">疲れがたまると、身につきにくい。</p>':''}`,opts:[{t:'つぎへ'}]})};

const weekend=async()=>{roomScene('home');const r=await ask({tag:'週末',title:'休みの日、どうする？',html:statHTML(),opts:[{t:'極端な特訓へ行く',s:'滝行、護摩行、なぜかバッティングセンター　疲れ +24',cls:'hot'},{t:'川べりを走り込む',s:'脚力・心肺・体重によい　疲れ +20',cls:'main'},{t:'おはぎの散歩を買って出る',s:'根性・体幹 ↑　疲れ +5',cls:'sub'},{t:'昼まで寝る',s:'疲れ −30',cls:'sub'}]})-1;if(r<0)return await doExtreme()?0:weekend();
 const k=1-Math.max(0,P.tired-30)/160,f=[{leg:5*k,lung:5*k,wt:-.7,tired:20},{gut:6*k,core:6*k,wt:-.3,tired:5},{tired:-30,wt:.4}][r];
 await talk(r===2?'home':'park',[{id:'omo',x:.3,face:['gasp','happy','zzz'][r],pose:r===0?'run':'stand',sweat:r===0?4:0},{id:'dog',x:.68,dir:-1}],[[['omo','「5キロ走ったぞ！　……スマホでは、2キロだった」'],['dog','（引っぱられているのは、どちらか）'],['omo','「……起きたら、夕方だった」']][r]]);await gain(f)};

/* 誘惑には勝つ。酒とたばこは、それはそれ */
const night=async()=>{roomScene('veranda',{dog:0,cig:1});SND.bgm('end');
 const r=await ask({tag:P.tour?'遠征の夜　宿のベランダ':`第${P.wk}週の夜　ベランダ`,title:'「それはそれ」',html:`<p class="how">ラーメンも飲み会も断った。<br>でも、これだけは別の話らしい。</p>${P.yani?`<p class="meter">ヤニ ${'●'.repeat(Math.min(8,P.yani))}<small>（息が上がりやすい）</small></p>`:''}<p class="meter">いまの疲れ <b>${P.tired|0}</b></p>`,opts:[{t:'一服する',s:'疲れ −22　ヤニ +1',cls:'sub'},{t:'缶ビールをあける',s:'疲れ −28　体重 +0.7',cls:'sub'},{t:'両方',s:'疲れ −46　ヤニ +1　体重 +0.7',cls:'main'},{t:'酒もたばこも、やめる',s:'健康のためです',cls:'ghost',no:'「それはそれ、これはこれ」'}]});
 const f=[{tired:-22,yani:1},{tired:-28,wt:.7},{tired:-46,yani:1,wt:.7}][r];if(r!==1){P.cig++;SND.lighter()}if(r!==0){P.beer++;SND.can()}
 await talk('veranda',[{id:'omo',x:.4,face:'happy',cig:r!==1,hold:r!==0?'beer':0}],[['omo',pick(r===1?['「運動のあとの一杯は、もう飲み物じゃない。ごほうびだ」','「麦だから、野菜みたいなものだ」','「ランナーは水分が大事だからな」']:r===0?['「深呼吸の練習になる」','「ふぅー……。肺を、きたえている」','「1本だけだ。1本だけを、3回やる」']:['「誘いは全部断った。だから、これは全部いい」','「健康に気をつかうと、のどがかわく」','「走る男の、プライベートだ」'])]]);await gain(f)};

const PRE={ten:[['n','3週目の日曜。町内会10キロ走。'],['shacho','「腰野くん、見に来たぞ！　はっはっは」'],['omo','「（来なくていい……）」']],half:[['n','6週目の日曜。川ぞいハーフマラソン。'],['tsuru','「ペースUPは、坂の<b>下り</b>でね」'],['omo','「は、はい」']]};
const trial=async id=>{await talk('start',[{id:'omo',look:'omoRun',x:.3,face:'sad'},{id:id==='ten'?'shacho':'tsuru',x:.72,dir:-1,face:'happy'}],PRE[id]);const r=await runRace(id,{});const f=r.ok?{leg:4,lung:4,gut:6,tired:16,wt:-.8}:{gut:8,tired:12,wt:-.5};apply(f);P[id]=r.ok?r.t:0;
 await ask({tag:COURSE[id].name,title:r.ok?hm(r.t):'途中でバス',html:`<p class="how">${r.ok?(id==='ten'?'10キロ走れた。<br>本番は、これの4.2倍。':'ハーフ完走。<br>「ハーフって、半分って意味だよな……？」'):'バスの座席は、くやしいほど快適だった。'}</p>${r.ok?`<p class="meter">順位 <b>${nf(r.rank)}位</b>／${nf(r.ent)}人</p>`:''}<div class="chips">${fxt(f)}</div>`,opts:[{t:'つぎへ'}]})};

const intro=async()=>{SND.bgm('title');if(P.year>1){await talk('party',[{id:'shacho',x:.72,dir:-1,hold:'beer',face:'happy'},{id:'omo',x:.28,face:'wow'}],[['n',`${P.year}年目の忘年会。腰野のおなかは、だいたい元に戻っていた。`],['shacho','「腰野くん！　今年も出るって言ってたよな！」'],['omo','「（言ってない……）」']]);return}
 await talk('party',[{id:'shacho',x:.74,dir:-1,hold:'beer',face:'happy'},{id:'omo',x:.28,hold:'beer',face:'happy'}],[['n','<b>ハムタは泥酔した。</b>'],['n','腰野ハムタ、42歳。ハムタには運動がわからぬ。ハムタは、会社員である。座右の銘は「エレベーターを待つ」。けれども酒の席の見栄に対しては、人一倍に敏感であった。'],['shacho','「最近の若いのは根性がない！　マラソンくらい走れんのか！」'],['omo','「ははは、<b>42キロくらい、走れますよ</b>」（酔っている）',{omo:{face:'happy'}}],['shacho','「よく言った！！　申し込んどいたぞ！！」',{omo:{face:'wow',hold:0}},'stamp'],['shacho','「どこの大会がいい？　全国、どこでもあるぞ！」']]);
 const hp=await pickPref(1);P.pref=hp.id;DB.lastPref=hp.id;keep();
 await talk('party',[{id:'shacho',x:.74,dir:-1,hold:'beer',face:'happy'},{id:'omo',x:.28,face:'wow'}],[['n',`<b>${hp.full}「${hp.race}」。本番は、8週間後。</b>`],['shacho',`「${hp.n}か！　${hp.f1}だな！！」`],['omo','「……言い訳を、考えないと」',{omo:{face:'sad'}}]]);
 await talk('home',[{id:'omo',x:.3,face:'sad'},{id:'ie',x:.62,dir:-1},{id:'dog',x:.86,dir:-1}],[['ie','「で、練習する時間あるの？」'],['omo','「ない。通勤と、昼休みと、会議中しかない」'],['ie','「あるじゃない」'],['dog','「ワン！」']])};

const RANK=[[210,'社内の伝説','役員フロアに、階段で行く。','legend'],[240,'サブフォーおじさん','名刺の肩書きに足した。','sub4'],[300,'ちゃんと速い42歳','課長が、敬語になった。','five'],[360,'りっぱな完走','ツル子さんに、ほめられた。','six'],[999,'定時ギリギリ完走','制限時間は、使いきるもの。','seven']];
const full=async()=>{if(!P.pref){P.pref=(await pickPref(1)).id;keep()}const hp=PREF[P.pref-1];BANNER=hp.race;await talk('start',[{id:'omo',look:'omoRun',x:.26,face:'sad'},{id:'kacho',x:.54,dir:-1},{id:'ie',x:.78,dir:-1,face:'happy'}],[['n',`${hp.full}、本番の朝。天気、${WEATHER[hp.we]}。参加者、<b>${nf(hp.ent)}人</b>。${hp.we?'言い訳が、ひとつ増えた。':'言い訳が、ひとつ減った。'}`],['kacho','「腰野。むりなら、バスがあるからな」'],['ie','「ゴールで待ってる。ビール、冷やしとくから」'],['omo','「……走る理由が、できた」',{omo:{face:'hard'}}]]);
 const r=await runRace('full',{cfg:homeCfg(COURSE.full,hp)});BANNER='ひとまず市民マラソン';DB.runs++;r.ok?await goalEnd(r):await busEnd(r)};
const goalEnd=async r=>{const rk=RANK.find(x=>r.t<x[0]),best=!DB.best||r.t<DB.best;DB.fin++;if(best)DB.best=r.t;DB.ends[rk[3]]=1;P.fin=r.t;if(!DB.pref[P.pref]||r.t<DB.pref[P.pref])DB.pref[P.pref]=r.t;setRk(P.pref,r.rank);DB.lastPref=P.pref;keep();SND.bgm('end');
 await talk('start',[{id:'omo',look:'omoRun',x:.3,face:'x',sweat:5},{id:'ie',x:.56,dir:-1,face:'happy',pose:'cheer'},{id:'kacho',look:'kachoRun',x:.8,dir:-1,face:'sad'},{id:'dog',x:.92,dir:-1}],[['ie','「おかえり！！」'],['omo','「……た、ただいま……」'],['kacho','「腰野……。バスの席、キャンセルしといたぞ」（泣いている）'],['dog','「ワン！　ワン！」'],['omo','「言い訳、ひとつも使わなかったな」',{omo:{face:'happy'}}]]);
 await talk('veranda',[{id:'omo',x:.4,face:'happy',cig:1,hold:'beer'}],[['n','その夜。'],['omo',r.kept?'「25キロからずっと、これのことだけ考えてた」':'「42.195キロ走ったあとの、一服とビール。……うまい」','','lighter'],['omo','「健康って、いいな」'],['n','だれも、つっこまなかった。']]);
 await cert(r,rk,best);
 await talk('office',[{id:'omo',x:.28,face:'x',pose:'squat'},{id:'shacho',x:.74,dir:-1,face:'happy'}],[['n','月曜日。ハムタは、駅の階段を<b>うしろ向き</b>で降りて出社した。'],['shacho','「腰野くん、感動した！！　それで、残り<b>46都道府県</b>なんだが」',{},'stamp'],['omo','「……雨が、降りそうなので」',{omo:{face:'sad'}}],['n','<b>勇者は、ひどく筋肉痛であった。</b>']]);ending(1)};
const cert=(r,rk,best)=>{setScene({draw(c,W,H,G){ROOMS.night(c,W,H)}});SND.fan();const sh=`「走れハムタ 〜42.195kmの言い訳〜」で完走。記録 ${hm(r.t)}（${rk[1]}）／順位 ${nf(r.rank)}位（${nf(r.ent)}人中）／論破した言い訳 ${r.smash}個／缶ビール ${P.beer}本・一服 ${P.cig}回（それはそれ）`;
 return ask({tag:'完走証',title:hm(r.t),html:`<p class="rankname">${rk[1]}</p><p class="how">${rk[2]}</p>${best?'<p class="newrec">自己ベスト</p>':''}<dl class="res"><div><dt>順位</dt><dd><b>${nf(r.rank)}位</b>／${nf(r.ent)}人</dd></div><div><dt>論破した言い訳</dt><dd>${r.smash}個</dd></div><div><dt>転んだ回数</dt><dd>${r.hits}回</dd></div>${r.fr?`<div><dt>冷蔵庫との勝負</dt><dd>${r.fr===1?'勝ち':'負け'}</dd></div>`:''}<div><dt>体重</dt><dd>${P.year>1?'':'84.2 → '}${P.wt.toFixed(1)}kg</dd></div><div><dt>体形</dt><dd>${P.year>1?'':'まんまる → '}${shape(belly())}</dd></div><div><dt>缶ビール／一服</dt><dd>${P.beer}本／${P.cig}回</dd></div>${P.xt?`<div><dt>極端な特訓</dt><dd>${P.xt}回</dd></div>`:''}${r.retry?`<div><dt>関門からやり直し</dt><dd>${r.retry}回</dd></div>`:''}</dl><button class="copy" type="button" onclick="copyIt(this)" data-s="${esc(sh)}">結果をコピー</button>`,opts:[{t:'月曜日へ'}]})};
const copyIt=async b=>{try{await navigator.clipboard.writeText(b.dataset.s);b.textContent='コピーした'}catch(e){const t=document.createElement('textarea');t.value=b.dataset.s;t.readOnly=true;t.rows=4;b.replaceWith(t);t.select()}};
const busEnd=async r=>{DB.ends.bus=1;SND.bgm('end');await talk('bus',[{id:'omo',look:'omoRun',x:.32,face:'sad',pose:'sit'},{id:'bus',x:.72,dir:-1,face:'happy'}],[['n',`${r.km.toFixed(1)}km。バスの窓から見る道は、思ったより長かった。`],['bus','「ここまで、ちゃんと走ってましたよ。ずっと、うしろから見てました」'],['omo','「……来年は、その窓から見られないようにします」',{omo:{face:'hard'}}],['n','言い訳は、しなかった。']]);ending(0)};
const ending=async ok=>{roomScene('home');const r=await ask({tag:ok?'完走':'収容',title:ok?'来年も、走る？':'来年、もう一度',html:ok?'<p class="how">遠征なら、鍛えた体のまま走れる。<br>その先に、<b>全日本選考会</b>と<b>四年に一度の世界大会</b>がある。</p>':'<p class="how">鍛えた体は、少しだけ残る。<br>おなかは、だいたい元に戻る。</p>',opts:(ok?[{t:'全国遠征に出る',s:'47都道府県から、つぎの大会をえらぶ'}]:[]).concat([{t:'翌年へつづく',s:'能力を少し引きついで、はじめから'},{t:'タイトルへ'}])})+(ok?0:1);if(r===0)return tour();await ADBREAK();if(r===1){P=newP(P);DB.cur=P;save();return play()}
 P=ok?Object.assign(P,{wait:1}):null;DB.cur=P;save();title()};

const play=async()=>{if(P.tour||P.wait)return tour();if(P.wk===1&&P.ph===0)await intro();
 for(;;){if(P.ph===0)await doTrain(0);if(P.ph===1)await doTrain(1);
  if(P.ph===2){const c=RACES[P.wk];if(c==='full')return full();if(c)await trial(c);else await weekend();P.ph=3;keep()}
  if(P.ph===3){await night();P.ph=4;keep()}
  if(!RACES[P.wk])await event();P.tired=Math.max(0,P.tired-6);P.wk++;P.ph=0;keep();await ADBREAK();SND.bgm('work');await cut(`第${P.wk}週`,P.wk===WEEKS?'今週末、本番。':`本番まで あと${WEEKS-P.wk+1}週`,{ms:1100})}};

const title=()=>{P=DB.cur;SND.bgm('title');let px=0;
 setScene({step(dt){px+=dt*150},draw(c,W,H,G){const land=W>H,tab=!land&&V.s>1.4,ms=tab?1.35:1.7,g=land?H-96:H*(tab?.76:.66);sky(c,W,g,40);town(c,W,g-44,px,1,1);crowd(c,W,g-22,px,1,1,V.t);c.fillStyle='#c5432d';c.fillRect(0,g-16,W,H);c.strokeStyle='#ffffffcc';c.lineWidth=3;for(let i=0;i<7;i++){const y=g+24+i*i*9+i*14;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
   const hx=land?W*.72:W*.6,L=LOOKS.omo;['明日から本気出す','雨が降りそう','会費は払ったし','42歳だし'].forEach((t,i)=>{c.save();c.translate(hx-(land?100:88)+i*3,g-(tab?70:108)-i*25);c.rotate(Math.sin(V.t*8+i)*.05);c.font='900 14px '+FONT;const w=c.measureText(t).width+18;rr(c,-w/2,-12,w,24,3);fs(c,'#fff','#d8452e',2.6);txt(c,t,0,1,14,'#d8452e');c.restore()});
   man(c,hx,g+18,L,{s:ms,pose:'run',ph:V.t*9,belly:1.2,face:'gasp',sweat:5,lean:.12});dog(c,hx+(land?110:100),g+22,{s:1.2,run:1,ph:V.t*15})}});
 setUI(`<div class="title${P?" cont":""}"><h1 aria-label="走れハムタ"><span>走れ</span><b>ハムタ</b><em>〜42.195kmの言い訳〜</em></h1><p class="lead">ハムタは泥酔した。<br>「42キロくらい走れます」と言ってしまった。<br>本番は8週間後。鍛えるのはすきま時間。</p><div class="tbtns">${P?`<button class="go" data-a="c">つづきから<small>${P.year>1?P.year+'年目・':''}${P.tour||P.wait?`遠征　${prefN()}／47県`:`第${P.wk}週`}</small></button><button class="alt" data-a="n">はじめから</button>`:'<button class="go" data-a="n">はじめる</button>'}<div class="mini"><button data-a="r">いきなり本番</button><button data-a="m">${SND.muted()?'音を出す':'音を消す'}</button>${INAPP()?'<button data-a="s">広告を消す</button>':''}</div></div>${DB.runs?`<p class="rec">完走 ${DB.fin}回${DB.best?`　自己ベスト ${hm(DB.best)}`:''}　${DB.wld?'世界'+medalT(DB.wld):DB.sen?'日本代表':prefN()+'／47県'}</p>`:''}<p class="warn">お酒とたばこの場面があります。<br>どちらも20歳になってから。<br>飲みすぎ・吸いすぎは、体によくありません。</p></div>`);
 $$('[data-a]').forEach(b=>b.onclick=async()=>{SND.init();const a=b.dataset.a;if(a==='m'){b.textContent=SND.toggle()?'音を出す':'音を消す';return}SND.tap();
  if(a==='s')return ADSHOP();
  if(a==='n'){if(DB.cur&&await ask({tag:'確認',title:'今の特訓を捨てて、はじめから？',opts:[{t:'やめておく'},{t:'はじめから'}]})===0)return;P=newP();keep();play()}
  else if(a==='c')play();
  else{const back=DB.cur;P=null;const r=await runRace('full',{first:1});setUI('');await ask({tag:'いきなり本番（練習走）',title:r.ok?hm(r.t):`${r.km.toFixed(1)}kmで収容`,html:`${r.ok?`<p class="meter">順位 <b>${nf(r.rank)}位</b>／${nf(r.ent)}人</p>`:''}<p class="how">「ふつうに鍛えた腰野」で走る、ためしの本番。<br>記録には残らない。</p>`,opts:[{t:'タイトルへ'}]});DB.cur=back;title()}})};
title();
