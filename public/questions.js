// One block per category. Each line is prompt | answer | distractors.
// The first 15 are junior, the next 15 are young challenger, the remainder adult.
const packs = [
`Which animal pulls Santa’s sleigh?|Reindeer|Penguin|Polar bear
Which plant has prickly leaves and red berries at Christmas?|Holly|Grass|Tulip
What do two people pull to find a paper hat and a joke?|Cracker|Stocking|Bauble
What day comes straight after Christmas Day in the UK?|Boxing Day|New Year’s Eve|Christmas Eve
What do you traditionally leave out for Rudolph to crunch?|Carrot|Lemon|Onion
What do you hang by the fireplace for Santa to fill?|Stocking|Umbrella|School bag
Which vegetable often makes a snowman’s nose?|Carrot|Pea|Potato
What is the night before Christmas called?|Christmas Eve|Boxing Day|New Year’s Eve
Which of these is a Christmas tree decoration?|Bauble|Saucepan|Wellington boot
Which month comes straight after December?|January|March|November
What does Santa traditionally come down to deliver presents?|Chimney|Drainpipe|Flagpole
Which sweet looks like a striped walking stick?|Candy cane|Jelly baby|Chocolate button
What do you use to count down the days to Christmas?|Advent calendar|Compass|Ruler
What do we call people singing Christmas songs door to door?|Carol singers|Lifeguards|Gardeners
Which of these would melt beside a warm fire?|Snowball|Wooden spoon|Woolly hat
How many reindeer pull the sleigh in the original poem, before Rudolph joined?|Eight|Six|Seven|Nine
What kind of tree holds a partridge in the Christmas song?|Pear|Apple|Plum|Cherry
Which city gives London its Trafalgar Square Christmas tree?|Oslo|Paris|Stockholm|Berlin
Which ballet features the Sugar Plum Fairy?|The Nutcracker|Swan Lake|Giselle|Coppélia
Where was Jesus born according to the Nativity story?|Bethlehem|Nazareth|Rome|Jericho
Which plant do people traditionally kiss under at Christmas?|Mistletoe|Ivy|Fern|Lavender
What is the first name of Scrooge in A Christmas Carol?|Ebenezer|Edmund|Edward|Ernest
What are the five golden gifts in The Twelve Days of Christmas?|Rings|Crowns|Coins|Stars
Which country is home to the city of Rovaniemi in Lapland?|Finland|Canada|Austria|Iceland
What is traditionally hidden in a Christmas pudding for good luck?|Coin|Feather|Key|Button
Which famous Christmas reindeer shares a name with a space object?|Comet|Dasher|Cupid|Prancer
Which festive dessert is shaped like a piece of wood?|Yule log|Trifle|Mince pie|Pavlova
Which creatures are said to make toys in Santa’s workshop?|Elves|Giants|Trolls|Dragons
Which number comes before the swans a-swimming in The Twelve Days of Christmas?|Seven|Six|Eight|Nine
Which three gifts did the wise men bring in the Nativity story?|Gold, frankincense and myrrh|Silver, gold and silk|Gold, salt and pearls|Oil, wine and bread
Which spirit visits Scrooge first, including his old business partner?|Jacob Marley|Christmas Past|Christmas Present|Christmas Yet to Come
Which monarch gave the first royal Christmas radio broadcast in 1932?|George V|George VI|Edward VIII|Edward VII
Which country sends a Yule Cat prowling in its Christmas folklore?|Iceland|Germany|Sweden|Poland
Which spice gives traditional German Zimtsterne their name?|Cinnamon|Nutmeg|Ginger|Clove
Who composed the music for The Nutcracker?|Tchaikovsky|Prokofiev|Stravinsky|Rimsky-Korsakov
Which town is the setting of It’s a Wonderful Life?|Bedford Falls|Seneca Falls|Twin Peaks|Pottersville
In the cumulative carol, how many gifts are given in all over the twelve days?|364|78|144|365
Which London confectioner is credited with inventing Christmas crackers?|Tom Smith|Joseph Fry|John Cadbury|Henry Rowntree
In which decade was A Christmas Carol first published?|1840s|1820s|1860s|1880s
Which Italian Christmas bread is traditionally associated with Milan?|Panettone|Panforte|Pandoro|Focaccia
Which saint’s feast falls on Boxing Day in the Western Christian calendar?|Stephen|George|Nicholas|Andrew
Which country is the birthplace of the carol Silent Night?|Austria|Germany|Switzerland|Poland
What is the traditional main ingredient in marzipan besides sugar?|Almonds|Walnuts|Hazelnuts|Cashews
Which author wrote the story The Gift of the Magi?|O. Henry|Mark Twain|Oscar Wilde|W. B. Yeats
Which spice is pushed into an orange to make a traditional pomander?|Cloves|Cardamom|Cumin|Fennel
Which Shakespeare play shares its name with a January festive celebration?|Twelfth Night|The Winter’s Tale|As You Like It|The Tempest
In the carol, what does the poor man gather when Good King Wenceslas sees him?|Winter fuel|Fresh water|Food|Hay
What is the French name for a Christmas log cake?|Bûche de Noël|Galette des rois|Tarte Tatin|Croquembouche`,
`What sort of animal is Paddington?|Bear|Rabbit|Mouse
Which toy is Woody in Toy Story?|Cowboy|Astronaut|Dinosaur
What is the name of Elsa’s sister in Frozen?|Anna|Belle|Moana
What kind of animal is Bluey?|Dog|Cat|Horse
What sport is played on broomsticks at Hogwarts?|Quidditch|Football|Cricket
What sort of fish is Nemo in Finding Nemo?|Clownfish|Shark|Goldfish
Which character lives in a pineapple under the sea?|SpongeBob|Peppa Pig|Paddington
Which colour are the Minions usually?|Yellow|Red|Blue
Which animal is Dumbo?|Elephant|Giraffe|Dog
What does Lightning McQueen do in Cars?|Races|Bakes cakes|Flies planes
What is the name of the snowman in Frozen?|Olaf|Sven|Kristoff
Who is the cowboy’s space ranger friend in Toy Story?|Buzz Lightyear|Rex|Slinky Dog
Which animal is Simba in The Lion King?|Lion|Tiger|Leopard
What food does Paddington put in his favourite sandwiches?|Marmalade|Cheese|Tuna
Which film features a house lifted by balloons?|Up|Cars|Brave
Where are the family flying to in the first Home Alone film?|Paris|New York|Rome|Toronto
Which colour is the Grinch in the 2000 film?|Green|Blue|Purple|Orange
Which studio made Wallace and Gromit?|Aardman|Pixar|DreamWorks|Studio Ghibli
In Inside Out, which emotion is blue?|Sadness|Fear|Anger|Disgust
What is the Doctor’s time machine called?|TARDIS|Dalek|DeLorean|Enterprise
What is the name of Harry Potter’s owl?|Hedwig|Crookshanks|Fawkes|Scabbers
Which superhero comes from Wakanda?|Black Panther|Thor|Iron Man|Ant-Man
What is the family surname in The Incredibles?|Parr|Smith|Potter|Banks
Which instrument does Miguel play in Coco?|Guitar|Flute|Violin|Piano
In Shrek, what type of creature is Fiona’s husband?|Ogre|Troll|Elf|Dragon
What is the name of Bluey’s younger sister?|Bingo|Chilli|Muffin|Coco
In Matilda, who is the headmistress Matilda first encounters?|Miss Trunchbull|Miss Honey|Miss Marple|Miss Havisham
Which film features a magical house called Casita?|Encanto|Moana|Tangled|Soul
What is the name of Hiccup’s dragon in How to Train Your Dragon?|Toothless|Stormfly|Hookfang|Meatlug
Which country is the main setting of the film Brave?|Scotland|Norway|Ireland|France
Which actor plays the Prime Minister in Love Actually?|Hugh Grant|Colin Firth|Alan Rickman|Bill Nighy
Which sitcom features Geraldine Granger?|The Vicar of Dibley|Father Ted|Rev.|Keeping Up Appearances
Who plays the department store manager in Elf?|Faizon Love|James Caan|Bob Newhart|Ed Asner
Which Welsh seaside town is Stacey’s home in Gavin & Stacey?|Barry|Rhyl|Tenby|Llandudno
Which building is taken over in Die Hard?|Nakatomi Plaza|Fox Tower|Willis Tower|Empire State Building
Who created the original illustrated book The Snowman?|Raymond Briggs|Quentin Blake|Michael Bond|Roald Dahl
Which London borough is the fictional Nelson Mandela House set in, in Only Fools and Horses?|Southwark|Lambeth|Wandsworth|Greenwich
Who plays Scrooge in The Muppet Christmas Carol?|Michael Caine|Patrick Stewart|Albert Finney|Alastair Sim
Which actor plays Mark Darcy in Bridget Jones’s Diary?|Colin Firth|Hugh Grant|Jude Law|Ewan McGregor
What is the name of the pub in EastEnders?|The Queen Victoria|The Rovers Return|The Woolpack|The Nag’s Head
Who directed the film Jurassic Park in 1993?|Steven Spielberg|George Lucas|James Cameron|Tim Burton
Which town is the setting of the UK version of The Office?|Slough|Reading|Swindon|Luton
Which actress plays Iris in The Holiday?|Kate Winslet|Cameron Diaz|Emma Thompson|Keira Knightley
What is the name of the hotel run by Basil and Sybil?|Fawlty Towers|The Grand Budapest|The Overlook|Bates Motel
Which actor was the first to play the Doctor on television in 1963?|William Hartnell|Patrick Troughton|Jon Pertwee|Tom Baker
In Friends, which character works as a palaeontologist?|Ross|Joey|Chandler|Rachel
Who plays the title role in the 2003 film Elf?|Will Ferrell|Jim Carrey|Ben Stiller|Vince Vaughn
Which British sitcom features the characters Mark Corrigan and Jeremy Usborne?|Peep Show|Spaced|The IT Crowd|Black Books`,
`Which planet do we live on?|Earth|Mars|Venus
How many legs does a spider have?|Eight|Six|Ten
What is a baby frog called before it grows legs?|Tadpole|Calf|Chick
Which is the largest animal alive?|Blue whale|Elephant|Giraffe
How many minutes are in half an hour?|30|20|50
Which animal has black and white stripes and looks like a horse?|Zebra|Panda|Tiger
How many sides does a triangle have?|Three|Four|Five
Which of these lives in the sea?|Octopus|Hedgehog|Badger
What colour do blue and yellow paints usually make when mixed?|Green|Pink|Brown
How many days are in a week?|Seven|Five|Ten
Which part of a plant usually grows underground?|Roots|Flowers|Leaves
What is a young horse called?|Foal|Cub|Lamb
Which star lights up our daytime sky?|The Sun|Polaris|Sirius
Which sport uses a racket and a shuttlecock?|Badminton|Football|Swimming
What is double eight?|16|14|18
Which is the biggest ocean?|Pacific|Atlantic|Indian|Arctic
What is the capital of Wales?|Cardiff|Swansea|Newport|Bangor
Which gas do plants absorb in photosynthesis?|Carbon dioxide|Oxygen|Helium|Hydrogen
Which planet is closest to the Sun?|Mercury|Mars|Venus|Earth
What is three quarters of 60?|45|40|35|50
Which organ pumps blood around your body?|Heart|Brain|Liver|Stomach
What is the largest planet in our solar system?|Jupiter|Saturn|Earth|Neptune
Which river runs through central London?|Thames|Mersey|Severn|Tyne
What is 15% of 200?|30|15|20|45
Which is the largest hot desert on Earth?|Sahara|Gobi|Kalahari|Atacama
What is the capital city of Japan?|Tokyo|Kyoto|Osaka|Seoul
How many players are on the pitch for one full football team at kick-off?|11|9|10|12
Which metal is liquid at normal room temperature?|Mercury|Aluminium|Iron|Copper
Which ancient civilisation built the pyramids at Giza?|Egyptians|Romans|Vikings|Aztecs
What is the square root of 144?|12|11|13|14
Which is the only country to border Portugal by land in mainland Europe?|Spain|France|Italy|Andorra
Which element has the symbol W?|Tungsten|Tin|Tantalum|Titanium
Which river flows through Budapest?|Danube|Rhine|Seine|Elbe
In bridge, how many tricks do you need to make three no trumps?|Nine|Three|Ten|Seven
Which is the southern terminus of the Northern line?|Morden|Sutton|Wimbledon|Tooting Broadway
What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Hamilton
Who wrote Middlemarch?|George Eliot|Thomas Hardy|Jane Austen|George Orwell
Which country has the longest coastline?|Canada|Russia|Australia|Norway
Which country has the capital Ljubljana?|Slovenia|Slovakia|Croatia|Latvia
Who painted The Persistence of Memory, with its melting clocks?|Salvador Dalí|Pablo Picasso|René Magritte|Joan Miró
What does the Roman numeral XC represent?|90|110|40|60
Which Grand Slam tennis tournament is played on clay?|French Open|Australian Open|US Open|Wimbledon
Which of these rivers is the longest in the UK?|Severn|Thames|Trent|Great Ouse
Which gas makes up most of Earth’s atmosphere?|Nitrogen|Oxygen|Carbon dioxide|Argon
In which modern country is the ancient city of Petra?|Jordan|Egypt|Turkey|Lebanon
Which author wrote The Remains of the Day?|Kazuo Ishiguro|Ian McEwan|Julian Barnes|Salman Rushdie
What is the currency of Hungary?|Forint|Zloty|Leu|Koruna
Which London Underground line connects Brixton and Walthamstow Central?|Victoria|Northern|Jubilee|Central`,
`🐝🍯~Which creature makes the food on the right?|Bee|Ant|Butterfly
🦊🐰🐧~Which of these animals is a bird?|Penguin|Rabbit|Fox
☀️🌧️🌈~What appears at the end of this weather story?|Rainbow|Snow|Moon
🌲🌲⛄🌲🌲~How many trees can you see?|Four|Three|Five
🦁👑~Name the film.|The Lion King|The Jungle Book|Finding Nemo
🍎🍌🍓~Which fruit is in the middle?|Banana|Apple|Strawberry
🚗🚲✈️~Which of these usually flies?|Plane|Bicycle|Car
🐶🐱🐶🐶~How many dogs can you spot?|Three|Two|Four
🌧️☂️~What is keeping you dry?|Umbrella|Scarf|Gloves
🥕🍎🥕~Which food appears twice?|Carrot|Apple|Potato
🏖️🪣🏰~What might you build here?|Sandcastle|Snowman|Treehouse
🐸👑~What animal is next to the crown?|Frog|Duck|Mouse
⛄❄️🧤~Which season do these clues suggest?|Winter|Summer|Spring
🚦🔴~What should a driver do at this light?|Stop|Speed up|Turn around
🥚🐣🐥~What is hatching?|Chick|Kitten|Puppy
🏠👦🪤~Which Christmas film is this?|Home Alone|Elf|The Snowman|Frozen
🐀👨‍🍳🇫🇷~Which film is this?|Ratatouille|Up|Cars|Brave
🇨🇦~Which country flies this flag?|Canada|Japan|Denmark|Austria
🐝➕🍁~Say the pictures aloud. Which word do they suggest?|Belief|Butterfly|Treehouse|Honey
🕤~What time is shown?|Half past nine|Half past eight|Quarter past nine|Half past ten
🇯🇵~Which country is this?|Japan|China|India|Thailand
🐠🔍🌊~Which underwater film is this?|Finding Nemo|Frozen|Cars|The Incredibles
🕷️🧑🏙️~Which superhero uses these clues?|Spider-Man|Batman|Hulk|Superman
🇧🇷~Which country has this flag?|Brazil|Argentina|Portugal|Mexico
🌍🌍🌍➕🌍🌍~How many planets are shown altogether?|Five|Three|Four|Six
🦇👨~Which superhero do the two pictures spell out?|Batman|Thor|The Flash|Aquaman
👠🎃🕛~Which fairy tale do these clues suggest?|Cinderella|Rapunzel|Sleeping Beauty|Snow White
⭐⚔️🚀~Which film series do these clues suggest?|Star Wars|Toy Story|The Hunger Games|Ice Age
🐍🪜🎲~Name this board game.|Snakes and Ladders|Draughts|Chess|Cluedo
🗽🍎🚕~Which US city is this?|New York|Miami|Boston|Seattle
🇧🇹~Which country flies this flag?|Bhutan|Nepal|Sri Lanka|Mongolia
🦁🧙‍♀️🚪~Which author wrote the book suggested here?|C. S. Lewis|J. R. R. Tolkien|Philip Pullman|Terry Pratchett
🐑🤫~Which thriller is this?|The Silence of the Lambs|Seven|The Sixth Sense|Psycho
🇸🇮~Identify this European flag.|Slovenia|Slovakia|Serbia|Croatia
🧊🚢💔~Who directed this film?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
🇯🇲~Which country is represented here?|Jamaica|Kenya|South Africa|Ghana
👻🚫~Which film franchise is this?|Ghostbusters|Casper|The Conjuring|Scream
🦈🏖️~Who composed the famous two-note theme for this film?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman
🇳🇵~Which country has this unusually shaped flag?|Nepal|Bhutan|Laos|Cambodia
🍊⚙️~Which Stanley Kubrick film do these clues suggest?|A Clockwork Orange|Full Metal Jacket|The Shining|Barry Lyndon
🇦🇱~Which European country does this flag belong to?|Albania|Montenegro|North Macedonia|Malta
🐀🐀🐀🎵~Which German town is linked to this legend?|Hamelin|Bremen|Bonn|Dresden
🔇🐑~Who played Hannibal Lecter in this 1991 film?|Anthony Hopkins|Brian Cox|Gary Oldman|Jeremy Irons
🇸🇨~Which island nation has this flag?|Seychelles|Mauritius|Maldives|Fiji
🚂🔍❄️~Who wrote Murder on the Orient Express, suggested here?|Agatha Christie|Arthur Conan Doyle|Dorothy L. Sayers|P. D. James
🕓➕💍💍💍💍➕⚰️~Which British romantic comedy is this?|Four Weddings and a Funeral|Love Actually|About Time|Notting Hill
🦈🦈🇺🇾~Which South American country is this?|Uruguay|Argentina|Paraguay|Chile
🇲🇳~Identify this Asian flag.|Mongolia|Kazakhstan|Kyrgyzstan|Uzbekistan`,
`What kind of creature was Finnie, the Glasgow 2026 Games mascot?|Unicorn|Mermaid|Dragon
What did Finnie have for a horn at Glasgow 2026?|Traffic cone|Ice cream|Carrot
In 2026 the Royal Mint celebrated 100 years of which honey-loving bear?|Winnie-the-Pooh|Paddington|Baloo
Which prickly animal was picked for future Bank of England notes in 2026?|Hedgehog|Porcupine|Echidna
What do the BRIT Awards celebrate each year, including 2026?|Music|Cooking|Football
The UK’s National Year of Reading in 2026 encouraged us to do what for fun?|Read|Wash dishes|Count cars
What did Great British Railways show off in Brighton in May 2026?|Train|Aeroplane|Submarine
Which sport uses a bat and wickets at the 2026 Women’s T20 World Cup?|Cricket|Tennis|Golf
Which colours appeared together on the first Great British Railways train in 2026?|Red, white and blue|Pink and purple|Black and yellow
What colour medals did British racer Matt Weston win at the 2026 Winter Olympics?|Gold|Silver|Bronze
Which British queen’s 100th birthday did a 2026 Royal Mint coin mark?|Elizabeth II|Victoria|Anne
Which of these races was celebrated on a British 50p coin in 2026?|Grand Prix car race|Egg and spoon race|Sack race
Which group includes the barn owl chosen for future British banknotes?|Birds|Fish|Insects
Which kind of place does the Zoological Society of London run, celebrated in its 200th year in 2026?|Zoo|Cinema|Bakery
Which sport does 2026 reading ambassador Leah Williamson play for England?|Football|Swimming|Tennis
Which Scottish city hosted the 2026 Commonwealth Games?|Glasgow|Edinburgh|Aberdeen|Dundee
Which seabird was chosen for future Bank of England notes in 2026?|Puffin|Penguin|Gannet|Gull
Which city hosted the BRIT Awards in February 2026?|Manchester|Liverpool|London|Leeds
What was the name of the Glasgow 2026 mascot?|Finnie|Nessie|Clyde|Angus
Which insect was picked for future banknotes by the Bank of England in 2026?|Bumblebee|Dragonfly|Ladybird|Butterfly
What was the slogan for the 2026 National Year of Reading?|Go All In|Read and Run|Book It Now|Turn It Up
Where was the first Great British Railways train in the new colours unveiled in 2026?|Brighton|York|Bristol|Manchester
Which country played England in the opening match of the 2026 Women’s T20 World Cup?|Sri Lanka|India|Australia|South Africa
Which winter sport brought Matt Weston two Olympic gold medals in 2026?|Skeleton|Curling|Speed skating|Ski jumping
How old would Queen Elizabeth II have turned in April 2026?|100|90|95|105
Which coin celebrated a century of Grand Prix racing in Britain in 2026?|50p|20p|10p|5p
How many teams took part in the 2026 Women’s T20 World Cup?|12|8|10|16
Which Gruffalo author was an ambassador for the UK’s 2026 reading campaign?|Julia Donaldson|Jacqueline Wilson|Liz Pichon|Malorie Blackman
How many years of the King’s Trust did a 2026 50p coin mark?|50|25|75|100
Which country hosted the 2026 Winter Olympics where Team GB competed in Milan and Cortina?|Italy|Switzerland|Austria|France
Which arena hosted the 2026 BRIT Awards?|Co-op Live|The O2|AO Arena|Utilita Arena Birmingham
Who was named host of the 2026 BRIT Awards?|Jack Whitehall|Mo Gilligan|Claudia Winkleman|Graham Norton
How many sports featured in the Glasgow 2026 Commonwealth Games programme?|10|12|15|19
Which owl was selected for the Bank of England’s next banknotes in 2026?|Barn owl|Tawny owl|Short-eared owl|Little owl
Which Glasgow landmark inspired the name of the 2026 Games mascot?|Finnieston Crane|Squinty Bridge|Kelvingrove Museum|Clyde Arc
How many coins make up the Royal Mint’s Winnie-the-Pooh centenary kindness collection?|Three|Two|Four|Five
Which UK City of Culture immediately preceded the 2029 competition running in 2026?|Bradford|Coventry|Hull|Belfast
In which month of 2026 did the Bank of England announce its four chosen wildlife species?|October|January|April|July
Which charity jointly launched the National Year of Reading in 2026 with the Education Secretary?|National Literacy Trust|BookTrust|The Reading Agency|World Book Day
Which rail brand operated the first train in Great British Railways colours in May 2026?|Southern|Southeastern|Great Northern|Gatwick Express
Which ground hosted the opening England match of the 2026 Women’s T20 World Cup?|Edgbaston|Headingley|The Oval|Old Trafford
Who partnered Matt Weston to win mixed team skeleton gold in 2026?|Tabitha Stoecker|Amy Williams|Lizzy Yarnold|Laura Deas
Which London ground was chosen for the 2026 Women’s T20 World Cup final?|Lord’s|The Oval|The County Ground at Chelmsford|Edgbaston
Which organisation marked its bicentenary with a Royal Mint coin in 2026?|Zoological Society of London|National Trust|Royal Society|RSPB
How much was the winning UK Town of Culture promised for its 2028 programme in the competition launched in 2026?|£3 million|£250,000|£1 million|£10 million
Who captained England into the 2026 Women’s T20 World Cup?|Nat Sciver-Brunt|Heather Knight|Sophie Ecclestone|Amy Jones
Which airport express service entered public ownership with Southern in May 2026?|Gatwick Express|Heathrow Express|Stansted Express|None of them
Which Thursday Murder Club author backed the National Year of Reading as a 2026 ambassador?|Richard Osman|Anthony Horowitz|Ian Rankin|Val McDermid`,
`What do you hit with sticks to make a beat?|Drums|Violin|Flute
Which instrument has black and white keys?|Piano|Triangle|Trumpet
What do you shake in time to Jingle Bells?|Bells|Books|Scarves
Which instrument do you blow into?|Flute|Guitar|Drum
What is a group of singers called?|Choir|Pack|Team of referees
Which instrument has strings you can strum?|Guitar|Drum|Triangle
What do you call a person who sings?|Singer|Painter|Pilot
Which animal is the hero of Rudolph the Red-Nosed Reindeer?|Reindeer|Camel|Rabbit
What do you use to clap along to music?|Hands|Knees only|Ears
Which of these instruments is shaped like a triangle?|Triangle|Piano|Cello
What do you call a song sung to help a baby sleep?|Lullaby|March|Anthem
Which instrument do you blow through and press three valves on?|Trumpet|Harp|Drum
What do musicians call the steady pulse you can tap along to?|Beat|Picture|Colour
Which word means playing music very quietly?|Softly|Loudly|Quickly
Which Christmas song features a one-horse open sleigh?|Jingle Bells|Silent Night|Away in a Manger
Which singer released Shake It Off in 2014?|Taylor Swift|Adele|Dua Lipa|Katy Perry
How many strings does a standard violin have?|Four|Six|Five|Eight
Which instrument is usually played with sticks and a kick pedal in a rock band?|Drum kit|Cello|Clarinet|Piano
What is the highest of these singing voices?|Soprano|Alto|Tenor|Bass
Which British singer released Shape of You?|Ed Sheeran|Harry Styles|Sam Smith|Stormzy
How many strings does a standard acoustic guitar usually have?|Six|Four|Five|Eight
What do we call the speed of a piece of music?|Tempo|Pitch|Harmony|Volume
Which family of instruments includes the trombone?|Brass|Strings|Woodwind|Percussion
Who sang the hit Hello on the album 25?|Adele|Katy Perry|Sia|Dua Lipa
Which British band sang Yellow and Viva la Vida?|Coldplay|Oasis|Blur|Queen
What is a piece for two performers called?|Duet|Solo|Trio|Quartet
Which of these instruments uses a bow and is held between the knees?|Cello|Violin|Flute|Oboe
Which pop star was part of One Direction?|Harry Styles|Justin Bieber|Shawn Mendes|Ed Sheeran
Which city did the Beatles come from?|Liverpool|London|Leeds|Glasgow
What is the person who leads an orchestra called?|Conductor|Director of football|Producer|Drummer
Which duo released Last Christmas in 1984?|Wham!|Pet Shop Boys|Erasure|Tears for Fears
Who sang with The Pogues on Fairytale of New York?|Kirsty MacColl|Sinéad O’Connor|Kate Bush|Annie Lennox
Which band recorded Merry Xmas Everybody?|Slade|Wizzard|Mud|Queen
Which composer wrote the oratorio Messiah?|Handel|Bach|Vivaldi|Mozart
Which act had a UK Christmas number one with Killing in the Name?|Rage Against the Machine|Nirvana|Metallica|Green Day
Who first recorded the song Santa Baby in 1953?|Eartha Kitt|Doris Day|Ella Fitzgerald|Peggy Lee
Who sang the original film version of Walking in the Air in The Snowman?|Peter Auty|Aled Jones|Paul Young|Cliff Richard
Which charity supergroup released Do They Know It’s Christmas? in 1984?|Band Aid|Live Aid|USA for Africa|Artists United
Which band recorded I Wish It Could Be Christmas Everyday?|Wizzard|Slade|Mud|Sweet
Which singer released the album Back to Black?|Amy Winehouse|Adele|Duffy|Lily Allen
Which British-American band released the album Rumours with Stevie Nicks and Lindsey Buckingham?|Fleetwood Mac|The Who|Eagles|Dire Straits
Who wrote the orchestral suite The Planets?|Gustav Holst|Edward Elgar|Benjamin Britten|Ralph Vaughan Williams
Which band released the 1990s album Parklife?|Blur|Oasis|Pulp|Suede
Which country did ABBA represent when they won Eurovision?|Sweden|Norway|Denmark|Finland
Who recorded the original 1980s hit Driving Home for Christmas?|Chris Rea|Cliff Richard|Paul McCartney|Shakin’ Stevens
In musical notation, how many quavers make one minim?|Four|Two|Six|Eight
Which singer had a UK Christmas number one with Mistletoe and Wine?|Cliff Richard|David Essex|Elton John|George Michael
Which group released the 1975 single Bohemian Rhapsody?|Queen|Led Zeppelin|Pink Floyd|The Rolling Stones`
];
const questions=packs.map((block,c)=>block.split('\n').map((row,i)=>{
 const [prompt,...answers]=row.split('|'), [clue,question]=prompt.split('~');
 return {id:c+'-'+i,age:i<15?0:i<30?1:2,picture:question?clue:'',title:question||clue,answers};
}));
if(typeof module!=='undefined')module.exports=questions;
