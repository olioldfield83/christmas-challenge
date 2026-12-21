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
async function test(){
 await once(proc.stdout,'data');
 const host=await client();
 host.emit('create',{mode:3,target:3,players:tokens.slice(0,6).map((token,i)=>({name:'Seat '+i,age:i%3,token}))});
 await until(()=>host.state);
 const code=host.state.code,phones=[];
 for(let seat=0;seat<6;seat++){
  const p=await client();phones.push(p);if(seat===1){
   const conflict=once(p,'seats');
   p.emit('claim',{code,seat,age:2,name:'Second',token:tokens[10]});
   assert.match((await conflict)[0].message,/character/);
  }
  p.emit('claim',{code,seat,age:(seat+1)%3,name:'Family '+seat,token:tokens[10+seat]});await until(()=>p.state);
  assert.equal(p.state.seat,seat);
  const player=p.state.game.teams.flatMap(t=>t.members)[seat];
  assert.equal(player.name,'Family '+seat);assert.equal(player.token,tokens[10+seat]);
 }
 await until(()=>host.state.status.every(s=>s==='online'));
 const ages=()=>host.state.game.teams.flatMap(t=>t.members.map(p=>p.age));
 assert.deepEqual(ages(),[1,2,0,1,2,0]);
 phones[0].sendMove('age:0');await until(()=>ages()[0]===0);
 assert.deepEqual(ages(),[0,2,0,1,2,0]);
 const other=await client();
 const seats=once(other,'seats');other.emit('claim',{code,seat:0});assert((await seats)[0].taken[0]);
 host.sendMove('begin');await until(()=>phones.every(p=>!p.state.lobby));
 phones[0].sendMove('age:2');phones[1].sendMove('roll');await delay(100);assert.equal(host.state.rev,1);
 phones[0].sendMove('roll');await until(()=>host.state.rev===2);
 host.sendMove(engine(host.state.game).allowed()[0]);
 await until(()=>phones[0].state.rev===3);
 const before=phones[0].state.game.q;
 assert.equal(before.age,0);assert.equal(before.options.length,3);assert.deepEqual(before.answers,[]);
 phones[0].disconnect();await until(()=>host.state.status[0]==='away');
 const back=await client();back.emit('resume',phones[0].ticket);await until(()=>back.state);
 assert.deepEqual(back.state.game.q,before);
 assert.deepEqual(back.state.game.teams[0].members[0],{name:'Family 0',token:tokens[10],age:0});
 back.sendMove('answer:0',3);back.sendMove('answer:1',3);
 await until(()=>host.state.rev===4);assert.equal(host.state.game.q.selection,before.options[0]);
 back.sendMove('next',4);await delay(100);assert.equal(host.state.rev,4);
 host.sendMove('next');await until(()=>host.state.active===2);
 host.sendMove('release:0');await until(()=>host.state.status[0]==='open');
 host.sendMove('lock');await until(()=>host.state.locked);
 const denied=once(other,'notice');other.emit('claim',{code,seat:0});await denied;
 const closed=once(phones[2],'ended');host.sendMove('end');await closed;
 console.log('Six clients, seat ownership, reconnection, duplicate input, host controls and room lock passed');
}
const timer=setTimeout(()=>{proc.kill();process.exit(1)},20000);
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{
 clearTimeout(timer);clients.forEach(s=>s.disconnect());proc.kill();
});
