const http=require('node:http'),fs=require('node:fs'),os=require('node:os');
const {randomBytes,randomInt}=require('node:crypto');
const {Server}=require('socket.io'),QR=require('qrcode');
const {decks}=require('./specials');
const cardIds=new Set(Object.values(decks).flat().map(c=>c.id));
const {newMatch,engine,tokens,joinedTeams,activeSeat,validSettings,defaultSettings}=require('./public/engine');
const {expireQuiz,pending,startQuiz,playQuiz,quizView}=require('./simultaneous');
const bank=require('./public/questions');
const portraits=require('./eyes');
const songTitles=require('./public/music');
const port=Number(process.env.PORT||3001);
let interfaces={};try{interfaces=os.networkInterfaces()}catch{}
function localAddress(ip){
 return typeof ip==='string'&&require('node:net').isIPv4(ip)&&/^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(ip);
}
const lan=process.env.LAN_IP?[process.env.LAN_IP]:Object.entries(interfaces)
 .sort(([a],[b])=>Number(/^en[0-9]/.test(b))-Number(/^en[0-9]/.test(a))).flatMap(([,values])=>values)
 .filter(n=>n.family==='IPv4'&&!n.internal).map(n=>n.address).sort((a,b)=>Number(localAddress(b))-Number(localAddress(a)));
const types={'smudge.svg':'image/svg+xml','index.html':'text/html','questions.js':'text/javascript','game.js':'text/javascript',
 'music.js':'text/javascript','engine.js':'text/javascript','network.js':'text/javascript','style.css':'text/css','village.png':'image/png'};
portraits.forEach((_,id)=>{types['eyes/'+id+'.jpg']='image/jpeg'});
for(const {image} of decks.world)if(image!=null)types['world/'+image+'.jpg']='image/jpeg';
types['party.js']='text/javascript';
const server=http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html';
 if(!Object.hasOwn(types,file))return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':types[file],'Cache-Control':'no-cache'});
 fs.createReadStream(__dirname+'/public/'+file).pipe(res);
});
const io=new Server(server,{maxHttpBufferSize:65536,pingInterval:7000,pingTimeout:6500,
 allowRequest(req,cb){
  try{cb(null,!req.headers.origin||new URL(req.headers.origin).host===req.headers.host)}
  catch{cb(null,false)}
 }});
const rooms=new Map();
const questionIds=new Set(bank.flat().map(q=>q.id));
function validHistory(ids){
 return ids===undefined||(Array.isArray(ids)&&ids.length<=questionIds.size&&ids.every(id=>questionIds.has(id)));
}
function valid(d){
 return d&&validHistory(d.history)&&Number.isInteger(d.mode)&&d.mode>=1&&[3,4,6].includes(d.target)&&
 Array.isArray(d.players)&&d.players.length>=1&&d.players.length<=8&&d.mode<=d.players.length&&d.players.every(p=>p&&
 typeof p.name==='string'&&p.name.length<=18&&tokens.includes(p.token)&&[0,1,2].includes(p.age))
 &&new Set(d.players.map(p=>p.token)).size===d.players.length;
}
function issue(){return randomBytes(24).toString('hex')}
// One alarm per room, always scheduled against the original question deadlines.
function schedule(r){
 clearTimeout(r.alarm);r.alarm=null;
 const g=r.game;
 const deadline=r.quiz?.phase==='wager'?r.quiz.wagerDeadline:r.quiz?.phase==='open'
  ?Math.min(...r.quiz.participants.filter(pending).map(p=>p.deadline))
  :g.phase==='quiz'&&g.q.selection===null?g.q.deadline:Infinity;
 if(!Number.isFinite(deadline))return;
 r.alarm=setTimeout(()=>{
  const change=r.quiz?expireQuiz(r.quiz,Date.now(),g):engine(g,bank).expire()&&'advance';
  if(!change)return schedule(r);
  if(change==='advance')r.rev++;
  update(r,'timeout');
 },Math.max(0,deadline-Date.now()));
}
function update(r,action=''){
 // Retain only clues already opened, never the scheduled future rounds.
 if(r.quiz){
  for(const id of r.quiz.usedCards)r.cards.add(id);
  for(const id of r.quiz.shown)r.eyes.add(id);
  for(const title of r.quiz.played)r.songs.add(title);
 }
 schedule(r);
 const {used,...game}=r.game;
 const rules=engine(r.game,bank);
 game.choices=rules.destinations();
 game.swapAvailable=rules.canSwap();
 if(game.q){
  const {id,answers,...q}=game.q;
  game.q={...q,answers:q.selection===null?[]:[answers[0]]};
 }
 const active=activeSeat(game),seats=r.roster??r.seats;
 const status=seats.map(s=>!s?'open':s.socket?'online':'away');
 for(const [seat,m] of [r.host,...seats].entries()){
  if(!m?.socket)continue;
  m.socket.emit('state',{game,serverNow:Date.now(),history:seat===0?used:undefined,quiz:quizView(r.quiz,seat-1),seat:seat-1,code:r.code,active,status,action,
   rev:r.rev,lobby:r.lobby,hostOnline:!!r.host.socket,locked:r.locked});
 }
}
function bind(socket,r,seat,m){
 if(m.socket&&m.socket!==socket){m.socket.data={};m.socket.emit('ended','This place opened on another device.')}
 m.socket=socket;socket.data={r,seat,m};
 socket.emit('ticket',{code:r.code,seat,token:m.token});
 update(r);
}
function drop(r,i){
 const m=r.seats[i];
 if(m?.socket){m.socket.data={};m.socket.emit('ended','Your place was released. Join again to choose a player.')}
 r.seats[i]=null;
}
function end(r){
 clearTimeout(r.alarm);
 for(const m of [r.host,...r.seats])if(m?.socket){m.socket.data={};m.socket.emit('ended','The room has closed.')}
 rooms.delete(r.code);
}
function preview(socket,code,message=""){
 const r=rooms.get(code);
 if(r&&!r.lobby)return socket.emit('notice','This game has started. Join the next game.');
 if(!r||r.locked)return socket.emit('notice','Check the code or ask the host to unlock the room.');
 socket.emit('seats',{code,message,mode:r.game.teams.length,players:r.game.teams.flatMap(t=>t.members.map(p=>({name:p.name,token:p.token}))),taken:r.seats.map(Boolean)});
}
io.on('connection',socket=>{
 socket.on('clock',ack=>{if(typeof ack==='function')ack(Date.now())});
 const warn=s=>socket.emit('notice',s);
 let budget=30,last=Date.now();
 socket.use((args,next)=>{
  const now=Date.now();budget=Math.min(30,budget+(now-last)/250);last=now;
  if(--budget<0)return socket.disconnect(true);
  next();
 });
 socket.on('create',d=>{
  if(socket.data.r||!valid(d)||rooms.size>=100)return warn('Cannot open this room. Check the setup.');
  let code;do{code=String(randomInt(1000,10000))}while(rooms.has(code));
  const r={code,cards:new Set(),eyes:new Set(),songs:new Set(),game:newMatch(d,d.history),seats:Array(d.players.length).fill(null),host:{token:issue()},lobby:true,rev:0,locked:false,last:Date.now()};
  rooms.set(code,r);bind(socket,r,-1,r.host);
 });
 socket.on('qr',async (origin,manual)=>{
  if(socket.data.seat!==-1||typeof origin!=='string')return;
  try{
   const u=new URL(origin);
   if(!['http:','https:'].includes(u.protocol)||u.host!==socket.handshake.headers.host)return;
   const local=['localhost','127.0.0.1','[::1]'].includes(u.hostname);
   if(manual!==undefined&&(!local||!localAddress(manual)))return warn('Enter a private Wi-Fi IPv4 address such as 192.168.1.25, without a port.');
   const choices=manual?[manual]:local?lan:[u.hostname],links=[];
   for(const host of choices.slice(0,8)){
    u.hostname=host;
    const url=u.origin+'/?room='+socket.data.r.code;
    links.push({url,image:await QR.toDataURL(url,{width:300,margin:4})});
   }
   socket.emit('links',links);
  }catch{warn('Use the room code to join.')}
 });
 socket.on('list',code=>preview(socket,code));
 socket.on('claim',msg=>{
  const {code,seat,age,name,token}=msg||{};
  if(socket.data.r||!Number.isInteger(seat)||seat<0)return;
  const r=rooms.get(code);
  if(!r||seat>=r.seats.length||!r.lobby||r.locked||r.seats[seat])return preview(socket,code,'That place was just taken. Choose another place.');
  if(![0,1,2].includes(age))return warn('Choose an age group to join.');
  if(typeof name!=='string'||!name.trim()||name.length>18||!tokens.includes(token))
   return warn('Enter a name and choose a character.');
  const people=r.game.teams.flatMap(t=>t.members),me=people[seat];
  const other=people.findIndex(p=>p.token===token);
  if(other>=0&&other!==seat){
   if(r.seats[other]||people[other].name!=='Player '+(other+1))
    return preview(socket,code,'That character is taken. Please choose again.');
   people[other].token=me.token;
  }
  Object.assign(me,{age,name:name.trim(),token});
  r.seats[seat]={token:issue()};bind(socket,r,seat,r.seats[seat]);
 });
 socket.on('resume',ticket=>{
  if(socket.data.r)return;
  const r=rooms.get(ticket?.code),i=ticket?.seat;
  const m=Number.isInteger(i)&&i>=-1&&r&&i<r.seats.length&&(i===-1?r?.host:r?.seats[i]);
  if(!m||m.token!==ticket.token)return socket.emit('ended','Room or place expired. Please rejoin or start a new game.');
  bind(socket,r,i,m);
 });
 socket.on('command',msg=>{
  const {r,seat:slot,m}=socket.data;
  if(!r||typeof msg?.action!=='string')return;
  // Tickets retain lobby slots. Commands and game views use compact player indices.
  const a=msg.action,host=slot===-1;
  const seat=host||r.lobby?slot:r.roster.indexOf(m);
  if(!host&&seat<0)return;
  if(!host&&r.lobby&&/^age:[0-2]$/.test(a)){
   r.game.teams.flatMap(t=>t.members)[seat].age=Number(a.at(-1));
   return update(r);
  }
  if(host&&a==='end')return end(r);
  if(msg.rev!==r.rev)return update(r);
  if(host&&a==='lobby'&&(r.quiz?.phase==='finished'||r.game.phase==='win')){
   r.game=r.lobbyGame;r.lobbyGame=null;r.roster=null;r.quiz=null;
   r.lobby=true;r.rev++;r.last=Date.now();return update(r);
  }
  if(r.quiz){
   const result=playQuiz(r.game,r.quiz,seat,a);
   if(!result)return;
   if(result==='advance')r.rev++;
   r.last=Date.now();return update(r,'quiz');
  }
  if(r.lobby&&!host&&a==='leave'){drop(r,seat);return update(r)}
  if(r.lobby&&host&&/^release:[0-7]$/.test(a)&&+a.at(-1)<r.seats.length){drop(r,+a.at(-1));return update(r)}
  if(r.lobby&&host&&a==='lock'){r.locked=!r.locked;return update(r)}
  if(host&&r.lobby&&a.startsWith('resetDeck:')){
   const deck=a.slice('resetDeck:'.length);
   if(deck==='eyes')r.eyes.clear();
   else if(deck==='music')r.songs.clear();
   else if(Object.hasOwn(decks,deck))for(const card of decks[deck])r.cards.delete(card.id);
   return;
  }
  const standalone=Object.hasOwn(decks,a)?a:null;
  if(host&&r.lobby&&(a==='begin'||a==='together'||a==='music'||a==='eyes'||standalone)){
   const settings=msg.settings??defaultSettings();
   if(!validSettings(settings))return warn('Check the game settings and select a category.');
   if(a==='begin'&&settings.categories.length<r.game.target)return warn('Select at least '+r.game.target+' categories for this board.');
   const roster=r.seats.filter(m=>m?.socket);
   if(!roster.length)return warn('Connect at least one player to start.');
   // The host may have played elsewhere since opening this lobby.
   if(!validHistory(msg.history))return warn('Invalid question history.');
   r.game.used=[...new Set([...r.game.used,...(msg.history??[])])];
   // Share question history with the lobby but isolate all match progress.
   const teams=joinedTeams(r.game.teams,r.seats.map(m=>!!m?.socket));
   const game={...r.game,settings,teams:structuredClone(teams)};
   if(a!=='begin'){
    const used=msg.usedCards??[];
    if(!Array.isArray(used)||used.length>cardIds.size||!used.every(id=>cardIds.has(id)))return warn('Invalid round history.');
    const heard=msg.heard??[];
    if(!Array.isArray(heard)||(heard.length&&heard.length!==songTitles.length)||
     !heard.every(value=>typeof value==='boolean'))return warn('Invalid music history.');
    const seen=msg.seenEyes??[];
    if(!Array.isArray(seen)||seen.length>portraits.length||
     !seen.every(i=>Number.isInteger(i)&&i>=0&&i<portraits.length))return warn('Invalid picture history.');
    // A later rematch may arrive with an older browser snapshot.
    for(const id of used)r.cards.add(id);
    for(const id of seen)r.eyes.add(id);
    heard.forEach((played,i)=>{if(played)r.songs.add(songTitles[i])});
    const tracks=heard.length||a==='music'?songTitles.map(title=>({title,used:r.songs.has(title)})):[];
    if(a==='music'&&!tracks.some(t=>!t.used))return warn('All eight tunes have been played. Reset music history to play again.');
    const eyes=a==='eyes'||(a==='together'&&msg.includeEyes===true)
     ?portraits.map((_,i)=>i).filter(i=>!r.eyes.has(i)):[];
    if(a==='eyes'&&!eyes.length)return warn('All celebrities have been played. Reset picture history to play again.');
    r.quiz=startQuiz(game,roster,a==='eyes'?[]:tracks,a==='music',eyes,a==='eyes',standalone,[...r.cards]);
    if(!r.quiz&&standalone)return warn('All clues in this quiz have been played. Reset its history in Game settings.');
    if(!r.quiz)return warn('No fresh rounds for these age groups. Close the room to review question history.');
   }
   r.seats.forEach((m,i)=>{if(m&&!m.socket)drop(r,i)});
   r.lobbyGame=r.game;r.game=game;r.roster=roster;r.lobby=false;
  }else{
   const g=r.game,active=activeSeat(g);
   if(r.lobby||(!host&&(seat!==active||a==='next'||!r.host.socket)))return;
   const rules=engine(g,bank),now=Date.now();
   if(rules.expire(now)){r.rev++;return update(r,'timeout')}
   if(!rules.move(a,now))return;
  }
  r.rev++;r.last=Date.now();update(r,a.split(':')[0]);
 });
 socket.on('disconnect',()=>{
  const {r,m}=socket.data;
  if(!r||m.socket!==socket)return;
  m.socket=null;r.last=Date.now();update(r);
 });
});
setInterval(()=>{for(const r of rooms.values())if(Date.now()-r.last>4*3600000)end(r)},60000).unref();
server.on('error',err=>{
 console.error(err.code==='EADDRINUSE'?'Port '+port+' is busy. Try PORT='+(port+1)+' npm run dev':err.message);
 process.exitCode=1;
});
server.listen(port,'0.0.0.0',()=>{
 console.log('Host screen  http://localhost:'+port);
 for(const ip of lan)console.log('Phones  http://'+ip+':'+port);
});
