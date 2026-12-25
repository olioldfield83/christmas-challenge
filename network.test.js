const {io}=require('socket.io-client'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const {tokens,engine}=require('./public/engine');
const proc=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:process.env.TEST_PORT||'3187'},stdio:['ignore','pipe','inherit']});
const clients=[];
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function client(){
 const s=io('http://127.0.0.1:'+(process.env.TEST_PORT||'3187'),{forceNew:true});
 clients.push(s);s.on('state',state=>s.state=state);s.on('ticket',t=>s.ticket=t);
 s.sendMove=(action,rev=s.state.rev)=>s.emit('command',{action,rev});
 await once(s,'connect');return s;
}
async function until(check){
 for(let i=0;i<200;i++){if(check())return;await delay(10)}
 throw Error('State transition timed out: '+check);
}
async function together(host,phones){
 host.sendMove('together');
 await until(()=>[host,...phones].every(p=>p.state.quiz?.round===1));
 const categories=[];
 const bank=require('./public/questions');
 for(let n=1;n<=25;n++){
  // Space out the synthetic turns to respect the server's input rate limit.
  if(n%5===0)await delay(400);
  if(n===25){
   assert.equal(host.state.quiz.phase,'wager');
   assert.equal(host.state.history.length,73);
   assert(phones.every(p=>p.state.quiz.players.every(row=>!('options' in row||'title' in row))));
   phones[0].sendMove('wager:5');
   await until(()=>host.state.quiz.players[0].locked);
   assert(host.state.quiz.players.every(p=>!('wager' in p)));
   const ticket=phones[0].ticket;
   phones[0].disconnect();phones[0]=await client();phones[0].emit('resume',ticket);
   await until(()=>phones[0].state?.quiz?.players[0].wager===5);
   for(const p of phones.slice(1))p.sendMove('wager:0');
   await until(()=>[host,...phones].every(p=>p.state.quiz.phase==='open'));
   assert.equal(phones[1].state.quiz.players[0].wager,undefined);
  }
  const rev=host.state.rev;
  assert.equal(host.state.quiz.total,25);
  const quiz=host.state.quiz;
  assert.equal(host.state.history.length,1+3*n);
  assert.equal(new Set(host.state.history).size,1+3*n);
  assert.equal(phones[0].state.history,undefined);
  categories.push(quiz.category);
  assert(quiz.players.every(p=>!('title' in p)&&!('correct' in p)));
  const actions=phones.map((p,i)=>{
   const rows=p.state.quiz.players;
   assert(rows.every((row,k)=>i===k||!('options' in row||'answer' in row||'title' in row)));
   const me=rows[i],age=p.state.game.teams.flatMap(t=>t.members)[i].age;
   const q=bank[quiz.category].find(q=>q.title===me.title&&q.picture===me.picture&&q.age===age);
   assert(q);return 'submit:'+me.options.indexOf(q.answers[i===5?1:0]);
  });
  phones[0].sendMove(actions[0],rev);
  await until(()=>host.state.quiz.players[0].locked);
  if(n===1)phones[0].sendMove('submit:0',rev);
  if(n===1)phones[1].sendMove('reveal',rev);
  if(n===1)host.sendMove('next',rev);
  if(n===1){
   const ticket=phones[0].ticket;
   phones[0].disconnect();phones[0]=await client();phones[0].emit('resume',ticket);
   await until(()=>phones[0].state?.quiz?.players[0].locked);
   assert.equal(phones[0].state.quiz.players[0].answer,Number(actions[0].at(-1)));
  }
  assert.equal(host.state.rev,rev);
  assert.equal(host.state.quiz.phase,'open');
  assert(!('chosen' in host.state.quiz.players[0]));
  assert(host.state.quiz.players.every(p=>!('earned' in p||'elapsed' in p||'streak' in p)));
  if(n===2)host.sendMove('reveal',rev);
  else phones.slice(1).forEach((p,i)=>p.sendMove(actions[i+1],rev));
  await until(()=>[host,...phones].every(p=>p.state.quiz.phase==='results'));
  const rows=host.state.quiz.players;
  if(n===25){
   assert.equal(rows[0].points,28);
   assert(rows.every(p=>!('earned' in p||'wager' in p)));
   host.sendMove('next');
   await until(()=>[host,...phones].every(p=>p.state.quiz.phase==='finished'));
   assert.equal(host.state.quiz.players[0].points,35);
   assert.equal(host.state.quiz.players[0].wager,5);
   break;
  }
  const expected=n+Math.max(0,n-20);
  assert.equal(rows[0].points,expected);
  assert.equal(rows[0].streak,n);assert.equal(rows[0].earned,n>20?2:1);
  assert.equal(rows[1].streak,n===1?1:n-2);
  assert.equal(rows[5].streak,0);assert.equal(rows[5].earned,0);
  assert(rows.every(p=>p.locked?Number.isFinite(p.elapsed)&&p.elapsed>=0:p.elapsed===null));
  assert.equal(rows[1].points,expected-(n>=2?1:0));
  assert.equal(rows[5].points,0);
  assert(rows.every(p=>p.correct));
  host.sendMove('next');
  await until(()=>[host,...phones].every(p=>p.state.quiz.round===n+1));
  if(n===1)phones[0].sendMove(actions[0],rev);
 }
 for(let c=0;c<10;c++)assert.equal(categories.slice(0,20).filter(v=>v===c).length,2);
 host.sendMove('lobby');await until(()=>[host,...phones].every(p=>p.state.lobby&&!p.state.quiz));
 console.log('Simultaneous answers, privacy, reconnect, early reveal, scoring, 25 rounds and private wagers passed');
}
async function variableRosters(){
 for(const [mode,slots,sizes,action,capacity=6] of [
  [8,[7],[1],'together',8],[4,[6],[1],'begin',8],
  [8,[0,1,2,3,4,5,6],[1,1,1,1,1,1,1],'together',8],
  [4,[0,1,2,3,4,5,6,7],[2,2,2,2],'begin',8],
  [8,[0,1,2,3,4,5,6,7],[1,1,1,1,1,1,1,1],'together',8],
  [6,[1,5],[1,1],'begin'],[3,[2,3],[1,1],'together'],
  [3,[0,1,5],[2,1],'begin'],[2,[0,3,4,5],[1,3],'together'],
  [2,[0,1,3,4,5],[2,3],'begin']
 ]){
  const host=await client();
  host.emit('create',{mode,target:3,players:tokens.slice(0,capacity).map((token,i)=>({name:'',age:i%3,token}))});
  await until(()=>host.state);
  const code=host.state.code,phones=[];
  const warning=once(host,'notice');host.sendMove(action);await warning;
  assert(host.state.lobby);
  for(const seat of slots){
   const p=await client();phones.push(p);
   p.emit('claim',{code,seat,age:seat%3,name:'P'+seat,token:tokens[seat]});
   await until(()=>p.state);

  }
  if(slots.length<capacity){
   const extra=await client(),free=tokens.findIndex((_,i)=>!slots.includes(i));
   extra.emit('claim',{code,seat:free,age:2,name:'Away',token:tokens[free]});
   await until(()=>extra.state);extra.disconnect();
   await until(()=>host.state.status[free]==='away');
  }
  host.sendMove(action);
  await until(()=>[host,...phones].every(p=>!p.state.lobby));
  const teams=host.state.game.teams;
  assert.deepEqual(teams.map(t=>t.members.length),sizes);
  assert.deepEqual(teams.flatMap(t=>t.members.map(p=>p.name)),slots.map(i=>'P'+i));
  assert.deepEqual(phones.map(p=>p.state.seat),slots.map((_,i)=>i));
  assert.equal(host.state.status.length,slots.length);
  const ticket=phones[0].ticket;phones[0].disconnect();
  await until(()=>host.state.status[0]==='away');
  phones[0]=await client();phones[0].emit('resume',ticket);
  await until(()=>phones[0].state);
  assert.equal(phones[0].state.seat,0);
  if(action==='together'){
   assert.deepEqual(host.state.quiz.players.map(p=>p.side),sizes.flatMap((n,i)=>Array(n).fill(i)));
   for(const p of phones)p.sendMove('submit:0');
   await until(()=>host.state.quiz.phase==='results');
   assert(host.state.quiz.players.every(p=>p.locked));
  }else{
   for(let i=0;i<Math.max(...sizes)*sizes.length;i++){
    const side=i%sizes.length;
    const active=sizes.slice(0,side).reduce((n,v)=>n+v,0)+Math.floor(i/sizes.length)%sizes[side];
    await until(()=>phones[active].state.rev===host.state.rev);
    assert.equal(host.state.active,active);
    phones[active].sendMove('roll');await until(()=>host.state.game.roll);
    host.sendMove(engine(host.state.game).allowed()[0]);await until(()=>host.state.game.phase==='quiz');
    assert.equal(host.state.game.q.age,slots[active]%3);
    host.sendMove('answer:0');await until(()=>host.state.game.q.selection!==null);
    host.sendMove('next');await until(()=>host.state.game.phase==='board');
    await delay(150);
   }
  }
  const closed=once(phones[0],'ended');host.sendMove('end');await closed;
 }
 console.log('Connected-only rosters, sparse seats, uneven teams, turn rotation and reconnects passed');
}
async function replay(){
 const host=await client();
 const players=tokens.slice(0,6).map((token,i)=>({name:'Test '+i,age:0,token}));
 host.emit('create',{mode:6,target:3,players});
 await until(()=>host.state);
 for(const seat of [0,1]){
  const phone=await client();
  phone.emit('claim',{code:host.state.code,seat,...players[seat]});
  await until(()=>phone.state);
 }
 const settings={...require('./public/engine').defaultSettings(),rounds:5,categories:[0],finale:false};
 const start=(action,extra={})=>host.emit('command',{action,settings,rev:host.state.rev,...extra});
 const finish=async()=>{
  host.sendMove('reveal');await until(()=>host.state.quiz.phase==='results');
  host.sendMove('next');await until(()=>host.state.quiz.phase==='finished');
  host.sendMove('lobby');await until(()=>host.state.lobby);
 };
 const cards=require('./specials').decks.movies.map(c=>c.id);
 // Simulate a browser with almost every question and clue already played.
 const bank=require('./public/questions').flat().map(q=>q.id);
 const allCards=Object.values(require('./specials').decks).flat().map(c=>c.id);
 const almostFull={history:bank.slice(1),usedCards:allCards.filter(id=>id!==cards[0])};
 assert(Buffer.byteLength(JSON.stringify(almostFull))>32768);
 for(const [action,extra] of [
  ['together',almostFull],['movies',{usedCards:cards.slice(1)}],
  ['eyes',{seenEyes:require('./eyes').slice(1).map((_,i)=>i+1)}],
  ['music',{heard:require('./public/music').map((_,i)=>i>0)}]
 ]){
  start(action,extra);await until(()=>host.state.quiz?.phase==='open');
  assert.equal(host.state.quiz.total,1);
  if(action==='together')assert.equal(host.state.history.at(-1),bank[0]);
  await finish();
  const warning=once(host,'notice');
  // Even if the host loses all browser history, the room still knows the full set.
  start(action);
  assert.match((await warning)[0],/No fresh|have been played/);
  assert(host.state.lobby);
 }
 host.sendMove('resetDeck:movies');
 start('movies',{usedCards:cards.slice(1)});
 await until(()=>host.state.quiz?.phase==='open');
 assert.deepEqual(host.state.quiz.usedCards,[cards[0]]);
 host.sendMove('end');
 console.log('Stale rematch history, exhausted rounds and explicit reset passed');
}
async function mischief(){
 const host=await client();
 const players=tokens.slice(0,6).map((token,i)=>({name:'Test '+i,age:0,token}));
 host.emit('create',{mode:6,target:3,players});
 await until(()=>host.state);
 const phones=[];
 for(const seat of [0,1]){
  const phone=await client();
  phones.push(phone);
  phone.emit('claim',{code:host.state.code,seat,...players[seat]});
  await until(()=>phone.state);
 }
 const settings={...require('./public/engine').defaultSettings(),smudge:true,rounds:5,finale:false};
 host.emit('command',{action:'together',settings,rev:host.state.rev});
 await until(()=>host.state.quiz?.phase==='open');
 for(let i=1;i<5;i++){
  host.sendMove('reveal');await until(()=>host.state.quiz.phase==='results');
  host.sendMove('next');await until(()=>host.state.quiz.round===i+1);
 }
 await until(()=>phones[0].state.quiz?.phase==='smudge');
 assert.equal(host.state.history.length,4);
 const ticket=phones[0].ticket;
 phones[0].disconnect();
 const back=await client();
 back.emit('resume',ticket);
 await until(()=>back.state?.quiz?.phase==='smudge');
 assert.equal(back.state.quiz.trick.kind,host.state.quiz.trick.kind);
 assert(!back.state.quiz.players[0].options);
 host.sendMove('startTrick');
 await until(()=>back.state.quiz.phase==='open'&&host.state.quiz.phase==='open');
 assert.equal(host.state.history.length,5);
 assert.equal(back.state.quiz.players[0].options.length,3);
 host.sendMove('end');
}

async function test(){
 await once(proc.stdout,'data');
 const host=await client();
 host.emit('create',{history:['0-0'],mode:3,target:3,players:tokens.slice(0,6).map((token,i)=>({name:'Seat '+i,age:i%3,token}))});
 await until(()=>host.state);
 const code=host.state.code,phones=[];
 for(let seat=0;seat<6;seat++){
  const p=await client();phones.push(p);if(seat===1){
   const conflict=once(p,'seats');
   p.emit('claim',{code,seat,age:2,name:'Second',token:tokens[10]});
   assert.match((await conflict)[0].message,/character/);
  }
  const token=seat===4?'🐈':tokens[10+seat];
  p.emit('claim',{code,seat,age:(seat+1)%3,name:'Family '+seat,token});await until(()=>p.state);
  assert.equal(p.state.seat,seat);
  const player=p.state.game.teams.flatMap(t=>t.members)[seat];
  assert.equal(player.name,'Family '+seat);assert.equal(player.token,token);
 }
 await until(()=>host.state.status.every(s=>s==='online'));
 const ages=()=>host.state.game.teams.flatMap(t=>t.members.map(p=>p.age));
 assert.deepEqual(ages(),[1,2,0,1,2,0]);
 phones[0].sendMove('age:0');await until(()=>ages()[0]===0);
 assert.deepEqual(ages(),[0,2,0,1,2,0]);
 const other=await client();
 const seats=once(other,'seats');other.emit('claim',{code,seat:0});assert((await seats)[0].taken[0]);
 host.sendMove('lock');await until(()=>host.state.locked);
 const blocked=once(other,'notice');other.emit('list',code);await blocked;
 host.sendMove('lock');await until(()=>!host.state.locked);
 await together(host,phones);
 const base=host.state.rev;
 host.sendMove('begin');await until(()=>phones.every(p=>!p.state.lobby));
 phones[0].sendMove('age:2');phones[1].sendMove('roll');await delay(100);assert.equal(host.state.rev,base+1);
 phones[0].sendMove('roll');await until(()=>host.state.rev===base+2);
 host.sendMove(engine(host.state.game).allowed()[0]);
 await until(()=>phones[0].state.rev===base+3);
 await until(()=>host.state.history.length===77);
 assert.equal(new Set(host.state.history).size,77);
 const before=phones[0].state.game.q;
 assert.equal(before.age,0);assert.equal(before.options.length,3);assert.deepEqual(before.answers,[]);
 phones[0].disconnect();await until(()=>host.state.status[0]==='away');
 const back=await client();back.emit('resume',phones[0].ticket);await until(()=>back.state);
 assert.deepEqual(back.state.game.q,before);
 assert.deepEqual(back.state.game.teams[0].members[0],{name:'Family 0',token:tokens[10],age:0});
 back.sendMove('answer:0',base+3);back.sendMove('answer:1',base+3);
 await until(()=>host.state.rev===base+4);assert.equal(host.state.game.q.selection,before.options[0]);
 back.sendMove('next',base+4);await delay(100);assert.equal(host.state.rev,base+4);
 host.sendMove('next');await until(()=>host.state.active===2);
 host.sendMove('release:0');
 const denied=once(other,'notice');other.emit('claim',{code,seat:0});await denied;
 assert.equal(host.state.status[0],'online');
 const closed=once(phones[2],'ended');host.sendMove('end');await closed;
 await variableRosters();
 await replay();
 await mischief();
 console.log('Six clients, seat ownership, reconnection, duplicate input, host controls and room lock passed');
}
const timer=setTimeout(()=>{proc.kill();process.exit(1)},45000);
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{
 clearTimeout(timer);clients.forEach(s=>s.disconnect());proc.kill();
});
