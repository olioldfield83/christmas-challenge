const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const key='greatChristmas2026-v1';
let g, draft, muted=false, audio;
try {g=JSON.parse(localStorage.getItem(key));} catch {}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(g))}catch{}};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const btn=(a,t,c='')=>`<button data-act="${a}" class="${c}">${t}</button>`;
function chime(...notes){
 if(muted)return;
 try{
 audio??=new AudioContext();audio.resume();
 notes.forEach((freq,i)=>{const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.13;
 o.frequency.value=freq;v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.7);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.72)});
 }catch{}
}
for(let i=0;i<65;i++){
 const flake=document.createElement('i'),size=1+Math.random()*4;
 flake.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${8+Math.random()*15}s;animation-delay:-${Math.random()*25}s`;
 $('#snow').append(flake);
}

function home(){
 main.innerHTML=`<section class="hero"><div class="kicker">✦ The Great ✦</div><h1>Christmas<br><em>Challenge</em></h1><div class="row">${g&&g.phase!=='win'?btn('resume','Resume game','primary')+btn('setup','New game'):btn('setup','Single screen')}</div><div class="actions">${btn('host','Host with phones','primary')}${btn('join','Join a room')}</div></section>`;
}
function rules(){
 modal.innerHTML=`<h3>Everyone answers</h3><p>Connect 2–6 phones, then choose Everyone answers. Each round has one question per age group in the same category. Tap once to lock in. Correct answers earn one point. There’s no speed bonus. The highest average per team wins after 12 rounds.</p><h3>Board game</h3><p>For phone play, choose Host with phones on the TV and scan the QR code on each phone. Choose your own character. The active player rolls and answers. The host advances after each answer and can play for anyone. Choose six individuals, three pairs or two teams of three. Tap a character to change it. The named player answers for the team, with questions matched to their age.</p>
 <p>Roll the die and choose a glowing stop in either direction. If you land on a colour you own, choose any missing colour. A six gives free choice too.</p>
 <p>Get the answer right to earn that bauble. Each side can swap one regular question per game. Take turns whether you get it right or wrong.</p>
 <p>Collect your target number of different colours to go straight to the tree. Get three right out of five to win. Miss out and you can try the final again on your next turn.</p>${btn('close','Got it','primary')}`;
 modal.showModal();
}
function setup(){
 draft={mode:3,target:6,players:tokens.slice(0,6).map((token,i)=>({token,name:'',age:[2,0,2,1,2,2][i]}))};
 form();
}
function form(){
 const options=(a,k)=>a.map(([v,t])=>btn(k+':'+v,t,draft[k]===v?'chosen':'')).join('');
 main.innerHTML=`<section class="card"><div class="kicker">Mobile edition · 2.4</div><h3>Who’s playing?</h3>
 <div class="row">${options([[6,'Individuals'],[3,'Three pairs'],[2,'Two teams']],'mode')}</div>
 <p>Tap a character to change it. Open the phone lobby to let everyone answer at once.</p>
 ${draft.players.map((p,i)=>`<div class="line"><label for="p${i}">${draft.mode===6?'Solo':'Team '+(1+Math.floor(i*draft.mode/6))}</label>
 ${btn('token:'+i,p.token)}<input id="p${i}" maxlength="18" aria-label="Player ${i+1} name" placeholder="Player ${i+1}" value="${esc(p.name)}">
 <select aria-label="Player ${i+1} age group">${levels.map((l,j)=>`<option value="${j}" ${j===p.age?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}
 <div class="choices">Play to ${options([[3,'3 baubles'],[4,'4 baubles'],[6,'6 baubles']],'target')}</div>
 <div class="actions">${btn('home','Back')}${btn('start','Play on one screen')}${btn('openphones','Open phone lobby →','primary')}</div></section>`;
}
function readForm(){
 document.querySelectorAll('.line').forEach((el,i)=>Object.assign(draft.players[i],{name:el.querySelector('input').value,age:+el.querySelector('select').value}));
}
function start(){g=newMatch(draft);chime(523,659,784);render()}
const team=()=>g.teams[g.turn],player=()=>team().members[team().index];
const name=p=>p.token+' '+esc(p.name);
const label=(t,i)=>t.members.length===1?name(t.members[0]):t.members.map(p=>p.token).join('')+' Team '+(i+1);
const dots=t=>cats.map((c,i)=>`<i class="dot" title="${c}" style="--fill:${t.won.includes(i)?colours[i]:'transparent'}"></i>`).join('');
function score(){
 return '<div class="score">'+g.teams.map((t,i)=>`<div class="${i===g.turn?'active':''}">${label(t,i)} · ${t.won.length}/${g.target}<br>${dots(t)}</div>`).join('')+'</div>';
}
const destinations=()=>engine(g).destinations();
function board(){
 const t=team(),choices=destinations(),ready=t.won.length>=g.target;
 main.innerHTML=`<section class="board">${score()}<div class="track">
 ${cats.map((c,i)=>{
 const a=i*Math.PI/3,live=choices.includes(i);
 return `<button class="stop ${live?'live':''}" data-act="go:${i}" ${live?'':'disabled'} style="left:${50+46*Math.sin(a)}%;top:${50-40*Math.cos(a)}%;--t:${colours[i]}"><b>${icons[i]}</b>${c}${t.won.includes(i)?' ✓':''}<span>${t.pos===i?'Here '+player().token:''}</span></button>`
 }).join('')}
 <div class="hub"><small>${g.teams.length===6?'Your turn':'Team '+(g.turn+1)}</small><h3>${name(player())}</h3>
 ${ready?btn('final','🎄 Grand final','primary'):g.roll?`<span class="die">${'⚀⚁⚂⚃⚄⚅'[g.roll-1]}</span><p>Rolled ${g.roll} · Choose a glowing stop</p>`:btn('roll','⚄ &nbsp; Roll the die','primary')}
 </div></div>${btn('home','Save & exit')}</section>`;
}
function quiz(){
 const q=g.q,answered=q.selection!==null,ok=q.selection===q.answers[0],f=g.final,t=team();
 main.innerHTML=`<section class="card">
 <div class="kicker">${f?'Grand final · '+f.hits+' correct · '+f.count+' of 5 answered':icons[q.c]+' '+cats[q.c]}</div>
 <p>${name(player())} · ${levels[player().age]}${f?' · '+cats[q.c]:''}</p>
 ${q.picture?'<div class="picture">'+q.picture+'</div>':''}<h3>${q.title}</h3>
 <div class="answers">${q.options.map((v,i)=>`<button data-act="answer:${i}" ${answered?'disabled':''} class="${!answered?'':v===q.answers[0]?'right':v===q.selection?'wrong':''}">${v}</button>`).join('')}</div>
 ${answered?`<div class="result">${ok?(f?'Correct!':'Correct! You earned a bauble.'):'The answer was '+q.answers[0]+'.'}</div>
 <div class="actions">${btn('next',f?(f.hits===3?'Light the tree':f.count-f.hits===3?'Pass the turn':'Next question'):t.won.length>=g.target?'Enter grand final':'Next turn →','primary')}</div>`:
 '<div class="actions">'+(!f&&t.swap?btn('swap','↻ Swap question (1)'):'')+btn('home','Save & exit')+'</div>'}
 </section>`;
}
function win(){
 main.innerHTML=`<section class="card"><div class="picture">✨🎄✨</div><small>Christmas champions</small><h2>${team().members.map(name).join(' & ')}</h2><p>Three correct in the grand final!</p>
 ${g.teams.map((t,i)=>`<p>${label(t,i)} &nbsp; ${dots(t)} · ${t.points} correct</p>`).join('')}
 ${btn('setup','Play again','primary')}</section>`;
}
function render(){
 save();({board,quiz,win})[g.phase]();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [a,v]=b.dataset.act.split(':'),i=Number(v);
 if(typeof networkClick==='function'&&networkClick(b.dataset.act))return;
 switch(a){
 case 'home':home();break;
 case 'rules':rules();break;
 case 'close':modal.close();break;
 case 'sound':muted=!muted;b.textContent=muted?'Sound off':'Sound on';chime(784);break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();break;
 case 'setup':setup();break;
 case 'mode':case 'target':readForm();draft[a]=i;form();break;
 case 'token':readForm();const p=draft.players[i];do{p.token=tokens[(tokens.indexOf(p.token)+1)%tokens.length]}while(draft.players.some(x=>x!==p&&p.token===x.token));form();break;
 case 'start':readForm();if(!g||g.phase==='win'||confirm('Replace the saved game?'))start();break;
 case 'resume':render();break;
 default:
 if(g&&engine(g,questions).move(b.dataset.act)){render();effects(a)}
 }
});
function effects(a){
 if(a==='roll'){chime(440,554);$('.die')?.animate([{transform:'rotate(-180deg) scale(.4)'},{transform:'rotate(0)'}],350)}
 if(a==='answer'){if(g.q.selection===g.q.answers[0])chime(659,784,988);else chime(392,330)}
 if(g.phase==='win')chime(523,659,784,1047,784,1047);
}
home();
