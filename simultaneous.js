// One shared category per round. Keep the answer key and submissions on the server.
const portraits=require('./eyes');
const bank=require('./public/questions');
const {pick,shuffle,questionMs}=require('./public/engine');

function startQuiz(game,seats,tracks=[],musicOnly=false,eyes=[],eyesOnly=false){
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
 const order=[],limit=bank.length*2+5;
 while(!musicOnly&&!eyesOnly&&order.length<limit){
  const pass=shuffle(capacity.map((_,i)=>i).filter(i=>capacity[i]>0));
  if(!pass.length)break;
  if(pass.length>1&&order.at(-1)===pass[0])[pass[0],pass[1]]=[pass[1],pass[0]];
  for(const c of pass){
   order.push(c);capacity[c]--;
   if(order.length===limit)break;
  }
 }
 // Reserve the last five fresh trivia questions. Keep at least one regular
 // question in a shortened quiz so players can earn points before betting.
 const finale=order.splice(Math.max(1,order.length-5));
 // Shared clips are additional rounds. Keep all 20 trivia slots when available.
 const fresh=shuffle(tracks.filter(t=>!t.used));
 const clips=musicOnly?fresh:fresh.slice(0,2);
 clips.forEach((clip,i)=>order.splice(musicOnly?i:5+i*11,0,clip));
 const pictures=shuffle(eyes).slice(0,eyesOnly?eyes.length:2);
 pictures.forEach((eye,i)=>order.splice(eyesOnly?i:3+i*11,0,{eye}));
 const finalStart=order.length;
 order.push(...finale);
 if(!order.length)return null;
 const quiz={participants,order,index:0,finalStart,tracks,musicOnly,played:[],eyesOnly,shown:[]};
 openRound(game,quiz);
 return quiz;
}

function openRound(game,quiz){
 const category=quiz.order[quiz.index];
 const portrait=portraits[category.eye];
 if(portrait)quiz.shown.push(category.eye);
 const clip=typeof category==='object'&&!portrait?category:null;
 if(clip)quiz.played.push(clip.title);
 const shared=portrait||clip;
 const alternatives=shared?shuffle((portrait?portraits:quiz.tracks).filter(t=>t!==shared).map(t=>t.title)):[];
 const people=game.teams.flatMap(t=>t.members);
 const byAge=new Map(),start=Date.now();
 for(const player of quiz.participants){
  const age=people[player.seat].age;
  if(!byAge.has(age)){
   const question=shared?{age,title:portrait?'Whose eyes are these?':'Which song is playing?',picture:'',
    answers:[shared.title,...alternatives.slice(0,age===0?2:3)]}:pick(bank[category].filter(q=>q.age===age&&!game.used.includes(q.id)));
   byAge.set(age,question);
   if(!shared)game.used.push(question.id);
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

function lastGamble(quiz){
 return quiz.index>=quiz.finalStart&&quiz.index===quiz.order.length-1;
}
function beginWagers(quiz){
 quiz.phase='wager';
 quiz.wagerDeadline=Date.now()+questionMs();
 for(const p of quiz.participants)p.wager=null;
}
function closeWagers(game,quiz){
 for(const p of quiz.participants)p.wager??=0;
 openRound(game,quiz);
 return 'advance';
}

function reveal(quiz){
 quiz.phase='results';
 for(const p of quiz.participants){
  const correct=p.options[p.answer]===p.question.answers[0];
  const stake=p.wager??0;
  const value=quiz.index>=quiz.finalStart?2:1;
  p.earned=correct?value+stake:0-stake;
  p.points+=p.earned;
  p.streak=correct?p.streak+1:0;
 }
}

const pending=p=>p.answer===null&&!p.timedOut;
function expireQuiz(quiz,now=Date.now(),game){
 if(quiz.phase==='wager'){
  if(now>=quiz.wagerDeadline)return closeWagers(game,quiz);
  return;
 }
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
 const now=Date.now(),expired=expireQuiz(quiz,now,game);
 if(expired==='advance')return expired;
 if(quiz.phase==='wager'){
  const p=quiz.participants.find(p=>p.seat===seat);
  if(!p||p.wager!==null||!/^wager:[0-5]$/.test(action))return;
  const stake=Number(action.at(-1));
  if(stake>p.points)return;
  p.wager=stake;
  if(quiz.participants.every(p=>p.wager!==null))return closeWagers(game,quiz);
  return 'locked';
 }
 if(quiz.phase==='open'){
  if(seat===-1&&action==='reveal'&&!lastGamble(quiz)){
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
  else{
   quiz.index++;
   if(lastGamble(quiz))beginWagers(quiz);
   else openRound(game,quiz);
  }
  return 'advance';
 }
}

function quizView(quiz,seat){
 if(!quiz)return null;
 const visible=quiz.phase==='results'||quiz.phase==='finished';
 const last=lastGamble(quiz),conceal=last&&quiz.phase==='results';
 const players=quiz.participants.map(p=>{
  const row={seat:p.seat,side:p.side,points:p.points,locked:p.answer!==null,deadline:p.deadline,timedOut:p.timedOut};
  if(last&&(p.seat===seat||quiz.phase==='finished'))row.wager=p.wager;
  if(quiz.phase==='wager'){
   row.locked=p.wager!==null;
   row.deadline=quiz.wagerDeadline;
   row.timedOut=false;
   return row;
  }
  if(conceal)row.points-=p.earned;
  if(visible){
   row.correct=p.question.answers[0];
  }
  if(visible&&(!conceal||p.seat===seat)){
   row.earned=p.earned;
   row.streak=p.streak;
   row.elapsed=p.elapsed;
   row.chosen=p.options[p.answer]??null;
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
 const item=quiz.order[quiz.index],photo=portraits[item.eye],music=typeof item==='object'&&!photo;
 // Keep source links and names off the clue screen until the answer reveal.
 const eye=photo?{id:item.eye,w:photo.w,h:photo.h,box:photo.box}:undefined;
 if(eye&&visible)Object.assign(eye,{author:photo.author,url:photo.url,license:photo.license});
 return {phase:quiz.phase,round:quiz.index+1,total:quiz.order.length,
  finalCount:quiz.order.length-quiz.finalStart,finalRound:Math.max(0,quiz.index-quiz.finalStart+1),last,
  eye,eyesOnly:quiz.eyesOnly,shown:seat===-1?quiz.shown:undefined,
  category:eye?3:music?5:item,music,musicOnly:quiz.musicOnly,players,
  played:seat===-1?quiz.played:undefined};
}
module.exports={expireQuiz,pending,startQuiz,playQuiz,quizView};
