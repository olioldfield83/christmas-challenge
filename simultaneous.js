// One shared category per round. Keep the answer key and submissions on the server.
const bank=require('./public/questions');
const {pick,shuffle}=require('./public/engine');

function startQuiz(game,seats){
 const size=game.teams[0].members.length;
 const participants=[];
 seats.forEach((member,seat)=>{
  if(member?.socket)participants.push({seat,side:Math.floor(seat/size),points:0});
 });
 if(participants.length<2)return null;
 const categories=bank.map((_,i)=>i);
 const first=shuffle(categories),second=shuffle(categories);
 if(first.at(-1)===second[0])[second[0],second[1]]=[second[1],second[0]];
 const quiz={participants,order:first.concat(second),index:0,used:new Set()};
 openRound(game,quiz);
 return quiz;
}

function openRound(game,quiz){
 const category=quiz.order[quiz.index];
 const people=game.teams.flatMap(t=>t.members);
 const byAge=new Map();
 for(const player of quiz.participants){
  const age=people[player.seat].age;
  if(!byAge.has(age)){
   const question=pick(bank[category].filter(q=>q.age===age&&!quiz.used.has(q.id)));
   byAge.set(age,question);
   quiz.used.add(question.id);
  }
  player.question=byAge.get(age);
  player.options=shuffle(player.question.answers);
  player.answer=null;
 }
 quiz.phase='open';
}

function reveal(quiz){
 quiz.phase='results';
 for(const p of quiz.participants){
  if(p.options[p.answer]===p.question.answers[0])p.points++;
 }
}

// Submissions share a revision until the reveal. Advancing on every answer
// would reject other phones sending valid answers at the same time.
function playQuiz(game,quiz,seat,action){
 if(quiz.phase==='open'){
  if(seat===-1&&action==='reveal'){
   reveal(quiz);
   return 'advance';
  }
  const player=quiz.participants.find(p=>p.seat===seat);
  if(!player||player.answer!==null||!/^submit:[0-3]$/.test(action))return;
  const index=Number(action.at(-1));
  if(index>=player.options.length)return;
  player.answer=index;
  if(quiz.participants.some(p=>p.answer===null))return 'locked';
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
  const row={seat:p.seat,side:p.side,points:p.points,locked:p.answer!==null};
  if(visible){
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
 return {phase:quiz.phase,round:quiz.index+1,total:quiz.order.length,category:quiz.order[quiz.index],players};
}
module.exports={startQuiz,playQuiz,quizView};
