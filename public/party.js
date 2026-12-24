// Host preferences and special-round history live on the same browser as trivia history.
let preferences=defaultSettings();
const partyKey='christmas-settings-v1',cardKey='christmas-cards-v1';
try{
 const savedSettings=JSON.parse(localStorage.getItem(partyKey));
 if(validSettings(savedSettings))preferences=savedSettings;
}catch{}
// Keep rematches working in this tab even when browser storage is blocked.
const specialMemory=new Map();
function readSpecial(key){
 if(specialMemory.has(key))return specialMemory.get(key);
 try{
  const raw=localStorage.getItem(key);
  if(raw!==null){
   const ids=JSON.parse(raw);
   if(Array.isArray(ids))return ids;
  }
 }catch{storageWarning()}
 return [];
}
function saveSpecial(key,ids){
 const unique=[...new Set(ids)];
 try{
  localStorage.setItem(key,JSON.stringify(unique));
  specialMemory.delete(key);
 }catch{specialMemory.set(key,unique);storageWarning()}
}
const validCardId=id=>typeof id==='string'&&/^(?:(movies|world|links)-([0-9]|[1-8][0-9])|(year|logo|who|closest)-([0-9]|1[0-9]))$/.test(id);
function usedCards(){
 return readSpecial(cardKey).filter(validCardId);
}
function saveCards(ids){
 saveSpecial(cardKey,ids);
}
let includeEyes=preferences.includeEyes??true,includeMusic=preferences.includeMusic??true;
function settingsButton(){
 const extras=2*(preferences.extras.length+Number(includeEyes)+Number(includeMusic))+(preferences.finale?5:0);
 return btn('settings','⚙ Game settings')+`<p class="settingSummary">${preferences.seconds}s · ${preferences.categories.length} ${preferences.categories.length===1?'category':'categories'} · Everyone answers · Up to ${preferences.rounds} regular questions${extras?' + '+extras+' extras':''}${preferences.powerUps?' · ⚡ Power-ups on':''}${preferences.smudge?' · 🐈‍⬛ Mischief on':''}</p>`;
}
function settingsDialog(s=preferences){
 const choice=(k,values)=>`<select id="${k}">${values.map(n=>`<option ${n===s[k]?'selected':''}>${n}</option>`).join('')}</select>`;
 const check=(group,value,label,on)=>`<label><input type="checkbox" name="${group}" value="${value}" ${on?'checked':''}> ${label}</label>`;
 modal.innerHTML=`<div class="settings"><h3>Game settings</h3>
 <div class="settingGrid"><label>Seconds per question ${choice('seconds',[10,15,20,30,45])}</label>
 <label>Regular quiz questions ${choice('rounds',[5,10,15,20,30,45,90])}</label></div>
 <p>Standalone quizzes stop when they run out of fresh clues. The board uses your bauble target.</p>
 <fieldset><legend>Trivia and board categories</legend>
 <div>${btn('allCats','All')}${btn('noCats','Clear')}</div>
 <div class="settingGrid">${cats.map((c,i)=>check('category',i,icons[i]+' '+esc(c),s.categories.includes(i))).join('')}</div></fieldset>
 <fieldset><legend>Everyone answers · extra rounds</legend>
 ${Object.entries(roundNames).map(([k,title])=>check('extra',k,title,s.extras.includes(k))).join('')}
 ${check('feature','music','🎵 Name that tune',includeMusic)}
 ${check('feature','eyes','👀 Celebrity Eyes',includeEyes)}
 <p>Each selected round adds up to two clues.</p>
 ${check('feature','finale','🎅 Santa’s Final Gamble · up to five questions',s.finale)}</fieldset>
 <fieldset><legend>Everyone answers · surprises</legend>
 ${check('feature','powerUps','⚡ Player power-ups',s.powerUps)}
 <p>On regular questions, each phone gets 50/50, +10 seconds and double points once per game. Pick one before answering.</p>
 ${check('feature','smudge','🐈‍⬛ Smudge’s Mischief',s.smudge)}
 <p>A surprise every 5–10 regular questions. Watch for five-second sprints, mystery presents and up to two points at risk. You can skip any surprise.</p></fieldset>
 <fieldset><legend>Celebrations</legend>${check('feature','awards','🏆 End-of-game awards',s.awards)}
 ${check('feature','sounds','🔔 Christmas sound effects',s.sounds)}</fieldset>
 <details><summary>Reset special round history</summary>
 ${Object.entries(roundNames).map(([k,title])=>btn('clearDeck:'+k,title+' · '+usedCards().filter(id=>id.startsWith(k+'-')).length+' played')).join('')}
 ${btn('resetEyes','Celebrity Eyes')}${btn('resetSongs','Name that tune')}</details>
 <div role="alert" id="settingsError"></div>
 <div class="actions">${btn('close','Cancel')}${btn('saveSettings','Save settings','primary')}</div></div>`;
 modal.showModal();
}
function settingsAction(action){
 if(action==='settings'){settingsDialog();return true}
 if(action==='allCats'||action==='noCats'){
  modal.querySelectorAll('[name=category]').forEach(el=>el.checked=action==='allCats');return true;
 }
 if(action.startsWith('clearDeck:')){
  const k=action.split(':')[1];
  if(confirm('Make all clues in '+roundNames[k]+' available again?')){
   resetRoomDeck(k);
   saveCards(usedCards().filter(id=>!id.startsWith(k+'-')));
   modal.querySelector('[data-act="clearDeck:'+k+'"]').textContent=roundNames[k]+' · 0 played';
  }
  return true;
 }
 if(action==='resetEyes'||action==='resetSongs'){
  if(confirm('Make all clues in this round available again?')){
   resetRoomDeck(action==='resetEyes'?'eyes':'music');
   saveSpecial(action==='resetEyes'?eyeKey:musicKey,[]);
   modal.querySelector('[data-act="'+action+'"]').textContent='History reset';
  }
  return true;
 }
 if(action!=='saveSettings')return false;
 const selected=group=>Array.from(modal.querySelectorAll('[name='+group+']:checked'),el=>el.value);
 const categories=selected('category').map(Number),features=selected('feature');
 if(!categories.length){$('#settingsError').textContent='Select at least one category.';return true}
 preferences={categories,rounds:+$('#rounds').value,seconds:+$('#seconds').value,extras:selected('extra'),
  powerUps:features.includes('powerUps'),smudge:features.includes('smudge'),finale:features.includes('finale'),awards:features.includes('awards'),sounds:features.includes('sounds')};
 includeEyes=features.includes('eyes');includeMusic=features.includes('music');
 try{localStorage.setItem(partyKey,JSON.stringify({...preferences,includeEyes,includeMusic}))}catch{storageWarning()}
 modal.close();
 if(typeof room!=='undefined'&&room?.lobby)lobby();
 else{readForm();form()}
 return true;
}

// Simplified symbol clues with no text or external requests. See family.js for order.
const symbols=[
 '<circle r="45" fill="#d51025"/><circle r="30" fill="white"/><circle r="15" fill="#d51025"/>',
 '<rect x="-61" y="-40" width="122" height="80" rx="19" fill="red"/><path fill="white" d="M-11-19L20 0 -11 19Z"/>',
 '<circle cx="-26" r="39" fill="#eb001b"/><circle cx="26" r="39" fill="#ffae00" opacity=".82"/>',
 '<path fill="none" stroke="#ffbd00" stroke-width="12" d="M-49 40C-49-68 0-68 0 33C0-68 49-68 49 40"/>',
 '<g fill="#ec1729">'+[0,120,240].map(a=>'<path transform="rotate('+a+')" d="M0 0L-15-25 0-50 15-25Z"/>').join('')+'</g>',
 [-42,-14,14,42].map(x=>'<circle cx="'+x+'" r="22" fill="none" stroke="#17191e" stroke-width="5"/>').join(''),
 ['#ef5025','#80bb06','#05a5ed','#ffbb00'].map((c,i)=>'<rect x="'+(i%2?2:-42)+'" y="'+(i>1?2:-42)+'" width="40" height="40" fill="'+c+'"/>').join(''),
 '<path fill="#e62137" d="M-44 0A44 44 0 0 1 39-20Q0 10-44 0"/><path fill="#0755ab" d="M-40 18A44 44 0 0 0 44-5Q10 26-40 18"/>',
 '<g transform="rotate(45)"><path fill="#df1636" d="M-24-49H24V-2H-24Z"/><path fill="#0676a2" d="M-24 2H24V49H-24Z"/><g fill="white"><circle cy="-25" r="8"/><circle cx="-10" cy="15" r="7"/><circle cx="10" cy="36" r="7"/></g></g>',
 '<circle r="46" fill="#1ed760"/><g stroke="#141414" stroke-linecap="round" fill="none"><path stroke-width="8" d="M-30-14Q0-24 30-9"/><path stroke-width="7" d="M-26 1Q0-7 25 6"/><path stroke-width="6" d="M-22 16Q0 10 20 20"/></g>',
 '<circle fill="none" r="44" stroke="#343943" stroke-width="4"/>'+[0,120,240].map(a=>'<path fill="#343943" transform="rotate('+a+')" d="M0-45L-6 3H6Z"/>').join(''),
 '<path d="M-60 12L-43 2 -24 35H-47ZM-36-7L-19-17 11 35H-12ZM-12-26L5-36 46 35H23Z"/>',
 '<path stroke="#dc1d24" stroke-width="6" fill="#ffd323" d="M-28 38V30L-45 14A46 46 0 1 1 45 14L28 30V38Z"/><path fill="#dc1d24" d="M0 29L-37-20 -7 13 -21-35 -3 10 0-42 3 10 21-35 7 13 37-20Z"/>',
 '<path fill="#dc0018" d="M-70 0L-35-35V35ZM70 0L35-35V35ZM-35-35H35L0 0ZM-35 35H35L0 0Z"/>',
 '<path fill="#e63629" d="M-40-22A46 46 0 0 1 40-22H0V0L-14 23Z"/><path fill="#f9bd05" d="M40-22A46 46 0 0 1 0 46L19 11 0-22Z"/><path fill="#2aa450" d="M0 46A46 46 0 0 1-40-22L-17 16H16Z"/><circle r="21" fill="#3984ed" stroke="white" stroke-width="4"/>',
 '<circle r="46" fill="#e60000"/><path fill="white" d="M17-37Q-31-29-28 5A28 28 0 1 0 8-20Q7-31 17-37"/>',
 '<g stroke="black" stroke-width="10" fill="none"><path d="M12-21A33 33 0 1 0 12 21M-12-21A33 33 0 1 1-12 21"/></g>',
 '<g fill="#0461ff">'+[[-26,-27],[26,-27],[-26,5],[26,5],[0,36]].map(([x,y])=>'<path transform="translate('+x+' '+y+')" d="M-25 0L0-15 25 0 0 15Z"/>').join('')+'</g>',
 '<circle r="46"/><circle r="32" fill="white"/><path fill="#1282c0" d="M0 0H-32A32 32 0 0 1 0-32ZM0 0H32A32 32 0 0 1 0 32Z"/>',
 '<defs><linearGradient id="sunset" x2=".7" y2="1"><stop stop-color="#713bcc"/><stop offset=".55" stop-color="#e52674"/><stop offset="1" stop-color="#ffad39"/></linearGradient></defs><rect x="-45" y="-45" width="90" height="90" rx="23" fill="url(#sunset)"/><g fill="none" stroke="white" stroke-width="6"><rect x="-31" y="-31" width="62" height="62" rx="18"/><circle r="15"/></g><circle cx="18" cy="-18" r="4" fill="white"/>'
];

function specialClue(card){
 if(!card)return '';
 if(card.kind==='logo')return '<svg role="img" aria-label="Mystery brand symbol" class="brandClue" viewBox="-83 -60 166 120">'+symbols[card.clue]+'</svg>';
 if(card.kind==='who')return '<ol class="identityClue">'+card.clue.map(line=>'<li>'+esc(line)+'</li>').join('')+'</ol>';
 if(card.kind==='year'||card.kind==='closest')return '<p class="numberClue">'+esc(card.clue)+'</p>';
 if(card.kind==='movies')return `<div class="movieClue">${esc(card.clue)}</div>`;
 if(card.kind==='links')return '<div class="linkClue">'+card.clue.map(c=>'<b>'+esc(c)+'</b>').join('')+'</div>';
 const credit=card.landmark?`<div class="photoCredit">${esc(card.landmark)} · <a href="${esc(card.url)}" target="_blank" rel="noopener noreferrer">${esc(card.author)}</a> · <a href="${esc(card.terms)}" target="_blank" rel="noopener noreferrer">${esc(card.license)}</a></div>`:'';
 return `<img class="worldClue" src="/world/${card.image}.jpg" alt="Mystery landmark">${credit}`;
}

function awards(quiz){
 if(g.settings?.awards===false)return '';
 const people=g.teams.flatMap(t=>t.members);
 const entrants=(quiz?quiz.players.map(p=>({person:people[p.seat],s:p.stats})):people.map(person=>({person,s:person.stats}))).filter(p=>p.s?.attempts);
 if(!entrants.length)return '';
 const prizes=[];
 function prize(title,metric,describe){
  const best=Math.max(...entrants.map(({s})=>metric(s)));
  if(best<=0)return;
  const winners=entrants.filter(({s})=>metric(s)===best);
  prizes.push(`<div><b>${title}</b><strong>${winners.map(p=>name(p.person)).join(' · ')}</strong><span>${describe(winners[0].s)}</span></div>`);
 }
 prize('⚡ Fastest fingers',s=>s.fastest==null?0:1/(s.fastest+1),s=>(s.fastest/1000).toFixed(2)+'s · correct answer');
 prize('🎯 Best accuracy',s=>s.hits/s.attempts,s=>Math.round(s.hits*100/s.attempts)+'% correct');
 prize('🔥 Longest streak',s=>s.longest>=2?s.longest:0,s=>s.longest+' in a row');
 for(const [k,title] of Object.entries({0:'🎄 Christmas expert',1:'📺 Screen star',movies:'🎬 Movie buff',world:'🗺️ Globetrotter',links:'🔗 Connection finder',year:'📅 Historian',who:'🕵️ Super sleuth',logo:'🎨 Brand spotter',closest:'🎯 Master estimator',song:'🎵 Music maestro',eyes:'👀 Sharpest eyes'})){
  const count=s=>s.byCategory[k]||0;
  prize(title,s=>count(s)>=2?count(s):0,s=>count(s)+' correct');
 }
 return prizes.length?`<section class="prizes"><h3>Christmas awards</h3><div>${prizes.join('')}</div></section>`:'';
}

// Short synthesised effects run only on the host or single-screen device.
let fxBus;
function stopFestive(){fxBus?.disconnect();fxBus=null}
function festive(cue){
 if(muted||!audio||audio.state!=='running'||g?.settings?.sounds===false)return;
 stopFestive();
 const bus=fxBus=audio.createGain(),start=audio.currentTime+.01;
 bus.gain.value=.45;bus.connect(audio.destination);
 function voice(node,time,duration,peak){
  const gain=audio.createGain(),at=start+time;
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.linearRampToValueAtTime(peak,at+.004);
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  node.connect(gain).connect(bus);node.start(at);node.stop(at+duration);
 }
 function tone(hz,time,length,level,type='sine'){
  const node=audio.createOscillator();node.frequency.value=hz;node.type=type;
  voice(node,time,length,level);
 }
 function noise(count,roll){
  const sample=audio.createBuffer(1,Math.ceil(audio.sampleRate*.14),audio.sampleRate);
  const data=sample.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  for(let i=0;i<count;i++){
   const node=audio.createBufferSource(),x=i/count;
   node.buffer=sample;node.playbackRate.value=.75+Math.random()*.55;
   const t=roll?1.35*x-.38*x*x:1.25*x+Math.random()*.08;
   voice(node,t,roll ? .1 : .075,roll ? .12+.47*x : .18+.12*Math.sin(x*Math.PI));
   if(roll)tone(145+Math.random()*30,t,.09,.1+.2*x);
  }
 }
 if(cue==='roll')noise(23,true);
 if(cue==='bells')for(const t of [0,.1,.27,.37,.54]){
  for(const hz of [1046,1568,2093,2780,3318])tone(hz*(1+Math.random()*.012),t,.28,.083);
 }
 if(cue==='win'){
  [392,523,659,784,659,784,1047].forEach((hz,i)=>{
   tone(hz,i*.14,i===6?.9:.28,.32,'triangle');
   tone(hz/2,i*.14,i===6?.9:.28,.19);
  });
  noise(80,false);
 }
}
