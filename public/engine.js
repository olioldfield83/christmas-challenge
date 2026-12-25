const cats=['Christmas','Film & TV','General knowledge','Picture round','UK news 2026','Music','Sport','Animals & nature','Science & tech','Weird & wonderful'];
const icons=['🎅','🎬','🌍','🖼️','📰','🎵','⚽','🐘','🔬','🤪'], colours=['#fa5366','#bd86fa','#5cbafa','#50dba6','#ff9754','#ffe265','#fd9ac4','#9bd755','#67e8f9','#f5eee0'];
const levels=['Junior · 7–9','Challenger · 10–13','Adult'];
const roundNames={movies:'🎬 Movie Emoji Quiz',world:'🗺️ Where in the World?',links:'🔗 Only Connect',
 year:'📅 Guess the Year',logo:'🎨 Guess the Logo',who:'🕵️ Who Am I?',closest:'🎯 Closest Wins'};
const defaultSettings=()=>({seconds:20,rounds:20,categories:cats.map((_,i)=>i),extras:[],
 powerUps:false,smudge:false,finale:true,awards:true,sounds:true});
function validSettings(s){
 return !!s&&(s.powerUps===undefined||typeof s.powerUps==='boolean')&&(s.smudge===undefined||typeof s.smudge==='boolean')&&[10,15,20,30,45].includes(s.seconds)&&[5,10,15,20,30,45,90].includes(s.rounds)&&
  Array.isArray(s.categories)&&s.categories.length>0&&new Set(s.categories).size===s.categories.length&&
  s.categories.every(i=>Number.isInteger(i)&&i>=0&&i<cats.length)&&
  Array.isArray(s.extras)&&new Set(s.extras).size===s.extras.length&&
  s.extras.every(k=>typeof k==='string'&&Object.hasOwn(roundNames,k))&&
  ['finale','awards','sounds'].every(k=>typeof s[k]==='boolean');
}
const questionMs=(age,settings)=>1000*(settings?.seconds??20);
function tally(p,correct,elapsed,category){
 const stats=p.stats??={attempts:0,hits:0,longest:0,fastest:null,byCategory:{}};
 stats.attempts++;
 if(!correct)return;
 stats.hits++;
 stats.longest=Math.max(stats.longest,p.streak);
 if(elapsed!=null&&(stats.fastest==null||elapsed<stats.fastest))stats.fastest=elapsed;
 stats.byCategory[category]=(stats.byCategory[category]||0)+1;
}
const tokens=['🎅','⛄','🦌','🐧','🧝','🍪','🐻‍❄️','🎁','🛷','🔔','🦊','🐰','🦉','🐿️','🐭','🐱','🐈'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function newSide(members){
 return {members,index:0,pos:0,won:[],swap:true,points:0};
}
function newMatch(draft,history=[]){
 const boundary=i=>Math.ceil(i*draft.players.length/draft.mode);
 const players=draft.players.map((p,i)=>({token:p.token,age:p.age,name:p.name.trim()||'Player '+(i+1)}));
 return {settings:draft.settings??defaultSettings(),target:draft.target,turn:0,used:[...new Set(history)],phase:'board',teams:Array.from({length:draft.mode},(_,i)=>newSide(players.slice(boundary(i),boundary(i+1))))};
}
// Keep lobby order and team numbers, even when entire teams are absent.
function joinedTeams(teams,connected){
 let seat=0;
 const groups=teams.map((t,i)=>({...t,number:i+1,
  members:t.members.filter(()=>connected[seat++])
 })).filter(t=>t.members.length);
 const players=groups.flatMap(t=>t.members);
 if(groups.length>1&&groups.length<players.length)return groups;
 // If there is no opposing team, play as individuals.
 return players.map(p=>newSide([p]));
}
function activeSeat(g){
 return g.teams.slice(0,g.turn).reduce((n,t)=>n+t.members.length,g.teams[g.turn].index);
}
function engine(g,bank){
const team=()=>g.teams[g.turn],player=()=>team().members[team().index];
function remaining(c){
 if(g.settings&&!g.settings.categories.includes(c))return [];
 const used=new Set(g.used);
 return bank[c].filter(q=>q.age===player().age&&!used.has(q.id));
}
function destinations(){
 const t=team(),d=g.roll;
 if(!d)return [];
 if(!bank)return g.choices;
 const open=cats.map((_,i)=>i).filter(i=>!t.won.includes(i)&&remaining(i).length);
 const choices=[...new Set([(t.pos+d)%cats.length,(t.pos+cats.length-d)%cats.length])];
 return d===6||choices.some(i=>!open.includes(i))?open:choices;
}
function canSwap(){
 if(!bank)return g.swapAvailable;
 return g.phase==='quiz'&&!g.final&&team().swap&&g.q.selection===null&&remaining(g.q.c).length>0;
}
function ask(c){
 // Finals can use another category, but never change the player's age group.
 if(g.final&&!remaining(c).length){
  const fresh=cats.map((_,i)=>i).filter(i=>remaining(i).length);
  const preferred=fresh.filter(i=>!g.final.order.slice(0,g.final.count).includes(i));
  if(!fresh.length){g.phase='empty';return}
  c=pick(preferred.length?preferred:fresh);
  g.final.order[g.final.count]=c;
 }
 const q=pick(remaining(c));
 g.used.push(q.id);
 g.q={...q,c,deadline:Date.now()+questionMs(q.age,g.settings),options:shuffle(q.answers),selection:null};g.phase='quiz';
}
function rotate(){team().index=(team().index+1)%team().members.length}
function final(){
 g.final={hits:0,count:0,order:shuffle(cats.map((_,i)=>i)).slice(0,5)};ask(g.final.order[0]);
}
function next(){
 const f=g.final;
 rotate();
 if(f){
 if(f.hits===3){g.phase='win';return}
 if(f.count-f.hits<3){ask(f.order[f.count]);return}
 }else if(team().won.length>=g.target){final();return}
 g.final=null;g.turn=(g.turn+1)%g.teams.length;g.phase='board';
}

 function allowed(){
  if(g.phase==='board'){
   if(team().won.length>=g.target)return ['final'];
   return g.roll?destinations().map(i=>'go:'+i):['roll'];
  }
  if(g.phase!=='quiz')return [];
  if(g.q.selection!==null)return ['next'];
  return g.q.options.map((_,i)=>'answer:'+i).concat(canSwap()?['swap']:[]);
 }
 function expire(now=Date.now()){
  if(g.phase!=='quiz'||g.q.selection!==null||now<g.q.deadline)return false;
  g.q.selection='';
  g.q.timedOut=true;
  player().streak=0;
  tally(player(),false,null,g.q.c);
  if(g.final)g.final.count++;
  return true;
 }
 function move(action,now=Date.now()){
  if(expire(now))return false;
  if(!allowed().includes(action))return false;
  const [a,n]=action.split(':'),i=Number(n);
  switch(a){
   case 'roll':g.roll=1+Math.floor(Math.random()*6);break;
   case 'go':team().pos=i;g.roll=0;ask(i);break;
   case 'swap':team().swap=false;ask(g.q.c);break;
   case 'final':final();break;
   case 'answer':{
    const q=g.q;q.selection=q.options[i];if(g.final)g.final.count++;
    q.elapsed=Math.max(0,now-(q.deadline-questionMs(q.age,g.settings)));
    player().streak=q.selection===q.answers[0]?(player().streak||0)+1:0;
    tally(player(),q.selection===q.answers[0],q.elapsed,q.c);
    if(q.selection===q.answers[0]){
     team().points++;if(g.final)g.final.hits++;else team().won.push(q.c);
    }
    break;
   }
   case 'next':next();break;
  }
  return true;
 }
 return {move,expire,destinations,canSwap,allowed,player};
}
if(typeof module!=='undefined')module.exports={defaultSettings,validSettings,tally,joinedTeams,activeSeat,newMatch,engine,tokens,pick,shuffle,questionMs};
