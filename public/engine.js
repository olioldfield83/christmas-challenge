const cats=['Christmas','Film & TV','General knowledge','Picture round','UK news 2026','Music','Sport','Animals & nature','Science & tech','Weird & wonderful'];
const icons=['🎅','🎬','🌍','🖼️','📰','🎵','⚽','🐘','🔬','🤪'], colours=['#fa5366','#bd86fa','#5cbafa','#50dba6','#ff9754','#ffe265','#fd9ac4','#9bd755','#67e8f9','#f5eee0'];
const levels=['Junior · 7–9','Challenger · 10–13','Adult'];
const tokens=['🎅','⛄','🦌','🐧','🧝','🍪','🐻‍❄️','🎁','🛷','🔔','🦊','🐰','🦉','🐿️','🐭','🐱'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function newMatch(draft){
 const size=6/draft.mode;
 const players=draft.players.map((p,i)=>({token:p.token,age:p.age,name:p.name.trim()||'Player '+(i+1)}));
 return {target:draft.target,turn:0,used:[],phase:'board',teams:Array.from({length:draft.mode},(_,i)=>({
 members:players.slice(i*size,(i+1)*size),index:0,pos:0,won:[],swap:true,points:0
 }))};
}
function engine(g,bank){
const team=()=>g.teams[g.turn],player=()=>team().members[team().index];
function destinations(){
 const t=team(),d=g.roll;
 if(!d)return [];
 const choices=[...new Set([(t.pos+d)%cats.length,(t.pos+cats.length-d)%cats.length])];
 return d===6||choices.some(i=>t.won.includes(i))?cats.map((_,i)=>i).filter(i=>!t.won.includes(i)):choices;
}
function ask(c){
 const pool=bank[c].filter(q=>q.age===player().age);
 let left=pool.filter(q=>!g.used.includes(q.id));
 if(!left.length){
 const last=g.used.filter(id=>pool.some(q=>q.id===id)).at(-1);
 g.used=g.used.filter(id=>!pool.some(q=>q.id===id));
 left=pool.filter(q=>q.id!==last);
 }
 const q=pick(left);g.used.push(q.id);
 g.q={...q,c,options:shuffle(q.answers),selection:null};g.phase='quiz';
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
  return g.q.options.map((_,i)=>'answer:'+i).concat(!g.final&&team().swap?['swap']:[]);
 }
 function move(action){
  if(!allowed().includes(action))return false;
  const [a,n]=action.split(':'),i=Number(n);
  switch(a){
   case 'roll':g.roll=1+Math.floor(Math.random()*6);break;
   case 'go':team().pos=i;g.roll=0;ask(i);break;
   case 'swap':team().swap=false;ask(g.q.c);break;
   case 'final':final();break;
   case 'answer':{
    const q=g.q;q.selection=q.options[i];if(g.final)g.final.count++;
    if(q.selection===q.answers[0]){
     team().points++;if(g.final)g.final.hits++;else team().won.push(q.c);
    }
    break;
   }
   case 'next':next();break;
  }
  return true;
 }
 return {move,destinations,allowed,player};
}
if(typeof module!=='undefined')module.exports={newMatch,engine,tokens,pick,shuffle};
