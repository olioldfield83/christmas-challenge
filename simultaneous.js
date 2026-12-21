// One shared category per round. Keep the answer key and submissions on the server.
const bank=require('./public/questions');
const {pick,shuffle,questionMs}=require('./public/engine');

function startQuiz(game,seats,tracks=[],musicOnly=false){
 const participants=[];
 const sides=game.teams.flatMap((t,side)=>t.members.map(()=>side));
 sides.forEach((side,seat)=>{
  if(seats[seat]?.socket)participants.push({seat,side,points:0,streak:0});
 });
 if(participants.length<2)return null;
 // Schedule only rounds with a fresh question for every participating age.
 // Do not mark future rounds used: the host might close the room early.
 const people=game.teams.flatMap(t=>t.members);
 const ages=[...new Set(participants.map(p=>people[p.seat].age))];
 const used=new Set(game.used);
 const capacity=bank.map(pack=>Math.min(...ages.map(age=>
  pack.filter(q=>q.age===age&&!used.has(q.id)).length
 )));
 const order=[];
 while(!musicOnly&&order.length<bank.length*2){
  const pass=shuffle(capacity.map((_,i)=>i).filter(i=>capacity[i]>0));
  if(!pass.length)break;
  if(pass.length>1&&order.at(-1)===pass[0])[pass[0],pass[1]]=[pass[1],pass[0]];
  for(const c of pass){
   order.push(c);capacity[c]--;
   if(order.length===bank.length*2)break;
  }
 }
 // Shared clips are additional rounds. Keep all 20 trivia slots when available.
 const fresh=shuffle(tracks.filter(t=>!t.used));
 const clips=musicOnly?fresh:fresh.slice(0,2);
 clips.forEach((clip,i)=>order.splice(musicOnly?i:5+i*11,0,clip));
 if(!order.length)return null;
 const quiz={participants,order,index:0,tracks,musicOnly,played:[]};
 openRound(game,quiz);
 return quiz;
}

function openRound(game,quiz){
 const category=quiz.order[quiz.index];
 const clip=typeof category==='object'?category:null;
 if(clip)quiz.played.push(clip.title);
 const alternatives=clip?shuffle(quiz.tracks.filter(t=>t!==clip).map(t=>t.title)):[];
 const people=game.teams.flatMap(t=>t.members);
 const byAge=new Map(),start=Date.now();
 for(const player of quiz.participants){
  const age=people[player.seat].age;
  if(!byAge.has(age)){
   const question=clip?{age,title:'Which song is playing?',picture:'',
    answers:[clip.title,...alternatives.slice(0,age===0?2:3)]}:pick(bank[category].filter(q=>q.age===age&&!game.used.includes(q.id)));
   byAge.set(age,question);
   if(!clip)game.used.push(question.id);
  }
  player.question=byAge.get(age);
  player.options=shuffle(player.question.answers);
  player.answer=null;
  player.elapsed=null;
  player.deadline=start+questionMs(age);
  player.timedOut=false;
 }
 quiz.phase='open';
}

function reveal(quiz){
 quiz.phase='results';
 for(const p of quiz.participants){
  p.earned=Number(p.options[p.answer]===p.question.answers[0]);
  p.points+=p.earned;
  p.streak=p.earned?p.streak+1:0;
 }
}

const pending=p=>p.answer===null&&!p.timedOut;
function expireQuiz(quiz,now=Date.now()){
 if(quiz.phase!=='open')return;
 let changed=false;
 for(const p of quiz.participants){
  if(pending(p)&&now>=p.deadline){p.timedOut=true;changed=true}
 }
 if(!changed)return;
 if(quiz.participants.some(pending))return 'locked';
 reveal(quiz);
 return 'advance';
}

// Submissions share a revision until the reveal. Advancing on every answer
// would reject other phones sending valid answers at the same time.
function playQuiz(game,quiz,seat,action){
 const now=Date.now(),expired=expireQuiz(quiz,now);
 if(expired==='advance')return expired;
 if(quiz.phase==='open'){
  if(seat===-1&&action==='reveal'){
   reveal(quiz);
   return 'advance';
  }
  const player=quiz.participants.find(p=>p.seat===seat);
  if(!player||!pending(player)||!/^submit:[0-3]$/.test(action))return expired;
  const index=Number(action.at(-1));
  if(index>=player.options.length)return expired;
  player.answer=index;
  player.elapsed=Math.max(0,now-(player.deadline-questionMs(player.question.age)));
  if(quiz.participants.some(pending))return 'locked';
  reveal(quiz);
  return 'advance';
 }
 if(quiz.phase==='results'&&seat===-1&&action==='next'){
  if(quiz.index+1===quiz.order.length)quiz.phase='finished';
  else{quiz.index++;openRound(game,quiz)}
  return 'advance';
 }
}

function quizView(quiz,seat){
 if(!quiz)return null;
 const visible=quiz.phase!=='open';
 const players=quiz.participants.map(p=>{
  const row={seat:p.seat,side:p.side,points:p.points,locked:p.answer!==null,deadline:p.deadline,timedOut:p.timedOut};
  if(visible){
   row.earned=p.earned;
   row.streak=p.streak;
   row.elapsed=p.elapsed;
   row.chosen=p.options[p.answer]??null;
   row.correct=p.question.answers[0];
  }
  if(visible||p.seat===seat){
   row.title=p.question.title;
   row.picture=p.question.picture;
  }
  if(p.seat===seat){
   row.options=p.options;
   row.answer=p.answer;
  }
  return row;
 });
 const item=quiz.order[quiz.index],music=typeof item==='object';
 return {phase:quiz.phase,round:quiz.index+1,total:quiz.order.length,
  category:music?5:item,music,musicOnly:quiz.musicOnly,players,
  played:seat===-1?quiz.played:undefined};
}
module.exports={expireQuiz,pending,startQuiz,playQuiz,quizView};
