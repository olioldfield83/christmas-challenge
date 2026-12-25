// The server owns connected matches. Each tab retains its own seat on refresh.
const roomKey='christmas-seat-2',queryCode=new URLSearchParams(location.search).get('room');
let available=[],occupied=[],chosenSeat,identityName='',character,ageGroup;
const characterNames=['Santa','Snowman','Reindeer','Penguin','Elf','Cookie','Polar bear','Present','Sleigh','Bell','Fox','Rabbit','Owl','Squirrel','Mouse','Cat face','Cat'];
let socket,room,ticket,links=[],linkIndex=0,panel=false,joinCode='',waiting=false;
const headerButton=$('header>button');
const banner=document.createElement('aside');
$('header').after(banner);
const eyeKey='christmas-eyes-v1';

function resetRoomDeck(deck){
 if(room?.lobby&&room.seat===-1)socket.emit('command',{action:'resetDeck:'+deck,rev:room.rev});
}
function seenEyes(){
 return readSpecial(eyeKey).filter(Number.isInteger);
}
function rememberEyes(ids){
 saveSpecial(eyeKey,[...seenEyes(),...ids]);
}
// Older Picture round clues also appeared in Movie Emoji Quiz. Carry them
// over once, before the replacement pictures can be drawn with the same IDs.
function migratePictureHistory(){
 const marker='christmas-picture-history-v2';
 try{if(localStorage.getItem(marker))return}catch{storageWarning()}
 const legacy={'3-4':1,'3-15':0,'3-16':9,'3-21':3,'3-22':19,'3-26':10,
  '3-1-21':6,'3-36':5,'3-2-29':25,'3-2-36':34,'3-2-39':32};
 const movies=[...seen].filter(id=>Object.hasOwn(legacy,id)).map(id=>'movies-'+legacy[id]);
 if(movies.length)saveCards([...usedCards(),...movies]);
 if(!specialMemory.has(cardKey)){
  try{localStorage.setItem(marker,'1')}catch{storageWarning()}
 }
}
migratePictureHistory();
function eyeClue(eye){
 if(!eye)return '';
 const license='CC '+(eye.license||'').replace('/',' ').toUpperCase();
 const credit=eye.url?`<div class="photoCredit">Eye detail · <a href="${esc(eye.url)}" target="_blank" rel="noopener noreferrer">${esc(eye.author)}</a> · <a href="https://creativecommons.org/licenses/${eye.license}/" target="_blank" rel="noopener noreferrer">${license}</a></div>`:'';
 return `<svg class="eyeClue" role="img" aria-label="Close-up of a celebrity’s eyes" viewBox="${eye.box.join(' ')}" overflow="hidden">
 <image href="/eyes/${eye.id}.jpg" width="${eye.w}" height="${eye.h}"/></svg>${credit}`;
}
function remember(t){
 ticket=t;
 try{if(t)sessionStorage.setItem(roomKey,JSON.stringify(t));else sessionStorage.removeItem(roomKey)}catch{}
}
function notice(text){banner.textContent=text}
function connect(){
 if(socket)return true;
 if(typeof io==='undefined'){notice('Open the game through the running Node server to connect phones.');return false}
 socket=io({autoConnect:false});
 socket.on('connect',()=>{
  const sent=Date.now();
  clockOffset=null;
  socket.emit('clock',serverTime=>{clockOffset=serverTime-(sent+Date.now())/2});
  notice('');
  if(ticket)socket.emit('resume',ticket);
  else if(joinCode)socket.emit('list',joinCode);
 });
 socket.on('disconnect',()=>notice('Connection lost. Reconnecting… Keep this tab open.'));
 socket.on('connect_error',()=>notice('Trying to reach the game server…'));
 socket.on('notice',s=>{waiting=false;notice(s)});
 socket.on('ticket',t=>{
  remember(t);notice('');waiting=false;
  if(t.seat===-1)socket.emit('qr',location.origin);
 });
 socket.on('links',data=>{notice('');links=data;linkIndex=0;if(room&&(panel||room.lobby))drawRoom()});
 socket.on('state',state=>{
  clockOffset??=state.serverNow-Date.now();
  const changed=room&&room.rev!==state.rev;
  // Another phone locking in must not replace buttons under a player's finger.
  const keepButtons=!changed&&state.seat>=0&&['open','wager'].includes(state.quiz?.phase)&&
   room?.quiz?.phase===state.quiz.phase&&room.hostOnline===state.hostOnline&&
   state.quiz.players.some(p=>p.seat===state.seat&&!p.locked&&!p.timedOut&&
    p.power===room.quiz.players.find(old=>old.seat===state.seat)?.power);
  if(state.seat===-1&&state.history)rememberQuestions(state.history);
  room=state;g=state.game;
  if(state.seat===-1){
   if(state.quiz?.shown?.length)rememberEyes(state.quiz.shown);
   if(state.quiz?.usedCards?.length)saveCards([...usedCards(),...state.quiz.usedCards]);
   if(state.quiz?.played?.length)rememberSongs(state.quiz.played);
   if(state.quiz?.music&&state.quiz.phase==='open')playClip(state.quiz);
   else stopMusic();
  }
  if(keepButtons){notice('');return}
  if(state.quiz)panel=false;
  if(!state.lobby)notice('');
  drawRoom();
  // Reading the standings can leave a phone scrolled past the next timer.
  if(changed&&(['smudge','open','wager'].includes(state.quiz?.phase)||(g.phase==='quiz'&&g.q.selection===null)))window.scrollTo(0,0);
  if(changed&&state.seat===-1){
   const quiz=state.quiz;
   if(!quiz)effects(state.action);
   else if(quiz.phase==='finished')festive('win');
   else if(quiz.phase==='wager')festive('roll');
   else if(quiz.phase==='open'&&!quiz.music&&(quiz.round===1||quiz.finalRound===1))festive('bells');
   else stopFestive();
  }
 });
 socket.on('ended',message=>{
  stopCountdown();stopMusic();stopFestive();
  const old=ticket;identityName='';ageGroup=undefined;remember(null);room=null;panel=false;waiting=false;links=[];
  socket.disconnect();socket=null;joinCode='';
  headerButton.textContent='✦ Christmas Challenge';banner.innerHTML='';
  try{g=JSON.parse(localStorage.getItem(key))}catch{g=null}
  history.replaceState(null,'',location.pathname);
  if(old?.seat>=0)joinForm();else home();
  notice(message);
 });
 socket.on('seats',({code,players,taken,mode,message})=>{
  if(ticket||code!==joinCode)return;
  available=players;occupied=taken;waiting=false;notice(message||'');
  main.innerHTML=`<section class="card remote"><small>Room ${code}</small><h3>Choose your place</h3><p>Pick your seat, then enter your name and choose a character.</p><div class="grid">${players.map((p,i)=>`<button data-act="claim:${i}" ${taken[i]?'disabled':''}>${mode===players.length?'':'Team '+(1+Math.floor(i*mode/players.length))+' · '}${name(p)}${taken[i]?' · Taken':''}</button>`).join('')}</div><div class="actions">${btn('join','Back')}${btn('refresh','Refresh places')}</div></section>`;
 });
 socket.connect();return true;
}
function profile(){
 const person=available[chosenSeat];
 const reserved=available.filter((p,i)=>i!==chosenSeat&&(occupied[i]||p.name!=='Player '+(i+1))).map(p=>p.token);
 character=person.token;
 main.innerHTML=`<section class="card remote profile"><small>Room ${joinCode} · Place ${chosenSeat+1}</small>
 <h3>Make your player</h3>
 <label for="nickname">Your name</label>
 <input id="nickname" maxlength="18" autocomplete="off" placeholder="Name or nickname" value="${esc(identityName||(person.name==='Player '+(chosenSeat+1)?'':person.name))}">
 <p>Choose your character</p>
 <div class="characters">${tokens.map((t,i)=>`<button aria-label="${characterNames[i]}" title="${characterNames[i]}" aria-pressed="${t===character}" data-act="avatar:${i}" ${reserved.includes(t)?'disabled':''}>${t}</button>`).join('')}</div>
 <p>Choose your age group</p>
 <div class="ages">${levels.map((level,i)=>`<button aria-pressed="${ageGroup===i}" data-act="group:${i}">${level}</button>`).join('')}</div>
 <div class="actions">${btn('refresh','Back')}${btn('joinplayer','Join game →','primary')}</div></section>`;
}
function ageChoices(action,current){
 return '<div class="grid">'+levels.map((label,i)=>
  btn(action+':'+i,(i===current?'✓ ':'')+label,i===current?'chosen':'')).join('')+'</div>';
}
function joinForm(code=''){
 joinCode='';waiting=false;identityName='';ageGroup=undefined;notice('');
 main.innerHTML=`<section class="card remote"><small>Christmas Challenge</small><h3>Join the game</h3><p>Enter the four digits on the host screen.</p>
 <input id="code" aria-label="Room code" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="0000" value="${esc(code)}">
 <div class="actions">${btn('home','Back')}${btn('find','Find room','primary')}</div></section>`;
 $('#code').onkeydown=e=>{if(e.key==='Enter')networkClick('find')};
}
function findRoom(){
 const code=$('#code').value.trim();
 if(!/^\d{4}$/.test(code))return notice('Enter a four-digit room code.');
 joinCode=code;notice('Finding your room…');
 if(connect()&&socket.connected)socket.emit('list',code);
}
function lobby(){
 const link=links[linkIndex],players=g.teams.flatMap(t=>t.members);
 const online=room.status.map(x=>x==='online'),count=online.filter(Boolean).length;
 const sides=room.lobby?joinedTeams(g.teams,online):g.teams;
 const format=sides.some(t=>t.members.length>1)?sides.length+' teams':'Individuals';
 const disabled=!count?'disabled':'';
 const places=players.map((p,i)=>{
  const side=sides.find(t=>t.members.includes(p));
  const group=side?.number?'Team '+side.number+' · ':'';
  const status=online[i]?'Connected':'Away';
  if(room.status[i]==='open')return '';
  return `<div><span>${name(p)}<br><span class="groupLabel">${group}${levels[p.age]}</span></span>
   ${room.lobby?btn('release:'+i,status+' · Release'):status}</div>`;
 }).join('');
 if(!room.lobby){
  main.innerHTML=`<section class="card lobby"><h3>Room ${room.code}</h3>
   <div class="places">${places}</div><p>Players can reconnect using their original tab.</p>
   <div class="actions">${btn('end','Close room')}${btn('backgame','Back to game','primary')}</div></section>`;
  return;
 }
 main.innerHTML=`<section class="card lobby"><small>Phone controllers</small><h3>Room <strong>${room.code}</strong></h3>
 <div class="columns"><div>${link?`<img alt="Scan to join room ${room.code}" width="185" height="185" src="${link.image}"><p>Scan or open <b>${esc(new URL(link.url).origin)}</b> and choose Join a room.</p>
 ${links.length>1?btn('address','Change network address'):''}`:'<p>Enter your Mac’s Wi-Fi address below to generate a QR code.</p>'}
 ${['localhost','127.0.0.1','[::1]'].includes(location.hostname)?`<details ${link?'':'open'}><summary>Set Wi-Fi address</summary>
 <p>On your Mac, go to System Settings → Wi-Fi → Details → TCP/IP. Enter the IPv4 address.</p>
 <input id="wifi" aria-label="Wi-Fi IPv4 address" placeholder="192.168.1.25" maxlength="15">
 ${btn('wifi','Update QR code')}</details>`:''}</div>
 <div><h3>${count} of ${players.length} connected</h3><div class="places">${places||'Waiting for players…'}</div>
 <p>${!count?'Connect a phone to start.':count===1?'1 player · Solo':count+' players · '+format}</p></div></div>
 <div class="quizInvite">${settingsButton()}
 <div class="actions"><button class="primary" data-act="together" ${disabled}>Everyone answers</button>
 <button data-act="begin" ${disabled}>Start board game →</button></div>
 <h4>Play a standalone quiz</h4>
 <div class="quizMenu">${Object.entries(roundNames).map(([key,title])=>`<button data-act="${key}" ${disabled}>${title}</button>`).join('')}
 <button data-act="eyes" ${disabled}>👀 Celebrity Eyes</button>
 <button data-act="music" ${disabled}>🎵 Name that tune</button></div></div>
 <div class="actions">${btn('end','Close room')}${btn('lock',room.locked?'Unlock joining':'Lock joining')}</div></section>`;

}
function controller(){
 const me=g.teams.flatMap(t=>t.members)[room.seat],mine=room.active===room.seat;
 const own=g.teams.find(t=>t.members.includes(me));
 const title=`<small>Room ${room.code}</small><h3>${name(me)}</h3><div class="groupLabel">${levels[me.age]}</div><div>${dots(own)}</div>`;
 let body;
 if(!room.hostOnline)body='<p>Waiting for the host to reconnect…</p>';
 else if(room.lobby)body=`<h3>✓ You’re in!</h3><p>You can change your age group until the host starts the match.</p>${ageChoices('age',me.age)}`;
 else if(g.phase==='empty'||(g.phase==='board'&&g.roll&&!destinations().length))body='<p>No fresh questions left. Check the host screen.</p>';
 else if(g.phase==='win')body=`<h3>🏆 ${team().members.map(name).join(' & ')}</h3><p>Christmas champions!</p>${awards()}`;
 else if(g.phase==='quiz'&&g.q.selection!==null)body=`<h3>${g.q.selection===g.q.answers[0]?'Correct!':g.q.timedOut?'Time’s up! The answer was':'The answer was'}</h3><p>${g.q.answers[0]}</p><p>${name(player())}${responseStats(g.q.elapsed,player().streak)}</p>${boardLeaders()}<p>Waiting for the host to continue…</p>`;
 else if(!mine)body=`<p>It’s ${name(player())}’s turn.</p><p>Watch the TV. Your controls will appear here automatically.</p>`;
 else if(g.phase==='board'){
  body=own.won.length>=g.target?btn('final','🎄 Grand final','primary'):g.roll?
   `<h3>You rolled ${g.roll}</h3><p>Choose a stop</p><div class="grid">${destinations().map(i=>btn('go:'+i,icons[i]+' '+cats[i])).join('')}</div>`:
   '<h3>Your turn!</h3>'+btn('roll','⚄ Roll the die','primary');
 }else{
  const q=g.q;
  body=`${timerBar(q.deadline,q.age)}<p>${g.final?'Grand final · ':''}${cats[q.c]}</p>${q.picture?'<div class="picture">'+q.picture+'</div>':''}<h3>${q.title}</h3><div class="grid">${q.options.map((v,i)=>btn('answer:'+i,v)).join('')}</div>${currentRules().canSwap()?btn('swap','↻ Swap question (1)'):''}`;
 }
 main.innerHTML=`<section class="card remote">${title}<div class="control">${body}</div>${room.lobby?btn('leave','Leave room'):''}</section>`;
}
function standings(quiz){
 const people=g.teams.flatMap(t=>t.members),individual=individuals();
 const final=quiz.phase==='finished';
 const rows=rankRows(g.teams.flatMap((_,side)=>{
  const members=quiz.players.filter(p=>p.side===side);
  if(!members.length)return [];
  const total=members.reduce((sum,p)=>sum+p.points,0);
  const gained=members.reduce((sum,p)=>sum+p.earned,0);
  return [{side,members,score:total/members.length,before:(total-gained)/members.length}];
 }));
 const number=n=>Number(n.toFixed(2));
 const list=rows.map(({side,members,score,before,rank,change},index)=>{
  const mine=members.some(p=>p.seat===room.seat);
  const title=individual?name(people[members[0].seat]):teamName(side);
  const details=members.map(p=>{
   const who=individual?'':name(people[p.seat])+' · ';
   if(final&&quiz.last){
    const outcome=p.earned>0?'Correct +'+p.earned:(p.timedOut?'Time’s up ':'Incorrect ')+p.earned;
    return who+'Wager '+p.wager+' · '+outcome+(individual?'':' · '+p.points+' pts');
   }
   if(final)return individual?'':who+p.points+' pts';
   const result=p.timedOut?'Time’s up':!p.locked?'Skipped':
    quiz.card?.kind==='closest'?(p.earned?(quiz.players.length===1?'✓ Within 10%':'✓ Closest'):'Off by '+Math.abs(p.chosen-Number(p.correct))):p.earned>0?'✓ Correct':'Incorrect';
   const present=p.value?' · 🎁 '+(p.gift+1)+' worth '+p.value:'';
   return who+result+present+(p.power?' · '+powerLabels[p.power]:'')+responseStats(p.elapsed,p.streak);
  }).join('<br>');
  const badge=final&&rank<=3?['🥇','🥈','🥉'][rank-1]:'#'+rank;
  return `<li class="standing ${mine?'mine':''} ${rank===1?'leader':''}" style="--order:${index}">
   <b class="place" aria-label="Rank ${rank}">${badge}</b>
   <div><strong>${title}</strong> ${mine?'<span class="you">'+(individual?'You':'Your team')+'</span>':''}
   ${!final&&quiz.round>1?movement(change):''}
   ${details?'<div class="stats">'+details+'</div>':''}</div>
   <b>${number(score)}${final?' pts':'<span class="gain">'+(score>=before?'+':'')+number(score-before)+'</span>'}</b>
  </li>`;
 }).join('');
 const leaders=rows.filter(r=>r.rank===1).length;
 const heading=quiz.players.length===1?(final?'Your final score':'Your score'):final?(leaders>1?'🏆 Shared victory':'🏆 Champion'):'Live leaderboard';
 return `<section class="leaders ${quiz.last&&final?'grandPodium':''} ${final?'podium':''}" aria-label="Standings">
  <h4>${heading}</h4><ol>${list}</ol>
  ${final?'':`<div class="legend">${individual?'Points':'Average points per player'} · Change shown for this round</div>`}
 </section>`;
}

function wagerScreen(quiz,host,mine,people,progress){
 const timer=timerBar(quiz.players[0].deadline,2,'Choose your wager',questionMs());
 const title=`<small>🎅 Santa’s Final Gamble</small><h2>${icons[quiz.category]} ${cats[quiz.category]}</h2>`;
 const rules='<p>Correct answers win 2 points plus your wager. Wrong or missed answers lose your wager. No wager means zero risk.</p>';
 if(host)return title+timer+rules+progress+`<div class="statusGrid">${quiz.players.map(p=>
  `<div class="playerStatus">${name(people[p.seat])}<div>${p.locked?'✓ Locked in':'Choosing…'}</div></div>`).join('')}</div><p>Wagers are private. The question opens automatically.</p>`;
 const limit=Math.min(5,mine.points);
 const choices=Array.from({length:limit+1},(_,i)=>btn('wager:'+i,String(i))).join('');
 return title+timer+`<p>${name(people[mine.seat])} · ${mine.points} pts</p>`+(mine.locked?
  `<div class="result">🔒 Wager locked · ${mine.wager} pts</div>${progress}`:
  rules+`<strong>${limit?'Tap a number to lock in your wager':'You can still earn 2 points. Tap 0 to continue.'}</strong><div class="wagers">${choices}</div>`);
}

const tricks={
 risk:['Double or Nothing','Feeling brave?','Win 2 points for a correct answer. Lose 2 for a wrong or missed answer. Scores stop at zero.'],
 lightning:['Lightning Round','Think faster than a flick of my tail!','Five questions, five seconds each. Each correct answer earns 2 points.'],
 double:['Christmas Generosity','Fine. I’m feeling festive.','Everyone gets 2 points for a correct answer this round.'],
 comeback:['Revenge of the Underdog','Time to turn the tables.','Last place gets 3 points for a correct answer. Everyone else gets 1.'],
 together:['All or Nothing','Can you all outsmart one cat?','Get it right for 1 point. If everyone gets it right, you all earn an extra point.'],
 gift:['Mystery Present','I’ve hidden points in the parcels.','Choose a present on your phone. Get the answer right to win the 1, 2 or 3 points inside.']
};

function smudgeScreen(quiz,host,mine,progress){
 const {kind,sides}=quiz.trick;
 const [title,quote,rules]=tricks[kind];
 let extra='';
 if(kind==='comeback'){
  const names=sides.map(i=>individuals()?name(g.teams[i].members[0]):teamName(i));
  extra='<p class="smudgeNote">Playing for 3 points · '+names.join(' · ')+'</p>';
 }
 if(kind==='gift'){
  extra=host?progress+'<p>Smudge picks for anyone who hasn’t chosen when you start.</p>':
   mine.locked?'<p class="smudgeNote">🎁 Present '+(mine.gift+1)+' locked in</p>':
   '<div class="giftChoices">'+[1,2,3].map(n=>btn('gift:'+(n-1),'🎁<br>Present '+n)).join('')+'</div>';
 }
 const controls=host?'<div class="actions">'+btn('startTrick','Play challenge →','primary')+btn('skipTrick','Skip mischief')+'</div>':'<p>Waiting for the host to start…</p>';
 return `<small>✦ Smudge’s Mischief ✦</small><img src="/smudge.svg" class="smudgeCat" alt="Smudge, a black cat in a Christmas scarf">
  <i>“${quote}”</i><h2>${title}</h2><p>${rules}</p>${extra}${controls}`;
}

function trickBanner(quiz,mine){
 if(!quiz.trick)return '';
 const {kind,step,bonus,sides}=quiz.trick;
 let text=tricks[kind][0];
 if(kind==='lightning')text+=' · '+step+'/5 · 5 seconds · 2 pts';
 if(kind==='double')text+=' · 2 pts';
 if(kind==='risk')text+=' · +2 or −2';
 if(kind==='comeback')text+=mine?(sides.includes(mine.side)?' · 3 pts':' · 1 pt'):' · Last place plays for 3';
 if(kind==='gift'&&mine)text+=' · 🎁 '+(mine.gift+1)+(mine.value?' worth '+mine.value+' pts':'');
 if(kind==='together')text+=bonus===undefined?' · Aim for a clean sweep':bonus?' · Everyone got the bonus!':' · No group bonus';
 return '<div class="smudgeNote">🐈‍⬛ '+text+'</div>';
}

const powerLabels={half:'🪄 50/50',time:'⏳ +10s',double:'⭐ 2× points'};
function powerControls(player){
 if(player.power)return '<p class="powerActive" role="status">'+powerLabels[player.power]+' active</p>';
 if(!player.remaining?.length)return '';
 return '<div class="powerTray"><small>Use before answering · once each</small><div>'+
  player.remaining.map(key=>btn('power:'+key,powerLabels[key])).join('')+'</div></div>';
}

function drawQuiz(host){
 const quiz=room.quiz,people=g.teams.flatMap(t=>t.members);
 const mine=quiz.players.find(p=>p.seat===room.seat);
 const total=quiz.players.length,locked=quiz.players.filter(p=>p.locked).length;
 const mode=roundNames[quiz.standalone]??(quiz.eyesOnly?'Celebrity Eyes':quiz.musicOnly?'Name that tune':'Everyone answers');
 const stage=quiz.finalRound?`🎅 Santa’s Final Gamble · ${quiz.finalRound} of ${quiz.finalCount} · Double points`:
  `${mode} · Round ${quiz.round} of ${quiz.total-quiz.finalCount}`;
 const heading=`<small>${stage}</small>${trickBanner(quiz,mine)}
 <h3>${quiz.card?esc(quiz.card.prompt):quiz.eye?'👀 Whose eyes are these?':quiz.music?'🎵 Name that tune':icons[quiz.category]+' '+cats[quiz.category]}</h3>`;
 const progress=`<p class="progress">${locked} of ${total} locked in</p>`;
 let body;
 const estimating=quiz.card?.kind==='closest';
 const normalEnd=quiz.total-quiz.finalCount;
 const nextLabel=quiz.last?'Reveal podium →':quiz.round===quiz.total?'Final scores →':
  quiz.round===quiz.total-1&&quiz.finalCount?'Place wagers →':quiz.round===normalEnd?'Santa’s Final Gamble →':'Next round →';
 if(quiz.phase==='smudge')body=smudgeScreen(quiz,host,mine,progress);
 else if(quiz.phase==='wager')body=wagerScreen(quiz,host,mine,people,progress);
 else if(quiz.phase==='finished'){
  body=`<small>${mode}</small><h2>Final scores</h2>${standings(quiz)}${awards(quiz)}
  <p>${total===1?'Solo game complete.':(individuals()?'Highest score wins.':'Teams are ranked by average points per player.')+' Tied leaders share the win.'}</p>
  ${host?btn('lobby','Return to lobby','primary'):'<p>Waiting for the host…</p>'}`;
 }else if(host){
  const open=quiz.phase==='open';
  const cards=open?quiz.players.map(p=>{
   const person=people[p.seat];
   const status=p.timedOut?'Time’s up':p.locked?'✓ Locked in':room.status[p.seat]==='online'?'Thinking…':'Reconnecting…';
   return `<div class="playerStatus"><b>${name(person)}</b><div>${individuals()?'':teamName(p.side)+' · '}${status}${p.power?' · '+powerLabels[p.power]:''} · ${p.points} pts</div></div>`;
  }).join(''):'';
  const visual=quiz.card?specialClue(quiz.card):eyeClue(quiz.eye);
  const guesses=estimating&&!open?'<div class="estimates">'+quiz.players.map(p=>
   '<div>'+name(people[p.seat])+' · '+(p.chosen??'No guess')+(p.earned?' 🏆':'')+'</div>').join('')+'</div>':'';
  const key=visual?visual+'<p><strong>'+esc(quiz.players[0].correct||'')+'</strong></p>'+guesses:[...new Map(quiz.players.map(p=>[people[p.seat].age,p])).entries()]
   .slice(0,quiz.music?1:undefined).map(([age,p])=>`<p>${quiz.music?'':'<b>'+levels[age]+'</b> · '}${p.picture||''} ${p.title}<br><strong>${esc(p.correct)}</strong></p>`).join('');
  const timers=new Map();
  if(open)for(const p of quiz.players){
   if(p.locked||p.timedOut)continue;
   const age=people[p.seat].age;
   timers.set(p.deadline,timerBar(p.deadline,age,p.duration?'Extra time':'Time left',p.duration??quiz.duration));
  }
  const listen=quiz.music&&open?btn('replaySong',playing?'↻ Replay clip':'▶ Play clip','primary'):'';
  body=heading+(open?visual:'')+listen+(open?[...timers.values()].join('')+progress+`<div class="statusGrid">${cards}</div><p>Answer on your phones. Results appear when everyone answers or runs out of time.</p>${quiz.last||quiz.trick?.kind==='risk'?'':btn('reveal','Reveal early')}`:
   `<div class="recap"><div class="key">${key}${btn('next',nextLabel,'primary')}</div>${quiz.last?'<div class="mystery">🏆<h3>'+(total===1?'How did you do?':'Who won?')+'</h3><p>Wagers and scores are locked.</p></div>':standings(quiz)}</div>`);
 }else{
  const prompt=quiz.card?specialClue(quiz.card):quiz.eye?eyeClue(quiz.eye):`${mine.picture?'<div class="picture">'+mine.picture+'</div>':''}<h3>${mine.title}</h3>`;
  const answers=mine.options.map((v,i)=>v===null?'':btn('submit:'+i,esc(v))).join('');
  const result=estimating?(mine.earned?(total===1?'Within 10%! +1':'Closest! +1'):mine.chosen==null?'No guess':'Off by '+Math.abs(mine.chosen-Number(mine.correct))):mine.timedOut?'Time’s up':!mine.locked?'No answer':mine.chosen===mine.correct?'Correct! +'+mine.earned:'Incorrect';
  body=heading+`<p>${name(people[mine.seat])} · ${mine.points} ${mine.points===1?'pt':'pts'}${quiz.last?' · Wager '+mine.wager:''}</p>`+prompt;
  if(mine.power&&(mine.locked||mine.timedOut||quiz.phase==='results'))body+='<p class="powerActive">'+powerLabels[mine.power]+' used</p>';
  if(quiz.phase==='results'){
   body+=`<div class="result">${result}${mine.earned<0&&!quiz.last?' · '+mine.earned+' pts':''}</div><p>Your answer · ${esc(mine.chosen??'Skipped')}<br>Correct answer · ${esc(mine.correct)}</p>${quiz.last?'<p>Watch the host screen for the podium…</p>':standings(quiz)}`;
  }else if(mine.timedOut){
   body+='<div class="result">Time’s up!</div><p>Waiting for the other players…</p>';
  }else if(mine.locked){
   body+=`<div class="result">✓ Answer locked</div><p>${esc(estimating?mine.answer:mine.options[mine.answer])}</p>${progress}`;
  }else body+=timerBar(mine.deadline,people[mine.seat].age,'Time left',mine.duration??quiz.duration)+(estimating?
    '<div class="estimate"><label for="guess">'+(total===1?'Within 10% wins a point.':'Nearest wins a point. Ties share the win.')+'</label><input id="guess" type="text" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Whole number">'+btn('lockGuess','Lock in guess','primary')+'</div>':
    `${powerControls(mine)||'<p>Tap once to lock in your answer.</p>'}<div class="grid">${answers}</div>`);
  if(!room.hostOnline)body+='<p>Host reconnecting…</p>';
 }
 main.innerHTML=`<section class="card ${quiz.phase==='smudge'?'mischief':''} ${host?'quizHost '+quiz.phase:'remote'}">${body}</section>`;
}

function drawRoom(){
 drawRoomContent();
 runCountdown();
}
function drawRoomContent(){
 const host=room.seat===-1;
 headerButton.textContent='Room '+room.code;
 banner.innerHTML=host&&!room.lobby&&!panel?btn('manage','Room '+room.code+' · '+room.status.filter(x=>x==='online').length+'/'+room.status.length+' phones · Manage'):'';
 if(room.quiz){
  banner.innerHTML=host?btn('end','Close room'):'';
  return drawQuiz(host);
 }
 if(!host)return controller();
 if(room.lobby||panel)return lobby();
 ({board,quiz,win,empty})[g.phase]();
 const exit=main.querySelector('[data-act="home"]');
 if(exit)exit.remove();
 const replay=main.querySelector('[data-act="setup"]');
 if(replay){replay.dataset.act='lobby';replay.textContent='Return to lobby'}
}
function networkClick(action){
 if(action==='sound'&&room?.seat===-1&&room.quiz?.music&&room.quiz.phase==='open'){
  if(!muted)stopMusic();
  else queueMicrotask(()=>playClip(room.quiz,true));
 }
 if(['rules','close','sound','full'].includes(action))return false;
 if(room){
  if(!socket.connected)return true;
  if(action==='home'||action==='manage'){if(room.seat===-1){panel=true;drawRoom()}return true}
  if(action==='wifi'){
   socket.emit('qr',location.origin,$('#wifi').value.trim());return true;
  }
  if(action==='lockGuess'){
   const value=$('#guess').value.trim();
   if(!/^[0-9]{1,6}$/.test(value)){notice('Enter a whole number from 0 to 999999.');return true}
   notice('');
   action='guess:'+value;
  }
  if(action==='address'){linkIndex=(linkIndex+1)%links.length;lobby();return true}
  if(action==='backgame'){panel=false;drawRoom();return true}
  if(action==='reveal'&&!confirm('Reveal now? Unanswered questions will score zero.'))return true;
  if(action==='replaySong'){
   if(muted||!audio){notice('Turn sound on to play the clip.');return true}
   audio.resume().then(()=>{if(room?.quiz?.music&&room.quiz.phase==='open'){playClip(room.quiz,true);drawRoom()}});
   return true;
  }
  if(['music','together','eyes','begin'].includes(action)||Object.hasOwn(roundNames,action)){
   const tracks=action==='music'||(action==='together'&&includeMusic)?playlist():[];
   if(tracks.some(t=>!t.used)&&(muted||!audio)){
    notice('Turn sound on for music or untick the music option for Everyone answers.');return true;
   }
   socket.emit('command',{action,rev:room.rev,settings:preferences,history:rememberQuestions(),usedCards:usedCards(),seenEyes:seenEyes(),includeEyes,heard:tracks.map(t=>t.used)});return true;
  }
  if(['end','leave'].includes(action)&&!confirm(action==='end'?'Close the room for everyone?':'Leave this room?'))return true;
  if(action.startsWith('release:')&&!confirm('Free this player’s place for another phone?'))return true;
  socket.emit('command',{action,rev:room.rev});return true;
 }
 if(action==='host'){notice('');setup(true);return true}
 if(action==='join'){joinForm();return true}
 if(action==='find'){findRoom();return true}
 if(action==='refresh'){socket.emit('list',joinCode);return true}
 if(action.startsWith('claim:')){
  chosenSeat=Number(action.split(':')[1]);
  notice('');profile();return true;
 }
 if(action.startsWith('avatar:')||action.startsWith('group:')){
  const [kind,n]=action.split(':');
  if(kind==='avatar')character=tokens[+n];else ageGroup=+n;
  document.querySelectorAll('[data-act^="'+kind+':"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.act===action)));
  notice('');return true;
 }
 if(action==='joinplayer'){
  identityName=$('#nickname').value.trim();
  if(!identityName){notice('Enter your name to join.');$('#nickname').focus();return true}
  if(ageGroup===undefined){notice('Choose your age group to join.');return true}
  if(!waiting){waiting=true;socket.emit('claim',{code:joinCode,seat:chosenSeat,age:ageGroup,name:identityName,token:character})}
  return true;
 }
 if(action==='openphones'){
  if(!waiting&&connect()){
   readForm();waiting=true;notice('Opening phone lobby…');socket.emit('create',{mode:draft.mode,target:draft.target,players:draft.players,history:rememberQuestions()});
  }
  return true;
 }
 if(action==='home'){joinCode='';waiting=false;notice('')}
 return false;
}
try{ticket=JSON.parse(sessionStorage.getItem(roomKey))}catch{}
if(ticket&&(!queryCode||ticket.code===queryCode)){
 main.innerHTML='<section class="card">Rejoining the room…</section>';connect();
}else if(/^\d{4}$/.test(queryCode)){
 remember(null);joinForm(queryCode);findRoom();
}
