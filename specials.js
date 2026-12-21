// IDs are stable across releases. Append new rows rather than reordering them.
const rows={
 movies:[
  ['🏠 👦 🎄 🪤','Home Alone','Elf','The Polar Express','The Christmas Chronicles'],
  ['🦁 👑 🌅','The Lion King','The Jungle Book','Madagascar','The Wild'],
  ['🎈 🏠 👴 🐕','Up','Coco','Inside Out','Lightyear'],
  ['🐠 🔍 🌊 🐢','Finding Nemo','Shark Tale','The Little Mermaid','Moana'],
  ['🧊 👭 ⛄ 👑','Frozen','Brave','Tangled','Cinderella'],
  ['👻 🚫 🚒 🏙️','Ghostbusters','Casper','Hotel Transylvania','Monsters, Inc.'],
  ['🎄 🚂 ❄️ 🔔','The Polar Express','Arthur Christmas','The Snowman','Klaus'],
  ['🐼 🥋 🍜','Kung Fu Panda','Turning Red','Mulan','The Karate Kid'],
  ['🦖 🦕 🏝️ 🚙','Jurassic Park','Ice Age','The Good Dinosaur','King Kong'],
  ['🐀 👨‍🍳 🇫🇷','Ratatouille','Stuart Little','Flushed Away','The Secret Life of Pets'],
  ['👠 🎃 🕛 🏰','Cinderella','Sleeping Beauty','Beauty and the Beast','Snow White'],
  ['⚡ 👓 🦉 🪄','Harry Potter and the Philosopher’s Stone','Matilda','The Wizard of Oz','The BFG'],
  ['🏴‍☠️ ⚓ 🌊 💰','Pirates of the Caribbean','Peter Pan','The Little Mermaid','Moana'],
  ['🍫 🏭 🎫 👦','Charlie and the Chocolate Factory','Paddington','The BFG','Mary Poppins'],
  ['🐻 🧳 🍊 🚉','Paddington','Winnie the Pooh','Brave','Christopher Robin']
 ],
 links:[
  [['Dasher','Comet','Cupid','Blitzen'],'Santa’s reindeer','Planets','Snow sports','Christmas songs'],
  [['Mercury','Venus','Mars','Saturn'],'Planets','Greek islands','Metals','Stars'],
  [['A triangle','A drum','A flute','A cello'],'Musical instruments','Shapes','Dance moves','Board games'],
  [['Bishop','Knight','Rook','Queen'],'Chess pieces','Playing card suits','Royal titles','Birds'],
  [['A river','A bottle','A cave','A person'],'All can have a mouth','All can have a tail','All can have wings','All can have roots'],
  [['A piano','A map','A lock','A keyboard'],'All can have keys','All can have pedals','All can have strings','All can have lids'],
  [['A potato','A needle','A storm','A face'],'All can have eyes','All can have ears','All can have teeth','All can have elbows'],
  [['A clock','A watch','A person','A poker player'],'All can have hands','All can have wheels','All can have feet','All can have sleeves'],
  [['A comb','A saw','A zip','A mouth'],'All can have teeth','All can have ears','All can have tongues','All can have eyes'],
  [['Snow','Foot','Basket','Tennis'],'Can come before ball','Can come before man','Can come before shoe','Can come before board'],
  [['Tooth','Hair','Paint','Nail'],'Can come before brush','Can come before paste','Can come before cut','Can come before dryer'],
  [['Sun','Moon','Torch','Street'],'Can come before light','Can come before rise','Can come before beam','Can come before sign'],
  [['Black','Red','White','Dead'],'Names of seas','Names of planets','Names of oceans','Names of mountains'],
  [['A pride','A school','A flock','A herd'],'Groups of animals','Places to learn','Types of clouds','Parts of a castle'],
  [['A bank','A bed','A mouth','A source'],'Features of a river','Parts of a book','Things in a bedroom','Features of a tree']
 ]
};
const world=require('./world');
const decks={world:world.map(({country},i)=>({
 id:'world-'+i,kind:'world',image:i,answers:[country,...world.filter(x=>x.country!==country).map(x=>x.country)]
}))};
for(const [kind,items] of Object.entries(rows)){
 decks[kind]=items.map(([clue,...answers],i)=>({kind,id:kind+'-'+i,clue,answers}));
}
function specialView(card,visible){
 const {kind,clue,image}=card;
 const view={kind,clue,image};
 if(kind==='world'&&visible)Object.assign(view,world[image]);
 return view;
}
module.exports={decks,specialView};
