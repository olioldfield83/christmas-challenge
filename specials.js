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
  ['🐻 🧳 🍊 🚉','Paddington','Winnie the Pooh','Brave','Christopher Robin'],
  ['👦 🤠 🚀 🧸','Toy Story','The Lego Movie','Robots','Small Soldiers'],
  ['🏎️ ⚡ 🏁 🛞','Cars','Planes','Turbo','Wreck-It Ralph'],
  ['🦈 🌊 🏊 🚤','Jaws','Free Willy','Happy Feet','Dolphin Tale'],
  ['👽 🚲 🌕 📞','E.T. the Extra-Terrestrial','Arrival','The Martian','Men in Black'],
  ['🕷️ 🕸️ 🏙️ 🦸','Spider-Man','Batman','Superman','Iron Man'],
  ['🐉 👦 🛡️ 🪽','How to Train Your Dragon','The Sword in the Stone','The Princess Bride','Robin Hood'],
  ['🟢 👹 🫏 👸','Shrek','Trolls','The Princess and the Frog','The Little Mermaid'],
  ['🏝️ 🌊 🛶 🐓','Moana','Lilo & Stitch','The Croods','The Jungle Book'],
  ['🐘 👂 🪶 🎪','Dumbo','Bambi','Pinocchio','Sing'],
  ['👧 🐇 🕳️ 🫖','Alice in Wonderland','Peter Pan','Coraline','Annie'],
  ['👧 🌪️ 🟨 🧱 👠','The Wizard of Oz','Mary Poppins','Enchanted','The Sound of Music'],
  ['🐶 ⚫ ⚪ 💯➕1️⃣','101 Dalmatians','Lady and the Tramp','Bolt','Beethoven'],
  ['👨‍👩‍👧‍👦 🦸 🦸‍♀️ 👶 💥','The Incredibles','The Avengers','Big Hero 6','Megamind'],
  ['🦣 🦥 🧊 🌰','Ice Age','The Good Dinosaur','Open Season','Brother Bear'],
  ['🐧 🕺 ❄️ 🎶','Happy Feet','Surf’s Up','Rio','Chicken Run'],
  ['🏹 👩‍🦰 🐻 🏴󠁧󠁢󠁳󠁣󠁴󠁿','Brave','Mulan','Pocahontas','Tangled'],
  ['🤖 🗑️ 🌱 🚀','WALL-E','Robots','The Iron Giant','Transformers'],
  ['🧑‍🚀 🚜 🥔 🔴','The Martian','Gravity','Interstellar','Apollo 13'],
  ['🚗 ⚡ 🕰️ 🛹','Back to the Future','The Italian Job','Chitty Chitty Bang Bang','Speed'],
  ['🚢 🧊 💔 🌊','Titanic','The Perfect Storm','Cast Away','Life of Pi'],
  ['🦇 🌃 🃏','The Dark Knight','Black Panther','The Flash','Ant-Man'],
  ['💍 🌋 🧙‍♂️ 🧝','The Lord of the Rings','Stardust','The Golden Compass','The NeverEnding Story'],
  ['🦁 🧙‍♀️ 🚪 ❄️','The Lion, the Witch and the Wardrobe','The Secret Garden','Jumanji','The Jungle Book'],
  ['☂️ 👜 👧 👦 🧹','Mary Poppins','Nanny McPhee','Matilda','Annie'],
  ['👧 📚 🧠 🍰 🏫','Matilda','The BFG','Holes','School of Rock'],
  ['🐔 🥚 🥧 🛩️','Chicken Run','Chicken Little','Fantastic Mr Fox','The Secret Life of Pets'],
  ['🧝 🎅 🗽 🍝','Elf','The Santa Clause','A Christmas Carol','Miracle on 34th Street'],
  ['⛄ 🧣 ✈️ 👦 🌌','The Snowman','Jack Frost','Arthur Christmas','Klaus'],
  ['💰 👻 👻 👻 🎄','A Christmas Carol','Nativity!','The Holiday','The Christmas Chronicles'],
  ['💚 😠 🐕 🛷 🎁 🎄','How the Grinch Stole Christmas','The Nightmare Before Christmas','The Santa Clause','The Polar Express']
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
  [['A bank','A bed','A mouth','A source'],'Features of a river','Parts of a book','Things in a bedroom','Features of a tree'],
  [['Gold','Frankincense','Myrrh','The Magi'],'The Nativity','Santa’s workshop','A pantomime','A Christmas dinner'],
  [['A paper hat','A joke','A little toy','A bang'],'Inside a Christmas cracker','Parts of a snowman','Christmas carol lyrics','Things on a tree'],
  [['A partridge','Two turtle doves','Three French hens','Four calling birds'],'Gifts in The Twelve Days of Christmas','Animals in a stable','Reindeer names','Pantomime characters'],
  [['Carrot','Coal','Scarf','Stick arms'],'Building a snowman','Packing a lunch','Decorating a tree','Wrapping a gift'],
  [['Christmas','Birthday','Post','Playing'],'Can come before card','Can come before cake','Can come before stamp','Can come before party'],
  [['Polar','Teddy','Grizzly','Sun'],'Can come before bear','Can come before star','Can come before light','Can come before fish'],
  [['Jelly','Star','Sword','Gold'],'Can come before fish','Can come before ring','Can come before cake','Can come before box'],
  [['Snow','Rain','Sand','Thunder'],'Can come before storm','Can come before drop','Can come before ball','Can come before castle'],
  [['Cup','Pan','Cheese','Fruit'],'Can come before cake','Can come before toast','Can come before soup','Can come before cream'],
  [['Book','Earth','Silk','Glow'],'Can come before worm','Can come before shelf','Can come before quake','Can come before stick'],
  [['Fire','House','Horse','Dragon'],'Can come before fly','Can come before boat','Can come before shoe','Can come before engine'],
  [['Skate','Black','Chalk','Key'],'Can come before board','Can come before hole','Can come before ring','Can come before plane'],
  [['A shirt','A bottle','A giraffe','A guitar'],'All have necks','All have strings','All have spots','All have buttons'],
  [['A mountain','A tent','A cap','A wave'],'All can have peaks','All can have zips','All can have sleeves','All can have doors'],
  [['A coin','A comet','A dog','A kite'],'All can have tails','All can have paws','All can have wings','All can have wheels'],
  [['A tree','A tooth','A plant','A maths equation'],'All can have roots','All can have fruit','All can have a crown','All can have seeds'],
  [['A plane','A bird','A theatre stage','A butterfly'],'All can have wings','All can have feathers','All can have engines','All can have beaks'],
  [['A shoe','A bell','A person','A snake'],'All can have tongues','All can have laces','All can have chimes','All can have feet'],
  [['Strawberry','Raspberry','Blueberry','Blackberry'],'All end in berry','All grow on trees','All are red','All start with B'],
  [['Listen','Silent','Tinsel','Enlist'],'Same letters rearranged','All rhyme','All read the same backwards','All contain double letters'],
  [['Kayak','Level','Radar','Civic'],'Read the same backwards','All are vehicles','Same letters rearranged','All are rivers'],
  [['One','Four','Nine','Sixteen'],'Square numbers','Odd numbers','Multiples of three','Prime numbers'],
  [['Love','Fifteen','Thirty','Forty'],'Tennis scores','Darts finishes','Cricket positions','Swimming strokes'],
  [['Butterfly','Backstroke','Breaststroke','Front crawl'],'Swimming strokes','Types of insect','Dance moves','Gymnastics events'],
  [['Bakerloo','Jubilee','Victoria','Piccadilly'],'London Underground lines','London bridges','Royal palaces','Football grounds'],
  [['Rose','Daffodil','Thistle','Shamrock'],'Emblems of the four UK nations','Flowers with thorns','Plants with yellow flowers','Christmas decorations'],
  [['Soprano','Alto','Tenor','Bass'],'Choir voice parts','String instruments','Types of guitar','Musical notes'],
  [['Ruby','Emerald','Sapphire','Diamond'],'Gemstones','Precious metals','Shapes with four sides','Names of stars'],
  [['Oak','Maple','Birch','Willow'],'Types of tree','Types of cloud','Birds of prey','Kinds of grass'],
  [['A marble','A football','The Moon','An orange'],'Roughly spherical','All made of glass','All grow on trees','All have a flat face']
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
