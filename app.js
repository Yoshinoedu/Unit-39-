const apple='./assets/apple.webp', egg='./assets/nasu.webp';
let lessons,qs,game;
const icons={home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',pen:'M4 16 16 4Q18 2 20 4T20 8L8 20 3 21Z M14 6 18 10',game:'M8 6H16Q20 6 21 12L22 17Q22 22 18 19L15 16H9L6 19Q2 22 2 17L3 12Q4 6 8 6Z M6 11H10M8 9V13M15 12H15.2M18 10H18.2',star:'M12 2 15 8.5 22 9.5 17 14.5 18 22 12 18.5 6 22 7 14.5 2 9.5 9 8.5Z',pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',route:'M7 18A2.5 2.5 0 1 1 2 18A2.5 2.5 0 1 1 7 18M7 18H16A3 3 0 0 0 16 12H8A3 3 0 0 1 8 6H21M17 2 21 6 17 10',move:'M3 12H21M12 3V21M8 7 12 3 16 7M8 17 12 21 16 17M7 8 3 12 7 16M17 8 21 12 17 16',next:'M9 5 16 12 9 19',arrow:'M3 12H21M14 5 21 12 14 19',repeat:'M3 11A9 9 0 1 1 5 18M3 4V11H10',sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',check:'M4 13 10 19 21 5'};
function icon(key){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>'}
const $=id=>document.getElementById(id),app=$('app'),key='yoshilinguo39.original.v2';
const blank=()=>({read:[],correct:[],miss:[],scores:[0,0,0,0],round:0});
let state=blank(),saved=true;
try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{saved=false}score()}
function score(){$('xp').innerHTML=icon('star')+(state.read.length*5+state.correct.length*10)+' XP'}
function unique(a,n){if(!a.includes(n))a.push(n)}
function btn(label,action,cls='btn'){return '<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'}
function link(t,id,cls='mini'){return btn(t,"go('"+id+"')",cls)}
function meter(a,b){return '<div class="meter"><i style="width:'+100*a/b+'%"></i></div>'}
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const tabs=[['home','ホーム','home'],['learn','解説','book'],['quiz','問題演習','pen'],['review','復習','repeat'],['game','ゲーム','game']];
$('logo').src=apple;
function go(id){if(location.hash==='#'+id)render();else location.hash=id}
function render(){
 let page=location.hash.slice(1)||'home',active=page.startsWith('read')?'learn':page;
 if(!tabs.some(t=>t[0]===active))active='home';
 $('nav').innerHTML=tabs.map(([id,name,ico])=>link(icon(ico)+name,id,'nav'+(active===id?' active':''))).join('');
 score();if('speechSynthesis' in window)speechSynthesis.cancel();
 if(/^read[0-2]$/.test(page))readLesson(+page.at(-1));else if(active==='game')showGame('ready');else if(active==='quiz')quizMenu();else if(active==='review')review();else if(active==='learn')learn();else home();
 window.scrollTo(0,0)
}

function tile(name,subtitle,ico,color,action,done,total){
 return '<button class="tile" onclick="'+action+'"><span class="badge '+color+'">'+icon(ico)+'</span><span class="grow"><strong>'+name+'</strong><small>'+subtitle+'</small></span>'+(total?'<span class="num">'+done+' / '+total+meter(done,total)+'</span>':'')+icon('next')+'</button>'
}
function lessonTiles(){return lessons.map(([name,sub,ico,col,items],i)=>tile(name,sub,ico,col,"go('read"+i+"')",items.filter((_,j)=>state.read.includes(i*100+j)).length,items.length)).join('')}
function home(){
 const n=state.read.length,c=state.correct.length,pct=Math.round(100*(n+c)/52);
 const next=lessons.findIndex((l,i)=>l[4].some((_,j)=>!state.read.includes(i*100+j)));
 app.innerHTML='<section class="hero"><div class="scene"><i class="hill"></i><i class="hill two"></i><img class="mas" src="'+apple+'" alt="ヨシリンゴ"><img class="mas b" src="'+egg+'" alt="ヨシナス"><i class="spark">✦</i><i class="spark s2">✦</i><i class="spark s3">✦</i></div><div class="eyebrow">LESSON 39</div><h1>前置詞①</h1><p>場所や時間、動きにぴったりの前置詞を選ぼう。</p>'+link((n+c===0?'学習をはじめる':pct===100?'もう一度練習する':'続きから学ぶ')+icon('arrow'),next<0?'quiz':'read'+next,'btn')+'</section><div class="grid"><section><h2>学習ステップ</h2>'+lessonTiles()+tile('問題演習','全35問の4択クイズ・英作文','pen','purple',"go('quiz')",c,35)+'</section><aside><h2>学習の進み具合</h2><div class="card progress"><div class="stack"><div class="ring" style="--p:'+pct+'%"><b>'+pct+'%</b></div><div><p>例文　'+n+' / 17</p><p>正解　'+c+' / 35</p></div></div>'+link(icon('repeat')+'復習する（'+state.miss.length+'問）','review')+'</div>'+tile('ジェスチャー対決','4チームで挑戦・全30問','game','orange',"go('game')")+'<p class="muted">'+(saved?'このブラウザに進捗を保存します。':'この環境では進捗を保存できません。')+'</p>'+btn('学習記録をリセット','resetStudy()','reset')+'</aside></div>';
}
function resetStudy(){if(confirm('例文・正解・復習の記録を消しますか？')){state.read=[];state.correct=[];state.miss=[];save();home()}}
function learn(){app.innerHTML='<div class="page"><h1>前置詞の使い分け</h1><p class="lead">基本例文17文と関連表現を、順番に確認しよう。</p>'+lessonTiles()+link('問題演習へ','quiz','btn')+'</div>'}
function say(t){if(!('speechSynthesis'in window)){alert('このブラウザは音声読み上げに対応していません。');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.88;speechSynthesis.speak(u)}
function readLesson(i,j){
 const [name,sub,ico,col,items]=lessons[i];if(j===undefined)j=Math.max(0,items.findIndex((_,idx)=>!state.read.includes(i*100+idx)));
 const [word,title,en,ja,note,terms]=items[j],id=i*100+j;
 const scene=game[[[7,8,16,15,12,14],[12,28],[19,18,4,2,6,11,3,9,10]][i][j]];
 let highlight=en.replace(new RegExp('\\b('+(word==='from … to …'?'from|to':word)+')\\b','gi'),'<span class="tag">$1</span>');
 app.innerHTML='<section class="page"><div class="flex">'+link('‹ 解説一覧','learn')+'<b>'+name+'　'+(j+1)+' / '+items.length+'</b></div>'+meter(j+1,items.length)+'<div class="actions">'+items.map((v,k)=>btn((state.read.includes(i*100+k)?'✓ ':'')+v[0],'readLesson('+i+','+k+')',k===j?'btn':'mini')).join('')+'</div><article class="card"><h2><span class="tag">'+word+'</span>　'+title+'</h2><div class="example"><div class="english">'+highlight+' <button aria-label="英文を聞く" class="sound" id="speak">'+icon('sound')+'</button></div><p>'+ja+'</p></div><p>'+note+'</p><h3>別の場面でも確認しよう</h3><div class="stack visual"><img alt="'+scene[1]+'" src="'+scene[3]+'"><div><b>'+scene[0]+'</b><p>'+scene[1]+'</p></div></div><h3>関連表現</h3>'+terms.split('｜').map(f=>'<div class="phrase">'+f+'</div>').join('')+'</article><div class="flex">'+(j?btn('前へ','readLesson('+i+','+(j-1)+')','mini'):link('一覧へ','learn'))+btn((j<items.length-1?'確認して次へ':i<2?'次のステップへ':'問題演習へ')+icon('arrow'),'complete('+i+','+j+')')+'</div></section>';
 $('speak').onclick=()=>say(en);scrollTo(0,0)
}
function complete(i,j){unique(state.read,100*i+j);save();if(j+1<lessons[i][4].length)readLesson(i,j+1);else go(i<2?'read'+(i+1):'quiz')}
const groups=[['Exercises 1','前置詞を補う',0,6],['Exercises 2','日本語に合う語を選ぶ',6,12],['Exercises 3','場面に合う表現を選ぶ',12,17],['Exercises 4','語句を補う',17,21],['Write!','日本語から英文を作る',21,23],['追加トレーニング','時間・移動・熟語の復習',23,35]];
function range(a,b){return Array.from({length:b-a},(_,k)=>a+k)}
function quizMenu(){app.innerHTML='<section class="page"><h1>問題演習</h1><p>全35問を4択で練習できます。Write! では自分で英文を入力することもできます。</p><div class="actions">'+btn('全35問をシャッフル','start(shuffle(range(0,35)))')+btn('未正解の問題から','unanswered()','mini')+'</div>'+groups.map(([title,sub,a,b],i)=>tile(title,sub,'pen',['green','blue','orange','purple'][i%4],'start(range('+a+','+b+'))',range(a,b).filter(k=>state.correct.includes(k)).length,b-a)).join('')+'</section>'}
function unanswered(){let list=range(0,35).filter(k=>!state.correct.includes(k));if(list.length)start(list);else alert('全35問に正解しました！')}
function review(){app.innerHTML='<section class="page"><h1>間違えた問題</h1><p class="lead">正解すると、このリストから外れます。</p>'+(state.miss.length?btn('まとめて復習する','start([...state.miss])')+'<div class="actions"></div>'+state.miss.map(n=>tile(qs[n][4],qs[n][0]==='___'?'英作文':qs[n][0],'repeat','orange','start(['+n+'])')).join(''):'<article class="card center"><img width="110" src="'+apple+'" alt=""><h2>復習待ちの問題はありません</h2>'+link('問題演習へ','quiz','btn')+'</article>')+'</section>'}
let session;
function start(ids){session={ids,pos:0,hits:0,wrong:[],answered:false};question()}
function question(typing=false){
 const {ids,pos,hits,wrong}=session;scrollTo(0,0);
 if(pos===ids.length){app.innerHTML='<section class="page card center"><img src="'+apple+'" width="120" alt=""><h1>'+hits+' / '+ids.length+' 問正解！</h1><p>'+(wrong.length?'もう一度、間違えた問題に挑戦しよう。':'全問正解！')+'</p><div class="actions" style="justify-content:center">'+(wrong.length?btn('間違えた問題に再挑戦','start(session.wrong.slice())'):btn('もう一度','start(session.ids.slice())'))+link('演習一覧','quiz')+link('ホームへ','home')+'</div></section>';return}
 session.answered=false;const n=ids[pos],[q,ans,distractors,note,jp]=qs[n],writing=n===21||n===22,isWrite=writing&&typing;
 app.innerHTML='<section class="page"><div class="flex">'+link('‹ 演習を終了','quiz')+'<b>'+(pos+1)+' / '+ids.length+'</b></div>'+meter(pos+1,ids.length)+'<article class="card"><span class="eyebrow">'+groups.find(g=>n>=g[2]&&n<g[3])[0]+'</span><h2 style="margin-top:15px">'+jp+'</h2>'+(writing?btn(isWrite?'4択で解く':'自分で英文を入力する','question('+(!isWrite)+')','mini mode'):'')+(isWrite?'<form id="write"><input id="answer" aria-label="英作文" required autocomplete="off" placeholder="英文を入力"><div class="actions"><button class="btn">答え合わせ</button></div></form>':(writing?'':'<div class="english">'+q.replace('___','<span class="tag">(　　 )</span>')+'</div>')+'<div id="options"></div>')+'<div id="feedback" aria-live="polite"></div></article></section>';
 if(isWrite)$('write').onsubmit=e=>{e.preventDefault();if($('answer').value.trim())judge($('answer').value)};else for(const opt of shuffle([ans.split('|')[0],...distractors.split('|')])){let b=document.createElement('button');b.className='choice';b.textContent=opt;b.onclick=()=>judge(opt,b);$('options').append(b)}
}
function norm(s){return s.normalize('NFKC').toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ')}
function judge(v,b){
 if(session.answered)return;session.answered=true;let n=session.ids[session.pos],[q,ans,ds,note]=qs[n],answers=ans.split('|'),ok=answers.some(a=>norm(a)===norm(v)),sentence=q.replace('___',answers[0]==='前置詞なし'?'':answers[0]).replace(/ +/g,' ');
 if(ok){session.hits++;unique(state.correct,n);state.miss=state.miss.filter(k=>k!==n)}else{unique(state.miss,n);session.wrong.push(n)}
 save();document.querySelectorAll('.choice,#write button,#answer,.mode').forEach(a=>a.disabled=true);if(b)b.style.borderColor=ok?'#249863':'#c76c41';
 $('feedback').innerHTML='<div class="'+(ok?'good':'bad')+'"><b>'+(ok?'正解！':b?'もう一度確認しよう':'解答例と見比べよう')+'</b><p class="speak">'+sentence+'<button id="listen" aria-label="例文を聞く">'+icon('sound')+'</button></p><p>'+note+'</p>'+(answers.length>1&&b?'<p>別解　'+answers.slice(1).join(' / ')+'</p>':'')+(!b&&!ok?'<small>登録した解答例との一致で判定します。別の正しい表現もあります。</small>':'')+'</div><div class="actions">'+btn(session.pos+1===session.ids.length?'結果を見る':'次の問題へ','session.pos++;question()')+'</div>';
 $('listen').onclick=()=>say(sentence);$('feedback').scrollIntoView({block:'nearest'})
}
let gameMode='ready';
function showGame(mode){
 gameMode=mode;const n=state.round,[en,jp,tip,img]=game[n],set=Math.max(0,Math.floor((n-1)/6));
 const list=game.slice(set*6+1,set*6+7);
 const title=n?'第'+n+'問 / 30':'練習問題';
 let screen='';
 if(mode==='ready')screen='<div class="hide"><h2>'+title+'</h2><p>代表4人だけが画面を見よう。席の人は目を閉じてね。</p></div>';
 if(mode==='show')screen='<div class="card flex stage"><img class="picture" src="'+img+'" alt="お題のイラスト"><div class="grow"><div class="tag">'+title+'　代表のお題</div><div class="english">'+en+'</div><p>'+jp+'</p><p class="hint">'+tip+'</p></div></div>';
 if(mode==='act')screen='<div class="hide"><h2>ジェスチャースタート！</h2><p>わかった人は挙手して、英語で答えよう。</p></div>';
 if(mode==='list')screen='<div class="card"><h3>セット '+(set+1)+' のお題一覧</h3>'+[2,5,0,4,1,3].map(i=>'<p class="speak">'+list[i][0]+'</p>').join('')+'</div>';
 if(mode==='end')screen='<div class="hide"><h2>結果発表</h2><p>'+state.scores.map((v,i)=>v===Math.max(...state.scores)?'チーム '+'ABCD'[i]:'').filter(Boolean).join('・')+'　'+Math.max(...state.scores)+' 点</p></div>';
 app.innerHTML='<section class="game"><div class="flex"><h2 style="margin:0">ジェスチャー対決</h2><select id="round" aria-label="問題を選択">'+game.map((q,i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+(i?'第'+i+'問':'練習')+'</option>').join('')+'</select></div><details><summary>遊び方</summary>各チームの代表1人ずつが同じお題を確認。先生が「お題を隠す」を押したら全員が目を開け、代表4人は無言で演じます。挙手して正しい英文を言えた人のチームに＋1。練習は得点なし。6問ずつ全5セットです。<br>セットの冒頭に一覧を見せ、各問で代表を交代しましょう。</details><div class="scores">'+state.scores.map((v,i)=>'<div class="team">チーム '+'ABCD'[i]+'<div>'+btn('−','point('+i+',-1)','')+'<b>'+v+'</b>'+btn('＋','point('+i+',1)','')+'</div></div>').join('')+'</div>'+screen+'<div class="actions">'+btn(mode==='show'?'お題を隠す':mode==='list'?'一覧を閉じる':'代表にお題を見せる',"showGame('"+(mode==='show'?'act':mode==='list'?'ready':'show')+"')")+btn(n===30?'結果発表':!n?'本番へ':'次のお題へ','advance()','mini')+btn('セット一覧を表示',"showGame('list')",'mini')+btn('最初からやり直す','restartGame()','reset')+'</div></section>';
 $('round').onchange=e=>{state.round=Number(e.target.value);save();showGame('ready')}
}
function advance(){if(state.round===30){showGame('end');return}state.round++;save();showGame('ready')}
function point(i,d){if(!state.round){alert('練習問題は得点なしです。');return}state.scores[i]=Math.max(0,state.scores[i]+d);save();showGame(gameMode)}
function restartGame(){if(confirm('4チームの得点を消して練習に戻りますか？')){state.round=0;state.scores=[0,0,0,0];save();showGame('ready')}}

function openLesson(data) {
  ({lessons,qs,game}=data);
  document.getElementById('lock').remove();
  document.getElementById('login-style').remove();
  document.getElementById('site').hidden=false;
  window.addEventListener('hashchange',render);
  render();
}
