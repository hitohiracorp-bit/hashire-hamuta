'use strict';
/* 完走のその先：47都道府県の遠征 → 全日本選考会 → 四年に一度の世界大会 */
const prefN=()=>Object.keys(DB.pref).length,HILLT=['ほぼ平ら','ゆるい坂','坂が多い','坂だらけ'],MEDAL=['金','銀','銅'];
const medalT=n=>n<=3?MEDAL[n-1]+'メダル':n+'位';
const stampDay=()=>{const n=prefN();return n>=47?'47都道府県、全部走った':DB.sen?'日本代表。世界大会に出られる':n>=NEED?'全日本選考会に、出られる':`あと${NEED-n}県で、全日本選考会`};
/* 日本地図（マス目）から県を選ぶ。first＝最初の申し込み */
const pickPref=first=>new Promise(res=>{let reg=first?1:DB.lastPref?PREF[DB.lastPref-1].r:1;const done=v=>{setUI('');res(v)};
 roomScene('home',{dog:0,day:1});
 const render=()=>{const L=PREF.filter(p=>p.r===reg),nat=prefN()>=NEED;
  setUI(`<div class="tour"><header><div><h2>${first?'どこで走る？':'遠征先をえらぶ'}</h2><p>${first?'市民マラソンは、全国にある。':stampDay()}</p></div>${first?'':`<b>${prefN()}<small>／47</small></b>`}</header>
   <div class="jmap" aria-hidden="true">${PREF.map(p=>`<span data-p="${p.id}" class="${p.r===reg?'on':''}${DB.pref[p.id]?' ok':''}" style="grid-area:${p.y+1}/${p.x+1}"><i>${p.n}</i></span>`).join('')}</div>
   <div class="rtab">${REGION.map((r,i)=>{const a=PREF.filter(p=>p.r===i),k=a.filter(p=>DB.pref[p.id]).length;return`<button data-r="${i}" aria-pressed="${i===reg}">${r}${first?'':`<small>${k===a.length?'制覇':k+'/'+a.length}</small>`}</button>`}).join('')}</div>
   <div class="plist">${L.map(p=>`<button data-g="${p.id}" class="${DB.pref[p.id]?'ok':''}">${p.n}${DB.pref[p.id]?'<small>完走</small>':''}</button>`).join('')}</div>
   ${first?'':`<div class="tact"><button data-x="train">特訓する</button>${DB.sen?'<button data-x="wld" class="go">世界大会へ</button>':`<button data-x="sen" class="go" ${nat?'':'disabled'}>${nat?'全日本選考会へ':`選考会まで あと${NEED-prefN()}県`}</button>`}<button data-x="title">タイトル</button></div>`}</div>`);
  const sel=async p=>{const t=DB.pref[p.id],r=await ask({tag:`${p.full}　42.195km`,title:p.race,html:`<dl class="res"><div><dt>コース</dt><dd>${HILLT[p.hill]}</dd></div><div><dt>天気</dt><dd>${WEATHER[p.we]}</dd></div><div><dt>参加人数</dt><dd>${nf(p.ent)}人</dd></div><div><dt>名物の誘惑</dt><dd>${p.f1}・${p.f2}</dd></div><div><dt>ご当地の言い訳</dt><dd>${p.ex}</dd></div>${t?`<div><dt>自己ベスト</dt><dd>${hm(t)}</dd></div>`:''}${DB.rk[p.id]?`<div><dt>最高順位</dt><dd>${nf(DB.rk[p.id])}位</dd></div>`:''}</dl>`,opts:[{t:first?'ここに申し込む':'この大会に出る'},{t:'ほかを見る'}]});if(r===0)done(p)};
  $$('.rtab button').forEach(b=>b.onclick=()=>{SND.tap();reg=+b.dataset.r;render()});$$('.plist button').forEach(b=>b.onclick=()=>{SND.tap();sel(PREF[b.dataset.g-1])});
  $$('.jmap span').forEach(b=>b.onclick=()=>{SND.tap();const p=PREF[b.dataset.p-1];if(reg!==p.r){reg=p.r;render()}else sel(p)});$$('.tact button').forEach(b=>b.onclick=()=>{SND.tap();done(b.dataset.x)})};
 render()});

/* 遠征のくり返し：走る → 特訓 → 夜 */
const tour=async()=>{SND.bgm('work');if(!P.tour){P.tour=1;P.trip=0;P.tph=0;P.tired=Math.min(P.tired,20);keep();
  await talk('office',[{id:'omo',x:.28,face:'sad'},{id:'shacho',x:.74,dir:-1,face:'happy'}],[['shacho','「腰野くん！　きみを、社の<b>広報ランナー</b>に任命する！」'],['omo','「……それは、仕事ですか」'],['shacho','「<b>有給</b>だ！」（休みを使うという意味）',{omo:{face:'wow'}},'stamp'],['n','<b>全国47都道府県。言い訳も、47通りある。</b>']])}
 for(;;){if(P.tph===0){const v=await pickPref();if(v==='title'){keep();return title()}if(v==='sen')await senbatsu();else if(v==='wld'){if(await world())return}else if(v!=='train')await trip(v);P.trip++;P.tph=1;keep()}
  if(P.tph===1){await doTrain(P.trip%2);P.tph=2;keep()}
  if(P.tph===2){if(P.trip%2===0||P.tired>50)await night();P.tired=Math.max(0,P.tired-12);P.tph=0;keep();await ADBREAK();SND.bgm('work')}}};

const grow=ok=>ok?{leg:3,lung:3,core:2,gut:3,tired:14,wt:-.4}:{gut:5,tired:10};
const trip=async p=>{DB.lastPref=p.id;BANNER=p.race;
 await talk('start',[{id:'omo',look:'omoRun',x:.28,face:'n'},{id:'dog',x:.5,dir:-1},{id:'ie',x:.76,dir:-1,face:'happy'}],[['ie',pick([`「${p.n}！　${p.f1}！　……あ、応援もするよ」`,`「ゴールで、${p.f1}持って待ってる」`,`「${p.f2}の列に並んでるから、ゆっくりでいいよ」`])],['omo',`「（${p.ex}……）」`,{omo:{face:'sad'}}]]);
 const r=await runRace('tour',{cfg:tourCfg(p)});if(!r.ok){await gain(grow(0));return}
 const first=!DB.pref[p.id],best=first||r.t<DB.pref[p.id];if(best)DB.pref[p.id]=r.t;setRk(p.id,r.rank);if(!DB.best||r.t<DB.best)DB.best=r.t;DB.fin++;DB.runs++;keep();SND.bgm('end');
 const all=PREF.filter(x=>x.r===p.r),reg=first&&all.every(x=>DB.pref[x.id]),n=prefN();
 await ask({tag:`${p.full}　${p.race}`,title:hm(r.t),html:`<div class="bigstamp${first?'':' old'}"><small>${p.n}</small>完走</div><p class="how">ゴールのあとの${p.f1}は、だれにも断らない。</p>${best&&!first?'<p class="newrec">この県の自己ベスト</p>':''}<dl class="res"><div><dt>順位</dt><dd><b>${nf(r.rank)}位</b>／${nf(r.ent)}人</dd></div><div><dt>論破した言い訳</dt><dd>${r.smash}個</dd></div><div><dt>転んだ回数</dt><dd>${r.hits}回</dd></div>${r.fr?`<div><dt>冷蔵庫との勝負</dt><dd>${r.fr===1?'勝ち':'負け'}</dd></div>`:''}<div><dt>走った県</dt><dd>${n}／47</dd></div></dl>`,opts:[{t:'つぎへ'}]});
 await gain(grow(1));
 if(reg)await cut(REGION[p.r]+'　制覇',`${all.length}の言い訳を、置いてきた。`,{cls:'red',ms:1700,snd:'fan'});
 if(first&&n===NEED)await talk('office',[{id:'omo',x:.28,face:'n'},{id:'kacho',x:.72,dir:-1,face:'gasp'}],[['kacho','「腰野……。封筒が来てるぞ。<b>全日本選考会</b>って書いてある」'],['omo','「何かの、まちがいでは」'],['kacho','「おれもそう思って、3回電話した。<b>本物だ</b>」',{omo:{face:'wow'}},'stamp']]);
 if(first&&n===47)await talk('veranda',[{id:'omo',x:.4,face:'happy',cig:1,hold:'beer'}],[['n','<b>47都道府県、完走。</b>'],['omo','「全部の県で、言い訳を聞いた」'],['omo','「いちばん多かったのは……<b>『明日から本気出す』</b>だ」'],['n','全国、共通だった。']])};

const senbatsu=async()=>{BANNER='全日本選考会';await talk('start',[{id:'omo',look:'omoRun',x:.22,face:'sad'},{id:'kacho',look:'kachoRun',x:.5,dir:-1},{id:'tsuru',x:.78,dir:-1,face:'happy'}],[['n','<b>全日本選考会。3位までが、日本代表。</b>'],['tsuru','「あら、あなたも？　わたしは4回目」'],['kacho','「腰野。バスの席は……予約、してないからな」'],['omo','「（それは、予約しておいてほしかった）」']]);
 const r=await runRace('sen',{cfg:senCfg()});DB.runs++;if(!r.ok){await gain(grow(0));return}DB.fin++;if(!DB.best||r.t<DB.best)DB.best=r.t;const n=r.rank;
 await ask({tag:'全日本選考会',title:`${n}位`,html:`<p class="rankname">${hm(r.t)}　${r.ent}人中</p><p class="how">${n<=3?'名簿の「職業」の欄に、<b>会社員</b>と書いてあった。':'3位まで、あと少し。<br>「代表にならなくて、ほっとした」（してない）'}</p>${n<=3?'':`<p class="meter">3位のめやす <b>${hm(senCfg().rank[2])}</b>　地方の大会と特訓で、速くなれる</p>`}`,opts:[{t:'つぎへ'}]});
 if(n<=3){DB.sen=Math.min(DB.sen||99,n);keep();await cut('日本代表、決定','腰野 ハムタ（42）会社員',{cls:'red',ms:2000,snd:'fan'});await talk('office',[{id:'shacho',x:.76,dir:-1,face:'happy'},{id:'kacho',x:.52,dir:-1,face:'sad'},{id:'omo',x:.22,face:'wow'}],[['shacho','「わが社から、<b>日本代表</b>が出たぞ！！」'],['kacho','「腰野……。おまえの机、残しておくからな」（泣いている）'],['omo','「有給って、あと何日ありますか」'],['shacho','「<b>ない！！</b>」',{omo:{face:'sad'}},'stamp']])}
 await gain(grow(1))};

/* 世界大会。true を返すとタイトルへ */
const world=async()=>{BANNER='四年に一度の世界大会';SND.bgm('title');await cut('四年に一度の世界大会','そんなに待っていたのは、初めてだ。',{cls:'red',ms:1900,snd:'fan'});
 await talk('world',[{id:'omo',look:'omoRun',x:.2,face:'gasp'},{id:'w1',x:.46,dir:-1},{id:'w2',x:.66,dir:-1},{id:'w3',x:.86,dir:-1}],[['n','選手入場。全員、ふくらはぎが仕上がっている。'],['w1','「（なぜ、ハムスターが？）」'],['w2','「（だれも言わないから、言わないでおこう）」'],['omo','「……世界にも、<b>空気を読む文化</b>があった」'],['n','8週間前まで、エレベーターを待っていた男である。']]);
 const r=await runRace('wld',{cfg:wldCfg()});DB.runs++;if(!r.ok){await talk('bus',[{id:'omo',look:'omoRun',x:.32,face:'sad',pose:'sit'},{id:'bus',x:.72,dir:-1,face:'happy'}],[['bus','「世界大会にも、来ちゃいました」'],['omo','「……知ってる顔で、ほっとしました」']]);await gain(grow(0));return false}
 const n=r.rank,old=DB.wld||99;DB.fin++;DB.wld=Math.min(old,n);if(!DB.best||r.t<DB.best)DB.best=r.t;P.wfin=n;keep();SND.bgm('end');
 if(n<=3)await podium(n);else await talk('world',[{id:'omo',look:'omoRun',x:.3,face:'x',sweat:5},{id:'tsuru',x:.72,dir:-1,face:'happy'}],[['n',`<b>世界 ${n}位。</b>`],['tsuru','「世界で'+n+'番目って、すごいのよ。会社で何番目か、考えてごらん」'],['omo','「……会社では、数えてもらえてない」'],['tsuru','「四年なんて、すぐよ〜」']]);
 await talk('veranda',[{id:'omo',x:.4,face:'happy',cig:1,hold:'beer'}],[['n','その夜。選手村のベランダ。'],['omo','「世界と戦ったあとの、一服とビール。……うまい」','','lighter'],['n','検査の結果は「規則の違反は、ありません」。'],['n','欄外に「<b>ただし、ひどい</b>」とあった。'],['omo','「それは、それ」']]);
 const sh=`「走れハムタ 〜42.195kmの言い訳〜」で世界大会 ${medalT(n)}。記録 ${hm(r.t)}／走った県 ${prefN()}／論破した言い訳 ${r.smash}個`;setScene({draw(c,W,H){ROOMS.night(c,W,H)}});SND.fan();
 await ask({tag:'四年に一度の世界大会',title:n<=3?medalT(n):`世界 ${n}位`,html:`<p class="rankname">${hm(r.t)}　${r.ent}人中</p><p class="how">${['言い訳を置いてきた男、世界の頂点へ。','銀色は、ビールの缶と同じ色だった。','銅の重さは、缶ビール1本ぶん。'][n-1]||'言い訳は、ひとつも通じなかった。'}</p>${n<old?'<p class="newrec">世界大会の最高順位</p>':''}<dl class="res"><div><dt>走った県</dt><dd>${prefN()}／47</dd></div><div><dt>体重</dt><dd>84.2 → ${P.wt.toFixed(1)}kg</dd></div><div><dt>缶ビール／一服</dt><dd>${P.beer}本／${P.cig}回</dd></div></dl><button class="copy" type="button" onclick="copyIt(this)" data-s="${esc(sh)}">結果をコピー</button>`,opts:[{t:'月曜日へ'}]});
 await talk('office',[{id:'omo',x:.28,face:'x',pose:'squat'},{id:'shacho',x:.74,dir:-1,face:'happy'}],[['n','月曜日。ハムタは、ふつうに出社した。階段は、<b>うしろ向き</b>で降りた。'],['shacho',n===1?'「腰野くん、世界一おめでとう！！　それで、この<b>経費</b>なんだが」':'「腰野くん、感動した！！　四年後は<b>金</b>だな！！」',{},'stamp'],['omo',n===1?'「……世界一でも、通らないんですか」':'「……四年後は、46歳です」',{omo:{face:'sad'}}],['n','<b>「明日から本気出す」を、やめた男の話である。</b>']]);
 await gain(grow(1));const e=await ask({tag:medalT(n),title:'このあと、どうする？',html:`<p class="how">走っていない県は、あと<b>${47-prefN()}</b>。</p>`,opts:[{t:'遠征をつづける'},{t:'タイトルへ'}]});if(e===1){P.trip++;P.tph=1;keep();title();return true}return false};

/* 表彰台。金なら花火 */
const podium=n=>stage('表彰式',[
 {t:'「ただいまより、表彰式を行います」',w:''},
 {t:'',auto:1.5,snd:'boom'},
 {w:'omo',t:`「首に、重いものがある。……でも、<b>言い訳じゃない</b>」`,snd:'fan'},
 {w:'',t:n===1?'<b>金メダル。</b>メダルは、種の形をしていない。それでも、ほおに入れた。':`<b>${MEDAL[n-1]}メダル。</b>かんでみた。種ではなかった。`,snd:'clap'}],
 (c,W,H,G,i,t,st,s)=>{const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#1b2350');g.addColorStop(1,'#6a4f95');c.fillStyle=g;c.fillRect(0,0,W,H);landmark(c,W,G,0,'world',V.t);c.fillStyle='#33406e';c.fillRect(0,G,W,H-G);
  if(i>=2)for(let k=0;k<(n===1?7:3);k++){const q=(V.t*.55+k*.31)%1,x=W*(.12+hash(k+(V.t*.55+k*.31|0)*3)*.76),y=G*(.12+hash(k+5)*.34);c.globalAlpha=1-q;for(let a=0;a<14;a++){const z=a/14*6.283,r=ease(q)*64;el(c,x+Math.cos(z)*r,y+Math.sin(z)*r+q*q*26,4,4,['#ffe14d','#ff8fb0','#8fe0ff','#fff'][k%4])}c.globalAlpha=1}
  const w=Math.min(112,W*.28),hs=[84,58,40],xs=[W/2,W/2-w,W/2+w],cs=['#ffd23d','#cfd6de','#d9935a'],ws=['w1','w2'];
  for(const k of[1,2,0]){rr(c,xs[k]-w/2,G+26-hs[k],w,hs[k]+14,4);fs(c,'#fff',INK,3);c.fillStyle=cs[k];c.fillRect(xs[k]-w/2+4,G+30-hs[k],w-8,12);txt(c,k+1,xs[k],G+40-hs[k]/2,24,INK,{d:1})}
  let q=0;for(const k of[0,1,2]){const x=xs[k],y=G+26-hs[k];if(k===n-1){const jump=i===1?Math.sin(Math.min(1,t/.7)*3.14)*46:0;if(i>0){hero(c,x,y-jump,s*.82,{look:0,face:i===1?'gasp':'happy',pose:i>1?'cheer':'stand'});if(i>1||t>.7){const m=y-s*.82*30;ln(c,5,'#d8452e',x-12,m-26,x+3,m+2,x+16,m-26);el(c,x+3,m+10,14,14,INK);el(c,x+3,m+10,11.5,11.5,cs[k])}}}else man(c,x,y,LOOKS[ws[q++]],{s:s*.72,ph:V.t*2+k,face:i===0?'n':'happy',pose:i>2?'cheer':'stand'})}});
