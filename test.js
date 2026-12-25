const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=['questions','engine','party','game','music'].map(s=>fs.readFileSync('public/'+s+'.js','utf8')).join('\n');
let saved,handler;const store=new Map();
const element={querySelectorAll:()=>[],style:{},append(){},animate(){}};
const env=vm.createContext({
 clearInterval,document:{querySelectorAll:()=>[],querySelector:()=>element,createElement:()=>({style:{}}),addEventListener:(event,fn)=>handler=fn},
 localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>{
  store.set(k,v);if(k==='greatChristmas2026-v1')saved=v;
 }}
});
const run=code=>vm.runInContext(code,env);
const click=act=>handler({target:{closest:()=>({dataset:{act}})}});
run(source);
assert.equal(run('questions.flat().length'),3600);
assert(run('questions.length===10 && [cats,icons,colours].every(a=>a.length===questions.length)'));
assert(run('new Set(questions.flat().map(q=>q.id)).size===3600'));
assert(run('questions.every((pack,c)=>pack.every(q=>Boolean(q.picture)===(c===3)))'));
assert(run('questions.flat().every(q=>q.answers.length===(q.age===0?3:4) && q.answers.every(a=>a.trim()===a && a.length))'));
run('setup();start();g.roll=1');
for(let i=0;i<10;i++){
 run('team().pos='+i);
 assert.deepEqual(Array.from(run('destinations()')),[(i+1)%10,(i+9)%10]);
}
run('g.roll=6');
assert.equal(run('destinations().length'),10);
assert(run('questions.flat().every(q=>q.title && new Set(q.answers).size===(q.age===0?3:4))'));
assert(run('questions.every(pack=>[100,100,160].every((count,age)=>pack.filter(q=>q.age===age).length===count))'));
assert(run('new Set(questions.flat().map(q=>q.picture+q.title)).size===3600'));
for(const mode of [2,3,6]) for(const target of [3,4,6]){
 run('setup();draft.mode='+mode+';draft.target='+target+';start()');
 let failed=false;
 for(let n=0;n<100 && run('g.phase')!=='win';n++){
  if(run("g.phase==='board'")){
   if(run('team().won.length===g.target'))click('final');
   else{
    click('roll');
    assert(run('destinations().length>0 && destinations().every(c=>!team().won.includes(c))'));
    click('go:'+run('destinations()[0]'));
   }
  }
  if(!n){
   const original=run('g.q.id');click('swap');assert.notEqual(run('g.q.id'),original);
   const before=saved;click('home');run('g=JSON.parse(localStorage.getItem(key))');click('resume');assert.equal(saved,before);
  }
  assert(run('g.q.age===player().age'));
  const miss=run('!!g.final')&&!failed;
  if(miss&&run('g.final.count')===2)failed=true;
  click('answer:'+run('g.q.options.indexOf(g.q.answers['+(miss?1:0)+'])'));
  click('next');
 }
 assert(failed);assert.equal(run('g.phase'),'win');assert.equal(run('g.final.hits'),3);
 assert.equal(run('new Set(team().won).size'),target);
}
console.log('3600 question records and all 9 game combinations passed');

// Exhaust a complete mixed-age bank. Only revealed rounds consume history.
const {newMatch,engine,tokens}=require('./public/engine');
const {startQuiz,playQuiz,expireQuiz,quizView}=require('./simultaneous');
const bank=require('./public/questions');
const roster={mode:3,target:3,players:tokens.slice(0,6).map((token,i)=>({token,name:String(i),age:i%3}))};
const seats=roster.players.map(()=>({socket:true}));
const asked=new Set();
function skipRound(game,quiz){
 if(quiz.phase==='wager')expireQuiz(quiz,quiz.wagerDeadline,game);
 expireQuiz(quiz,quiz.participants[0].deadline,game);
 playQuiz(game,quiz,-1,'next');
}
function completeQuiz(game,expected){
 const quiz=startQuiz(game,seats);
 assert.equal(quiz.order.length,expected);
 for(let n=0;n<expected;n++){
  if(quiz.phase==='wager')expireQuiz(quiz,quiz.wagerDeadline,game);
  assert.equal(quiz.phase,'open');
  const ids=new Set(quiz.participants.map(p=>p.question.id));
  assert.equal(ids.size,3);
  for(const id of ids){
   assert(!asked.has(id),'Asked twice: '+id);
   asked.add(id);
  }
  assert.equal(game.used.length,asked.size);
  skipRound(game,quiz);
 }
 assert.equal(quiz.phase,'finished');
}
for(let n=0;n<40;n++)completeQuiz(newMatch(roster,[...asked]),25);
assert.equal(asked.size,3000);
assert.equal(startQuiz(newMatch(roster,[...asked]),seats),null);
const allAdults={...roster,players:roster.players.map(p=>({...p,age:2}))};
const remaining=newMatch(allAdults,[...asked]);
for(let n=0;n<24;n++){
 const quiz=startQuiz(remaining,seats);
 assert.equal(quiz.order.length,25);
 while(quiz.phase!=='finished'){
  if(quiz.phase==='wager')expireQuiz(quiz,quiz.wagerDeadline,remaining);
  const id=quiz.participants[0].question.id;
  assert(!asked.has(id));asked.add(id);
  skipRound(remaining,quiz);
 }
}
assert.equal(asked.size,3600);
assert.equal(startQuiz(remaining,seats),null);

// A nearly exhausted board should reroute, block swaps and stop gracefully.
const last=bank[4].find(q=>q.age===0);
const game=newMatch(roster,[...asked].filter(id=>id!==last.id));
const rules=engine(game,bank);
game.roll=1;
assert.deepEqual(rules.destinations(),[4]);
assert(!rules.move('go:1'));
assert(rules.move('go:4'));
assert.equal(game.q.id,last.id);
assert(!rules.move('swap'));
assert(game.teams[0].swap);
const exhausted=newMatch(roster,game.used);
const emptyRules=engine(exhausted,bank);
emptyRules.move('roll');
assert.deepEqual(emptyRules.destinations(),[]);
exhausted.teams[0].won=[1,2,3];
assert(emptyRules.move('final'));
assert.equal(exhausted.phase,'empty');
console.log('All 3600 questions used exactly once across games. Exhaustion checks passed.');

// Exercise exact boundaries without waiting for real time to pass.
const {questionMs}=require('./public/engine');
assert.deepEqual([0,1,2].map(questionMs),[20000,20000,20000]);
const timed=newMatch(roster);
const mixed=startQuiz(timed,seats);
const [junior,challenger,adult]=mixed.participants;
assert.equal(junior.deadline,challenger.deadline);
assert.equal(junior.deadline,adult.deadline);
const correct=p=>'submit:'+p.options.indexOf(p.question.answers[0]);
assert.equal(playQuiz(timed,mixed,0,correct(junior)),'locked');
assert.equal(expireQuiz(mixed,adult.deadline-1),undefined);
assert(!adult.timedOut&&!challenger.timedOut);
assert(quizView(mixed,2).players.every(p=>!('correct' in p)));
assert.equal(playQuiz(timed,mixed,1,correct(challenger)),'locked');
assert.equal(expireQuiz(mixed,junior.deadline),'advance');
assert.equal(mixed.phase,'results');
assert(adult.timedOut);
assert.equal(playQuiz(timed,mixed,2,correct(adult)),undefined);
assert.equal(adult.answer,null);
assert.equal(expireQuiz(mixed,junior.deadline+1),undefined);
assert.deepEqual(mixed.participants.map(p=>p.points),[1,1,0,0,0,0]);
playQuiz(timed,mixed,-1,'next');
assert(mixed.participants.every(p=>!p.timedOut&&p.answer===null));
const short=startQuiz(newMatch(allAdults),seats);
assert.equal(expireQuiz(short,short.participants[0].deadline),'advance');
assert(short.participants.every(p=>p.timedOut&&p.points===0));

const finale=newMatch(roster);
finale.teams[0].won=[0,1,2];
const finalRules=engine(finale,bank);
assert(finalRules.move('final'));
for(let i=1;i<=3;i++){
 const q=finale.q;
 assert(!finalRules.expire(q.deadline-1));
 assert(!finalRules.move('answer:'+q.options.indexOf(q.answers[0]),q.deadline));
 assert(q.timedOut);
 assert(!finalRules.expire(q.deadline+1));
 assert.equal(finale.final.count,i);
 assert.equal(finale.final.hits,0);
 assert(finalRules.move('next'));
}
assert.equal(finale.turn,1);
assert.equal(finale.teams[0].points,0);
console.log('Age deadlines, late answers, hidden results and final timeouts passed');

// Rank on exact scores, including ties and changes from a shared place.
const ranks=run('rankRows([{score:1,before:1},{score:4/3,before:1},{score:1.5,before:1.5},{score:1.5,before:1}])');
assert.deepEqual(Array.from(ranks,r=>[r.rank,r.change]),[[1,0],[1,1],[3,-1],[4,-2]]);
run('g=newMatch({mode:3,target:3,players:draft.players});g.turn=1;g.phase="quiz";g.q={selection:"yes",answers:["yes"]};g.teams[1].won=[2]');
assert.deepEqual(Array.from(run('boardRanks()'),r=>[r.i,r.rank,r.change]),[[1,1,0],[0,2,-1],[2,2,-1]]);
console.log('Shared ranks and board movement passed');

// Two players averaging 1.5 should trail a solo player with 2 points.
Object.assign(env,{URLSearchParams,location:{search:''}});
element.after=()=>{};
run(fs.readFileSync('public/network.js','utf8'));
run(`room={seat:0};g=newMatch({mode:3,target:3,players:draft.players});
 const sample={phase:'results',round:2,total:20,players:[2,1,2].map((points,seat)=>({
  points,seat,side:Math.floor(seat/2),earned:Number(seat!==1),locked:true,elapsed:1500,streak:points
 }))}`);
const table=run('standings(sample)');
assert(table.indexOf('Team 2')<table.indexOf('Team 1'));
assert.match(table,/Your team/);
assert.match(table,/1\.5<span class="gain">\+0\.5/);
assert(!table.includes('Team 3'));
assert.match(run("sample.players[1].points=2;sample.phase='finished';standings(sample)"),/Shared victory/);
console.log('Team averages, personal highlight and shared victory passed');

// The phone lobby previews the same roster that the server will start.
run(`setup(true);g=newMatch(draft);room={lobby:true,code:'1234',status:Array(8).fill('open')};lobby()`);
assert.match(element.innerHTML,/data-act="begin" disabled/);
assert.match(element.innerHTML,/data-act="together" disabled/);
run("room.status[7]='online';lobby()");
assert.match(element.innerHTML,/1 of 8 connected/);
assert.match(element.innerHTML,/1 player · Solo/);
assert(!element.innerHTML.includes('disabled'));
run("room.status[1]='online';lobby()");
assert.match(element.innerHTML,/2 players · Individuals/);
assert(!element.innerHTML.includes('Player 1'));
assert(!element.innerHTML.includes('disabled'));
run("draft.mode=4;g=newMatch(draft);room.status[0]='online';lobby()");
assert.match(element.innerHTML,/3 players · 2 teams/);
assert.match(element.innerHTML,/Team 4/);
console.log('Phone lobby preview and start controls passed');

assert(!element.innerHTML.includes('type="file"'));
const tracks=run('playlist()');
assert.equal(tracks.length,8);
assert.deepEqual(Array.from(tracks,t=>t.title),require('./public/music'));
tracks[2].used=true;
for(const musicOnly of [false,true]){
 const match=newMatch(roster);
 const quiz=startQuiz(match,seats,tracks,musicOnly);
 assert.equal(quiz.order.length,musicOnly?7:27);
 const heard=new Set();
 while(quiz.phase!=='finished'){
  if(quiz.phase==='wager')expireQuiz(quiz,quiz.wagerDeadline,match);
  const host=quizView(quiz,-1),phone=quizView(quiz,0);
  assert.equal(phone.played,undefined);
  if(host.music){
   const title=host.played.at(-1);
   assert(!heard.has(title)&&title!==tracks[2].title);
   heard.add(title);
   assert.equal(host.played.length,heard.size);
   for(const p of quiz.participants){
    assert.equal(p.question.answers[0],title);
    assert.equal(new Set(p.options).size,p.question.age===0?3:4);
    assert(p.options.includes(title));
    assert.equal(p.deadline,quiz.participants[0].deadline);
   }
   assert(host.players.every(p=>!('correct' in p)));
   for(const p of quiz.participants)playQuiz(match,quiz,p.seat,correct(p));
   assert(quizView(quiz,0).players.every(p=>p.correct===title&&p.points===heard.size));
  }else expireQuiz(quiz,quiz.participants[0].deadline,match);
  playQuiz(match,quiz,-1,'next');
 }
 assert.equal(heard.size,musicOnly?7:2);
 assert.equal(match.used.length,musicOnly?0:75);
}
console.log('Shared clips, no repeats, age choices, scoring and mixed rounds passed');

// A disconnected player can miss both deadlines. Their stake is only charged
// if they actually locked one in. No question is drawn during the wager window.
const wagerGame=newMatch(roster);
const gamble=startQuiz(wagerGame,seats);
while(gamble.phase!=='wager')skipRound(wagerGame,gamble);
assert.equal(wagerGame.used.length,72);
const [risk,poor,absent]=gamble.participants;
risk.points=6;poor.points=1;absent.points=3;
for(const invalid of ['wager:-1','wager:6','wager:1.5','submit:0']){
 assert.equal(playQuiz(wagerGame,gamble,0,invalid),undefined);
}
assert.equal(playQuiz(wagerGame,gamble,1,'wager:2'),undefined);
assert.equal(playQuiz(wagerGame,gamble,0,'wager:5'),'locked');
assert.equal(playQuiz(wagerGame,gamble,0,'wager:0'),undefined);
assert.equal(playQuiz(wagerGame,gamble,1,'wager:1'),'locked');
assert.equal(expireQuiz(gamble,gamble.wagerDeadline-1,wagerGame),undefined);
assert.equal(expireQuiz(gamble,gamble.wagerDeadline,wagerGame),'advance');
assert.equal(wagerGame.used.length,75);
assert.equal(absent.wager,0);
assert.equal(playQuiz(wagerGame,gamble,-1,'reveal'),undefined);
playQuiz(wagerGame,gamble,1,'submit:'+poor.options.indexOf(poor.question.answers[1]));
playQuiz(wagerGame,gamble,3,correct(gamble.participants[3]));
expireQuiz(gamble,risk.deadline,wagerGame);
assert.deepEqual(gamble.participants.map(p=>p.points),[1,0,3,2,0,0]);
assert.equal(risk.streak,0);
assert.equal(quizView(gamble,-1).players[0].points,6);
assert.equal(quizView(gamble,1).players[0].wager,undefined);
assert.equal(playQuiz(wagerGame,gamble,-1,'next'),'advance');
assert.equal(quizView(gamble,-1).players[0].points,1);
console.log('Wager limits, deadlines, privacy, losses and zero-risk answers passed');

// The same eye detail appears on every device, with no identifying credits
// in the open view. Standalone and mixed games use the same photo IDs.
const portraits=require('./eyes');
assert.equal(new Set(portraits.map(p=>p.title)).size,20);
const ids=portraits.map((p,id)=>{
 const [x,y,w,h]=p.box;
 assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=p.w&&y+h<=p.h);
 assert(fs.existsSync('public/eyes/'+id+'.jpg'));
 return id;
});
for(const standalone of [true,false]){
 const match=newMatch(roster);
 const session=startQuiz(match,seats,standalone?[]:tracks,false,ids,standalone);
 const seen=new Set();
 assert.equal(session.order.length,standalone?20:29);
 while(session.phase!=='finished'){
  const host=quizView(session,-1);
  if(!host.eye){skipRound(match,session);continue}
  const id=host.eye.id;
  assert(!seen.has(id));seen.add(id);
  assert(!host.music&&!host.finalRound);
  assert(!('url' in host.eye||'author' in host.eye||'title' in host.eye));
  for(const p of session.participants){
   const phone=quizView(session,p.seat);
   assert.deepEqual(phone.eye,host.eye);
   assert.equal(phone.shown,undefined);
   assert.equal(p.question.answers[0],portraits[id].title);
   assert.equal(new Set(p.options).size,p.question.age===0?3:4);
   playQuiz(match,session,p.seat,correct(p));
  }
  const result=quizView(session,-1);
  assert.equal(result.eye.url,portraits[id].url);
  assert(result.players.every(p=>p.earned===1&&p.correct===portraits[id].title));
  playQuiz(match,session,-1,'next');
 }
 assert.equal(seen.size,standalone?20:2);
 assert.equal(match.used.length,standalone?0:75);
}
console.log('Celebrity Eyes framing, shared clues, hidden credits, scoring and history passed');

{
 const {defaultSettings,validSettings}=require('./public/engine');
 const {decks}=require('./specials');
 const cfg={...defaultSettings(),seconds:15,rounds:5,categories:[0],extras:Object.keys(decks),finale:false};
 assert(validSettings(cfg));
 for(const invalid of [{categories:[]},{categories:[0,0]},{seconds:0},{rounds:-1},{extras:['invalid']},{awards:1}]){
  assert(!validSettings({...cfg,...invalid}));
 }
 const match=newMatch({...roster,settings:cfg});
 const before=Date.now(),session=startQuiz(match,seats);
 assert.equal(session.order.length,19);
 assert.deepEqual(session.order.filter(Number.isInteger),[0,0,0,0,0]);
 assert.equal(session.finalStart,19);
 assert(session.participants.every(p=>p.deadline>=before+15000&&p.deadline<=Date.now()+15000));
 for(const kind of cfg.extras){
  assert.equal(session.order.filter(item=>item.kind===kind).length,2);
  const cards=decks[kind];
  const size=['movies','links','world'].includes(kind)?180:40;
  assert.equal(cards.length,size);
  assert.equal(new Set(cards.map(c=>JSON.stringify(c.clue??c.image))).size,size);
  assert(cards.every((c,i)=>c.id===kind+'-'+i&&new Set(c.answers).size===c.answers.length));
  if(kind==='links')assert(cards.every(c=>c.clue.length===4));
  if(kind==='world'){
   assert(cards.slice(0,90).every(c=>fs.existsSync('public/world/'+c.image+'.jpg')));
   assert(cards.slice(90).every(c=>c.clue&&c.image===undefined));
  }
  if(kind==='logo')assert(cards.every(c=>run('specialClue('+JSON.stringify({kind,clue:c.clue})+')').includes('<svg')));
  const game=newMatch({...roster,settings:{...defaultSettings(),rounds:90}});
  assert(validSettings(game.settings));
  const oldIds=cards.slice(0,size/2).map(c=>c.id);
  const fresh=startQuiz(game,seats,[],false,[],false,kind,oldIds);
  assert.equal(fresh.order.length,size/2);
  assert(fresh.order.every(c=>!oldIds.includes(c.id)));
  const played=[];
  while(played.length<size){
   const quiz=startQuiz(game,seats,[],false,[],false,kind,played);
   const length=Math.min(90,size-played.length);
   assert.equal(quiz.order.length,length);
   while(quiz.phase!=='finished'){
    const host=quizView(quiz,-1);
    assert.equal(host.card.kind,kind);
    assert(!host.card.answers&&!host.card.country&&!host.card.landmark&&!host.card.url);
    for(const p of quiz.participants){
     const phone=quizView(quiz,p.seat);
     assert.deepEqual(phone.card,host.card);
     assert.equal(phone.usedCards,undefined);
     if(kind==='closest'){
      assert.deepEqual(p.options,[]);
      playQuiz(game,quiz,p.seat,'guess:'+p.question.answers[0]);
      continue;
     }
     assert.equal(new Set(p.options).size,p.question.age===0?3:4);
     playQuiz(game,quiz,p.seat,correct(p));
    }
    const reveal=quizView(quiz,-1);
    if(kind==='world'&&host.card.image!=null)assert(reveal.card.url&&reveal.card.landmark&&reveal.card.country===reveal.players[0].correct);
    playQuiz(game,quiz,-1,'next');
   }
   played.push(...quiz.usedCards);
   assert.equal(new Set(played).size,played.length);
   assert(quizView(quiz,-1).players.every(p=>p.stats.hits===length&&p.stats.longest===length&&p.stats.byCategory[kind]===length));
   run('saveCards([...usedCards(),...'+JSON.stringify(quiz.usedCards)+'])');
  }
  assert.equal(startQuiz(game,seats,[],false,[],false,kind,played),null);
 }
 assert.equal(run('new Set(usedCards()).size'),700);
 assert.equal(startQuiz(match,seats,[],false,[],false,null,run('usedCards()')).order.length,5);
}
console.log('Custom settings, all 700 special clues, history and awards passed');

// A reveal should never play a cue, even on the final question.
{
 const cues=[],events={};
 Object.assign(env,{io:()=>({on:(key,fn)=>events[key]=fn,connect(){}}),window:{scrollTo(){}},recordCue:cue=>cues.push(cue)});
 run(`drawRoom=()=>{};festive=recordCue;chime=recordCue;playClip=()=>recordCue('music');
  room={rev:0};connect()`);
 let rev=0;
 const send=(quiz,game={},action='next')=>events.state({rev:++rev,seat:-1,quiz,game,action});
 for(const selection of ['yes','no']){
  const game={phase:'quiz',q:{selection,answers:['yes']}};
  env.boardGame=game;
  run("g=boardGame;effects('answer')");
  send(null,game,'answer');
 }
 for(const round of [1,2])for(const earned of [0,1]){
  send({phase:'results',round,total:2,players:[{earned}]});
 }
 assert.deepEqual(cues,[]);
 send({phase:'open',round:1});
 send({phase:'open',round:2,music:true});
 send({phase:'wager'});
 send({phase:'finished'});
 send(null,{phase:'win'});
 assert.deepEqual(cues,['bells','music','roll','win','win']);
}
console.log('Silent answer reveals, music and celebration cues passed');

// A new host loads only played IDs, even when the original tab has gone.
{
 const titles=new Set(require('./specials').decks.movies.map(c=>c.answers[0]));
 assert(!require('./public/questions').flat().some(q=>q.picture&&titles.has(q.answers[0])));
 function browser(memory){
  const context=vm.createContext({...env,localStorage:memory,io:undefined});
  const evaluate=code=>vm.runInContext(code,context);
  evaluate(source+'\n'+fs.readFileSync('public/network.js','utf8'));
  return evaluate;
 }
 function storage(){
  const items=new Map();
  return {getItem:k=>items.get(k),setItem:(k,v)=>items.set(k,v)};
 }
 const original=storage();
 original.setItem('christmas-asked-v1','["3-16","0-0"]');
 const first=browser(original);
 assert.deepEqual([...first('usedCards()')],['movies-9']);
 first("saveCards([]);rememberQuestions(['3-15']);rememberEyes([3]);rememberSongs([songTitles[0]]);saveCards(['world-44'])");
 const backup=browser(original)('JSON.stringify(historyBackup())');
 const target=storage(),second=browser(target);
 second("rememberQuestions(['0-2']);saveCards(['links-4'])");
 assert(second('mergeHistory('+backup+')'));
 assert(!second('mergeHistory({...historyBackup(),cards:["world-999"],questions:["0-1"]})'));
 const reopened=browser(target);
 assert.deepEqual([...reopened('rememberQuestions()')].sort(),['0-0','0-2','3-15','3-16']);
 assert.deepEqual([...reopened('usedCards()')],['links-4','world-44']);
 assert.deepEqual([...reopened('seenEyes()')],[3]);
 assert(reopened('playlist()[0].used'));
 const complete=browser(storage());
 const payload={format:'christmas-history-v1',questions:bank.flat().map(q=>q.id),
  cards:Object.values(require('./specials').decks).flat().map(c=>c.id),
  eyes:ids,songs:require('./public/music').map(t=>t.toLowerCase())};
 const bytes=Buffer.byteLength(JSON.stringify(payload));
 assert(bytes>32768&&bytes<65536);
 const importer=browser(storage());
 importer('historyDialog=()=>{}');
 importer('importHistory({size:'+bytes+',text:async()=>'+JSON.stringify(JSON.stringify(payload))+'})')
  .then(()=>assert.deepEqual(JSON.parse(importer('JSON.stringify(historyBackup())')),payload));
 assert(complete('mergeHistory('+JSON.stringify(payload)+')'));
 assert.deepEqual(JSON.parse(complete('JSON.stringify(historyBackup())')),payload);
 const blocked=browser({getItem(){throw Error()},setItem(){throw Error()}});
 blocked("saveCards(['movies-0']);rememberEyes([1]);rememberSongs([songTitles[3]])");
 assert(blocked("usedCards()[0]==='movies-0'&&seenEyes()[0]===1&&playlist()[3].used"));
 console.log('History migration, reload, cross-host import and blocked storage passed');
}

// Smudge pauses before drawing. Exercise each rule independently of the shuffle.
{
 const {defaultSettings,validSettings}=require('./public/engine');
 const settings={...defaultSettings(),smudge:true,rounds:10};
 assert(validSettings(settings));
 assert(!validSettings({...settings,smudge:1}));
 assert.equal(startQuiz(newMatch(roster),seats).surprises.size,0);
 assert.equal(startQuiz(newMatch({...roster,settings}),seats,[],false,[],false,'movies').surprises.size,0);
 for(let n=0;n<20;n++){
  const game=newMatch({...roster,settings:{...settings,rounds:90,extras:['movies','links','world']}});
  const q=startQuiz(game,seats);
  let previous=-1;
  assert(q.surprises.size>=9);
  for(const [index,kind] of q.surprises){
   const regular=q.order.slice(0,index).filter(Number.isInteger).length;
   assert(regular-previous>=5&&regular-previous<=10);
   previous=regular;
   const end=index+(kind==='lightning'?5:1);
   assert(end<=q.finalStart&&q.order.slice(index,end).every(Number.isInteger));
  }
 }
 for(const kind of ['risk','double','lightning','gift','together','comeback','skip','partial']){
  const game=newMatch({...roster,settings});
  const q=startQuiz(game,seats);
  q.surprises=new Map([[4,kind==='skip'?'lightning':kind==='partial'?'together':kind]]);
  q.participants.forEach((p,i)=>p.points=[1,4,2,2,0,0][i]);
  for(let i=0;i<4;i++)skipRound(game,q);
  assert.equal(q.phase,'smudge');
  assert.equal(game.used.length,12);
  assert(quizView(q,0).players.every(p=>!p.options&&!p.deadline));
  assert.equal(playQuiz(game,q,0,'startTrick'),undefined);
  if(kind==='gift'){
   assert.equal(playQuiz(game,q,0,'gift:1'),'locked');
   assert.equal(playQuiz(game,q,0,'gift:2'),undefined);
   assert.equal(quizView(q,0).players[0].gift,1);
   assert.equal(quizView(q,1).players[0].gift,undefined);
   assert.equal(quizView(q,0).players[0].value,undefined);
  }
  playQuiz(game,q,-1,kind==='skip'?'skipTrick':'startTrick');
  assert.equal(q.phase,'open');
  assert.equal(game.used.length,15);
  assert.equal(q.duration,kind==='lightning'?5000:20000);
  if(kind==='risk'){
   playQuiz(game,q,-1,'reveal');
   assert.equal(q.phase,'open');
   playQuiz(game,q,1,'submit:'+q.participants[1].options.indexOf(q.participants[1].question.answers[1]));
  }
  for(const p of q.participants){
   if(kind==='risk'&&p.seat<2||kind==='partial'&&!p.seat)continue;
   playQuiz(game,q,p.seat,correct(p));
  }
  expireQuiz(q,q.participants[0].deadline,game);
  assert.equal(q.phase,'results');
  const earned=q.participants.map(p=>p.earned);
  if(kind==='risk')assert.deepEqual(earned,[-1,-2,2,2,2,2]);
  else if(kind==='partial')assert.deepEqual(earned,[0,1,1,1,1,1]);
  else if(kind==='comeback')assert.deepEqual(earned,[1,1,1,1,3,3]);
  else if(kind==='gift'){
   assert.deepEqual([...q.gifts].sort(),[1,2,3]);
   assert.deepEqual(earned,q.participants.map(p=>q.gifts[p.gift]));
  }else assert(earned.every(v=>v===(kind==='skip'?1:2)));
  playQuiz(game,q,-1,'next');
  if(kind==='lightning')for(let step=2;step<=5;step++){
   assert.equal(q.trick.step,step);
   assert.equal(q.duration,5000);
   skipRound(game,q);
  }
  assert.equal(q.duration,20000);
  assert.equal(q.trick,null);
  while(q.index<q.order.length-1)skipRound(game,q);
  assert.equal(q.phase,'wager');
  skipRound(game,q);
  assert.equal(q.phase,'finished');
 }
}

// Numeric answers are private, immutable and scored by distance, including ties.
{
 const game=newMatch(roster);
 const q=startQuiz(game,seats,[],false,[],false,'closest');
 const target=Number(q.order[0].answers[0]);
 const play=(seat,action)=>playQuiz(game,q,seat,action);
 for(const action of ['submit:0','guess:','guess:-1','guess:NaN','guess:1.5','guess:1000000']){
  assert.equal(play(0,action),undefined);
 }
 assert.equal(play(-1,'guess:5'),undefined);
 assert.equal(play(0,'guess:0'),'locked');
 assert.equal(play(0,'guess:'+target),undefined);
 assert.equal(quizView(q,0).players[0].answer,0);
 for(const seat of [-1,1]){
  const row=quizView(q,seat).players[0];
  assert(row.locked&&row.answer===undefined&&row.chosen===undefined&&row.correct===undefined);
 }
 play(1,'guess:'+(target-1));
 play(2,'guess:'+(target+1));
 expireQuiz(q,q.participants[0].deadline,game);
 const results=quizView(q,-1).players;
 assert.deepEqual(results.map(p=>p.earned),[0,1,1,0,0,0]);
 assert.deepEqual(results.map(p=>p.chosen),[0,target-1,target+1,null,null,null]);
 play(-1,'next');
 play(-1,'reveal');
 assert(q.participants.every(p=>!p.earned));
 play(-1,'next');
 play(2,'guess:0');
 play(-1,'reveal');
 assert.deepEqual(q.participants.map(p=>p.earned),[0,0,1,0,0,0]);
 assert.equal(run('symbols.length'),require('./specials').decks.logo.length);
 assert(run("!validCardId('year-40')&&!validCardId('movies-180')&&!validCardId('closest-90')"));
}

// Powers belong to one phone for one game. They cannot stack or change other deadlines.
{
 const {defaultSettings,validSettings}=require('./public/engine');
 const settings={...defaultSettings(),powerUps:true,rounds:5};
 assert(validSettings(settings));
 assert(!validSettings({...settings,powerUps:1}));
 const game=newMatch({...roster,settings});
 const q=startQuiz(game,seats);
 const play=(seat,action)=>playQuiz(game,q,seat,action);
 const [junior,teen,adult,late,wrong,other]=q.participants;
 const deadline=junior.deadline;
 assert.equal(play(-1,'power:time'),undefined);
 assert.equal(play(0,'power:fake'),undefined);
 assert.equal(quizView(q,-1).players[0].remaining,undefined);
 assert.equal(quizView(q,1).players[0].remaining,undefined);
 for(const p of [junior,adult]){
  assert.equal(play(p.seat,'power:half'),'locked');
  assert.equal(p.options.filter(Boolean).length,2);
  assert(p.options.includes(p.question.answers[0]));
  assert.equal(play(p.seat,'submit:'+p.options.indexOf(null)),undefined);
  assert.equal(play(p.seat,'power:double'),undefined);
  assert.equal(quizView(q,p.seat).players[p.seat].power,'half');
  play(p.seat,correct(p));
 }
 play(teen.seat,'power:double');
 play(teen.seat,correct(teen));
 play(wrong.seat,'power:double');
 play(wrong.seat,'submit:'+wrong.options.indexOf(wrong.question.answers[1]));
 play(late.seat,'power:time');
 assert.equal(play(late.seat,'power:time'),undefined);
 assert.equal(late.deadline,deadline+10000);
 assert.equal(other.deadline,deadline);
 assert.equal(quizView(q,-1).players[late.seat].duration,30000);
 assert.equal(expireQuiz(q,deadline,game),'locked');
 assert(other.timedOut&&!late.timedOut);
 assert.equal(play(other.seat,'power:time'),undefined);
 play(late.seat,correct(late));
 assert.equal(q.phase,'results');
 assert.deepEqual(q.participants.map(p=>p.points),[1,2,1,1,0,0]);
 play(-1,'next');
 assert.equal(late.deadline,other.deadline);
 assert.deepEqual(quizView(q,0).players[0].remaining,['time','double']);
 assert.equal(play(0,'power:half'),undefined);
 play(0,correct(junior));
 assert.equal(play(0,'power:double'),undefined);
 play(3,'power:double');
 expireQuiz(q,other.deadline,game);
 assert.equal(late.earned,0);
 play(-1,'next');
 while(q.index<q.finalStart)skipRound(game,q);
 assert.equal(play(0,'power:double'),undefined);
 assert.equal(quizView(q,0).players[0].remaining,undefined);
 const fresh=startQuiz(game,seats);
 assert.equal(quizView(fresh,0).players[0].remaining.length,3);
 fresh.surprises.set(1,'double');
 skipRound(game,fresh);
 playQuiz(game,fresh,-1,'startTrick');
 const standalone=startQuiz(game,seats,[],false,[],false,'year');
 const disabled=startQuiz(newMatch(roster),seats);
 for(const session of [fresh,standalone,disabled]){
  assert.equal(playQuiz(game,session,0,'power:half'),undefined);
  assert.equal(quizView(session,0).players[0].remaining,undefined);
 }
}
console.log('Power-up eligibility, privacy, scoring, expiry and per-player limits passed');

// Local setup and single-player quizzes share the same board and question rules.
{
 for(let n=1;n<=8;n++){
  run('setup();resizePlayers('+n+')');
  assert.equal(run('draft.players.length'),n);
  assert.equal(run('new Set(draft.players.map(p=>p.token)).size'),n);
  for(const mode of new Set([n,Math.min(n,2),Math.ceil(n/2)])){
   const sizes=run('draft.mode='+mode+';newMatch(draft).teams.map(t=>t.members.length)');
   assert.equal(sizes.length,mode);
   assert.equal(sizes.reduce((a,b)=>a+b),n);
   assert(Math.min(...sizes)>0&&Math.max(...sizes)-Math.min(...sizes)<=1);
  }
 }
 run("setup();resizePlayers(8);draft.players[7].name='Snow';resizePlayers(1);resizePlayers(8)");
 assert.equal(run('draft.players[7].name'),'Snow');
 assert.equal(run('draft.mode'),8);
 const solo=newMatch({...roster,mode:1,players:roster.players.slice(0,1)});
 const one=[{socket:true}];
 assert.equal(startQuiz(solo,[]),null);
 const quiz=startQuiz(solo,one,[],false,[],false,'closest');
 for(const inside of [true,false]){
  const p=quiz.participants[0],value=Number(p.question.answers[0]);
  const guess=value+Math.floor(value/10)+(inside?0:1);
  assert.equal(playQuiz(solo,quiz,0,'guess:'+guess),'advance');
  assert.equal(p.earned,inside?1:0);
  playQuiz(solo,quiz,-1,'next');
 }
 const normal=startQuiz(solo,one);
 while(normal.phase!=='finished'){
  if(normal.phase==='wager')playQuiz(solo,normal,0,'wager:0');
  assert.equal(normal.phase,'open');
  playQuiz(solo,normal,0,correct(normal.participants[0]));
  assert.equal(normal.phase,'results');
  playQuiz(solo,normal,-1,'next');
 }
 assert.equal(normal.participants[0].points,30);
}
