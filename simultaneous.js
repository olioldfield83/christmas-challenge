// One shared category per round. Keep the answer key and submissions on the server.
const portraits=require('./eyes');
const bank=require('./public/questions');
const {decks,specialView}=require('./specials');
const {pick,shuffle,questionMs,tally,defaultSettings}=require('./public/engine');

// Schedule on ordinary trivia only. Keep a lightning run together when
// inserting picture and music rounds. No extra questions are drawn.
function planMischief(count){
 const events=new Map();
 const kinds=['risk','lightning','double','comeback','together','gift'];
 let bag=[];
 for(let at=-1;count-at>5;){
  at+=5+Math.floor(Math.random()*Math.min(6,count-at-5));
  const eligible=k=>k!=='lightning'||at+5<=count;
  if(!bag.some(eligible))bag=shuffle(kinds);
  const [kind]=bag.splice(bag.findIndex(eligible),1);
  events.set(at,kind);
 }
 return events;
}

const powers=['half','time','double'];
function allowsPower(quiz){
 return quiz.settings.powerUps&&quiz.phase==='open'&&!quiz.trick&&
  quiz.index<quiz.finalStart&&Number.isInteger(quiz.order[quiz.index]);
}

function activatePower(quiz,player,key){
 if(!allowsPower(quiz)||player.power||!player.remaining.includes(key))return;
 player.power=key;
 player.remaining=player.remaining.filter(k=>k!==key);
 if(key==='time'){
  player.deadline+=10000;
  player.duration+=10000;
 }
 if(key==='half'){
  // Preserve indices so a delayed tap can never select a different answer.
  const correct=player.question.answers[0];
  const other=pick(player.options.filter(option=>option!==correct));
  player.options=player.options.map(option=>option===correct||option===other?option:null);
 }
 return 'locked';
}

function startQuiz(game,seats,tracks=[],musicOnly=false,eyes=[],eyesOnly=false,standalone=null,seen=[]){
 const settings=game.settings??defaultSettings();
 const mixed=!musicOnly&&!eyesOnly&&!standalone;
 const participants=[];
 const sides=game.teams.flatMap((t,side)=>t.members.map(()=>side));
 sides.forEach((side,seat)=>{
  if(seats[seat]?.socket)participants.push({seat,side,points:0,streak:0,remaining:[...powers]});
 });
 if(!participants.length)return null;
 // Schedule only rounds with a fresh question for every participating age.
 // Do not mark future rounds used: the host might close the room early.
 const people=game.teams.flatMap(t=>t.members);
 const ages=[...new Set(participants.map(p=>people[p.seat].age))];
 const used=new Set(game.used);
 const capacity=bank.map(pack=>Math.min(...ages.map(age=>
  pack.filter(q=>q.age===age&&!used.has(q.id)).length
 )));
 const finals=settings.finale?5:0;
 const order=[],limit=settings.rounds+finals;
 while(mixed&&order.length<limit){
  const pass=shuffle(settings.categories.filter(i=>capacity[i]>0));
  if(!pass.length)break;
  if(pass.length>1&&order.at(-1)===pass[0])[pass[0],pass[1]]=[pass[1],pass[0]];
  for(const c of pass){
   order.push(c);capacity[c]--;
   if(order.length===limit)break;
  }
 }
 // Reserve the last five fresh trivia questions. Keep at least one regular
 // question in a shortened quiz so players can earn points before betting.
 const finale=order.splice(Math.max(1,order.length-finals));
 // Bonus rounds do not consume any regular trivia slots.
 const fresh=shuffle(tracks.filter(t=>!t.used));
 const extras=[];
 if(musicOnly)order.push(...fresh.slice(0,settings.rounds));
 if(eyesOnly)order.push(...shuffle(eyes).slice(0,settings.rounds).map(eye=>({eye})));
 if(mixed)extras.push(...fresh.slice(0,2),...shuffle(eyes).slice(0,2).map(eye=>({eye})));
 for(const kind of standalone?[standalone]:mixed?settings.extras:[]){
  const cards=shuffle(decks[kind].filter(card=>!seen.includes(card.id)));
  if(standalone)order.push(...cards.slice(0,settings.rounds));
  else extras.push(...cards.slice(0,2));
 }
 const regular=order.length;
 const events=mixed&&settings.smudge?planMischief(regular):new Map();
 const surprises=new Map();
 shuffle(extras).forEach((card,i)=>{
  let slot=Math.floor(regular*(i+1)/(extras.length+1));
  for(const [at,kind] of events){
   if(kind==='lightning'&&slot>at&&slot<at+5)slot=at+5;
  }
  order.splice(slot+i,0,card);
 });
 let ordinary=0;
 order.forEach((item,index)=>{
  if(!Number.isInteger(item))return;
  const kind=events.get(ordinary++);
  if(kind)surprises.set(index,kind);
 });
 const finalStart=order.length;
 order.push(...finale);
 if(!order.length)return null;
 const quiz={participants,order,surprises,index:0,finalStart,tracks,musicOnly,played:[],eyesOnly,shown:[],standalone,usedCards:[],settings};
 openRound(game,quiz);
 return quiz;
}

function prepareRound(game,quiz){
 if(quiz.trick?.kind==='lightning'&&quiz.trick.step<5){
  quiz.trick.step++;
  return openRound(game,quiz);
 }
 quiz.trick=null;
 if(lastGamble(quiz))return beginWagers(quiz);
 const kind=quiz.surprises.get(quiz.index);
 if(!kind)return openRound(game,quiz);
 // Pause before drawing. Rejoining phones must not see the previous answers.
 quiz.phase='smudge';
 quiz.trick={kind,step:1};
 if(kind==='gift'){
  quiz.gifts=shuffle([1,2,3]);
  for(const p of quiz.participants)p.gift=null;
 }
 if(kind==='comeback'){
  const sides=[...new Set(quiz.participants.map(p=>p.side))];
  const scores=sides.map(side=>{
   const team=quiz.participants.filter(p=>p.side===side);
   return team.reduce((total,p)=>total+p.points,0)/team.length;
  });
  quiz.trick.sides=sides.filter((_,i)=>scores[i]===Math.min(...scores));
 }
}

function handleMischief(game,quiz,seat,action){
 if(seat===-1){
  if(action!=='startTrick'&&action!=='skipTrick')return;
  if(action==='skipTrick')quiz.trick=null;
  else if(quiz.trick.kind==='gift'){
   for(const p of quiz.participants)p.gift??=pick([0,1,2]);
  }
  openRound(game,quiz);
  return 'advance';
 }
 const player=quiz.participants.find(p=>p.seat===seat);
 if(quiz.trick.kind!=='gift'||!player||player.gift!==null||!/^gift:[0-2]$/.test(action))return;
 player.gift=Number(action.at(-1));
 return 'locked';
}

function openRound(game,quiz){
 const category=quiz.order[quiz.index];
 const portrait=portraits[category.eye];
 if(portrait)quiz.shown.push(category.eye);
 const card=category.kind?category:null;
 if(card)quiz.usedCards.push(card.id);
 const clip=typeof category==='object'&&!portrait&&!card?category:null;
 if(clip)quiz.played.push(clip.title);
 const shared=portrait||clip;
 const alternatives=shared?shuffle((portrait?portraits:quiz.tracks).filter(t=>t!==shared).map(t=>t.title)):[];
 const people=game.teams.flatMap(t=>t.members);
 const choices=card?shuffle(card.answers.slice(1)):[];
 const byAge=new Map(),start=Date.now();
 quiz.duration=quiz.trick?.kind==='lightning'?5000:questionMs(0,quiz.settings);
 for(const player of quiz.participants){
  const age=people[player.seat].age;
  if(!byAge.has(age)){
   const question=card?{age,picture:'',title:specialView(card,false).prompt,
    answers:[card.answers[0],...choices.slice(0,age===0?2:3)]}:shared?{age,title:portrait?'Whose eyes are these?':'Which song is playing?',picture:'',
    answers:[shared.title,...alternatives.slice(0,age===0?2:3)]}:pick(bank[category].filter(q=>q.age===age&&!game.used.includes(q.id)));
   byAge.set(age,question);
   if(!shared&&!card)game.used.push(question.id);
  }
  player.question=byAge.get(age);
  player.options=card?.kind==='closest'?[]:shuffle(player.question.answers);
  player.answer=null;
  player.elapsed=null;
  player.power=null;
  player.duration=quiz.duration;
  player.deadline=start+player.duration;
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

const isCorrect=p=>p.options[p.answer]===p.question.answers[0];
function trickPoints(quiz,p,correct){
 if(!correct)return quiz.trick.kind==='risk'?-Math.min(2,p.points):0;
 switch(quiz.trick.kind){
  case 'risk':case 'double':case 'lightning':return 2;
  case 'comeback':return quiz.trick.sides.includes(p.side)?3:1;
  case 'together':return quiz.trick.bonus?2:1;
  case 'gift':return quiz.gifts[p.gift];
 }
}
function reveal(quiz){
 quiz.phase='results';
 if(quiz.trick?.kind==='together')quiz.trick.bonus=quiz.participants.every(isCorrect);
 const closest=quiz.order[quiz.index].kind==='closest';
 const distance=p=>p.answer===null?Infinity:Math.abs(p.answer-Number(p.question.answers[0]));
 // With no opponent, compare against a ten-percent target instead.
 const solo=closest&&quiz.participants.length===1;
 const best=closest&&!solo?Math.min(...quiz.participants.map(distance)):null;
 for(const p of quiz.participants){
  const correct=closest?p.answer!==null&&(solo
   ?distance(p)*10<=Number(p.question.answers[0]):distance(p)===best):isCorrect(p);
  const stake=p.wager??0;
  const value=quiz.index>=quiz.finalStart||p.power==='double'?2:1;
  p.earned=quiz.trick?trickPoints(quiz,p,correct):correct?value+stake:0-stake;
  p.points+=p.earned;
  p.streak=correct?p.streak+1:0;
  const item=quiz.order[quiz.index];
  tally(p,correct,p.elapsed,typeof item==='number'?item:item.kind??(item.eye!=null?'eyes':'song'));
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
 if(quiz.phase==='smudge')return handleMischief(game,quiz,seat,action);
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
  if(seat===-1&&action==='reveal'&&!lastGamble(quiz)&&quiz.trick?.kind!=='risk'){
   reveal(quiz);
   return 'advance';
  }
  const player=quiz.participants.find(p=>p.seat===seat);
  if(!player||!pending(player))return expired;
  if(action.startsWith('power:'))return activatePower(quiz,player,action.slice(6))??expired;
  if(quiz.order[quiz.index].kind==='closest'){
   if(!/^guess:[0-9]{1,6}$/.test(action))return expired;
   player.answer=Number(action.slice(6));
  }else{
   if(!/^submit:[0-3]$/.test(action))return expired;
   const index=Number(action.at(-1));
   if(player.options[index]==null)return expired;
   player.answer=index;
  }
  player.elapsed=Math.max(0,now-(player.deadline-player.duration));
  if(quiz.participants.some(pending))return 'locked';
  reveal(quiz);
  return 'advance';
 }
 if(quiz.phase==='results'&&seat===-1&&action==='next'){
  if(quiz.index+1===quiz.order.length)quiz.phase='finished';
  else{
   quiz.index++;
   prepareRound(game,quiz);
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
  if(quiz.trick?.kind==='gift'&&(visible||p.seat===seat)){
   row.gift=p.gift;
   if(visible)row.value=quiz.gifts[p.gift];
  }
  if(quiz.phase==='smudge'){
   row.locked=quiz.trick.kind==='gift'&&p.gift!==null;
   row.timedOut=false;
   delete row.deadline;
   return row;
  }
  if(quiz.phase==='finished'&&quiz.settings.awards)row.stats=p.stats;
  if(last&&(p.seat===seat||quiz.phase==='finished'))row.wager=p.wager;
  if(quiz.phase==='wager'){
   row.locked=p.wager!==null;
   row.deadline=quiz.wagerDeadline;
   row.timedOut=false;
   return row;
  }
  if(p.power)row.power=p.power;
  if(p.power==='time')row.duration=p.duration;
  if(p.seat===seat&&allowsPower(quiz)&&pending(p)&&!p.power)row.remaining=p.remaining;
  if(conceal)row.points-=p.earned;
  if(visible){
   row.correct=p.question.answers[0];
  }
  if(visible&&(!conceal||p.seat===seat)){
   row.earned=p.earned;
   row.streak=p.streak;
   row.elapsed=p.elapsed;
   row.chosen=quiz.order[quiz.index].kind==='closest'?p.answer:(p.options[p.answer]??null);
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
 const item=quiz.order[quiz.index],photo=portraits[item.eye],music=typeof item==='object'&&!photo&&!item.kind;
 // Keep source links and names off the clue screen until the answer reveal.
 const eye=photo?{id:item.eye,w:photo.w,h:photo.h,box:photo.box}:undefined;
 if(eye&&visible)Object.assign(eye,{author:photo.author,url:photo.url,license:photo.license});
 return {phase:quiz.phase,trick:quiz.trick,duration:quiz.duration,round:quiz.index+1,total:quiz.order.length,
  finalCount:quiz.order.length-quiz.finalStart,finalRound:Math.max(0,quiz.index-quiz.finalStart+1),last,
  standalone:quiz.standalone,card:item.kind?specialView(item,visible):undefined,
  usedCards:seat===-1?quiz.usedCards:undefined,
  eye,eyesOnly:quiz.eyesOnly,shown:seat===-1?quiz.shown:undefined,
  category:item.kind?null:eye?3:music?5:item,music,musicOnly:quiz.musicOnly,players,
  played:seat===-1?quiz.played:undefined};
}
module.exports={expireQuiz,pending,startQuiz,playQuiz,quizView};
