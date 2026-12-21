// Traditional melodies. Each pair is a MIDI pitch and a duration in half beats.
// The host plays a bell melody over a soft arpeggio, or a local recording.
const carols={
 'Jingle Bells':[116,'64 2 64 2 64 4 64 2 64 2 64 4 64 2 67 2 60 3 62 1 64 8 65 2 65 2 65 3 65 1 65 2 64 2 64 2 64 1 64 1 64 2 62 2 62 2 64 2 62 4 67 4','CCCCFFGG'],
 'Deck the Halls':[112,'67 3 65 1 64 2 62 2 60 2 62 2 64 2 60 2 62 1 64 1 65 1 62 1 64 3 62 1 60 2 59 2 60 4','CCGC'],
 'Silent Night':[76,'67 3 69 1 67 2 64 6 67 3 69 1 67 2 64 6 74 4 74 2 71 6 72 4 72 2 67 6','CCCCGGCC',6],
 'We Wish You a Merry Christmas':[122,'55 2 60 2 60 1 62 1 60 1 59 1 57 2 57 2 57 2 62 2 62 1 64 1 62 1 60 1 59 2 55 2 55 2 64 2 64 1 65 1 64 1 62 1 60 2 57 2 55 1 55 1 57 2 62 2 59 2 60 6','CFDGAFGC',6,2],
 'Joy to the World':[108,'72 4 71 3 69 1 67 6 65 2 64 4 62 4 60 6 67 2 69 6 69 2 71 6 71 2 72 8','CCGCFGCC'],
 'O Christmas Tree':[98,'55 2 60 3 60 1 60 2 62 3 64 1 64 2 64 3 62 1 64 2 65 2 59 2 62 2 60 4','CCCGC',6,2],
 'The First Noel':[86,'64 1 62 1 60 3 62 1 64 2 65 3 67 1 69 2 71 3 72 1 74 2 72 4 71 2 69 3 71 1 72 2 74 2 72 2 71 2 69 2 67 4','CFGCFGC',6,2],
 'Good King Wenceslas':[112,'67 2 67 2 67 2 69 2 67 2 67 2 62 4 64 2 62 2 64 2 66 2 67 4 67 4 67 2 67 2 67 2 69 2 67 2 67 2 62 4 64 2 62 2 64 2 66 2 67 8','GGDGGGDG']
};
const musicKey='christmas-songs-v1';
let recordings=new Map(),loadingSongs=false,includeMusic=true,playing,output;
function songHistory(){
 try{return new Set(JSON.parse(localStorage.getItem(musicKey)||'[]'))}catch{return new Set()}
}
function rememberSongs(titles){
 const heard=songHistory();
 for(const title of titles)heard.add(title.toLowerCase());
 try{localStorage.setItem(musicKey,JSON.stringify([...heard]))}catch{storageWarning()}
}
function playlist(){
 const heard=songHistory();
 return (recordings.size?[...recordings.keys()]:Object.keys(carols))
  .map(title=>({title,used:heard.has(title.toLowerCase())}));
}
function musicSettings(){
 const list=playlist(),left=list.filter(t=>!t.used).length;
 return `<div class="musicSettings"><b>🎵 ${recordings.size?'Your recordings':'Christmas instrumentals'} · ${left} of ${list.length} left</b>
 <p>${loadingSongs?'Preparing clips…':'Audio plays on this host. Choose 4–20 audio files to use your own songs. File names become answer choices. Only titles are sent to the server.'}</p>
 <input id="songs" aria-label="Choose music files" type="file" multiple accept="audio/*" ${loadingSongs?'disabled':''}>
 ${recordings.size?btn('carols','Use Christmas tunes'):''}
 ${left<list.length?btn('resetSongs','Reset music history'):''}
 <label><input type="checkbox" id="includeMusic" ${includeMusic?'checked':''}> Include up to two clips in Everyone answers</label></div>`;
}
async function loadSongs(files){
 if(loadingSongs)return;
 loadingSongs=true;
 try{
  if(files.length<4||files.length>20)throw Error('Select 4–20 audio files together.');
  const clips=new Map();
  audio??=new AudioContext();
  for(const file of files){
   const title=file.name.replace(/\.[^.]+$/,'').trim();
   if(!title||title.length>80||/[<>\x00-\x1f]/.test(title)||[...clips.keys()].some(t=>t.toLowerCase()===title.toLowerCase()))
    throw Error('Use distinct song titles up to 80 characters without angle brackets.');
   if(file.size>20*1024*1024)throw Error('Choose files under 20 MB each.');
   let song;
   try{song=await audio.decodeAudioData(await file.arrayBuffer())}
   catch{throw Error('Cannot read '+file.name+'. Try an MP3 or WAV file.')}
   if(song.duration<3)throw Error('Use recordings at least three seconds long.');
   const length=Math.min(song.length,20*song.sampleRate);
   const clip=audio.createBuffer(Math.min(2,song.numberOfChannels),length,song.sampleRate);
   for(let i=0;i<clip.numberOfChannels;i++)clip.copyToChannel(song.getChannelData(i).subarray(0,length),i);
   clips.set(title,clip);
  }
  recordings=clips;
  notice('');
 }catch(e){notice(e.message)}
 finally{loadingSongs=false;if(room?.lobby)lobby()}
}
function bells([tempo,sequence,chords,bar=8,pickup=0],bus){
 const step=30/tempo,notes=sequence.split(' ').map(Number);
 const triads={C:[48,55,64],F:[41,48,57],G:[43,50,59],D:[38,45,54],A:[45,52,60]};
 const start=audio.currentTime+.03;
 function note(pitch,beat,duration,volume){
  const t=start+step*beat;
  if(t>=start+20)return;
  for(const [ratio,level] of [[1,1],[2.01,.24],[3.99,.07]]){
   const osc=audio.createOscillator(),gain=audio.createGain();
   osc.frequency.value=440*Math.pow(2,(pitch-69)/12)*ratio;
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(volume*level,t+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration*step+.45);
   osc.connect(gain).connect(bus);
   osc.start(t);osc.stop(t+duration*step+.5);
  }
 }
 const length=notes.reduce((sum,n,i)=>sum+(i%2?n:0),0);
 for(let offset=0;offset*step<20;offset+=length+2){
  let beat=offset;
  for(let i=0;i<notes.length;i+=2){
   note(notes[i]+12,beat,notes[i+1],.16);
   beat+=notes[i+1];
  }
  for(let i=pickup;i<length;i+=2){
   const chord=triads[chords[Math.floor((i-pickup)/bar)%chords.length]];
   note(chord[[0,1,2,1][((i-pickup)%bar)/2]],offset+i,4,.09);
  }
 }
}
function stopMusic(){
 if(output)output.disconnect();
 playing=output=null;
}
function playClip(quiz,replay=false){
 const title=quiz.played.at(-1);
 if(!replay&&playing===title)return;
 stopMusic();
 if(!audio||audio.state!=='running'||muted)return;
 const clip=recordings.get(title);
 if(!clip&&!Object.hasOwn(carols,title))return;
 playing=title;
 output=audio.createGain();
 output.connect(audio.destination);
 if(clip){
  const source=audio.createBufferSource();
  source.buffer=clip;source.loop=true;
  source.connect(output);source.start(0,0,20);
 }else bells(carols[title],output);
 const remaining=(quiz.players[0].deadline-Date.now()-clockOffset)/1000;
 output.gain.setValueAtTime(.7,audio.currentTime+Math.max(0,remaining-.3));
 output.gain.linearRampToValueAtTime(0,audio.currentTime+Math.max(0,remaining));
}
