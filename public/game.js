const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const key='greatChristmas2026-v1';
let g, draft, muted=false, audio;
try {g=JSON.parse(localStorage.getItem(key));} catch {}
// Keep the family's history separate from the resumable single-screen match.
const historyKey='christmas-asked-v1';
const knownIds=new Set(questions.flat().map(q=>q.id));
const seen=new Set();
function storageWarning(){
 const warning=$('#storageWarning');
 if(warning)warning.hidden=false;
}
function rememberQuestions(ids=[]){
 try{
  const stored=JSON.parse(localStorage.getItem(historyKey)||'[]');
  for(const id of stored)if(knownIds.has(id))seen.add(id);
 }catch{storageWarning()}
 for(const id of ids)if(knownIds.has(id))seen.add(id);
 try{localStorage.setItem(historyKey,JSON.stringify([...seen]))}catch{storageWarning()}
 return [...seen];
}
rememberQuestions(g?.used);
function save(){
 g.used=rememberQuestions(g.used);
 try{localStorage.setItem(key,JSON.stringify(g))}catch{storageWarning()}
}
// Backups contain played IDs only. Never transfer profiles, scores or room tickets.
function historyBackup(){
 return {format:'christmas-history-v1',questions:rememberQuestions(),cards:usedCards(),
  eyes:seenEyes(),songs:[...songHistory()]};
}
function mergeHistory(data){
 const valid=(list,check)=>Array.isArray(list)&&list.every(check);
 if(data?.format!=='christmas-history-v1'||!valid(data.questions,id=>knownIds.has(id))||
    !valid(data.cards,validCardId)||!valid(data.eyes,n=>Number.isInteger(n)&&n>=0&&n<20)||
    !valid(data.songs,title=>songTitles.some(t=>t.toLowerCase()===title)))return false;
 rememberQuestions(data.questions);
 saveCards([...usedCards(),...data.cards]);
 rememberEyes(data.eyes);
 rememberSongs(data.songs);
 return true;
}
function downloadHistory(){
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(historyBackup())],{type:'application/json'}));
 link.download='christmas-history.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
async function importHistory(file){
 if(!file)return;
 try{
  if(file.size<=65536&&mergeHistory(JSON.parse(await file.text()))){
   historyDialog('History combined. Your existing history has been kept.');
   return;
  }
 }catch{}
 $('#historyStatus').textContent='Choose a valid Christmas Challenge history file.';
}
function historyDialog(message=''){
 rememberQuestions();
 const counts=questions.map(pack=>levels.map((_,age)=>
  pack.filter(q=>q.age===age&&!seen.has(q.id)).length));
 const row=(title,values)=>`<tr><th scope="row">${title}</th>${values.map(n=>`<td>${n}</td>`).join('')}</tr>`;
 modal.innerHTML=`<h3>Question history</h3>
 <p>${seen.size} trivia question${seen.size===1?'':'s'} asked · ${knownIds.size-seen.size} remaining. Swaps and skips count too.</p>
 <p>${usedCards().length} special clues · ${seenEyes().length} celebrity photos · ${songHistory().size} tunes played</p>
 <table class="history"><caption>Questions remaining</caption>
 <thead><tr><th>Category</th><th>Junior</th><th>Challenger</th><th>Adult</th></tr></thead>
 <tbody>${cats.map((c,i)=>row(c,counts[i])).join('')}</tbody></table>
 <p>History is saved on this browser. To change hosts, download it here and import it on the new host.</p>
 <input hidden type="file" id="historyFile" accept=".json,application/json">
 <div class="actions">${btn('downloadHistory','Download history')}${btn('importHistory','Import history')}</div>
 <p role="status" id="historyStatus">${esc(message)}</p>
 <div class="actions">${seen.size?btn('resetHistory','Reset history'):''}${btn('close','Done','primary')}</div>`;
 $('#historyFile').onchange=e=>importHistory(e.target.files[0]);
 if(!modal.open)modal.showModal();
}
function resetHistory(){
 if(!confirm('Make previously asked questions available again in both modes? This cannot be undone.'))return;
 // Keep an in-progress question excluded if the host resumes a board game.
 const keep=g?.phase==='quiz'?[g.q.id]:[];
 try{
  if(g)localStorage.setItem(key,JSON.stringify({...g,used:keep}));
  localStorage.setItem(historyKey,JSON.stringify(keep));
 }catch{storageWarning();return}
 if(g)g.used=keep;
 seen.clear();modal.close();historyDialog();
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const btn=(a,t,c='')=>`<button data-act="${a}" class="${c}">${t}</button>`;
function chime(...notes){
 if(muted)return;
 try{
 audio??=new AudioContext();audio.resume();
 notes.forEach((freq,i)=>{const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.13;
 o.frequency.value=freq;v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.7);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.72)});
 }catch{}
}
for(let i=0;i<65;i++){
 const flake=document.createElement('i'),size=1+Math.random()*4;
 flake.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${8+Math.random()*15}s;animation-delay:-${Math.random()*25}s`;
 $('#snow').append(flake);
}

let countdown,clockOffset=0,lastTick;
function timerBar(deadline,age,label='Time left',duration=questionMs(age,g.settings)){
 return `<div class="countdown" role="timer" data-end="${deadline}" data-duration="${duration}">
  <span>${label}</span><div><i></i></div><b></b></div>`;
}
function tick(){
 if(muted||!audio||audio.state!=='running')return;
 const tone=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
 tone.frequency.value=1050;
 gain.gain.setValueAtTime(.12,now);
 gain.gain.exponentialRampToValueAtTime(.001,now+.07);
 tone.connect(gain).connect(audio.destination);
 tone.start(now);tone.stop(now+.08);
}
function stopCountdown(){
 clearInterval(countdown);
 countdown=null;
}
function runCountdown(local=false){
 stopCountdown();
 const bars=[...main.querySelectorAll('.countdown')];
 if(!bars.length)return;
 function paint(){
  if(!bars[0].isConnected)return stopCountdown();
  const now=Date.now()+(local?0:clockOffset);
  let live=false;
  for(const bar of bars){
   const end=Number(bar.dataset.end),ms=Math.max(0,end-now),seconds=Math.ceil(ms/1000);
   live||=ms>0;
   bar.querySelector('i').style.transform='scaleX('+Math.min(1,ms/bar.dataset.duration)+')';
   if(bar.dataset.seconds===String(seconds))continue;
   bar.dataset.seconds=seconds;
   bar.querySelector('b').textContent=seconds+'s';
   bar.classList.toggle('urgent',seconds<=5);
   if(seconds>0&&seconds<=5&&lastTick!==end-seconds*1000){
    lastTick=end-seconds*1000;
    tick();
   }
  }
  if(live)return;
  stopCountdown();
  if(local){if(engine(g,questions).expire())render()}
  else main.querySelectorAll('[data-act^="answer:"],[data-act^="submit:"],[data-act^="wager:"],[data-act^="power:"],[data-act="lockGuess"],[data-act="swap"]').forEach(b=>b.disabled=true);
 }
 countdown=setInterval(paint,50);
 paint();
}
function home(){
 stopCountdown();
 main.innerHTML=`<section class="hero"><div class="kicker">✦ The Great ✦</div><h1>Christmas<br><em>Challenge</em></h1><div class="row">${g&&g.phase!=='win'?btn('resume','Resume game','primary')+btn('setup','New game'):btn('setup','Single screen')}</div><div class="actions">${btn('host','Host with phones','primary')}${btn('join','Join a room')}${btn('history','Question history')}</div></section>`;
}
function rules(){
 modal.innerHTML=`<h3>Beat the clock</h3><p>The host sets the timer in Game settings. The default is 20 seconds. The final five seconds tick with sound on. Missed answers earn nothing and lose any wager. In Double or Nothing, they cost up to 2 points. Results appear when everyone has answered or run out of time.</p><h3>Everyone answers</h3><p>Connect 1–8 phones, then choose Everyone answers. Each round has one question per age group in the same category. Tap once to lock in. Correct answers earn one point in regular rounds. The leaderboard shows position changes, answer times and consecutive correct answers after each reveal. There’s no speed bonus. The host chooses categories, quiz length and optional extra rounds. Santa’s Final Gamble adds up to five double-point questions when enabled. In Movie Emoji Quiz, decode the film title. In Where in the World, identify the country. In Only Connect, find the link between four clues. Guess the year of an event, recognise a logo or identify a person from three hints. In Closest Wins, enter a whole number on your phone and lock it in. Everyone tied for nearest gets one point. Solo players score within 10% of the answer. The highest average per team wins. On the last question you see the category first. Wager 0–5 of your own points in secret. A correct answer earns 2 plus your wager. A wrong or missed answer loses the wager. In Celebrity Eyes, identify the person from just their eyes. In Name that tune, listen to the host speakers and choose the song on your phone.</p><h3>Player power-ups</h3><p>Enable power-ups in Game settings. Before answering a regular question, tap 50/50 to keep two choices, +10s to extend your own timer or 2× to earn two points if correct. Each player gets one of each per game. Use only one per question. Special rounds, Smudge’s challenges and the finale have their own rules.</p><h3>Smudge’s Mischief</h3><p>Turn this on in Game settings for Everyone answers. Every 5–10 regular questions Smudge changes the rules. Read the challenge together, then play or skip it. A skipped challenge becomes a normal question. Special quizzes and the grand final are safe.</p><h3>Board game</h3><p>Only the 1–8 players connected at the start take part in phone games. Choose Host with phones on the TV and scan the QR code on each phone. Choose your own character. The active player rolls and answers. The host advances after each answer and can play for anyone. Choose six individuals, three pairs or two teams of three. Tap a character to change it. The named player answers for the team, with questions matched to their age.</p>
 <p>Roll the die and choose a glowing stop in either direction. If you land on a colour you own, choose any missing colour. A six gives free choice too.</p>
 <p>Get the answer right to earn that bauble. Each side can swap one regular question per game. Take turns whether you get it right or wrong.</p>
 <p>Collect your target number of different colours to go straight to the tree. Get three right out of five to win. Miss out and you can try the final again on your next turn.</p>${btn('close','Got it','primary')}`;
 modal.showModal();
}
function setup(phones=false){
 const count=phones?8:6;
 draft={phones,mode:phones?count:3,target:6,players:tokens.slice(0,count).map((token,i)=>({token,name:'',age:[2,0,2,1][i]??2}))};
 form();
}
function resizePlayers(count){
 readForm();
 const wasIndividual=draft.mode===draft.players.length;
 // Keep entered names and ages when resizing back up during setup.
 draft.reserve??=[];
 while(draft.players.length>count)draft.reserve.push(draft.players.pop());
 while(draft.players.length<count){
  const p=draft.reserve.pop()??{name:'',age:2};
  const free=token=>!draft.players.some(other=>other.token===token);
  if(!p.token||!free(p.token))p.token=tokens.find(free);
  draft.players.push(p);
 }
 if(wasIndividual||count<=2)draft.mode=count;
 else if(draft.mode!==2)draft.mode=Math.ceil(count/2);
 form();
}
function form(){
 const count=draft.players.length;
 const modes=[[count,count===1?'Solo':'Individuals']];
 if(count>=3)modes.push([2,'Two teams']);
 if(count>=5)modes.push([Math.ceil(count/2),count%2?'Pairs + one solo':'Pairs']);
 const options=(a,k)=>a.map(([v,t])=>btn(k+':'+v,t,draft[k]===v?'chosen':'')).join('');
 main.innerHTML=`<section class="card"><div class="kicker">Mobile edition · 3.2</div><h3>Who’s playing?</h3>
 ${draft.phones?'':'<div class="row playerCount" role="group" aria-label="Number of players">Players '+Array.from({length:8},(_,i)=>btn('count:'+(i+1),i+1,count===i+1?'chosen':'')).join('')+'</div>'}
 ${count<3?'':'<div class="row">'+options(modes,'mode')+'</div>'}
 <p>${draft.phones?'Only connected players take part. Open the lobby for 1–8 players.':'Tap a character to change it. Open the phone lobby to let everyone answer at once.'}</p>
 ${draft.phones?'<details><summary>Optional seat names, characters and ages</summary>':''}
 ${draft.players.map((p,i)=>`<div class="line"><label for="p${i}">${draft.mode===count?'Solo':'Team '+(1+Math.floor(i*draft.mode/count))}</label>
 ${btn('token:'+i,p.token)}<input id="p${i}" maxlength="18" aria-label="Player ${i+1} name" placeholder="Player ${i+1}" value="${esc(p.name)}">
 <select aria-label="Player ${i+1} age group">${levels.map((l,j)=>`<option value="${j}" ${j===p.age?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}
 ${draft.phones?'</details>':''}
 <div class="choices">Play to ${options([[3,'3 baubles'],[4,'4 baubles'],[6,'6 baubles']],'target')}</div>
 ${settingsButton()}
 <div class="actions">${btn('home','Back')}${draft.phones?'':btn('start','Play on one screen')}${btn('openphones','Open phone lobby →','primary')}</div></section>`;
}
function readForm(){
 document.querySelectorAll('.line').forEach((el,i)=>Object.assign(draft.players[i],{name:el.querySelector('input').value,age:+el.querySelector('select').value}));
}
function start(){
 if(preferences.categories.length<draft.target){alert('Select at least '+draft.target+' categories for this board.');return}
 g=newMatch({...draft,settings:preferences},rememberQuestions());festive('bells');render()
}
const team=()=>g.teams[g.turn],player=()=>team().members[team().index];
const name=p=>p.token+' '+esc(p.name);
const individuals=()=>g.teams.every(t=>t.members.length===1);
const teamName=i=>'Team '+(g.teams[i].number??i+1);
const label=(t,i)=>individuals()?name(t.members[0]):t.members.map(p=>p.token).join('')+' '+teamName(i);
const dots=t=>cats.map((c,i)=>`<i class="dot" title="${c}" style="--fill:${t.won.includes(i)?colours[i]:'transparent'}"></i>`).join('');
// Equal scores share a position. Compare unrounded scores before formatting.
function rankRows(rows){
 const place=(row,key)=>1+rows.filter(other=>other[key]>row[key]).length;
 return rows.map(row=>{
  const rank=place(row,'score');
  return {...row,rank,change:place(row,'before')-rank};
 }).sort((a,b)=>a.rank-b.rank);
}
function movement(n){
 return n?`<span class="${n>0?'up':'down'}" aria-label="${n>0?'Up':'Down'} ${Math.abs(n)} places">${n>0?'▲':'▼'}${Math.abs(n)}</span>`:'';
}
function responseStats(ms,streak){
 return (ms==null?'':' · '+(ms/1000).toFixed(1)+'s')+(streak>=2?' · 🔥 '+streak+' in a row':'');
}
function boardRanks(){
 const earned=g.phase==='quiz'&&!g.final&&g.q.selection!==null&&g.q.selection===g.q.answers[0];
 return rankRows(g.teams.map((t,i)=>({
  i,t,score:t.won.length,before:t.won.length-Number(earned&&i===g.turn)
 })));
}
function boardLeaders(){
 return `<section class="boardLeaders"><h4>Live leaderboard · Baubles</h4>
 <div>${boardRanks().map(({rank,t,i,score,change})=>
  `<div class="${i===g.turn?'current':''}">#${rank} ${label(t,i)} ${movement(change)} <b>${score}/${g.target}</b></div>`
 ).join('')}</div></section>`;
}
function score(){
 return '<div class="score">'+boardRanks().map(({t,i,rank})=>`<div class="${i===g.turn?'active':''}">#${rank} ${label(t,i)} · ${t.won.length}/${g.target}<br>${dots(t)}</div>`).join('')+'</div>';
}
const currentRules=()=>engine(g,g.used?questions:undefined);
const destinations=()=>currentRules().destinations();
function empty(){
 main.innerHTML=`<section class="card"><h3>No fresh questions left for this turn</h3>
 <p>All eligible questions for ${levels[player().age]} have been asked. ${g.used?'Return home':'Close the room'} to review question history.</p>
 ${g.used?btn('home','Return home','primary'):btn('end','Close room','primary')}</section>`;
}
function board(){
 const t=team(),choices=destinations(),ready=t.won.length>=g.target;
 if(g.roll&&!ready&&!choices.length)return empty();
 main.innerHTML=`<section class="board">${score()}<div class="track">
 ${cats.map((c,i)=>{
 const live=choices.includes(i);
 return `<button class="stop ${live?'live':''}" data-act="go:${i}" ${live?'':'disabled'} style="--t:${colours[i]}"><b>${icons[i]}</b>${c}${t.won.includes(i)?' ✓':''}<span>${t.pos===i?'Here '+player().token:''}</span></button>`
 }).join('')}
 <div class="hub"><small>${individuals()?'Your turn':teamName(g.turn)}</small><h3>${name(player())}</h3>
 ${ready?btn('final','🎄 Grand final','primary'):g.roll?`<span class="die">${'⚀⚁⚂⚃⚄⚅'[g.roll-1]}</span><p>Rolled ${g.roll} · Choose a glowing stop</p>`:btn('roll','⚄ &nbsp; Roll the die','primary')}
 </div></div>${btn('home','Save & exit')}</section>`;
}
function quiz(){
 const q=g.q,answered=q.selection!==null,ok=q.selection===q.answers[0],f=g.final,t=team();
 main.innerHTML=`<section class="card">
 <div class="kicker">${f?'Grand final · '+f.hits+' correct · '+f.count+' of 5 answered':icons[q.c]+' '+cats[q.c]}</div>
 <p>${name(player())} · ${levels[q.age]}${f?' · '+cats[q.c]:''}</p>
 ${answered?'':timerBar(q.deadline,q.age)}
 ${q.picture?'<div class="picture">'+q.picture+'</div>':''}<h3>${q.title}</h3>
 <div class="answers">${q.options.map((v,i)=>`<button data-act="answer:${i}" ${answered?'disabled':''} class="${!answered?'':v===q.answers[0]?'right':v===q.selection?'wrong':''}">${v}</button>`).join('')}</div>
 ${answered?`<div class="result">${ok?(f?'Correct!':'Correct! You earned a bauble.'):(q.timedOut?'Time’s up! The answer was ':'The answer was ')+q.answers[0]+'.'}${responseStats(q.elapsed,player().streak)}</div>
 ${boardLeaders()}
 <div class="actions">${btn('next',f?(f.hits===3?'Light the tree':f.count-f.hits===3?'Pass the turn':'Next question'):t.won.length>=g.target?'Enter grand final':'Next turn →','primary')}</div>`:
 '<div class="actions">'+(currentRules().canSwap()?btn('swap','↻ Swap question (1)'):'')+btn('home','Save & exit')+'</div>'}
 </section>`;
}
function win(){
 main.innerHTML=`<section class="card"><div class="picture">✨🎄✨</div><small>Christmas champions</small><h2>${team().members.map(name).join(' & ')}</h2><p>Three correct in the grand final!</p>
 ${g.teams.map((t,i)=>`<p>${label(t,i)} &nbsp; ${dots(t)} · ${t.points} correct</p>`).join('')}
 ${awards()}
 ${btn('setup','Play again','primary')}</section>`;
}
function render(){
 if(g.phase==='quiz'&&g.q.selection===null){
  // Saved games from before timed questions have no deadline.
  g.q.deadline??=Date.now()+questionMs(g.q.age,g.settings);
  engine(g,questions).expire();
 }
 save();({board,quiz,win,empty})[g.phase]();
 runCountdown(true);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [a,v]=b.dataset.act.split(':'),i=Number(v);
 // Unlock audio during a gesture, including when a phone joins a room.
 if(!muted&&(!audio||audio.state==='suspended'))chime();
 if(settingsAction(b.dataset.act))return;
 if(typeof networkClick==='function'&&networkClick(b.dataset.act))return;
 switch(a){
 case 'home':home();break;
 case 'history':historyDialog();break;
 case 'downloadHistory':downloadHistory();break;
 case 'importHistory':$('#historyFile').click();break;
 case 'resetHistory':resetHistory();break;
 case 'rules':rules();break;
 case 'close':modal.close();break;
 case 'sound':muted=!muted;if(muted)stopFestive();b.textContent=muted?'Sound off':'Sound on';chime(784);break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();break;
 case 'setup':setup();break;
 case 'count':resizePlayers(i);break;
 case 'mode':case 'target':readForm();draft[a]=i;form();break;
 case 'token':readForm();const p=draft.players[i];do{p.token=tokens[(tokens.indexOf(p.token)+1)%tokens.length]}while(draft.players.some(x=>x!==p&&p.token===x.token));form();break;
 case 'start':readForm();if(!g||g.phase==='win'||confirm('Replace the saved game?'))start();break;
 case 'resume':render();break;
 default:
 if(g)g.used=rememberQuestions(g.used);
 if(g){
  const rules=engine(g,questions),now=Date.now();
  if(rules.expire(now))render();
  else if(rules.move(b.dataset.act,now)){render();effects(a)}
 }
 }
});
function effects(a){
 if(a==='roll'){chime(440,554);$('.die')?.animate([{transform:'rotate(-180deg) scale(.4)'},{transform:'rotate(0)'}],350)}
 if(a==='answer')stopFestive();
 if(g.phase==='win')festive('win');
 else if(g.phase==='quiz'&&g.final&&g.q.selection===null)festive('roll');
 else if(a==='begin')festive('bells');
}
home();
