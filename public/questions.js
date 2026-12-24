// Prompt | correct answer | distractors. Picture prompts use clue~question.
// Each category contains Junior, Challenger and Adult blocks in that order.
const packs = [
 // Christmas
 [
  // Junior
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
What colour is the fluffy trim on a traditional red Santa hat?|White|Purple|Green
Which of these is a tiny green vegetable often served with Christmas dinner?|Brussels sprout|Potato|Parsnip
What do you put around a present to hide it until Christmas?|Wrapping paper|A clear window|A fishing net
Which of these is pulled across snow by Santa’s reindeer?|Sleigh|Canoe|Tractor
What do you call a ring of greenery hung on a front door?|Wreath|Crown|Scarf
What does a gingerbread person usually have instead of real clothes?|Icing|Wool|Leather
Which little bird with a red breast appears on British Christmas cards?|Robin|Swan|Magpie
What do you call a fight using balls of snow?|Snowball fight|Food fight|Pillow fight
If you get two presents from each of three people, how many is that?|Six|Five|Eight
Which date is Christmas Day in December?|25th|24th|31st`,
  // Challenger
  `How many reindeer pull the sleigh in the original poem, before Rudolph joined?|Eight|Six|Seven|Nine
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
Who wrote A Christmas Carol?|Charles Dickens|Roald Dahl|Michael Morpurgo|Lewis Carroll
Which surname does Tiny Tim share with his father Bob?|Cratchit|Marley|Scrooge|Fezziwig
Which country is famous for festive Christmas markets in cities such as Dresden?|Germany|Italy|Belgium|Spain
Which red-leaved Christmas plant is native to Mexico?|Poinsettia|Holly|Ivy|Heather
What do the French call Father Christmas?|Père Noël|Bon Voyage|Petit Prince|Joyeux Noël
How many days after Christmas Day is New Year’s Day?|Seven|Six|Eight|Nine
Which day of the week is always Advent’s first day in Western churches?|Sunday|Friday|Saturday|Monday
Which Christmas dessert traditionally has a layer of marzipan under white icing?|Christmas cake|Trifle|Yule log|Pavlova
Which Christmas carol names a town beginning with B in its title?|O Little Town of Bethlehem|Silent Night|Away in a Manger|The First Nowell
What do we call the festive play about the birth of Jesus?|Nativity|Pantomime|Ballet|Opera`,
  // Adult
  `Which spirit visits Scrooge first, including his old business partner?|Jacob Marley|Christmas Past|Christmas Present|Christmas Yet to Come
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
In which present-day country was Silent Night first performed?|Austria|Germany|Switzerland|Poland
Which nuts form the base of traditional marzipan?|Almonds|Walnuts|Hazelnuts|Cashews
Which author wrote the story The Gift of the Magi?|O. Henry|Mark Twain|Oscar Wilde|W. B. Yeats
Which spice is pushed into an orange to make a traditional pomander?|Cloves|Cardamom|Cumin|Fennel
Which Shakespeare play shares its name with a January festive celebration?|Twelfth Night|The Winter’s Tale|As You Like It|The Tempest
In the carol, what does the poor man gather when Good King Wenceslas sees him?|Winter fuel|Fresh water|Food|Hay
What is the French name for a Christmas log cake?|Bûche de Noël|Galette des rois|Tarte Tatin|Croquembouche
Which British civil servant commissioned the first commercial Christmas card in 1843?|Henry Cole|Rowland Hill|Joseph Bazalgette|Edwin Chadwick
What is the name of Scrooge’s cheerful nephew?|Fred|Bob|Joe|Peter
Which London district is home to the Cratchits in A Christmas Carol?|Camden Town|Soho|Chelsea|Wapping
Which Italian figure delivers gifts on the eve of Epiphany?|La Befana|Lucia|Bambina|La Llorona
What is the traditional date of St Nicholas’s feast in the Western calendar?|6 December|13 December|1 December|24 December
Which country gives us the festive bread stollen?|Germany|France|Italy|Sweden
What is the main ingredient in traditional German Lebkuchen that gives it sweetness and moisture?|Honey|Maple syrup|Treacle only|Corn syrup only
In which ocean is Australia’s Christmas Island?|Indian|Pacific|Atlantic|Arctic
Which monarch made the first televised British Christmas broadcast?|Elizabeth II|George VI|George V|Charles III
Which spirit is commonly poured over Christmas pudding before lighting it?|Brandy|Gin|Tequila|Vodka
Which Welsh word completes the greeting Nadolig …?|Llawen|Bore|Diolch|Hapus iawn
In Sweden, which saint is celebrated with candlelit processions on 13 December?|Lucia|Agnes|Bridget|Catherine
What is the traditional Christmas Eve supper called in Poland?|Wigilia|Hygge|Julbord|Réveillon
Which bird do the Cratchits eat in the vision shown by Christmas Present?|Goose|Duck|Pheasant|Partridge
Which city is the setting for the Christmas market called the Christkindlesmarkt on its Hauptmarkt in Bavaria?|Nuremberg|Hamburg|Dresden|Berlin
Who wrote the poem In the Bleak Midwinter?|Christina Rossetti|Emily Brontë|Elizabeth Barrett Browning|Emily Dickinson
What is the name of the mountain overlooking Whoville in How the Grinch Stole Christmas!?|Mount Crumpit|Mount Doom|Mount Snowdon|Mount Olympus
Which Christmas carol began as the Latin hymn Adeste Fideles?|O Come, All Ye Faithful|The Holly and the Ivy|Silent Night|Once in Royal David’s City
Which Biblical Gospel describes the shepherds visiting the infant Jesus?|Luke|Matthew|John|Mark
Who wrote the children’s book The Polar Express?|Chris Van Allsburg|Dr Seuss|Raymond Briggs|Maurice Sendak
What is a traditional German Christmas pyramid usually powered by?|Heat from candles|Clockwork|Wind outdoors|Water
What does the X in Xmas represent originally?|Greek letter chi|Roman ten|A cross on a map|A kiss`,
 ],
 // Film and TV
 [
  // Junior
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
Which animal is Peppa’s best friend Suzy?|Sheep|Horse|Pig
Who lives in a swamp with a talking donkey as a friend?|Shrek|Aladdin|Peter Pan
What colour is Clifford the Big Dog?|Red|Blue|Yellow
Which animal is King Julien in Madagascar?|Lemur|Lion|Zebra
Which ocean explorer is a little girl with a chicken called Heihei?|Moana|Elsa|Belle
What is the name of Wallace’s dog?|Gromit|Snoopy|Scooby
What food is Po’s father famous for selling in Kung Fu Panda?|Noodles|Burgers|Pizza
When do the toys in Toy Story usually come alive?|When people are away|Only underwater|Only in space
What colour is Thomas the Tank Engine?|Blue|Green|Red
Which superhero carries a shield with a star?|Captain America|Batman|Spider-Man`,
  // Challenger
  `Where are the family flying to in the first Home Alone film?|Paris|New York|Rome|Toronto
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
What does Gru try to steal in the first Despicable Me?|The Moon|The Sun|Saturn|Mars
What family does Wednesday belong to?|Addams|Simpson|Weasley|Banks
What is the name of the school in the Harry Potter films?|Hogwarts|Nevermore|Xavier’s|East High
What is the name of the kingdom in Frozen?|Arendelle|Narnia|Gondor|Agrabah
What colour is Joy’s hair in Inside Out?|Blue|Yellow|Pink|Red
Which family takes Paddington home from the station?|The Browns|The Dursleys|The Bankses|The Weasleys
Which Jedi trains Luke on Dagobah?|Yoda|Mace Windu|Qui-Gon Jinn|Anakin
What type of animal is Remy in Ratatouille?|Rat|Mouse|Hamster|Gerbil
Who is the villain in The Lion King who plots against Mufasa?|Scar|Simba|Timon|Zazu
Which TV show awards a glitterball trophy to its winning couple?|Strictly Come Dancing|The Voice|Bake Off|Gladiators`,
  // Adult
  `Which actor plays the Prime Minister in Love Actually?|Hugh Grant|Colin Firth|Alan Rickman|Bill Nighy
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
Which British sitcom features the characters Mark Corrigan and Jeremy Usborne?|Peep Show|Spaced|The IT Crowd|Black Books
Which director made both Jaws and E.T.?|Steven Spielberg|George Lucas|Ridley Scott|James Cameron
Who played the headteacher in the 1996 film Matilda?|Pam Ferris|Mara Wilson|Emma Thompson|Embeth Davidtz
Which city is the setting for the sitcom Frasier?|Seattle|Boston|Chicago|Denver
Which actor played Del Boy in Only Fools and Horses?|David Jason|Nicholas Lyndhurst|John Challis|Roger Lloyd Pack
Which BBC sitcom centres on the employees of a paper merchant?|The Office|The Thick of It|W1A|Twenty Twelve
What is the name of the village in Hot Fuzz?|Sandford|Wells|Midsomer|Dibley
Which film features a time loop in Punxsutawney?|Groundhog Day|About Time|Palm Springs|Looper
Which actress plays the title character in Fleabag?|Phoebe Waller-Bridge|Olivia Colman|Jodie Comer|Sian Clifford
Which British director made Trainspotting and Slumdog Millionaire?|Danny Boyle|Guy Ritchie|Ken Loach|Sam Mendes
Which actor plays the angel Clarence in It’s a Wonderful Life?|Henry Travers|James Stewart|Lionel Barrymore|Thomas Mitchell
Who played the original big-screen Mary Poppins?|Julie Andrews|Audrey Hepburn|Emily Blunt|Angela Lansbury
Which TV drama features the fictional AC-12 police unit?|Line of Duty|Happy Valley|Broadchurch|Luther
What is the fictional London borough in EastEnders?|Walford|Weatherfield|Erinsborough|Hollyoaks
Which director made the film The Grand Budapest Hotel?|Wes Anderson|Paul Thomas Anderson|Tim Burton|David Lynch
Whose voice introduces each episode of the original UK Big Brother with a day number?|Marcus Bentley|Peter Dickson|Dave Lamb|Craig Cash
Which actress played Queen Elizabeth II in the first two series of The Crown?|Claire Foy|Olivia Colman|Imelda Staunton|Helen Mirren
What is the surname of the central family in Succession?|Roy|Logan|Pierce|Wambsgans
In Back to the Future, which year does Marty first travel back to?|1955|1965|1945|1975
Which actor played James Bond in On Her Majesty’s Secret Service?|George Lazenby|Sean Connery|Roger Moore|Timothy Dalton
Who voices the adult narrator in the UK series Come Dine with Me?|Dave Lamb|Rob Brydon|Harry Hill|Charlie Brooker
Which film won Best Picture at the 2020 Oscars, the first in a language other than English?|Parasite|Roma|Amélie|Life Is Beautiful
What is the name of the coffee shop in Friends?|Central Perk|Monk’s Café|Café Nervosa|Luke’s Diner`,
 ],
 // General knowledge
 [
  // Junior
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
Which city is home to Big Ben?|London|Glasgow|Cardiff
Which meal usually comes before lunch?|Breakfast|Dinner|Supper
What is half of £10?|£5|£2|£8
Which shape has four equal sides and four square corners?|Square|Circle|Triangle
Which country is shaped like a boot?|Italy|Iceland|Ireland
How many months make a year?|12|10|14
What does a baker use to turn dough into bread?|Oven|Freezer|Kettle
How many pennies make two pounds?|200|20|120
What colour is the middle stripe of the French flag?|White|Blue|Red
Which room in a house usually has a hob?|Kitchen|Bedroom|Bathroom`,
  // Challenger
  `Which is the biggest ocean?|Pacific|Atlantic|Indian|Arctic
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
What is the capital of Scotland?|Edinburgh|Glasgow|Inverness|Aberdeen
Which country gifted the Statue of Liberty to the USA?|France|Spain|Italy|Greece
What is the only even prime number?|2|4|6|8
Which sea separates Britain from Norway?|North Sea|Baltic Sea|Irish Sea|Black Sea
Which civilisation built the Colosseum?|Romans|Aztecs|Vikings|Incas
Which instrument measures angles on paper?|Protractor|Compass needle|Thermometer|Barometer
How many years are in a millennium?|1,000|100|10,000|500
Which ocean lies between Africa and Australia?|Indian|Arctic|Pacific|Atlantic
What is the past tense of the verb teach?|Taught|Teached|Thought|Teacht
Which UK city is famous for its Roman baths and Royal Crescent?|Bath|York|Chester|Lincoln`,
  // Adult
  `Which is the only country to border Portugal by land in mainland Europe?|Spain|France|Italy|Andorra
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
Which London Underground line connects Brixton and Walthamstow Central?|Victoria|Northern|Jubilee|Central
Which capital stands at the mouth of the River Liffey?|Dublin|Belfast|Cardiff|Lisbon
In which year was the Battle of Hastings?|1066|1215|1086|1016
What is the smallest sovereign state by area?|Vatican City|Monaco|Nauru|San Marino
Which author created Hercule Poirot?|Agatha Christie|Dorothy L. Sayers|P. D. James|Ruth Rendell
Which artist painted The Hay Wain?|John Constable|J. M. W. Turner|Thomas Gainsborough|William Blake
Which treaty formally ended the First World War between Germany and the Allied powers?|Versailles|Utrecht|Lisbon|Vienna
Which African country was once known as Abyssinia?|Ethiopia|Egypt|Kenya|Angola
What is the capital of Canada?|Ottawa|Vancouver|Toronto|Montreal
Which British prime minister preceded Margaret Thatcher?|James Callaghan|Edward Heath|Harold Wilson|John Major
Which language gives us the word karaoke?|Japanese|Korean|Mandarin|Thai
What is the collective name for the lower house of the UK Parliament?|House of Commons|House of Lords|Senate|National Assembly
Which country contains the ancient city of Machu Picchu?|Peru|Chile|Bolivia|Colombia
Which European country uses the zloty?|Poland|Hungary|Czechia|Romania
What is the largest island in the Mediterranean by area?|Sicily|Sardinia|Cyprus|Crete
Which king sealed Magna Carta in 1215?|John|Henry III|Richard I|Edward I
Which word describes a word spelled the same backwards and forwards?|Palindrome|Anagram|Homophone|Acronym
Who wrote the novel Rebecca?|Daphne du Maurier|Virginia Woolf|Iris Murdoch|Doris Lessing
The Guggenheim Museum designed by Frank Gehry is in which Spanish city?|Bilbao|Madrid|Barcelona|Valencia
Which British county contains both Padstow and Penzance?|Cornwall|Devon|Dorset|Somerset
Which country’s flag features a red maple leaf?|Canada|Lebanon|Japan|Denmark
What is the value of D in Roman numerals?|500|100|1,000|50
Which Shakespeare tragedy features the character Iago?|Othello|King Lear|Macbeth|Hamlet`,
 ],
 // Picture round
 [
  // Junior
  `🐝🍯~Which creature makes the food on the right?|Bee|Ant|Butterfly
🦊🐰🐧~Which of these animals is a bird?|Penguin|Rabbit|Fox
☀️🌧️🌈~What appears at the end of this weather story?|Rainbow|Snow|Moon
🌲🌲⛄🌲🌲~How many trees can you see?|Four|Three|Five
🐳🐙🦀~Which sea creature has eight arms?|Octopus|Whale|Crab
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
🍓🍓🍋🍓~Which fruit is different?|Lemon|Pear|Orange
🌛⭐🛏️~What time of day do these suggest?|Night|Lunchtime|Morning
🐝🐝🌼🐝~How many bees are there?|Three|Two|Four
🐘🦒🐭~Which animal has a trunk?|Elephant|Mouse|Giraffe
🧦👟👟~How many shoes can you count?|Two|Three|One
🚒🔥💦~Which job is this?|Firefighter|Farmer|Dentist
🎂🕯️🎈~What are we celebrating?|Birthday|Bedtime|Breakfast
🐔🥚🍳~Which animal laid the egg?|Hen|Cow|Pig
🐾🐶🦴~Which animal likes this treat?|Dog|Goldfish|Butterfly
🔴🔵🔴🔵🔴~Which colour comes next in the pattern?|Blue|Red|Green`,
  // Challenger
  `🌧️➕🎀~Which colourful word do these pictures make?|Rainbow|Raindrop|Sunbeam|Bowtie
🍞🧀🍞~Which food is sandwiched between the slices?|Cheese|Butter|Egg|Jam
🇨🇦~Which country flies this flag?|Canada|Japan|Denmark|Austria
🐝➕🍁~Say the pictures aloud. Which word do they suggest?|Belief|Butterfly|Treehouse|Honey
🕤~What time is shown?|Half past nine|Half past eight|Quarter past nine|Half past ten
🇯🇵~Which country is this?|Japan|China|India|Thailand
🎾🏸🏓~Which of these sports uses a shuttlecock?|Badminton|Tennis|Table tennis|Squash
🦋🐌🐜~Which of these creatures is not an insect?|Snail|Butterfly|Ant|All are insects
🇧🇷~Which country has this flag?|Brazil|Argentina|Portugal|Mexico
🌍🌍🌍➕🌍🌍~How many planets are shown altogether?|Five|Three|Four|Six
🦇👨~Which superhero do the two pictures spell out?|Batman|Thor|The Flash|Aquaman
🐷🐷🐷🐺~What material keeps the last house standing in this story?|Bricks|Straw|Sticks|Sand
⭐⚔️🚀~Which film series do these clues suggest?|Star Wars|Toy Story|The Hunger Games|Ice Age
🐍🪜🎲~Name this board game.|Snakes and Ladders|Draughts|Chess|Cluedo
🗽🍎🚕~Which US city is this?|New York|Miami|Boston|Seattle
🐻🍯🌳~Which bear lives in the Hundred Acre Wood?|Winnie-the-Pooh|Paddington|Baloo|Yogi
🗼🥐🇫🇷~Which capital city is this?|Paris|Rome|Berlin|Lisbon
🌧️➕🎀~Say the two pictures aloud. What do you get?|Rainbow|Raincoat|Snowball|Sunflower
📚🐛~Which word describes someone who loves reading?|Bookworm|Butterfly|Night owl|Early bird
🐟🍟~Name this seaside supper.|Fish and chips|Pie and mash|Bangers and mash|Sushi
🇰🇷~Which Asian nation flies this flag?|South Korea|Japan|China|Vietnam
♟️♜♞~Which of these chess pieces moves in an L shape?|Knight|Rook|Pawn|Bishop
🍎⬇️🌳~Which scientist is associated with this story?|Isaac Newton|Charles Darwin|Marie Curie|Galileo
🐢🐇🏁~Which famous fable do these pictures suggest?|The Tortoise and the Hare|The Boy Who Cried Wolf|The Lion and the Mouse|The Ant and the Grasshopper
🌊🏄🦘~Which country is the strongest match?|Australia|France|Mexico|Indonesia`,
  // Adult
  `🇧🇹~Which country flies this flag?|Bhutan|Nepal|Sri Lanka|Mongolia
🦁🧙‍♀️🚪~Which author wrote the book suggested here?|C. S. Lewis|J. R. R. Tolkien|Philip Pullman|Terry Pratchett
🐑🤫~Which thriller is this?|The Silence of the Lambs|Seven|The Sixth Sense|Psycho
🇸🇮~Identify this European flag.|Slovenia|Slovakia|Serbia|Croatia
🧊🚢💔~Who directed this film?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
🇯🇲~Which country is represented here?|Jamaica|Kenya|South Africa|Ghana
🎲🎲~Which total can be made in the most ways with these two standard dice?|Seven|Six|Eight|Twelve
🦈🏖️~Who composed the famous two-note theme for this film?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman
🇳🇵~Which country has this unusually shaped flag?|Nepal|Bhutan|Laos|Cambodia
🍊⚙️~Which Stanley Kubrick film do these clues suggest?|A Clockwork Orange|Full Metal Jacket|The Shining|Barry Lyndon
🇦🇱~Which European country does this flag belong to?|Albania|Montenegro|North Macedonia|Malta
🐀🐀🐀🎵~Which German town is linked to this legend?|Hamelin|Bremen|Bonn|Dresden
🔇🐑~Who played Hannibal Lecter in this 1991 film?|Anthony Hopkins|Brian Cox|Gary Oldman|Jeremy Irons
🇸🇨~Which island nation has this flag?|Seychelles|Mauritius|Maldives|Fiji
🚂🔍❄️~Who wrote Murder on the Orient Express, suggested here?|Agatha Christie|Arthur Conan Doyle|Dorothy L. Sayers|P. D. James
💒💒💒💒⚰️~Which British romantic comedy is this?|Four Weddings and a Funeral|Love Actually|About Time|Notting Hill
🇺🇾~Which South American country is this?|Uruguay|Argentina|Paraguay|Chile
🇲🇳~Identify this Asian flag.|Mongolia|Kazakhstan|Kyrgyzstan|Uzbekistan
🕵️🔎🎻~Which fictional detective plays this instrument?|Sherlock Holmes|Hercule Poirot|Miss Marple|Inspector Morse
🇰🇪~Which African nation flies this flag?|Kenya|Ghana|Nigeria|Ethiopia
🌍🦍🏙️~Which film features a giant ape climbing the Empire State Building?|King Kong|Jumanji|Godzilla|Jurassic Park
🍳🍳🥓☕~Which meal is traditionally served with baked beans in a British café?|Full English|Cream tea|Ploughman’s lunch|Sunday roast
🦁👑🦁~Which medieval king was known as the Lionheart?|Richard I|Henry II|Edward I|John
🇵🇹~Which European country is represented here?|Portugal|Spain|Italy|Romania
💎🍳☕~Which Audrey Hepburn film is this?|Breakfast at Tiffany’s|Roman Holiday|Sabrina|My Fair Lady
🕛🚂🤠~Which Gary Cooper western features a train due at noon?|High Noon|Shane|Stagecoach|Rio Bravo
🎭👻🎵~Which West End musical is this?|The Phantom of the Opera|Cats|Chicago|Wicked
🇰🇭~Which country features Angkor Wat on its flag?|Cambodia|Laos|Thailand|Myanmar
🦅🌵🐍~These clues appear on which country’s flag?|Mexico|Brazil|Peru|Chile
🎻🎻🎻🎻~What is a group of four musicians called?|Quartet|Quintet|Trio|Octet
🇧🇧~Which Caribbean nation has this flag?|Barbados|Bahamas|Jamaica|Grenada
🐳⚓📖~Which novel follows Captain Ahab?|Moby-Dick|Treasure Island|Robinson Crusoe|The Old Man and the Sea
🧛🏰🇷🇴~Which author created this famous Transylvanian count?|Bram Stoker|Mary Shelley|H. G. Wells|Wilkie Collins
👑💬🎙️~Which film features a monarch overcoming a stammer?|The King’s Speech|The Queen|The Favourite|Elizabeth
🇱🇧~Which country has this cedar on its flag?|Lebanon|Jordan|Syria|Iraq
🎩🐇🕳️~Which author wrote the story suggested by these pictures?|Lewis Carroll|J. M. Barrie|Kenneth Grahame|A. A. Milne
🔴🟠🟡🟢🔵❓🟣~Which colour is missing from the traditional seven-colour rainbow?|Indigo|Magenta|Teal|Cyan
🐷🐷🚜~Which George Orwell novel is set on a farm?|Animal Farm|Nineteen Eighty-Four|Coming Up for Air|Burmese Days
🇲🇰~Which European nation flies this sunburst flag?|North Macedonia|Albania|Montenegro|Bulgaria
📖🐇⏱️~Which character says he is late in Alice’s Adventures in Wonderland?|The White Rabbit|The Cheshire Cat|The March Hare|The Dormouse`,
 ],
 // UK news 2026
 [
  // Junior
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
Which British city saw a runner beat two hours in a marathon in 2026?|London|Manchester|Belfast
Which animal-filled sequel won the animated film BAFTA in 2026?|Zootropolis 2|Frozen II|Finding Dory
Which sport earned Erling Haaland the 2026 Golden Boot in England?|Football|Tennis|Golf
What would you wear on your feet in the London Marathon?|Running shoes|Flippers|Skates
Which king gives his name to England’s Coast Path in the 2026 visitor guide?|Charles III|Henry VIII|George III
Which of these did Team GB ride to gold on snow in 2026?|Snowboards|Surfboards|Skateboards
Which competition did the UK send LOOK MUM NO COMPUTER to in 2026?|Eurovision|Wimbledon|The Ashes
What type of thing won the 2026 Booker Prize?|A book|A cake|A painting
Which country did the King and Queen visit to celebrate its 250 years of independence?|USA|Mexico|Brazil
Which machine races in F1, the 2026 BAFTA winner for sound?|Car|Motorbike|Boat`,
  // Challenger
  `Which Scottish city hosted the 2026 Commonwealth Games?|Glasgow|Edinburgh|Aberdeen|Dundee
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
Which club did the Premier League’s 2025/26 top scorer play for?|Manchester City|Arsenal|Liverpool|Chelsea
How many gold medals did Team GB win at the 2026 Winter Olympics?|Three|One|Five|Seven
Which city hosted the UK’s 2026 Eurovision performance?|Vienna|Berlin|Lisbon|Athens
How long did Sabastian Sawe take to win the 2026 London Marathon?|Just under two hours|Just under an hour|Over three hours|Exactly 150 minutes
Which 2026 BAFTA winner for sound is named after a motor racing championship?|F1|Hamnet|Boong|I Swear
Which UK country does the King Charles III Coast Path follow?|England|Wales|Scotland|Northern Ireland
What did the USA celebrate during the King’s 2026 state visit year?|250 years of independence|100 years of independence|Its first election|Its first moon landing
Which race did former F1 champion Sebastian Vettel finish in London in April 2026?|Marathon|Grand Prix|Boat Race|100 metres
Which dance show featured Team GB’s Tabitha Stoecker after her 2026 Olympic win?|Strictly Come Dancing|The Masked Singer|Gladiators|The Voice
How many league goals earned the 2025/26 Premier League Golden Boot?|27|21|32|36`,
  // Adult
  `Which arena hosted the 2026 BRIT Awards?|Co-op Live|The O2|AO Arena|Utilita Arena Birmingham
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
Which Thursday Murder Club author backed the National Year of Reading as a 2026 ambassador?|Richard Osman|Anthony Horowitz|Ian Rankin|Val McDermid
Which novel won the 2026 Booker Prize?|The End of Everything|Flesh|Orbital|Prophet Song
Who wrote the 2026 Booker winner?|M. John Harrison|David Szalay|Samantha Harvey|Paul Lynch
Which film won Best Film at the 2026 BAFTAs?|One Battle After Another|Hamnet|Sinners|I Swear
Which actor hosted the 2026 BAFTA Film Awards?|Alan Cumming|David Tennant|Stephen Fry|Graham Norton
Who won the 2026 leading actress BAFTA for Hamnet?|Jessie Buckley|Olivia Colman|Emma Stone|Florence Pugh
Which film won Robert Aramayo the leading actor BAFTA in 2026?|I Swear|Hamnet|F1|Sinners
Where in London were the 2026 BAFTA Film Awards held?|Royal Festival Hall|Royal Albert Hall|London Palladium|Barbican Hall
Which act represented the UK at Eurovision in Vienna in 2026?|LOOK MUM NO COMPUTER|Remember Monday|Olly Alexander|Mae Muller
Which British Overseas Territory followed the USA on the King’s spring 2026 itinerary?|Bermuda|Gibraltar|Cayman Islands|Montserrat
What was Sabastian Sawe’s winning London Marathon time in 2026?|1:59:30|1:59:59|1:58:49|1:59:01
Which country did the 2026 men’s London Marathon winner represent?|Kenya|Ethiopia|Uganda|Tanzania
How many runners went under two hours in the 2026 men’s London Marathon?|Two|One|Three|Four
Which former F1 champion completed the 2026 London Marathon?|Sebastian Vettel|Jenson Button|Damon Hill|Nico Rosberg
Who won Olympic mixed snowboard cross gold with Charlotte Bankes in 2026?|Huw Nightingale|Matt Weston|James Woods|Billy Morgan
How many Premier League Golden Boots had Haaland collected by May 2026?|Three|Two|Four|Five
What length did the 2026 government guide anticipate for the complete England Coast Path?|2,700 miles|1,700 miles|3,700 miles|900 miles
Which director won his first directing BAFTA in 2026?|Paul Thomas Anderson|Steven Spielberg|David Fincher|Sam Mendes
Which film took the 2026 BAFTA for special visual effects?|Avatar: Fire and Ash|F1|Hamnet|I Swear
Which film took the 2026 children’s and family BAFTA?|Boong|Paddington in Peru|Wonka|The Wild Robot
Which film won the 2026 BAFTA for a film in a language other than English?|Sentimental Value|Anatomy of a Fall|The Zone of Interest|Emilia Pérez
Which British sprinter won four golds at the 2026 European Athletics Championships?|Amy Hunt|Dina Asher-Smith|Daryll Neita|Hannah Cockroft
Who received the BAFTA Fellowship at the 2026 film ceremony?|Donna Langley|Kathleen Kennedy|Barbara Broccoli|Emma Thompson`,
 ],
 // Music
 [
  // Junior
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
Which instrument can you shake to make a jingling sound?|Tambourine|Piano|Cello
Which of these can make your singing louder on stage?|Microphone|Torch|Camera
What is a person playing drums called?|Drummer|Guitarist|Singer
Which word means singing without anyone else?|Solo|Duo|Choir
Which instrument has a row of wooden bars you hit with beaters?|Xylophone|Harp|Flute
Which sound is usually the highest in pitch?|Mouse squeak|Thunder|Bass drum
What do we call the words of a song?|Lyrics|Colours|Beats
Which instrument might you hear in a Scottish pipe band?|Bagpipes|Ukulele|Piano
Which of these has a long row of black and white keys?|Keyboard|Maracas|Violin
Which piece of music is often sung before blowing out candles?|Happy Birthday|Jingle Bells|Silent Night`,
  // Challenger
  `Which singer released Shake It Off in 2014?|Taylor Swift|Adele|Dua Lipa|Katy Perry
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
How many musicians play in a quartet?|Four|Three|Five|Six
Which musical symbol at the start of a stave looks like a curled G?|Treble clef|Bass clef|Sharp|Flat
Which singer released the album 1989?|Taylor Swift|Adele|Pink|Dua Lipa
What is the largest instrument of the standard orchestral string section?|Double bass|Viola|Violin|Cello
Which part of a pop song usually repeats with the same words?|Chorus|Verse|Intro|Bridge
Which instrument has a sliding tube to change its pitch?|Trombone|Trumpet|Tuba|French horn
Which group featured John, Paul, George and Ringo?|The Beatles|Queen|Oasis|Coldplay
What does the musical instruction crescendo mean?|Get louder|Get softer|Slow down|Play twice
Which singer recorded the theme song for Skyfall?|Adele|Billie Eilish|Sam Smith|Rihanna
Which musical features the songs of ABBA?|Mamma Mia!|Wicked|Cats|Matilda`,
  // Adult
  `Which duo released Last Christmas in 1984?|Wham!|Pet Shop Boys|Erasure|Tears for Fears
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
Which group released the 1975 single Bohemian Rhapsody?|Queen|Led Zeppelin|Pink Floyd|The Rolling Stones
Which British singer had a hit with Wuthering Heights in 1978?|Kate Bush|Annie Lennox|Bonnie Tyler|Kim Wilde
Who composed the opera The Magic Flute?|Mozart|Beethoven|Verdi|Puccini
Which band featured brothers Liam and Noel Gallagher?|Oasis|Blur|Pulp|Suede
Which album by Michael Jackson features Beat It and Billie Jean?|Thriller|Bad|Off the Wall|Dangerous
What is the highest usual male voice in a standard SATB choir?|Tenor|Bass|Baritone|Basso profundo
Which singer was born Reginald Kenneth Dwight?|Elton John|George Michael|David Bowie|Rod Stewart
How many semitones are in a standard Western octave?|12|8|10|16
Which city hosted Eurovision on behalf of Ukraine in 2023?|Liverpool|London|Glasgow|Manchester
Which group recorded the original version of Go Your Own Way?|Fleetwood Mac|Eagles|Blondie|Heart
Who composed The Four Seasons violin concertos?|Vivaldi|Bach|Handel|Haydn
What instrument did Louis Armstrong famously play alongside singing?|Trumpet|Trombone|Clarinet|Piano
Which singer fronted the band The Police?|Sting|Bono|Seal|Morrissey
Which album by Pink Floyd features a prism on its cover?|The Dark Side of the Moon|The Wall|Animals|Wish You Were Here
Which band released the album Automatic for the People?|R.E.M.|U2|Nirvana|Radiohead
Who performed the original hit version of Walking on Sunshine?|Katrina and the Waves|Bananarama|The Bangles|Blondie
Which composer went profoundly deaf yet completed his Ninth Symphony?|Beethoven|Mozart|Brahms|Schubert
Which guitarist was nicknamed Slowhand?|Eric Clapton|Jimmy Page|Brian May|Jeff Beck
Which singer-songwriter wrote and originally recorded Hallelujah?|Leonard Cohen|Jeff Buckley|Bob Dylan|Paul Simon
Who played drums for Queen?|Roger Taylor|Brian May|John Deacon|Freddie Mercury
Which band had a UK hit with Common People?|Pulp|Blur|Oasis|Supergrass
Which instrument did Ravi Shankar famously play?|Sitar|Tabla|Sarod|Harp
What key has no sharps or flats and is a major key?|C major|G major|D major|F major`,
 ],
 // Sport
 [
  // Junior
  `What body part does a football goalkeeper usually use to catch a shot?|Hands|Knees|Feet
Which sport uses an orange ball and a hoop?|Basketball|Cricket|Golf
Which sport uses a bat, stumps and a ball?|Cricket|Swimming|Boxing
How many wheels does a normal racing bicycle have?|Two|Three|Four
Where do you wear a swimming cap?|Head|Feet|Knees
Which sport uses a small white ball and a club to reach a hole?|Golf|Tennis|Netball
Which animal does a jockey ride?|Horse|Camel|Elephant
Which sport involves gliding across frozen water on blades?|Ice skating|Sailing|Cycling
What colour medal usually goes to the winner at the Olympics?|Gold|Silver|Bronze
Which sport has a goalkeeper and a round ball kicked towards a net?|Football|Rugby|Golf
Which sport uses a board with wheels to do tricks in a park?|Skateboarding|Snowboarding|Surfing
What do you pass to a teammate in a running relay?|Baton|Helmet|Racket
Which of these races is shortest?|100 metres|400 metres|800 metres
Which sport involves jumping into a pool from a high platform?|Diving|Climbing|Skiing
What is the shape of a rugby ball?|Oval|Cube|Flat circle
What do you stand on to ride a wave at the beach?|Surfboard|Sledge|Scooter
Which sport uses padded gloves and a ring?|Boxing|Squash|Archery
Which country’s football team is called the Three Lions?|England|France|Spain
What do you throw at a board with a bullseye in a pub game?|Darts|Hoops|Frisbees
Which sport do you play at Wimbledon with a racket?|Tennis|Hockey|Cricket
What do you wear to protect your head when cycling?|Helmet|Gloves|Goggles
How many balls are on the table at the start of a game of eight-ball pool, including the white?|16|8|4
Which sport involves knocking down ten pins?|Bowling|Shooting|Croquet
What does a football referee blow to signal a foul?|Whistle|Trumpet|Recorder
Which sport uses a bow to shoot arrows?|Archery|Fencing|Judo`,
  // Challenger
  `In football, how many goals make a hat-trick for one player?|Three|Two|Four|Five
In tennis, what does love mean in the score?|Zero|One|15|40
How many rings make up the Olympic symbol?|Five|Four|Six|Seven
In cricket, how many runs for a hit over the boundary without bouncing?|Six|Four|Two|Eight
How many players start on court for each basketball team?|Five|Six|Seven|Eleven
Which sport has a move called a slam dunk?|Basketball|Volleyball|Rugby|Cricket
Which city is home to Everton and Liverpool football clubs?|Liverpool|Manchester|Leeds|Newcastle
What colour card sends a footballer off immediately?|Red|Yellow|Blue|Green
How many legal balls make a standard cricket over?|Six|Four|Five|Eight
Which sport features a pommel horse and parallel bars?|Gymnastics|Athletics|Equestrianism|Diving
Which sport has a race called the Tour de France?|Cycling|Running|Rowing|Skiing
What is the area where boxers compete called?|Ring|Pitch|Lane|Green
In which sport would you try to score a try?|Rugby|Volleyball|Hockey|Table tennis
What is the last race of a standard triathlon?|Running|Swimming|Cycling|Rowing
Which sport uses a puck on a rink?|Ice hockey|Curling|Lacrosse|Polo
Which country hosts the football club Barcelona?|Spain|Portugal|France|Italy
Which Olympic event involves throwing a long spear?|Javelin|Discus|Hammer|Shot put
Which sport uses the terms birdie and eagle to describe scores?|Golf|Tennis|Badminton|Hockey
How many points does a rugby union try earn before conversion?|Five|Three|Four|Seven
What is a score of 40–40 called in standard tennis?|Deuce|Advantage|Match point|Love
Which country did Usain Bolt represent?|Jamaica|USA|Canada|Brazil
In a standard football match, how long is each half before added time?|45 minutes|30 minutes|40 minutes|60 minutes
What colour jersey does the Tour de France overall leader wear?|Yellow|Pink|Red|White
Which country’s rugby team performs the haka and is called the All Blacks?|New Zealand|Australia|South Africa|Wales
Which event combines swimming, cycling and running?|Triathlon|Decathlon|Pentathlon|Biathlon`,
  // Adult
  `How many points is the black ball worth in snooker?|Seven|Six|Five|Eight
Which country won the men’s football World Cup in 1998?|France|Brazil|Italy|Germany
In which sport is the Calcutta Cup contested?|Rugby union|Cricket|Hockey|Polo
Which golf major awards a green jacket?|The Masters|The Open|US Open|PGA Championship
Which is the longest individual running event in a standard outdoor decathlon?|1,500m|800m|5,000m|400m
Which county plays its home cricket at The Oval?|Surrey|Middlesex|Kent|Essex
In which city is the Maracanã stadium?|Rio de Janeiro|São Paulo|Brasília|Salvador
Which tennis player won the calendar Golden Slam in 1988?|Steffi Graf|Martina Navratilova|Chris Evert|Monica Seles
How many players per side begin a rugby league match on the pitch?|13|15|11|14
Which circuit normally stages the British Formula One Grand Prix today?|Silverstone|Brands Hatch|Donington Park|Goodwood
Which nation won the first men’s football World Cup in 1930?|Uruguay|Argentina|Italy|Brazil
In darts, what is the highest checkout ending on a double or bull?|170|180|167|160
Which English city hosted the 2002 Commonwealth Games?|Manchester|Birmingham|Liverpool|Leeds
Which cycling race awards its overall leader the maglia rosa?|Giro d’Italia|Tour de France|Vuelta a España|Paris–Roubaix
Which sport is contested in the Ryder Cup?|Golf|Tennis|Sailing|Cricket
What is the first event in a standard outdoor heptathlon for women?|100m hurdles|High jump|200m|Long jump
Which horse won three Grand Nationals in the 1970s?|Red Rum|Desert Orchid|Arkle|Shergar
What is the official marathon distance in kilometres?|42.195|40.225|41.500|43.125
In which sport are the terms épée, foil and sabre used?|Fencing|Archery|Judo|Shooting
Which football club was managed by Arsène Wenger throughout the unbeaten 2003/04 league season?|Arsenal|Chelsea|Liverpool|Manchester United
Which Australian ground traditionally hosts the Boxing Day Test?|Melbourne Cricket Ground|Sydney Cricket Ground|Gabba|Adelaide Oval
Which city hosted the first modern Olympic Games in 1896?|Athens|Paris|Rome|London
Which snooker player made the famous 1985 final black against Steve Davis?|Dennis Taylor|Alex Higgins|Jimmy White|Cliff Thorburn
In which sport might you perform a Fosbury flop?|High jump|Long jump|Pole vault|Triple jump
Which team did Michael Jordan lead to six NBA titles?|Chicago Bulls|Boston Celtics|LA Lakers|Miami Heat
Which footballer scored a hat-trick in the 1966 World Cup final?|Geoff Hurst|Bobby Charlton|Martin Peters|Roger Hunt
Which country won the first men’s Rugby World Cup in 1987?|New Zealand|Australia|France|England
Which sport includes the Davis Cup?|Tennis|Squash|Golf|Badminton
What is the maximum break in standard snooker without a free ball?|147|155|150|140
How many disciplines make up an Olympic decathlon?|Ten|Seven|Eight|Twelve
Which venue traditionally hosts the final of the World Snooker Championship in Sheffield?|Crucible Theatre|Lyceum Theatre|Winter Garden|City Hall
Who won Britain’s first men’s singles Wimbledon title after Fred Perry?|Andy Murray|Tim Henman|Greg Rusedski|Roger Taylor
Which England football club plays its home games at Selhurst Park?|Crystal Palace|Fulham|Brentford|Millwall
Which team won the inaugural Premier League season in 1992–93?|Manchester United|Blackburn Rovers|Arsenal|Leeds United
Which number is directly opposite 20 on a standard dartboard?|3|1|5|19
Which city hosted the 1992 Summer Olympics?|Barcelona|Seoul|Atlanta|Sydney
Which sport uses a cox, a stroke seat and a bow seat in an eight?|Rowing|Sailing|Canoeing|Water polo
In Formula One, which flag signals the end of a race?|Chequered|Yellow|Blue|Red
How many points is a safety worth in American football?|Two|Three|One|Six
Which sport has field positions called silly point and fine leg?|Cricket|Baseball|Rounders|Hockey`,
 ],
 // Animals and nature
 [
  // Junior
  `Which animal says moo?|Cow|Sheep|Horse
Which animal carries its baby in a pouch and hops?|Kangaroo|Rabbit|Deer
What is a baby dog called?|Puppy|Kitten|Calf
Which animal has a long neck to reach high leaves?|Giraffe|Zebra|Buffalo
Which animal builds a dam using branches?|Beaver|Badger|Hare
Which insect makes honey?|Bee|Ant|Beetle
What does a caterpillar become after the chrysalis stage?|Butterfly|Fish|Spider
Which tree grows acorns?|Oak|Apple|Pine
How many legs does a healthy adult insect have?|Six|Eight|Four
Which of these birds cannot fly?|Ostrich|Eagle|Robin
Which garden animal has spines and curls into a ball?|Hedgehog|Rabbit|Fox
Which plant often has prickly stems and scented flowers?|Rose|Daisy|Buttercup
What is a baby sheep called?|Lamb|Kid|Cub
What do fish use to breathe underwater?|Gills|Ears|Fins
Which creature carries a spiral shell on its back?|Snail|Slug|Worm
Which animal has a mane and is often called king of the jungle?|Lion|Leopard|Cheetah
What do we call a group of fish swimming together?|School|Pack|Herd
Which animal makes a web to catch flies?|Spider|Wasp|Moth
Which part of a bird is covered in feathers and used to fly?|Wing|Beak|Foot
Which bird is known for hooting at night?|Owl|Duck|Hen
What grows from a seed when it gets the right water and warmth?|Plant|Stone|Cloud
Which of these is a frog most likely to lay in a pond?|Eggs|Nuts|Leaves
Where do polar bears live in the wild?|Arctic|Antarctica|Sahara
Which farm animal grows wool for jumpers?|Sheep|Pig|Duck
What do pandas eat most of the time?|Bamboo|Fish|Apples`,
  // Challenger
  `Which mammal can fly by flapping its wings?|Bat|Flying squirrel|Sugar glider|Lemur
What is a group of wolves called?|Pack|Pride|Flock|Shoal
Which is the fastest land animal over short distances?|Cheetah|Leopard|Lion|Greyhound
Which group of animals do dolphins belong to?|Mammal|Fish|Reptile|Amphibian
Which animal is the largest living land mammal?|African savanna elephant|White rhino|Hippopotamus|Giraffe
Which gas do plants release during photosynthesis?|Oxygen|Nitrogen|Hydrogen|Helium
Which is the largest living species of penguin?|Emperor|King|Gentoo|Rockhopper
How many arms does an octopus usually have?|Eight|Six|Ten|Twelve
What do we call an animal that eats plants and meat?|Omnivore|Herbivore|Carnivore|Pollinator
What is the name for a long seasonal journey made by animals?|Migration|Hibernation|Camouflage|Metamorphosis
Which reptile can change colour and move its eyes independently?|Chameleon|Crocodile|Tortoise|Adder
Which of these insects lives in a hive and collects nectar and pollen?|Honeybee|Ladybird|Earthworm|Dragonfly
Which of these animals lays eggs despite being a mammal?|Platypus|Otter|Seal|Whale
Which forest surrounds much of the Amazon River?|Tropical rainforest|Pine plantation|Mangrove only|Boreal forest
What name is given to a young goat?|Kid|Foal|Cub|Calf
Which British tree produces conkers?|Horse chestnut|Sweet chestnut|Beech|Oak
What is the name for the winter sleep of animals such as dormice?|Hibernation|Migration|Pollination|Germination
Which of these is an amphibian?|Newt|Lizard|Snake|Terrapin
Which tall animal uses a long, dark tongue to strip leaves from trees?|Giraffe|Zebra|Tiger|Bison
Which plant traps insects in hinged leaves?|Venus flytrap|Sunflower|Cactus|Fern
Which bird has a large colourful beak and lives in tropical America?|Toucan|Puffin|Pelican|Emu
What do we call an animal hunted by another for food?|Prey|Predator|Scavenger|Producer
Which creature sheds a hard outer shell as it grows?|Crab|Frog|Mouse|Dolphin
Which primate is native to Borneo and Sumatra and has reddish hair?|Orangutan|Gorilla|Chimpanzee|Baboon
What part of a flower develops into a fruit after fertilisation?|Ovary|Petal|Stamen|Sepal`,
  // Adult
  `Which bird has the greatest wingspan among living birds?|Wandering albatross|Andean condor|Golden eagle|Mute swan
Madagascar’s lemurs live off the coast of which continent?|Africa|Asia|Europe|South America
What is the scientific study of fungi called?|Mycology|Entomology|Ornithology|Bryology
Which UK native snake is venomous?|Adder|Grass snake|Smooth snake|Slow worm
How many hearts does an octopus have?|Three|Two|Four|One
Which big cat is the largest native to the Americas?|Jaguar|Puma|Ocelot|Lynx
Which animal has the scientific name Vulpes vulpes?|Red fox|Grey wolf|Badger|European hare
Which tree’s bark supplies commercial cork?|Cork oak|Silver birch|Yew|Ash
Which term describes animals mainly active at dawn and dusk?|Crepuscular|Diurnal|Nocturnal|Arboreal
Which animal’s young are called leverets?|Hare|Rabbit|Badger|Otter
Which bird famously lays eggs in the nests of other species in Britain?|Common cuckoo|Wren|Kingfisher|Blackbird
What type of animal is a dugong?|Marine mammal|Shark|Reptile|Ray
Which is the largest fish alive today?|Whale shark|Basking shark|Great white shark|Giant manta ray
Which island is home to the wild Tasmanian devil population that gave the species its name?|Tasmania|Sumatra|Borneo|Java
Which plant family includes wheat, maize and bamboo?|Grasses|Legumes|Palms|Orchids
What is the name for a group of crows in traditional collective nouns?|Murder|Parliament|Gaggle|Clowder
Which of these marsupials is especially dependent on eucalyptus leaves?|Koala|Wombat|Tasmanian devil|Numbat
What is the largest living species of lizard?|Komodo dragon|Gila monster|Green iguana|Nile monitor
Which ocean is home to the Great Barrier Reef?|Pacific|Indian|Atlantic|Southern
What does an entomologist study?|Insects|Reptiles|Birds|Molluscs
What is the main substance in a rhino’s horn?|Keratin|Ivory|Bone|Chitin
Which plant produces the spice saffron from its stigmas?|Crocus|Orchid|Lily|Iris
Which animal is also known as the sea cow and lives in Florida rivers?|Manatee|Walrus|Sea lion|Narwhal
Which British native mammal is also called a brock?|Badger|Mole|Otter|Stoat
Which marine creature belongs to the class Asteroidea?|Starfish|Jellyfish|Cuttlefish|Seahorse
The axolotl is native to waterways around which city?|Mexico City|Lima|Quito|Bogotá
Which animal features on the WWF logo?|Giant panda|Polar bear|Snow leopard|Koala
Which bird is the fastest animal in a hunting dive?|Peregrine falcon|Kestrel|Red kite|Osprey
What is the name of the process by which a seed starts to grow?|Germination|Pollination|Transpiration|Respiration
Which living land mammal is most closely related to whales among these choices?|Hippopotamus|Elephant|Seal|Horse
Which European animal changes from a brown coat to white ermine in cold winters?|Stoat|Pine marten|Polecat|Mink
Which part of a cinnamon tree is harvested for the spice?|Inner bark|Seeds|Roots|Leaves
Which Australian bird is known for a call resembling human laughter?|Kookaburra|Emu|Cassowary|Cockatiel
What is the name of the waxy waterproof layer covering many leaves?|Cuticle|Stoma|Phloem|Xylem
Which creature has blue blood because it uses copper-rich haemocyanin?|Horseshoe crab|Cod|Sea turtle|Penguin
What is an orca’s taxonomic family?|Oceanic dolphins|True seals|Baleen whales|Porpoises
Which family of insects spreads Dutch elm disease by carrying fungal spores?|Bark beetles|Bumblebees|Butterflies|Dragonflies
Which marine mammal has a long spiralling tusk formed from a tooth?|Narwhal|Beluga|Dugong|Dolphin
Which animal is a capybara?|Rodent|Marsupial|Primate|Reptile
What is the woody central part of a tree trunk that no longer transports water called?|Heartwood|Sapwood|Cambium|Phloem`,
 ],
 // Science and technology
 [
  // Junior
  `What does water become when it freezes?|Ice|Steam|Sand
Which body part helps you smell a flower?|Nose|Knee|Ear
What do you use to type letters on a laptop?|Keyboard|Speaker|Printer
Which object can attract a steel paper clip without touching it?|Magnet|Rubber band|Wooden ruler
Which planet is called the Red Planet?|Mars|Earth|Venus
What do you look through to see faraway stars more clearly?|Telescope|Microscope|Periscope
Which of these is a source of light?|Lit candle|Brick|Shoe
What do you hear after seeing lightning?|Thunder|Rainbows|Sunshine
Which shape is closest to the shape of Earth?|Ball|Cube|Cone
What is the name of Earth’s natural satellite?|Moon|Sun|Mars
Which machine prints words onto paper?|Printer|Router|Camera
What does a thermometer measure?|Temperature|Length|Speed
Which material lets you see through a clean window?|Glass|Wood|Stone
Which of these is usually hardest?|Rock|Sponge|Cotton wool
How many ears do most people have?|Two|Four|Six
Which tool helps you see tiny details on a stamp?|Magnifying glass|Compass|Weighing scales
Which force pulls a dropped ball towards the ground?|Gravity|Light|Sound
What is the main source of energy for solar panels?|Sunlight|Wind|Waves
Which part of your body helps you think?|Brain|Heel|Elbow
Which device can take photographs?|Camera|Kettle|Torch
Which object uses electricity to spin blades and move air?|Fan|Toaster|Clock face
Which of these is a liquid at room temperature?|Milk|Ice cube|Stone
What blocks light to make a shadow?|An object in its path|A sound|A smell
Which vehicle can travel into space?|Rocket|Tractor|Bicycle
Which device is worn over your ears to listen privately?|Headphones|Goggles|Gloves`,
  // Challenger
  `What is the chemical formula for water?|H₂O|CO₂|O₂|NaCl
Which planet is famous for its large visible rings?|Saturn|Mercury|Venus|Mars
What is the boiling point of pure water at sea level in Celsius?|100°C|50°C|80°C|120°C
What does a compass needle align with?|Earth’s magnetic field|The nearest river|Sunlight|Air pressure
Which scientist proposed the theory of evolution by natural selection alongside Alfred Russel Wallace?|Charles Darwin|Isaac Newton|Galileo|Albert Einstein
Which organ helps your body exchange oxygen and carbon dioxide?|Lung|Kidney|Stomach|Bladder
Which of these carries sound fastest at room temperature?|Steel|Air|Water|A vacuum
What does USB stand for?|Universal Serial Bus|United Signal Box|User System Board|Universal Sound Button
What is the centre of an atom called?|Nucleus|Electron|Cell wall|Orbit
Which gas do humans need for aerobic respiration?|Oxygen|Helium|Neon|Argon
What kind of energy is stored in a stretched elastic band?|Elastic potential|Sound|Light|Nuclear
What is the closest star to Earth after the Sun?|Proxima Centauri|Sirius|Polaris|Vega
Which device sends a computer’s picture onto a large wall?|Projector|Scanner|Router|Microphone
Which unit measures electric current?|Ampere|Volt|Watt|Ohm
How long does the Earth take to orbit the Sun once?|About a year|A day|A week|A month
What is the process called when water vapour turns into liquid drops?|Condensation|Evaporation|Freezing|Melting
Which computer component is often called the brain of the computer?|CPU|Mouse|Monitor|Keyboard
What do we call molten rock below Earth’s surface?|Magma|Lava|Granite|Quartz
Which vitamin can skin produce when exposed to sunlight?|Vitamin D|Vitamin C|Vitamin B12|Vitamin K
Which element is represented by Fe?|Iron|Fluorine|Francium|Lead
Which number system uses only 0 and 1?|Binary|Decimal|Hexadecimal|Roman numerals
What is a light-year a measure of?|Distance|Time|Temperature|Brightness
What name is given to the path a planet follows around a star?|Orbit|Axis|Equator|Diameter
Which instrument records earthquake vibrations?|Seismograph|Barometer|Anemometer|Hydrometer
Which organ covers the outside of the human body?|Skin|Liver|Brain|Heart`,
  // Adult
  `Which element has atomic number one?|Hydrogen|Helium|Carbon|Lithium
Who won Nobel Prizes in physics in 1903 and chemistry in 1911?|Marie Curie|Rosalind Franklin|Dorothy Hodgkin|Ada Lovelace
Which unit measures electrical resistance?|Ohm|Volt|Ampere|Tesla
Who invented the World Wide Web at CERN?|Tim Berners-Lee|Alan Turing|Bill Gates|Steve Wozniak
Which planet has the shortest day in the solar system?|Jupiter|Mercury|Neptune|Mars
What does HTML stand for?|HyperText Markup Language|High Transfer Machine Logic|Home Tool Management Layer|Hyperlink Text Machine List
Which organ produces insulin in the human body?|Pancreas|Liver|Spleen|Kidney
Which element has the symbol Ag?|Silver|Gold|Argon|Aluminium
What is the SI unit of force?|Newton|Joule|Pascal|Watt
Which moon of Saturn has a dense nitrogen-rich atmosphere?|Titan|Europa|Io|Triton
Which physicist formulated the exclusion principle named after him?|Wolfgang Pauli|Max Planck|Niels Bohr|Erwin Schrödinger
What is the main gas in the atmosphere of Mars?|Carbon dioxide|Nitrogen|Hydrogen|Methane
Which element makes diamonds and graphite?|Carbon|Silicon|Calcium|Sulphur
Which English mathematician wrote notes on Babbage’s Analytical Engine in 1843?|Ada Lovelace|Mary Anning|Grace Hopper|Katherine Johnson
How many bones are usually counted in an adult human skeleton?|206|186|226|246
What is the SI unit of frequency?|Hertz|Decibel|Watt|Lux
Which acid gives vinegar its characteristic tang?|Acetic acid|Citric acid|Lactic acid|Sulphuric acid
Which part of a cell contains most of its genetic material in humans?|Nucleus|Ribosome|Cell membrane|Cytoplasm
What does the G in GPS stand for?|Global|Geographic|Ground|Guidance
Which astronomer’s laws describe elliptical planetary orbits?|Johannes Kepler|Edwin Hubble|Tycho Brahe|Carl Sagan
What is the name of the boundary around a black hole beyond which light cannot escape?|Event horizon|Red giant|Asteroid belt|Solar flare
Which programming language shares its name with a type of snake?|Python|Java|Ruby|Rust
Which British scientist discovered penicillin in 1928?|Alexander Fleming|Joseph Lister|Edward Jenner|Francis Crick
Which metal is the principal component of brass alongside zinc?|Copper|Iron|Aluminium|Lead
Which SI unit measures pressure?|Pascal|Kelvin|Tesla|Weber
Which layer lies between Earth’s crust and core?|Mantle|Troposphere|Ionosphere|Ozone layer
What do we call the change of a solid directly into a gas?|Sublimation|Condensation|Deposition|Evaporation
Who was the first woman in space?|Valentina Tereshkova|Sally Ride|Helen Sharman|Mae Jemison
What is the name of the nearest major spiral galaxy to the Milky Way?|Andromeda|Whirlpool|Sombrero|Pinwheel
What is the most abundant element in the universe by mass?|Hydrogen|Oxygen|Carbon|Iron
Which scientist’s name is associated with a famous thought experiment involving a cat?|Erwin Schrödinger|Michael Faraday|James Clerk Maxwell|Richard Feynman
Which part of the ear contains the organ of Corti used in hearing?|Cochlea|Eardrum|Pinna|Ear canal
Which letter represents the speed of light in a vacuum in Einstein’s mass-energy equation?|c|m|E|g
In computing, what does RAM stand for?|Random Access Memory|Remote Application Manager|Rapid Audio Module|Read All Memory
Which planet was discovered by William Herschel in 1781?|Uranus|Neptune|Venus|Mars
What is the chemical symbol for potassium?|K|P|Po|Pt
Which particle carries a negative electric charge?|Electron|Proton|Neutron|Photon
Which palaeontologist is famous for marine reptile discoveries at Lyme Regis?|Mary Anning|Jane Goodall|Rachel Carson|Mary Leakey
Which component converts sunlight directly into electricity?|Photovoltaic cell|Thermocouple|Transformer|Dynamo
Which temperature scale starts at absolute zero and is used for the SI base unit of temperature?|Kelvin|Celsius|Fahrenheit|Réaumur`,
 ],
 // Weird and wonderful
 [
  // Junior
  `I have hands and a face but no arms. What am I?|Clock|Sock|Book
I get wetter as I dry you. What am I?|Towel|Pencil|Spoon
Which month has at least 28 days?|Every month|Only February|Only December
What has teeth but cannot chew your food?|Comb|Rabbit|Horse
Which weighs more, a kilogram of feathers or a kilogram of bricks?|They weigh the same|Bricks|Feathers
I have pages and a spine but no bones. What am I?|Book|Chair|Umbrella
You have five biscuits and eat two. How many are left on the plate if they all started there?|Three|Two|Seven
Which striped big cat also has stripe markings on its skin?|Tiger|Lion|Cheetah
What can you catch from someone but cannot throw like a ball?|A cold|A tennis ball|A beanbag
Which word do you get by reading DOG backwards?|GOD|GOOD|DIG
What goes up on your birthday and never comes down?|Your age|A balloon|A lift
Which of these has a neck but no head?|Bottle|Giraffe|Duck
I have a tail and can fly on a string. What am I?|Kite|Train|Boat
What can fill a room when you turn on a lamp?|Light|Snow|Mud
Which fruit has tiny seed-like dots on the outside of its red flesh?|Strawberry|Banana|Orange
What number looks like a circle with nothing in the middle?|Zero|Seven|Three
I can travel around the world stuck to the corner of an envelope. What am I?|Stamp|Shoe|Brush
What has four legs and a flat top but never walks?|Table|Horse|Cat
Which of these can you pop by blowing it up too much?|Balloon|Book|Sock
What has a thumb and four fingers but no bones?|Glove|Shoe|Scarf
A farmer has two hens and one cow. How many animal legs is that?|Eight|Six|Ten
What is the first letter of the word last?|L|T|A
Which word sounds the same as the number eight?|Ate|Hat|Eat
I have a ring but no finger and you answer me. What am I?|Telephone|Tree|Door mat
Which of these is a real animal name?|Seahorse|Sea bicycle|Sea teapot`,
  // Challenger
  `If you overtake the runner in second place, which place are you in?|Second|First|Third|Fourth
Which letter appears once in a minute, twice in a moment and never in a thousand years?|M|T|E|N
Which of these words reads the same forwards and backwards?|Kayak|Canoe|Boat|Raft
How many times does the digit 1 appear in the numbers 1 to 12?|Five|Three|Four|Six
Which fruit is a berry in botanical terms?|Banana|Strawberry|Raspberry|Blackberry
What is unusual about a wombat’s droppings?|Cube-shaped|Bright blue|Perfect rings|Shaped like stars
A rooster stands on a roof. Which way will its egg roll?|Roosters do not lay eggs|Left|Right|Straight down
Which of these is a real type of shark?|Goblin shark|Wizard shark|Elf shark|Troll shark
What can go up a chimney down but not down a chimney up?|Umbrella|Brick|Key|Bottle
Which body part does a butterfly use to taste a leaf when it lands?|Feet|Wings|Eyes|Antennae only
You have one match and a candle, a lamp and a fire to light. What do you light first?|Match|Lamp|Fire|Candle
Which two letters start and end the word unusual?|U and L|U and S|N and L|U and A
If yesterday was Monday, what day is the day after tomorrow?|Thursday|Wednesday|Friday|Saturday
How many sides do three separate hexagons have altogether?|18|12|15|21
What is the next number in the pattern 1, 1, 2, 3, 5, 8?|13|10|11|16
What do you call a baby puffin?|Puffling|Pufflet|Pup|Fry
Which word can be made by rearranging LISTEN?|SILENT|TINSELLED|LITTLE|LENTIL
What has cities, roads and rivers but no actual buildings, cars or water?|Map|Desert|Ocean|Mountain
You take two apples from a bowl of five. How many are in your hands?|Two|Three|Five|Seven
Which of these is a real musical instrument played without touching it?|Theremin|Harp|Oboe|Bassoon
How many corners does a cube have?|Eight|Six|Ten|Twelve
Which animal can sleep hanging upside down in a cave?|Bat|Giraffe|Horse|Seal
Which letter appears three times in the word reindeer?|E|R|I|N
What unusual colour is a polar bear’s skin under its fur?|Black|Pink|White|Blue
Which word is spelt incorrectly in every correctly printed dictionary?|Incorrectly|Dictionary|Wrong|Spelt`,
  // Adult
  `Which letter is absent from the English names of all 50 US states?|Q|X|Z|J
What is the dot above a lowercase i or j called?|Tittle|Tilde|Serif|Caret
What is the plastic or metal tip of a shoelace called?|Aglet|Ferrule|Toggle|Grommet
Which country has a unicorn as its national animal?|Scotland|Wales|Ireland|England
What is the only number whose English name has its letters in alphabetical order among these?|Forty|Twenty|Sixty|Ninety
Which animal has rectangular pupils in its eyes?|Goat|Cat|Wolf|Hawk
Which planet takes longer to rotate once on its axis than to orbit the Sun?|Venus|Mars|Earth|Jupiter
How many squares of all sizes are on a standard 8 by 8 chessboard?|204|64|128|256
How many times does a normal analogue clock’s minute hand pass its hour hand in 12 hours?|11|12|13|10
What is the smaller angle between the hands of a clock at 3:30?|75 degrees|90 degrees|60 degrees|105 degrees
Which is the only mammal among these whose scales are made of keratin and cover most of its body?|Pangolin|Hedgehog|Porcupine|Mole
How many different pairs can shake hands once each at a party of six?|15|12|18|30
What is a group of flamingos traditionally called?|Flamboyance|Murder|Parliament|Sleuth
What is the national flag of Nepal unusual for among sovereign states?|It is not a quadrilateral|It is circular|It has no red|It is entirely white
Which punctuation mark combines a question mark and exclamation mark in one symbol?|Interrobang|Pilcrow|Asterisk|Ampersand
What is an earworm in everyday musical language?|A tune stuck in your head|A broken guitar string|A tuning device|An extra beat
Which seven-letter word reads the same in both directions?|Racecar|Bicycle|Reverse|Vehicle
A bat and ball cost £1.10 together. The bat costs £1 more than the ball. What does the ball cost?|5p|10p|15p|1p
What comes next if the sequence O T T F F S S is the first letters of counting numbers?|E|N|T|F
What is strange about the English word queue when its last four letters are removed?|Its pronunciation stays the same|It becomes a number|It becomes silent|It gains a syllable
How many one-eyed jacks are traditionally found in an English-pattern pack of cards?|Two|One|Three|Four
Which animal produces a reddish skin secretion sometimes nicknamed blood sweat?|Hippopotamus|Kangaroo|Koala|Manatee
What is the name for a word formed by imitating a sound, such as buzz?|Onomatopoeia|Oxymoron|Alliteration|Hyperbole
Which country has more ancient pyramids than Egypt, including those at Meroë?|Sudan|Greece|Turkey|Morocco
What does a bibliophile love collecting or reading?|Books|Coins|Stamps|Maps only
Which is the only even number among these whose English name has the same number of letters as its value?|Four|Two|Six|Eight
How many months in a leap year have exactly 30 days?|Four|Five|Six|Seven
What is the metal frame around a pencil’s eraser called?|Ferrule|Sprocket|Pulley|Rivet
Which phrase is an anagram of THE EYES?|They see|See this|Yes here|Eye test
Which island nation has an animal called a kiwi and a dollar nicknamed the kiwi?|New Zealand|Australia|Fiji|Samoa
If you write all numbers from 1 to 100, how many times do you write the digit 9?|20|19|10|21
What is a contronym such as dust, which can mean to add or remove powder?|A word with opposite meanings|A silent letter|A repeated rhyme|An invented name
Which word is an anagram of DORMITORY when spaces are ignored?|Dirty room|Room tidy|Tidy rooms|Door trim
Which number completes this sequence of square numbers, 1, 4, 9, 16, 25, …?|36|30|32|49
Which is the largest desert on Earth if polar deserts count?|Antarctic desert|Sahara|Gobi|Arabian desert
What is the smallest positive number divisible by every whole number from 1 to 6?|60|30|120|36
What is a baby echidna informally called?|Puggle|Kit|Joey|Cub
Which three-dimensional solid has 12 regular pentagonal faces?|Regular dodecahedron|Regular icosahedron|Cube|Tetrahedron
On a standard die, which number is opposite 2?|5|4|6|3
What is unusual about the word bookkeeper?|Three consecutive double letters|No vowels|It reads the same backwards|Every letter is different`,
 ],
];

// Preserve existing question IDs so saved board games retain their history.
const questions=packs.map((groups,c)=>groups.flatMap((block,age)=>
 block.split('\n').map((row,i)=>{
  const [prompt,...answers]=row.split('|');
  const [clue,question]=prompt.split('~');
  const original=c<6 && i<[15,15,18][age];
  const id=original?c+'-'+(age*15+i):[c,age,i].join('-');
  return {id,age,picture:question?clue:'',title:question||clue,answers};
 })
));
if(typeof module!=='undefined')module.exports=questions;
