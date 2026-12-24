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
Which date is Christmas Day in December?|25th|24th|31st
What would you use to cut paper into shapes?|Scissors|Sticky tape|Ribbon
What would you use to stick a gift tag onto a box?|Sticky tape|Ribbon|A pen
What would you use to tie a silky bow?|Ribbon|A pen|A stamp
What would you use to write a name in ink?|A pen|A stamp|Scissors
What would you use to pay postage on a card?|A stamp|Scissors|Sticky tape
Which festive treat has biscuit arms and legs?|Gingerbread person|Mince pie|Hot chocolate
Which festive treat has a little pastry case full of sweet fruit?|Mince pie|Hot chocolate|Christmas pudding
Which festive treat is a warm drink made with cocoa?|Hot chocolate|Christmas pudding|Chocolate coins
Which festive treat is often shaped like an upside-down bowl?|Christmas pudding|Chocolate coins|Gingerbread person
Which festive treat come in shiny foil wrappers like money?|Chocolate coins|Gingerbread person|Mince pie
Which word rhymes with glow?|Snow|Tree|Bell
Which word rhymes with bee?|Tree|Bell|Star
Which word rhymes with shell?|Bell|Star|Light
Which word rhymes with car?|Star|Light|Snow
Which word rhymes with night?|Light|Snow|Tree
Which festive figure would wear a red suit and deliver presents?|Santa|A carol singer|A reindeer
Which festive figure would bring a song to your doorstep?|A carol singer|A reindeer|A snowman
Which festive figure would leave hoofprints on the roof?|A reindeer|A snowman|An elf
Which festive figure would melt beside a radiator?|A snowman|An elf|Santa
Which festive figure would help make toys at the North Pole?|An elf|Santa|A carol singer
Which item or pair keeps your thumbs separate but your fingers together?|Mittens|Scarf|Skates
Which item or pair wraps around your neck?|Scarf|Skates|Ear muffs
Which item or pair has blades for gliding across ice?|Skates|Ear muffs|Boots
Which item or pair covers just your ears?|Ear muffs|Boots|Mittens
Which item or pair keeps your feet dry in the snow?|Boots|Mittens|Scarf`,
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
What do we call the festive play about the birth of Jesus?|Nativity|Pantomime|Ballet|Opera
Unscramble the letters to find a festive word — GLE AN?|Angel|Tinsel|Carol|Santa
Unscramble the letters to find a festive word — LISTEN?|Tinsel|Carol|Santa|Star
Unscramble the letters to find a festive word — CORAL?|Carol|Santa|Star|Angel
Unscramble the letters to find a festive word — ANT AS?|Santa|Star|Angel|Tinsel
Unscramble the letters to find a festive word — RATS?|Star|Angel|Tinsel|Carol
In a traditional Nativity scene, which object is used as a baby's bed?|Manger|Shepherds|Star|Mary
In a traditional Nativity scene, which visitors look after flocks?|Shepherds|Star|Mary|Gabriel
In a traditional Nativity scene, which light guides the wise men?|Star|Mary|Gabriel|Manger
In a traditional Nativity scene, which person is the mother of Jesus?|Mary|Gabriel|Manger|Shepherds
In a traditional Nativity scene, which angel brings Mary news?|Gabriel|Manger|Shepherds|Star
Which pantomime character loses a glass slipper?|Cinderella|Aladdin|Jack|Dick Whittington
Which pantomime character finds a magic lamp?|Aladdin|Jack|Dick Whittington|Sleeping Beauty
Which pantomime character climbs a giant beanstalk?|Jack|Dick Whittington|Sleeping Beauty|Cinderella
Which pantomime character travels to London with a cat?|Dick Whittington|Sleeping Beauty|Cinderella|Aladdin
Which pantomime character pricks a finger on a spindle?|Sleeping Beauty|Cinderella|Aladdin|Jack
How many feet make one yard of Christmas ribbon?|Three|Twelve|Six|Twenty-four
How many days are there from 25 December to 5 January inclusive?|Twelve|Six|Twenty-four|Nine
How many days pass from Christmas Day to New Year's Eve?|Six|Twenty-four|Nine|Three
How many hours are in Christmas Day in the UK?|Twenty-four|Nine|Three|Twelve
How many reindeer pull the sleigh if Rudolph joins the original team?|Nine|Three|Twelve|Six
Which Christmas ingredient is grated from a hard seed?|Nutmeg|Cranberry|Chestnut|Sage
Which Christmas ingredient is a tart red berry used for sauce?|Cranberry|Chestnut|Sage|Raisin
Which Christmas ingredient is a nut famously roasted on an open fire?|Chestnut|Sage|Raisin|Nutmeg
Which Christmas ingredient is a green herb often paired with onion in stuffing?|Sage|Raisin|Nutmeg|Cranberry
Which Christmas ingredient is a dried grape?|Raisin|Nutmeg|Cranberry|Chestnut`,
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
What does the X in Xmas represent originally?|Greek letter chi|Roman ten|A cross on a map|A kiss
Who wrote A Child’s Christmas in Wales?|Dylan Thomas|Dr Seuss|C. S. Lewis|Hans Christian Andersen
Who wrote How the Grinch Stole Christmas!?|Dr Seuss|C. S. Lewis|Hans Christian Andersen|Louisa May Alcott
Who wrote The Lion, the Witch and the Wardrobe?|C. S. Lewis|Hans Christian Andersen|Louisa May Alcott|Dylan Thomas
Who wrote The Little Match Girl?|Hans Christian Andersen|Louisa May Alcott|Dylan Thomas|Dr Seuss
Who wrote Little Women, which opens at Christmas?|Louisa May Alcott|Dylan Thomas|Dr Seuss|C. S. Lewis
Which country is associated with pandoro from Verona?|Italy|Austria|France|Spain
Which country is associated with Vanillekipferl baked in Vienna?|Austria|France|Spain|Sweden
Which country is associated with the Provençal thirteen desserts?|France|Spain|Sweden|Italy
Which country is associated with the Christmas lottery called El Gordo?|Spain|Sweden|Italy|Austria
Which country is associated with the Gävle Goat?|Sweden|Italy|Austria|France
In A Christmas Carol, who was Scrooge’s generous former employer?|Fezziwig|Belle|Tiny Tim|Fan
In A Christmas Carol, who ended her engagement to Scrooge?|Belle|Tiny Tim|Fan|Bob Cratchit
In A Christmas Carol, who walks with a crutch?|Tiny Tim|Fan|Bob Cratchit|Fezziwig
In A Christmas Carol, who is Scrooge’s sister?|Fan|Bob Cratchit|Fezziwig|Belle
In A Christmas Carol, who asks for Christmas Day off work as a clerk?|Bob Cratchit|Fezziwig|Belle|Tiny Tim
Which December date is St Lucia’s Day in Sweden?|13 December|24 December|31 December|28 December
Which December date is Heiligabend in Germany?|24 December|31 December|28 December|26 December
Which December date is Hogmanay in Scotland?|31 December|28 December|26 December|13 December
Which December date is the Feast of the Holy Innocents?|28 December|26 December|13 December|24 December
Which December date is St Stephen’s Day in Ireland?|26 December|13 December|24 December|31 December
Which composer wrote A Ceremony of Carols?|Benjamin Britten|J. S. Bach|Irving Berlin|John Rutter
Which composer wrote the Christmas Oratorio, BWV 248?|J. S. Bach|Irving Berlin|John Rutter|Leroy Anderson
Which composer wrote White Christmas?|Irving Berlin|John Rutter|Leroy Anderson|Benjamin Britten
Which composer wrote the music for the carol Star Carol?|John Rutter|Leroy Anderson|Benjamin Britten|J. S. Bach
Which composer wrote the orchestral piece Sleigh Ride?|Leroy Anderson|Benjamin Britten|J. S. Bach|Irving Berlin
Which alcoholic drink is the fortified wine from Portugal often paired with Stilton?|Port|Sherry|Rum|Gin
Which alcoholic drink is the fortified wine from Jerez used in trifle?|Sherry|Rum|Gin|Advocaat
Which alcoholic drink is the sugar-cane spirit in a traditional hot buttered drink?|Rum|Gin|Advocaat|Port
Which alcoholic drink is the spirit flavoured with sloes for a winter liqueur?|Gin|Advocaat|Port|Sherry
Which alcoholic drink is the egg-based liqueur in a Snowball?|Advocaat|Port|Sherry|Rum
What is the English meaning of Weihnachtsbaum in German?|Christmas tree|Snow|Gift|Star
What is the English meaning of neige in French?|Snow|Gift|Star|Candle
What is the English meaning of regalo in Spanish?|Gift|Star|Candle|Christmas tree
What is the English meaning of stella in Italian?|Star|Candle|Christmas tree|Snow
What is the English meaning of vela in Portuguese?|Candle|Christmas tree|Snow|Gift
Which London landmark receives a Norwegian spruce each Christmas?|Trafalgar Square|Somerset House|Royal Albert Hall|Hyde Park
Which London landmark has an ice rink in its Strand courtyard?|Somerset House|Royal Albert Hall|Hyde Park|Covent Garden Market
Which London landmark hosts Carols at the Hall in Kensington?|Royal Albert Hall|Hyde Park|Covent Garden Market|Trafalgar Square
Which London landmark hosts Winter Wonderland near Marble Arch?|Hyde Park|Covent Garden Market|Trafalgar Square|Somerset House
Which London landmark features a Christmas tree beside its famous piazza and market halls?|Covent Garden Market|Trafalgar Square|Somerset House|Royal Albert Hall`,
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
Which superhero carries a shield with a star?|Captain America|Batman|Spider-Man
Which film features Kristoff and Sven?|Frozen|The Jungle Book|Toy Story
Which film features Baloo and Bagheera?|The Jungle Book|Toy Story|Cars
Which film features a cowgirl called Jessie?|Toy Story|Cars|Up
Which film features Lightning McQueen?|Cars|Up|Frozen
Which film features a talking dog named Dug?|Up|Frozen|The Jungle Book
Which animal is Peppa?|Pig|Mouse|Cat
Which animal is Jerry in Tom and Jerry?|Mouse|Cat|Rabbit
Which animal is Puss in Boots?|Cat|Rabbit|Duck
Which animal is Peter in the Beatrix Potter films?|Rabbit|Duck|Pig
Which animal is Donald in Disney cartoons?|Duck|Pig|Mouse
What colour is Nemo’s body between his white stripes?|Orange|Purple|Blue
What colour is Barney the dinosaur?|Purple|Blue|Red
What colour is Sonic the Hedgehog?|Blue|Red|Green
What colour is Elmo’s fur?|Red|Green|Orange
What colour is Kermit?|Green|Orange|Purple
What is Sam’s job in Pontypandy?|Firefighter|Builder|Postman
What job does Bob do with Scoop, Muck and Dizzy?|Builder|Postman|Chef
Which job does Pat with his black and white cat do?|Postman|Chef|Detective
Which job does Remy in the restaurant kitchen do?|Chef|Detective|Firefighter
Which job does Sherlock Holmes do?|Detective|Firefighter|Builder
Which film takes us to the Great Barrier Reef?|Finding Nemo|The Lion King|Monsters, Inc.
Which film takes us to Pride Rock?|The Lion King|Monsters, Inc.|The Little Mermaid
Which film takes us to Monstropolis?|Monsters, Inc.|The Little Mermaid|Wreck-It Ralph
Which film takes us to Atlantica?|The Little Mermaid|Wreck-It Ralph|Finding Nemo
Which film takes us to an arcade game called Sugar Rush?|Wreck-It Ralph|Finding Nemo|The Lion King`,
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
Which TV show awards a glitterball trophy to its winning couple?|Strictly Come Dancing|The Voice|Bake Off|Gladiators
Which TV show features a badge shaped like a ship?|Blue Peter|The Great British Bake Off|Gladiators|Doctor Who
Which TV show features a tent and a technical challenge?|The Great British Bake Off|Gladiators|Doctor Who|The Masked Singer
Which TV show features an obstacle course called the Eliminator?|Gladiators|Doctor Who|The Masked Singer|Blue Peter
Which TV show features a sonic screwdriver?|Doctor Who|The Masked Singer|Blue Peter|The Great British Bake Off
Which TV show features celebrities singing in elaborate disguises?|The Masked Singer|Blue Peter|The Great British Bake Off|Gladiators
Who plays Harry Potter in the original film series?|Daniel Radcliffe|Emma Watson|Rupert Grint|Tom Felton
Who plays Hermione Granger?|Emma Watson|Rupert Grint|Tom Felton|Robbie Coltrane
Who plays Ron Weasley?|Rupert Grint|Tom Felton|Robbie Coltrane|Daniel Radcliffe
Who plays Draco Malfoy?|Tom Felton|Robbie Coltrane|Daniel Radcliffe|Emma Watson
Who plays Hagrid?|Robbie Coltrane|Daniel Radcliffe|Emma Watson|Rupert Grint
Which Pixar film centres on the emotions in Riley’s head?|Inside Out|Coco|Soul|Turning Red
Which Pixar film centres on a boy called Miguel visiting the Land of the Dead?|Coco|Soul|Turning Red|WALL-E
Which Pixar film centres on a jazz teacher named Joe?|Soul|Turning Red|WALL-E|Inside Out
Which Pixar film centres on a girl who becomes a giant red panda?|Turning Red|WALL-E|Inside Out|Coco
Which Pixar film centres on a lonely rubbish-compacting robot?|WALL-E|Inside Out|Coco|Soul
Which fictional place is home to Batman?|Gotham City|Bikini Bottom|Springfield|Wakanda
Which fictional place is home to SpongeBob?|Bikini Bottom|Springfield|Wakanda|Middle-earth
Which fictional place is home to the Simpsons?|Springfield|Wakanda|Middle-earth|Gotham City
Which fictional place is home to the Black Panther’s royal family?|Wakanda|Middle-earth|Gotham City|Bikini Bottom
Which fictional place is home to the Shire?|Middle-earth|Gotham City|Bikini Bottom|Springfield
Which film series features the Millennium Falcon?|Star Wars|Pirates of the Caribbean|Jurassic Park|Back to the Future
Which film series features the Black Pearl?|Pirates of the Caribbean|Jurassic Park|Back to the Future|Shrek
Which film series features Isla Nublar?|Jurassic Park|Back to the Future|Shrek|Star Wars
Which film series features a time-travelling DeLorean?|Back to the Future|Shrek|Star Wars|Pirates of the Caribbean
Which film series features the kingdom of Far Far Away?|Shrek|Star Wars|Pirates of the Caribbean|Jurassic Park`,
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
What is the name of the coffee shop in Friends?|Central Perk|Monk’s Café|Café Nervosa|Luke’s Diner
Who directed Barbie (2023)?|Greta Gerwig|Christopher Nolan|Ridley Scott|Jane Campion
Who directed Oppenheimer?|Christopher Nolan|Ridley Scott|Jane Campion|Bong Joon Ho
Who directed Gladiator (2000)?|Ridley Scott|Jane Campion|Bong Joon Ho|Greta Gerwig
Who directed The Piano?|Jane Campion|Bong Joon Ho|Greta Gerwig|Christopher Nolan
Who directed Parasite?|Bong Joon Ho|Greta Gerwig|Christopher Nolan|Ridley Scott
Which sitcom features Baldrick’s cunning plans?|Blackadder|Father Ted|Spaced|The IT Crowd
Which sitcom features Craggy Island?|Father Ted|Spaced|The IT Crowd|Derry Girls
Which sitcom features flatmates Tim and Daisy?|Spaced|The IT Crowd|Derry Girls|Blackadder
Which sitcom features Reynholm Industries?|The IT Crowd|Derry Girls|Blackadder|Father Ted
Which sitcom features school principal Sister Michael?|Derry Girls|Blackadder|Father Ted|Spaced
Which actor played M in GoldenEye?|Judi Dench|Olivia Colman|Helen Mirren|Emma Thompson
Which actor played Queen Anne in The Favourite?|Olivia Colman|Helen Mirren|Emma Thompson|Maggie Smith
Which actor played Elizabeth II in The Queen?|Helen Mirren|Emma Thompson|Maggie Smith|Judi Dench
Which actor played Elinor in Sense and Sensibility (1995)?|Emma Thompson|Maggie Smith|Judi Dench|Olivia Colman
Which actor played the Dowager Countess in Downton Abbey?|Maggie Smith|Judi Dench|Olivia Colman|Helen Mirren
Which city is the setting for The Wire?|Baltimore|Albuquerque|Chicago|Boston
Which city is the setting for Breaking Bad?|Albuquerque|Chicago|Boston|Miami
Which city is the setting for The Bear?|Chicago|Boston|Miami|Baltimore
Which city is the setting for Cheers?|Boston|Miami|Baltimore|Albuquerque
Which city is the setting for Dexter’s original forensic work?|Miami|Baltimore|Albuquerque|Chicago
Who composed the score for The Good, the Bad and the Ugly?|Ennio Morricone|Hans Zimmer|John Williams|Howard Shore
Who composed the score for Interstellar?|Hans Zimmer|John Williams|Howard Shore|Vangelis
Who composed the score for Raiders of the Lost Ark?|John Williams|Howard Shore|Vangelis|Ennio Morricone
Who composed the score for Peter Jackson’s Lord of the Rings trilogy?|Howard Shore|Vangelis|Ennio Morricone|Hans Zimmer
Who composed the score for Chariots of Fire?|Vangelis|Ennio Morricone|Hans Zimmer|John Williams
Which film features a character named Rick Blaine?|Casablanca|Alien|The Godfather|The Matrix
Which film features a character named Ellen Ripley?|Alien|The Godfather|The Matrix|Psycho
Which film features a character named Tom Hagen?|The Godfather|The Matrix|Psycho|Casablanca
Which film features a character named Morpheus?|The Matrix|Psycho|Casablanca|Alien
Which film features a character named Norman Bates?|Psycho|Casablanca|Alien|The Godfather
Which UK broadcaster first showed Gogglebox?|Channel 4|ITV|BBC One|BBC Two
Which UK broadcaster first showed Coronation Street?|ITV|BBC One|BBC Two|Channel 5
Which UK broadcaster first showed EastEnders?|BBC One|BBC Two|Channel 5|Channel 4
Which UK broadcaster first showed The Office in 2001?|BBC Two|Channel 5|Channel 4|ITV
Which UK broadcaster first showed the 2011 UK revival of Big Brother?|Channel 5|Channel 4|ITV|BBC One
Which director made Rear Window?|Alfred Hitchcock|David Lean|Stanley Kubrick|Sofia Coppola
Which director made Lawrence of Arabia?|David Lean|Stanley Kubrick|Sofia Coppola|Martin Scorsese
Which director made Barry Lyndon?|Stanley Kubrick|Sofia Coppola|Martin Scorsese|Alfred Hitchcock
Which director made Lost in Translation?|Sofia Coppola|Martin Scorsese|Alfred Hitchcock|David Lean
Which director made Goodfellas?|Martin Scorsese|Alfred Hitchcock|David Lean|Stanley Kubrick`,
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
Which room in a house usually has a hob?|Kitchen|Bedroom|Bathroom
What is a young cat called in English?|Kitten|Duckling|Calf
What is a young duck called in English?|Duckling|Calf|Piglet
What is a young cow called in English?|Calf|Piglet|Cub
What is a young pig called in English?|Piglet|Cub|Kitten
What is a young bear called in English?|Cub|Kitten|Duckling
What shape is a round coin seen from above?|Circle|Rectangle|Triangle
What shape is a standard sheet of A4?|Rectangle|Triangle|Hexagon
What shape is a three-sided road sign?|Triangle|Hexagon|Oval
What shape is a regular six-sided tile?|Hexagon|Oval|Circle
What shape is the outline of an egg?|Oval|Circle|Rectangle
How many minutes make an hour?|60|24|12
How many hours make a day?|24|12|7
How many eggs make a dozen?|12|7|10
How many days make a week?|7|10|60
How many years make a decade?|10|60|24
Where would you usually borrow a book for free?|Library|Post office|Hospital
Where would you usually send a parcel abroad?|Post office|Hospital|Airport
Where would you usually have a broken arm put in plaster?|Hospital|Airport|Museum
Where would you usually board a passenger plane?|Airport|Museum|Library
Where would you usually visit a dinosaur fossil exhibition?|Museum|Library|Post office
Which tool would help you measure a pencil in centimetres?|Ruler|Scales|Thermometer
Which tool would help you weigh flour?|Scales|Thermometer|Watch
Which tool would help you check for fever?|Thermometer|Watch|Compass
Which tool would help you tell the time?|Watch|Compass|Ruler
Which tool would help you find north?|Compass|Ruler|Scales`,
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
Which UK city is famous for its Roman baths and Royal Crescent?|Bath|York|Chester|Lincoln
What is the capital of Spain?|Madrid|Berlin|Athens|Rome
What is the capital of Germany?|Berlin|Athens|Rome|Lisbon
What is the capital of Greece?|Athens|Rome|Lisbon|Madrid
What is the capital of Italy?|Rome|Lisbon|Madrid|Berlin
What is the capital of Portugal?|Lisbon|Madrid|Berlin|Athens
Which river runs through Paris?|Seine|Tiber|Liffey|Clyde
Which river runs through Rome?|Tiber|Liffey|Clyde|Mersey
Which river runs through Dublin?|Liffey|Clyde|Mersey|Seine
Which river runs through Glasgow?|Clyde|Mersey|Seine|Tiber
Which river runs through Liverpool?|Mersey|Seine|Tiber|Liffey
What is the value of 9 squared?|81|64|36|49
What is the value of 8 times 8?|64|36|49|56
What is the value of half of 72?|36|49|56|81
What is the value of 7 squared?|49|56|81|64
What is the value of 7 times 8?|56|81|64|36
Which language is the main language of Brazil?|Portuguese|Spanish|Greek|Japanese
Which language is the main language of Argentina?|Spanish|Greek|Japanese|Polish
Which language is the main language of Greece?|Greek|Japanese|Polish|Portuguese
Which language is the main language of Japan?|Japanese|Polish|Portuguese|Spanish
Which language is the main language of Poland?|Polish|Portuguese|Spanish|Greek
Which author wrote The BFG?|Roald Dahl|Enid Blyton|Michael Morpurgo|David Walliams
Which author wrote The Famous Five series?|Enid Blyton|Michael Morpurgo|David Walliams|Jacqueline Wilson
Which author wrote War Horse?|Michael Morpurgo|David Walliams|Jacqueline Wilson|Roald Dahl
Which author wrote Gangsta Granny?|David Walliams|Jacqueline Wilson|Roald Dahl|Enid Blyton
Which author wrote The Story of Tracy Beaker?|Jacqueline Wilson|Roald Dahl|Enid Blyton|Michael Morpurgo`,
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
Which Shakespeare tragedy features the character Iago?|Othello|King Lear|Macbeth|Hamlet
Which currency is used in Thailand?|Baht|Ringgit|Zloty|Rand
Which currency is used in Malaysia?|Ringgit|Zloty|Rand|Won
Which currency is used in Poland?|Zloty|Rand|Won|Baht
Which currency is used in South Africa?|Rand|Won|Baht|Ringgit
Which currency is used in South Korea?|Won|Baht|Ringgit|Zloty
Which country has the capital Abuja?|Nigeria|Australia|Morocco|Türkiye
Which country has the capital Canberra?|Australia|Morocco|Türkiye|Brazil
Which country has the capital Rabat?|Morocco|Türkiye|Brazil|Nigeria
Which country has the capital Ankara?|Türkiye|Brazil|Nigeria|Australia
Which country has the capital Brasília?|Brazil|Nigeria|Australia|Morocco
Who painted Girl with a Pearl Earring?|Vermeer|Botticelli|Picasso|Munch
Who painted The Birth of Venus?|Botticelli|Picasso|Munch|Dalí
Who painted Guernica?|Picasso|Munch|Dalí|Vermeer
Who painted The Scream?|Munch|Dalí|Vermeer|Botticelli
Who painted The Persistence of Memory?|Dalí|Vermeer|Botticelli|Picasso
In which English county is Canterbury?|Kent|Devon|Norfolk|Suffolk
In which English county is Exeter?|Devon|Norfolk|Suffolk|Cornwall
In which English county is Norwich?|Norfolk|Suffolk|Cornwall|Kent
In which English county is Ipswich?|Suffolk|Cornwall|Kent|Devon
In which English county is Truro?|Cornwall|Kent|Devon|Norfolk
Which cheese traditionally comes from La Mancha?|Manchego|Roquefort|Halloumi|Gouda
Which cheese traditionally comes from southern France and matures in limestone caves?|Roquefort|Halloumi|Gouda|Gorgonzola
Which cheese traditionally comes from Cyprus?|Halloumi|Gouda|Gorgonzola|Manchego
Which cheese traditionally comes from a Dutch town of the same name?|Gouda|Gorgonzola|Manchego|Roquefort
Which cheese traditionally comes from northern Italy and has blue veins?|Gorgonzola|Manchego|Roquefort|Halloumi
Which monarch was on the English throne in 1536?|Henry VIII|Elizabeth I|Charles I|Mary I
Which monarch was on the English throne in 1588?|Elizabeth I|Charles I|Mary I|Richard III
Which monarch was on the English throne in 1642?|Charles I|Mary I|Richard III|Henry VIII
Which monarch was on the English throne in 1555?|Mary I|Richard III|Henry VIII|Elizabeth I
Which monarch was on the English throne in 1484?|Richard III|Henry VIII|Elizabeth I|Charles I
Which sea borders Estonia and Sweden?|Baltic|Adriatic|Black|Red
Which sea borders Croatia and Italy?|Adriatic|Black|Red|Caspian
Which sea borders Georgia and Bulgaria?|Black|Red|Caspian|Baltic
Which sea borders Egypt and Saudi Arabia?|Red|Caspian|Baltic|Adriatic
Which sea borders Iran and Kazakhstan?|Caspian|Baltic|Adriatic|Black
Which novelist created Emma Woodhouse?|Jane Austen|Charlotte Brontë|Thomas Hardy|George Eliot
Which novelist created Jane Eyre?|Charlotte Brontë|Thomas Hardy|George Eliot|E. M. Forster
Which novelist created Tess Durbeyfield?|Thomas Hardy|George Eliot|E. M. Forster|Jane Austen
Which novelist created Dorothea Brooke?|George Eliot|E. M. Forster|Jane Austen|Charlotte Brontë
Which novelist created Lucy Honeychurch?|E. M. Forster|Jane Austen|Charlotte Brontë|Thomas Hardy`,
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
🔴🔵🔴🔵🔴~Which colour comes next in the pattern?|Blue|Red|Green
🍇🍏🍓~Which is the green fruit?|Apple|Cherry|Pear
🍒🥝🍍~Which is the red fruit on the left?|Cherry|Pear|Peach
🍋🍐🍊~Which is the middle fruit?|Pear|Peach|Kiwi
🍌🍉🍑~Which is the right-hand fruit?|Peach|Kiwi|Apple
🥝🍇🍐~Which is the fruit shown cut open on the left?|Kiwi|Apple|Cherry
🖍️✏️🎨~What are these used for in art class?|Drawing|Eating|Cleaning
🍽️🥄🍴~What are these used for at dinner?|Eating|Cleaning|Swimming
🧹🧽🪣~What are these used for around the house?|Cleaning|Swimming|Sleeping
🥽🩱🏊~What are these used for in a pool?|Swimming|Sleeping|Drawing
🛏️😴🌙~What are these used for at bedtime?|Sleeping|Drawing|Eating
🚆🚁🚤~Which vehicle runs on rails?|Train|Helicopter|Bicycle
🚛🚁🚲~Which vehicle has spinning blades on top?|Helicopter|Bicycle|Boat
🚲🚌🚕~Which vehicle has pedals?|Bicycle|Boat|Tractor
⛵🚗🚂~Which vehicle uses a sail?|Boat|Tractor|Train
🚜🚑🚒~Which vehicle pulls a plough?|Tractor|Train|Helicopter
❄️🧑~Which word finishes the picture pair Snow…?|Man|Cake|Fish
☕🧁~Which word finishes the picture pair Cup…?|Cake|Fish|Fly
⭐🐟~Which word finishes the picture pair Star…?|Fish|Fly|Flower
🧈🪰~Which word finishes the picture pair Butter…?|Fly|Flower|Man
☀️🌻~Which word finishes the picture pair Sun…?|Flower|Man|Cake
1️⃣❓3️⃣~Which number is missing between one and three?|2|4|9
2️⃣❓6️⃣~Which number is missing when counting in twos?|4|9|10
3️⃣6️⃣❓~Which number is missing when counting in threes?|9|10|8
5️⃣❓1️⃣5️⃣~Which number is missing when counting in fives?|10|8|2
2️⃣4️⃣6️⃣❓~Which number is missing at the end of the even numbers shown?|8|2|4`,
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
🌊🏄🦘~Which country is the strongest match?|Australia|France|Mexico|Indonesia
🇸🇪~Which national flag is shown with a yellow cross?|Sweden|Denmark|Finland|Norway
🇩🇰~Which national flag is shown with a white cross on red?|Denmark|Finland|Norway|Iceland
🇫🇮~Which national flag is shown with a blue cross?|Finland|Norway|Iceland|Sweden
🇳🇴~Which national flag is shown with a blue cross edged in white on red?|Norway|Iceland|Sweden|Denmark
🇮🇸~Which national flag is shown with a red cross edged in white on blue?|Iceland|Sweden|Denmark|Finland
🕒➕15~What time does the clock show after adding 15 minutes?|Quarter past three|Half past four|Noon|Half past six
🕔➖30~What time does the clock show after taking away 30 minutes?|Half past four|Noon|Half past six|Eight
🕚➕60~What time does the clock show one hour after 11 am?|Noon|Half past six|Eight|Quarter past three
🕕➕30~What time does the clock show after adding half an hour?|Half past six|Eight|Quarter past three|Half past four
🕘➖60~What time does the clock show an hour earlier?|Eight|Quarter past three|Half past four|Noon
🤺⚔️~Which sport is suggested by the protective mask and blades?|Fencing|Rowing|Cycling|Skiing
🚣🏁~Which sport is suggested by the boat and oars?|Rowing|Cycling|Skiing|Equestrian jumping
🚴⛰️~Which sport is suggested by the bike on the mountain?|Cycling|Skiing|Equestrian jumping|Fencing
🎿❄️~Which sport is suggested by the pair of long runners?|Skiing|Equestrian jumping|Fencing|Rowing
🐎🚧~Which sport is suggested by the horse and barrier?|Equestrian jumping|Fencing|Rowing|Cycling
💡🏠~Which compound word is shown by a light and a house?|Lighthouse|Toothbrush|Football|Raincoat
🦷🖌️~Which compound word is shown by a tooth and a brush?|Toothbrush|Football|Raincoat|Seashell
🦶⚽~Which compound word is shown by a foot and a ball?|Football|Raincoat|Seashell|Lighthouse
🌧️🧥~Which compound word is shown by rain and a coat?|Raincoat|Seashell|Lighthouse|Toothbrush
🌊🐚~Which compound word is shown by the sea and a shell?|Seashell|Lighthouse|Toothbrush|Football
🪐~Which planet fits the spectacular rings?|Saturn|Mars|Earth|Jupiter
🔴🤖~Which planet fits the red world explored by rovers?|Mars|Earth|Jupiter|Mercury
🌍🌊~Which planet fits our blue planet?|Earth|Jupiter|Mercury|Saturn
🌀🔭~Which planet fits the Great Red Spot?|Jupiter|Mercury|Saturn|Mars
☀️🥇~Which planet fits first place from the Sun?|Mercury|Saturn|Mars|Earth`,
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
📖🐇⏱️~Which character says he is late in Alice’s Adventures in Wonderland?|The White Rabbit|The Cheshire Cat|The March Hare|The Dormouse
🛶🎭🇮🇹~Which city is suggested by gondolas and carnival masks?|Venice|Amsterdam|Sydney|Rio de Janeiro
🚲🌷🇳🇱~Which city is suggested by bikes and Dutch canals?|Amsterdam|Sydney|Rio de Janeiro|Vienna
🎭⛵🇦🇺~Which city is suggested by an opera house shaped like sails?|Sydney|Rio de Janeiro|Vienna|Venice
🏖️💃🇧🇷~Which city is suggested by Copacabana and samba?|Rio de Janeiro|Vienna|Venice|Amsterdam
🎻💃🇦🇹~Which city is suggested by Austrian waltzes?|Vienna|Venice|Amsterdam|Sydney
💀🇩🇰~Which play is suggested by a skull and Denmark?|Hamlet|Macbeth|Romeo and Juliet|The Tempest
🧙‍♀️🧙‍♀️🧙‍♀️~Which play is suggested by three witches on a heath?|Macbeth|Romeo and Juliet|The Tempest|King Lear
❤️🏠🇮🇹~Which play is suggested by lovers in Verona?|Romeo and Juliet|The Tempest|King Lear|Hamlet
⛈️🏝️📚~Which play is suggested by a storm and an island magician?|The Tempest|King Lear|Hamlet|Macbeth
👑👧👧👧~Which play is suggested by a monarch and three daughters?|King Lear|Hamlet|Macbeth|Romeo and Juliet
🥇💍~Which element is associated with a 24-carat ring?|Gold|Carbon|Helium|Neon
💎✏️~Which element is associated with diamond and pencil graphite?|Carbon|Helium|Neon|Copper
🎈⬆️~Which element is associated with a non-flammable balloon gas?|Helium|Neon|Copper|Gold
🔴💡~Which element is associated with a classic orange-red advertising tube?|Neon|Copper|Gold|Carbon
🟠🔌~Which element is associated with reddish electrical wiring?|Copper|Gold|Carbon|Helium
🏴󠁧󠁢󠁷󠁬󠁳󠁿~Which flag features a red dragon?|Wales|Sri Lanka|Montenegro|Uganda
🇱🇰~Which flag features a lion holding a sword?|Sri Lanka|Montenegro|Uganda|Dominica
🇲🇪~Which flag features a gold double-headed eagle on red?|Montenegro|Uganda|Dominica|Wales
🇺🇬~Which flag features a grey crowned crane?|Uganda|Dominica|Wales|Sri Lanka
🇩🇲~Which flag features a purple-breasted parrot?|Dominica|Wales|Sri Lanka|Montenegro
🏴‍☠️🦜🗺️~Which novel is suggested by Long John Silver and a map?|Treasure Island|The Hobbit|Life of Pi|The Old Man and the Sea
🐉💍🏔️~Which novel is suggested by Bilbo and Smaug?|The Hobbit|Life of Pi|The Old Man and the Sea|Dr Jekyll and Mr Hyde
🐅🚤🌊~Which novel is suggested by a tiger aboard a lifeboat?|Life of Pi|The Old Man and the Sea|Dr Jekyll and Mr Hyde|Treasure Island
👴🎣🦈~Which novel is suggested by Santiago and a marlin?|The Old Man and the Sea|Dr Jekyll and Mr Hyde|Treasure Island|The Hobbit
🧪👨🎩~Which novel is suggested by a potion and a sinister double?|Dr Jekyll and Mr Hyde|Treasure Island|The Hobbit|Life of Pi
🌿🍋‍🟩🇨🇺~Which cocktail is suggested by mint, lime and Cuban rum?|Mojito|Piña colada|Bloody Mary|Bellini
🍍🥥🧊~Which cocktail is suggested by pineapple and coconut?|Piña colada|Bloody Mary|Bellini|Espresso martini
🍅🌶️🥬~Which cocktail is suggested by tomato juice and vodka?|Bloody Mary|Bellini|Espresso martini|Mojito
🍑🥂🇮🇹~Which cocktail is suggested by peach purée and Prosecco?|Bellini|Espresso martini|Mojito|Piña colada
☕🍸🫘~Which cocktail is suggested by coffee beans and vodka?|Espresso martini|Mojito|Piña colada|Bloody Mary
🔥🥖1666~Which historical event fits a bakery in Pudding Lane?|Great Fire of London|Moon landing|Battle of Hastings|Gunpowder Plot
🚀👣1969~Which historical event fits a first footprint at Tranquillity Base?|Moon landing|Battle of Hastings|Gunpowder Plot|French Revolution
🏹👑1066~Which historical event fits William defeating Harold?|Battle of Hastings|Gunpowder Plot|French Revolution|Great Fire of London
💣🏛️1605~Which historical event fits explosives under Parliament?|Gunpowder Plot|French Revolution|Great Fire of London|Moon landing
🇫🇷🏰1789~Which historical event fits the storming of the Bastille?|French Revolution|Great Fire of London|Moon landing|Battle of Hastings
🌻🌃~Which artist is suggested by sunflowers and a starry night?|Van Gogh|Monet|Magritte|Hokusai
🪷🌉~Which artist is suggested by water lilies and a Japanese bridge?|Monet|Magritte|Hokusai|Banksy
🍏🎩~Which artist is suggested by a green apple hiding a face?|Magritte|Hokusai|Banksy|Van Gogh
🌊🗻~Which artist is suggested by a huge wave near Mount Fuji?|Hokusai|Banksy|Van Gogh|Monet
👧❤️🎈~Which artist is suggested by a girl reaching for a heart balloon?|Banksy|Van Gogh|Monet|Magritte`,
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
Which machine races in F1, the 2026 BAFTA winner for sound?|Car|Motorbike|Boat
Which Glasgow 2026 sport uses padded gloves in a ring?|Boxing|Track cycling|Swimming
Which Glasgow 2026 sport uses bikes on a sloping indoor track?|Track cycling|Swimming|Bowls
Which Glasgow 2026 sport uses lanes in a pool?|Swimming|Bowls|Netball
Which Glasgow 2026 sport uses a small target ball called a jack?|Bowls|Netball|Boxing
Which Glasgow 2026 sport uses a high hoop without a backboard?|Netball|Boxing|Track cycling
What did the £1 World Book Day tokens buy in the UK in March 2026?|Books|Tennis racquets|Paintings
What would you expect at Wimbledon’s Centre Court during a match in 2026?|Tennis racquets|Paintings|Cricket bats
What would you expect at a Royal Academy art exhibition in 2026?|Paintings|Cricket bats|Animal photos
What would you expect at the Women’s T20 World Cup in 2026?|Cricket bats|Animal photos|Books
What would you expect at the Wildlife Photographer of the Year exhibition in 2026?|Animal photos|Books|Tennis racquets
Which month in 2026 had the Winter Olympics?|February|March|April
Which month in 2026 had UK World Book Day?|March|April|July
Which month in 2026 had the late Queen’s birthday centenary?|April|July|December
Which month in 2026 had the start of the Glasgow Commonwealth Games?|July|December|February
Which month in 2026 had Christmas Day?|December|February|March
Which animal matches the honey-loving hero of the Pooh centenary?|Bear|Donkey|Pig
Which animal matches Eeyore in the 100-year-old Pooh book?|Donkey|Pig|Rabbit
Which animal matches Piglet in the 1926 story collection?|Pig|Rabbit|Kangaroo
Which animal matches the long-eared friend whose front door Pooh gets stuck in?|Rabbit|Kangaroo|Bear
Which animal matches Kanga, Roo’s mum in the centenary stories?|Kangaroo|Bear|Donkey
World Book Day — clothes for dressing up as a character?|Costume|Medal|Candle
Glasgow Games — a prize on a ribbon?|Medal|Candle|Coin
Pooh’s 100th birthday — something to blow out?|Candle|Coin|Camera
Royal Mint anniversary set — a metal disc of money?|Coin|Camera|Costume
Wildlife Photographer of the Year — a tool for taking pictures?|Camera|Costume|Medal`,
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
How many league goals earned the 2025/26 Premier League Golden Boot?|27|21|32|36
Which nation welcomed the Commonwealth Games to its biggest city in 2026?|Scotland|England|Mexico|Canada
Which nation hosted the Women’s T20 final at Lord’s in 2026?|England|Mexico|Canada|United States
Which nation hosted the opening match of the men’s football World Cup in 2026?|Mexico|Canada|United States|Scotland
Which nation hosted men’s World Cup matches in Toronto in 2026?|Canada|United States|Scotland|England
Which nation hosted the men’s football World Cup final in 2026?|United States|Scotland|England|Mexico
Which number matches teams in the 2026 men’s football World Cup?|48|16|104|4
Which number matches host cities in that 2026 football World Cup?|16|104|4|32
Which number matches matches in the 2026 men’s World Cup?|104|4|32|48
Which number matches teams in each opening group in the 2026 men’s World Cup?|4|32|48|16
Which number matches teams reaching the first knockout round in 2026?|32|48|16|104
Which UK city hosted the British Museum’s royal memorial presentation in 2026?|London|Birmingham|Glasgow|Edinburgh
Which UK city hosted a Women’s T20 World Cup match at Edgbaston in 2026?|Birmingham|Glasgow|Edinburgh|Liverpool
Which UK city hosted Commonwealth track cycling at the Sir Chris Hoy Velodrome in 2026?|Glasgow|Edinburgh|Liverpool|London
Which UK city hosted the August Fringe on the Royal Mile in 2026?|Edinburgh|Liverpool|London|Birmingham
Which UK city hosted the Grand National at Aintree in 2026?|Liverpool|London|Birmingham|Glasgow
What anniversary did the first voyage of HMS Beagle mark in 2026?|200 years|50 years|100 years|60 years
What anniversary did the youth charity founded by the then Prince of Wales in 1976 mark in 2026?|50 years|100 years|60 years|70 years
What anniversary did the first Grand Prix in Britain mark in 2026?|100 years|60 years|70 years|200 years
What anniversary did England’s victory at the 1966 World Cup mark in 2026?|60 years|70 years|200 years|50 years
What anniversary did the 1956 opening of Britain’s first nuclear power station at Calder Hall mark in 2026?|70 years|200 years|50 years|100 years
Which weekday was 5 March, UK World Book Day in 2026?|Thursday|Tuesday|Friday|Saturday
Which weekday was 21 April, Elizabeth II’s centenary in 2026?|Tuesday|Friday|Saturday|Sunday
Which weekday was 25 December in 2026?|Friday|Saturday|Sunday|Thursday
Which weekday was Boxing Day in 2026?|Saturday|Sunday|Thursday|Tuesday
Which weekday was the last day of the Glasgow Commonwealth Games in 2026?|Sunday|Thursday|Tuesday|Friday`,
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
Who received the BAFTA Fellowship at the 2026 film ceremony?|Donna Langley|Kathleen Kennedy|Barbara Broccoli|Emma Thompson
Who is linked to this 2026 anniversary — the 1926 demonstration of television?|John Logie Baird|A. A. Milne|Charles Darwin|George VI
Who is linked to this 2026 anniversary — the publication of Winnie-the-Pooh?|A. A. Milne|Charles Darwin|George VI|Bobby Moore
A 2026 coin marked HMS Beagle’s first voyage. Which naturalist joined its second?|Charles Darwin|George VI|Bobby Moore|John Logie Baird
Which future king became a father when Elizabeth II was born 100 years before 2026?|George VI|Bobby Moore|John Logie Baird|A. A. Milne
Who is linked to this 2026 anniversary — captaining the 1966 World Cup winners?|Bobby Moore|John Logie Baird|A. A. Milne|Charles Darwin
In which month of 2026 did this happen — the centenary of Baird’s first public television demonstration?|January|April|June|July
In which month of 2026 did this happen — the royal visit to the British Museum for the Queen’s centenary?|April|June|July|August
In which month of 2026 did this happen — the opening of the Women’s T20 World Cup?|June|July|August|January
In which month of 2026 did this happen — the men’s World Cup final in New Jersey?|July|August|January|April
In which month of 2026 did this happen — the close of Glasgow 2026?|August|January|April|June
Which venue hosted track and field athletics at Glasgow 2026?|Scotstoun Stadium|Tollcross International Swimming Centre|SEC Centre|Sir Chris Hoy Velodrome
Which venue hosted Para swimming at Glasgow 2026?|Tollcross International Swimming Centre|SEC Centre|Sir Chris Hoy Velodrome|The Hydro
Which venue hosted judo at Glasgow 2026?|SEC Centre|Sir Chris Hoy Velodrome|The Hydro|Scotstoun Stadium
Which venue hosted track cycling at Glasgow 2026?|Sir Chris Hoy Velodrome|The Hydro|Scotstoun Stadium|Tollcross International Swimming Centre
Which venue hosted netball at Glasgow 2026?|The Hydro|Scotstoun Stadium|Tollcross International Swimming Centre|SEC Centre
Which location fits this 2026 anniversary clue — where Britain’s first Grand Prix was held?|Brooklands|Mayfair|Soho|Woolwich
Which location fits this 2026 anniversary clue — London district where Elizabeth II was born?|Mayfair|Soho|Woolwich|Wembley
Which location fits this 2026 anniversary clue — London district of Baird’s 1926 television demonstration?|Soho|Woolwich|Wembley|Brooklands
HMS Beagle featured on a 2026 coin. At which London dockyard was it launched?|Woolwich|Wembley|Brooklands|Mayfair
Which location fits this 2026 anniversary clue — stadium where England won the 1966 World Cup?|Wembley|Brooklands|Mayfair|Soho
Which date in 2026 was the first Thursday of the year?|1 January|5 April|25 May|31 August
Which date in 2026 was Easter Sunday?|5 April|25 May|31 August|28 December
Which date in 2026 was the spring bank holiday in England?|25 May|31 August|28 December|1 January
Which date in 2026 was the summer bank holiday in Wales?|31 August|28 December|1 January|5 April
Which date in 2026 was the substitute Boxing Day bank holiday in England?|28 December|1 January|5 April|25 May
Glasgow 2026 — which number fits the edition number of the Glasgow Commonwealth Games?|23|8|6|11
How many miles long was the venue corridor proposed for Glasgow 2026?|8|6|11|4
Glasgow 2026 — which number fits the number of Para sports in the Glasgow host announcement?|6|11|4|23
Glasgow 2026 — which number fits the days from 23 July to 2 August inclusive?|11|4|23|8
Glasgow 2026 — which number fits the venue clusters in the Glasgow Games host announcement?|4|23|8|6
Which institution welcomed the King to view recommendations for the Queen Elizabeth Memorial in 2026?|British Museum|Royal Mint|Natural History Museum|British Library
Which institution issued an annual set celebrating HMS Beagle in 2026?|Royal Mint|Natural History Museum|British Library|British Film Institute
Which institution hosted Wildlife Photographer of the Year in South Kensington in 2026?|Natural History Museum|British Library|British Film Institute|British Museum
Which institution maintained the UK national collection at St Pancras in 2026?|British Library|British Film Institute|British Museum|Royal Mint
Which institution ran the London Film Festival in 2026?|British Film Institute|British Museum|Royal Mint|Natural History Museum
The first British Grand Prix celebrated its centenary in 2026. When was that race?|1926|1976|2001|1826
The King’s Trust turned 50 in 2026. In which year did it start?|1976|2001|1826|1776
The first Harry Potter film turned 25 in 2026. What was its UK release year?|2001|1826|1776|1926
In which year was the charity behind London Zoo founded, 200 years before 2026?|1826|1776|1926|1976
The King visited the US for its 250th anniversary in 2026. Which year did it commemorate?|1776|1926|1976|2001`,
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
Which piece of music is often sung before blowing out candles?|Happy Birthday|Jingle Bells|Silent Night
What would you normally do to play a recorder?|Blow|Shake|Pluck
What would you normally do to play a maraca?|Shake|Pluck|Strike
What would you normally do to play a harp with your fingers?|Pluck|Strike|Press keys
What would you normally do to play a large gong with a mallet?|Strike|Press keys|Blow
What would you normally do to play a piano?|Press keys|Blow|Shake
Which instrument is shaped like a round frame with little metal jingles?|Tambourine|French horn|Pan pipes
Which instrument is shaped like a coil of brass tubing with a wide bell?|French horn|Pan pipes|Cymbals
Which instrument is shaped like a row of tubes of different lengths?|Pan pipes|Cymbals|Castanets
Which instrument is shaped like a pair of shiny metal plates?|Cymbals|Castanets|Tambourine
Which instrument is shaped like a pair of little clacking shells?|Castanets|Tambourine|French horn
Which sound would you expect from a snake?|Hiss|Tweet|Ribbit
Which sound would you expect from a little bird?|Tweet|Ribbit|Buzz
Which sound would you expect from a frog?|Ribbit|Buzz|Roar
Which sound would you expect from a bee?|Buzz|Roar|Hiss
Which sound would you expect from a lion?|Roar|Hiss|Tweet
What do you call someone who plays the violin?|Violinist|Pianist|Harpist
What do you call someone who plays the piano?|Pianist|Harpist|Flautist
What do you call someone who plays the harp?|Harpist|Flautist|Guitarist
What do you call someone who plays the flute?|Flautist|Guitarist|Violinist
What do you call someone who plays the guitar?|Guitarist|Violinist|Pianist
What would a musician use to hold sheet music upright?|Music stand|Case|Bow
What would a musician use to protect an instrument when travelling?|Case|Bow|Earplugs
What would a musician use to draw sound across violin strings?|Bow|Earplugs|Metronome
What would a musician use to protect hearing at a loud concert?|Earplugs|Metronome|Music stand
What would a musician use to mark a steady speed with clicks?|Metronome|Music stand|Case`,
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
Which musical features the songs of ABBA?|Mamma Mia!|Wicked|Cats|Matilda
Which instrument usually has four strings and rests under the chin?|Violin|Ukulele|Piano|Clarinet
Which instrument usually has four strings and looks like a tiny guitar?|Ukulele|Piano|Clarinet|Harp
Which of these instruments has 88 keys in its standard full size?|Piano|Clarinet|Harp|Violin
Which instrument usually has a single reed and a mostly straight black body?|Clarinet|Harp|Violin|Ukulele
Which instrument usually has dozens of strings on a triangular frame?|Harp|Violin|Ukulele|Piano
Which instrument belongs to the woodwinds and has a double reed?|Oboe|Tuba|Viola|Bass drum
Which instrument belongs to the brass family and plays very low notes?|Tuba|Viola|Bass drum|Accordion
Which instrument belongs to the strings and sits between violin and cello in pitch?|Viola|Bass drum|Accordion|Oboe
Which instrument belongs to the percussion family and is struck with a large beater?|Bass drum|Accordion|Oboe|Tuba
Which instrument belongs to the free-reed family and has folding bellows?|Accordion|Oboe|Tuba|Viola
Who released the song Happy?|Pharrell Williams|Katy Perry|Dua Lipa|George Ezra
Who released the song Firework?|Katy Perry|Dua Lipa|George Ezra|Miley Cyrus
Who released the song Levitating?|Dua Lipa|George Ezra|Miley Cyrus|Pharrell Williams
Who released the song Shotgun?|George Ezra|Miley Cyrus|Pharrell Williams|Katy Perry
Who released the song Flowers?|Miley Cyrus|Pharrell Williams|Katy Perry|Dua Lipa
Which musical features Circle of Life?|The Lion King|Wicked|Matilda|Annie
Which musical features Defying Gravity?|Wicked|Matilda|Annie|The Sound of Music
Which musical features Revolting Children?|Matilda|Annie|The Sound of Music|The Lion King
Which musical features Tomorrow?|Annie|The Sound of Music|The Lion King|Wicked
Which musical features Do-Re-Mi?|The Sound of Music|The Lion King|Wicked|Matilda
What is a group of three musicians called?|Trio|Quartet|Quintet|Sextet
What is a group of four musicians called?|Quartet|Quintet|Sextet|Octet
What is a group of five musicians called?|Quintet|Sextet|Octet|Trio
What is a group of six musicians called?|Sextet|Octet|Trio|Quartet
What is a group of eight musicians called?|Octet|Trio|Quartet|Quintet`,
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
What key has no sharps or flats and is a major key?|C major|G major|D major|F major
Which band released OK Computer?|Radiohead|Nirvana|The Clash|The Stone Roses
Which band released Nevermind?|Nirvana|The Clash|The Stone Roses|Arctic Monkeys
Which band released London Calling?|The Clash|The Stone Roses|Arctic Monkeys|Radiohead
Which band released Second Coming?|The Stone Roses|Arctic Monkeys|Radiohead|Nirvana
Which band released AM?|Arctic Monkeys|Radiohead|Nirvana|The Clash
Who recorded the album Hunky Dory?|David Bowie|Joni Mitchell|Bruce Springsteen|Prince
Who recorded the album Blue?|Joni Mitchell|Bruce Springsteen|Prince|Carole King
Who recorded the album Born to Run?|Bruce Springsteen|Prince|Carole King|David Bowie
Who recorded the album Sign o’ the Times?|Prince|Carole King|David Bowie|Joni Mitchell
Who recorded the album Tapestry?|Carole King|David Bowie|Joni Mitchell|Bruce Springsteen
Which composer wrote the opera Carmen?|Bizet|Verdi|Puccini|Rossini
Which composer wrote the opera Aida?|Verdi|Puccini|Rossini|Beethoven
Which composer wrote the opera Tosca?|Puccini|Rossini|Beethoven|Bizet
Which composer wrote the opera The Barber of Seville?|Rossini|Beethoven|Bizet|Verdi
Which composer wrote the opera Fidelio?|Beethoven|Bizet|Verdi|Puccini
Which British city is associated with the formation of The Smiths?|Manchester|Birmingham|Sheffield|Bristol
Which British city is associated with the formation of Black Sabbath?|Birmingham|Sheffield|Bristol|Leeds
Which British city is associated with the formation of Def Leppard?|Sheffield|Bristol|Leeds|Manchester
Which British city is associated with the formation of Massive Attack?|Bristol|Leeds|Manchester|Birmingham
Which British city is associated with the formation of Kaiser Chiefs?|Leeds|Manchester|Birmingham|Sheffield
Which singer was born Farrokh Bulsara?|Freddie Mercury|Lady Gaga|George Michael|Sting
Which singer was born Stefani Germanotta?|Lady Gaga|George Michael|Sting|David Bowie
Which singer was born Georgios Kyriacos Panayiotou?|George Michael|Sting|David Bowie|Freddie Mercury
Which singer was born Gordon Sumner?|Sting|David Bowie|Freddie Mercury|Lady Gaga
Which singer was born David Robert Jones?|David Bowie|Freddie Mercury|Lady Gaga|George Michael
Which Italian musical direction means soft?|Piano|Forte|Rallentando|Accelerando
Which Italian musical direction means loud?|Forte|Rallentando|Accelerando|Staccato
Which Italian musical direction means gradually slowing down?|Rallentando|Accelerando|Staccato|Piano
Which Italian musical direction means gradually speeding up?|Accelerando|Staccato|Piano|Forte
Which Italian musical direction means short and detached?|Staccato|Piano|Forte|Rallentando
Who played drums in the Beatles when they recorded Abbey Road?|Ringo Starr|Brian May|John Bonham|Stewart Copeland
Who played lead guitar in Queen?|Brian May|John Bonham|Stewart Copeland|John Entwistle
Who played drums in Led Zeppelin?|John Bonham|Stewart Copeland|John Entwistle|Ringo Starr
Who played drums in The Police?|Stewart Copeland|John Entwistle|Ringo Starr|Brian May
Who played bass in The Who?|John Entwistle|Ringo Starr|Brian May|John Bonham
Which country gave us reggae?|Jamaica|Portugal|Argentina|Brazil
Which country gave us fado?|Portugal|Argentina|Brazil|Trinidad and Tobago
Which country gave us the Buenos Aires tradition of tango?|Argentina|Brazil|Trinidad and Tobago|Jamaica
Which country gave us samba?|Brazil|Trinidad and Tobago|Jamaica|Portugal
Which country gave us calypso from the island of Trinidad?|Trinidad and Tobago|Jamaica|Portugal|Argentina`,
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
Which sport uses a bow to shoot arrows?|Archery|Fencing|Judo
Where would you compete in a swimming relay?|Pool|Ice rink|Track
Where would you compete in figure skating?|Ice rink|Track|Table
Where would you compete in a running relay?|Track|Table|Sand
Where would you compete in ping-pong?|Table|Sand|Pool
Where would you compete in beach volleyball?|Sand|Pool|Ice rink
What do you hit in ice hockey?|Puck|Shuttlecock|Yellow ball
What do you hit in badminton?|Shuttlecock|Yellow ball|White ball
What do you hit in tennis with a standard fluorescent ball?|Yellow ball|White ball|Punchbag
What do you hit in snooker with the tip of a cue?|White ball|Punchbag|Puck
What do you hit in boxing practice on a hanging bag?|Punchbag|Puck|Shuttlecock
What would you wear for keeping water out of your eyes?|Goggles|Shin pads|Boxing gloves
What would you wear for protecting your lower legs in football?|Shin pads|Boxing gloves|Life jacket
What would you wear for padding your fists in the ring?|Boxing gloves|Life jacket|Studded boots
What would you wear for staying afloat in a boat emergency?|Life jacket|Studded boots|Goggles
What would you wear for gripping a muddy football pitch?|Studded boots|Goggles|Shin pads
Which game uses a long cue and coloured balls?|Snooker|Table tennis|Chess
Which game uses a tiny ball and a net across a table?|Table tennis|Chess|Badminton
Which game uses kings and queens on 64 squares?|Chess|Badminton|Rugby
Which game uses a racket and a feathered shuttle?|Badminton|Rugby|Snooker
Which game uses a ball passed backwards by hand on grass?|Rugby|Snooker|Table tennis
Which sport involves raising a heavy bar above your head?|Weightlifting|Trampolining|Sailing
Which sport involves bouncing on a springy bed?|Trampolining|Sailing|Climbing
Which sport involves using wind to race boats?|Sailing|Climbing|Hurdling
Which sport involves reaching handholds on a high wall?|Climbing|Hurdling|Weightlifting
Which sport involves jumping barriers on a running track?|Hurdling|Weightlifting|Trampolining`,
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
Which event combines swimming, cycling and running?|Triathlon|Decathlon|Pentathlon|Biathlon
How many players start on each side in a full football team?|11|9|4|7
How many innings are scheduled for each side in a standard baseball game?|9|4|7|15
How many legs are in a 4 × 100 m relay?|4|7|15|11
How many players take the court for one full netball team?|7|15|11|9
How many players start on one full rugby union side?|15|11|9|4
Which country does Cristiano Ronaldo represent in international football?|Portugal|Argentina|Egypt|Norway
Which country does Lionel Messi represent in international football?|Argentina|Egypt|Norway|Wales
Which country does Mohamed Salah represent in international football?|Egypt|Norway|Wales|Portugal
Which country does Erling Haaland represent in international football?|Norway|Wales|Portugal|Argentina
Which home nation did Gareth Bale play for?|Wales|Portugal|Argentina|Egypt
Which sport uses the term leg before wicket?|Cricket|Tennis|Golf|Football
Which sport uses the term double fault on serve at Wimbledon?|Tennis|Golf|Football|Basketball
Which sport uses the term bogey on a par four?|Golf|Football|Basketball|Cricket
Which sport uses the term goal kick from the six-yard box?|Football|Basketball|Cricket|Tennis
In which sport would you attempt a three-point shot from beyond an arc?|Basketball|Cricket|Tennis|Golf
Which piece of equipment goes with a rowing shell?|Oar|Foil|Club|Vaulting pole
Which piece of equipment goes with fencing?|Foil|Club|Vaulting pole|Saddle
Which piece of equipment goes with a putting green?|Club|Vaulting pole|Saddle|Oar
Which piece of equipment goes with a runway and high crossbar in athletics?|Vaulting pole|Saddle|Oar|Foil
Which piece of equipment goes with a racing bicycle?|Saddle|Oar|Foil|Club
Which UK ground is the home of Liverpool FC?|Anfield|Old Trafford|St James’ Park|Villa Park
Which UK ground is the home of Manchester United’s men’s team?|Old Trafford|St James’ Park|Villa Park|Stamford Bridge
Which UK ground is the home of Newcastle United?|St James’ Park|Villa Park|Stamford Bridge|Anfield
Which UK ground is the home of Aston Villa?|Villa Park|Stamford Bridge|Anfield|Old Trafford
Which UK ground is the home of Chelsea FC?|Stamford Bridge|Anfield|Old Trafford|St James’ Park`,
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
Which sport has field positions called silly point and fine leg?|Cricket|Baseball|Rounders|Hockey
Which city hosted the Summer Olympics in 2000?|Sydney|Beijing|Atlanta|Seoul
Which city hosted the Summer Olympics in 2008?|Beijing|Atlanta|Seoul|Montreal
Which city hosted the Summer Olympics in 1996?|Atlanta|Seoul|Montreal|Sydney
Which city hosted the Summer Olympics in 1988?|Seoul|Montreal|Sydney|Beijing
Which city hosted the Summer Olympics in 1976?|Montreal|Sydney|Beijing|Atlanta
Which tennis player is associated with 14 French Open men’s singles titles?|Rafael Nadal|Serena Williams|Roger Federer|Martina Navratilova
Which tennis player is associated with 23 Grand Slam women’s singles titles in the Open era?|Serena Williams|Roger Federer|Martina Navratilova|Björn Borg
Which tennis player is associated with eight Wimbledon men’s singles titles?|Roger Federer|Martina Navratilova|Björn Borg|Rafael Nadal
Which tennis player is associated with nine Wimbledon women’s singles titles?|Martina Navratilova|Björn Borg|Rafael Nadal|Serena Williams
Which tennis player is associated with five consecutive Wimbledon men’s titles starting in 1976?|Björn Borg|Rafael Nadal|Serena Williams|Roger Federer
In which sport is the Claret Jug awarded?|Golf|Tennis|Rugby union|Sailing
In which sport is the Billie Jean King Cup awarded?|Tennis|Rugby union|Sailing|Ice hockey
In which sport is the Webb Ellis Cup awarded?|Rugby union|Sailing|Ice hockey|Golf
In which sport is the America’s Cup awarded?|Sailing|Ice hockey|Golf|Tennis
In which sport is the Stanley Cup awarded?|Ice hockey|Golf|Tennis|Rugby union
Which team won the men’s FIFA World Cup in 2006?|Italy|Germany|France|Brazil
Which team won the men’s FIFA World Cup in 2014?|Germany|France|Brazil|Argentina
Which team won the men’s FIFA World Cup in 2018?|France|Brazil|Argentina|Italy
Which team won the men’s FIFA World Cup in 2002?|Brazil|Argentina|Italy|Germany
Which team won the men’s FIFA World Cup in 1986?|Argentina|Italy|Germany|France
In snooker, how many points is the yellow ball worth?|2|3|4|5
In snooker, how many points is the green ball worth?|3|4|5|6
In snooker, how many points is the brown ball worth?|4|5|6|2
In snooker, how many points is the blue ball worth?|5|6|2|3
In snooker, how many points is the pink ball worth?|6|2|3|4
Which athlete is associated with the 2012 Olympic men’s 5,000 m and 10,000 m double?|Mo Farah|Jessica Ennis-Hill|Greg Rutherford|Daley Thompson
Which athlete is associated with the London 2012 heptathlon title?|Jessica Ennis-Hill|Greg Rutherford|Daley Thompson|Kelly Holmes
Which athlete is associated with the 2012 Olympic men’s long jump title?|Greg Rutherford|Daley Thompson|Kelly Holmes|Mo Farah
Which athlete is associated with Olympic decathlon gold in 1980 and 1984?|Daley Thompson|Kelly Holmes|Mo Farah|Jessica Ennis-Hill
Which athlete is associated with the women’s 800 m and 1,500 m double in Athens?|Kelly Holmes|Mo Farah|Jessica Ennis-Hill|Greg Rutherford
Which motor racing circuit features the Parabolica corner in Italy?|Monza|Spa-Francorchamps|Monaco|Suzuka
Which motor racing circuit features Eau Rouge in Belgium?|Spa-Francorchamps|Monaco|Suzuka|Silverstone
Which motor racing circuit features the tunnel by the harbour?|Monaco|Suzuka|Silverstone|Monza
Which motor racing circuit features the figure-of-eight layout in Japan?|Suzuka|Silverstone|Monza|Spa-Francorchamps
Which motor racing circuit features Maggotts and Becketts?|Silverstone|Monza|Spa-Francorchamps|Monaco
Which county cricket club traditionally plays at Lord’s?|Middlesex|Warwickshire|Yorkshire|Lancashire
Which county cricket club traditionally plays at Edgbaston?|Warwickshire|Yorkshire|Lancashire|Nottinghamshire
Which county cricket club traditionally plays at Headingley?|Yorkshire|Lancashire|Nottinghamshire|Middlesex
Which county cricket club traditionally plays at Old Trafford?|Lancashire|Nottinghamshire|Middlesex|Warwickshire
Which county cricket club traditionally plays at Trent Bridge?|Nottinghamshire|Middlesex|Warwickshire|Yorkshire`,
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
What do pandas eat most of the time?|Bamboo|Fish|Apples
Which animal is famous for spraying a terrible smell?|Skunk|Flamingo|Porcupine
Which animal is famous for standing on one leg in pink feathers?|Flamingo|Porcupine|Peacock
Which animal is famous for having long sharp quills?|Porcupine|Peacock|Mole
Which animal is famous for fanning out colourful feathers with eye patterns?|Peacock|Mole|Skunk
Which animal is famous for digging tunnels and leaving little hills in lawns?|Mole|Skunk|Flamingo
Where does a honeybee colony usually live?|Hive|Sett|Drey
Where does a badger family usually live?|Sett|Drey|Warren
Where does a grey squirrel usually live?|Drey|Warren|Pond
Where does a group of wild rabbits usually live?|Warren|Pond|Hive
Where does a tadpole usually live?|Pond|Hive|Sett
Which plant grows a huge yellow flower with a dark centre?|Sunflower|Apple tree|Carrot
What would grow from an apple pip?|Apple tree|Carrot|Daffodil
Which of these is a crunchy orange root vegetable?|Carrot|Daffodil|Pea plant
Which spring flower has a yellow trumpet in the middle?|Daffodil|Pea plant|Sunflower
Which of these plants grows little green balls in pods?|Pea plant|Sunflower|Apple tree
Which part of a tree forms a protective outer coat?|Bark|Roots|Trunk
Which part of a tree anchor it in the soil?|Roots|Trunk|Leaves
Which part of a tree is the main upright woody stem?|Trunk|Leaves|Flowers
Which part of a tree are usually green and flat?|Leaves|Flowers|Bark
Which part of a tree can turn into fruit?|Flowers|Bark|Roots
Which animal has tusks and flippers?|Walrus|Rhinoceros|Sloth
Which animal has a horn on its nose?|Rhinoceros|Sloth|Camel
Which animal hangs upside down and moves very slowly?|Sloth|Camel|Zebra
Which animal stores fat in humps?|Camel|Zebra|Walrus
Which animal looks like a horse with black and white stripes?|Zebra|Walrus|Rhinoceros`,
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
What part of a flower develops into a fruit after fertilisation?|Ovary|Petal|Stamen|Sepal
Which group includes geckos?|Reptiles|Amphibians|Birds|Mammals
Which group includes salamanders?|Amphibians|Birds|Mammals|Insects
Which group includes puffins?|Birds|Mammals|Insects|Reptiles
Which group includes dolphins?|Mammals|Insects|Reptiles|Amphibians
Which group includes dragonflies?|Insects|Reptiles|Amphibians|Birds
What is a young kangaroo called?|Joey|Fawn|Leveret|Cygnet
What is a young deer called?|Fawn|Leveret|Cygnet|Gosling
What is a young hare called?|Leveret|Cygnet|Gosling|Joey
What is a young swan called?|Cygnet|Gosling|Joey|Fawn
What is a young goose called?|Gosling|Joey|Fawn|Leveret
Which habitat suits a wild fennec fox best?|Desert|Arctic sea ice|Coral reef|Rainforest
Which habitat suits a wild polar bear hunting seals best?|Arctic sea ice|Coral reef|Rainforest|African grassland
Which habitat suits a wild clownfish sheltering in an anemone best?|Coral reef|Rainforest|African grassland|Desert
Which habitat suits a wild poison dart frog best?|Rainforest|African grassland|Desert|Arctic sea ice
Which habitat suits a wild wildebeest best?|African grassland|Desert|Arctic sea ice|Coral reef
Which tree produces Bramleys?|Apple tree|Beech|Sycamore|Hazel
Which tree produces nuts called mast inside prickly cases?|Beech|Sycamore|Hazel|Pine
Which tree produces paired helicopter seeds on a common UK maple?|Sycamore|Hazel|Pine|Apple tree
Which tree produces the nuts used to make praline and sold as Kentish cobnuts?|Hazel|Pine|Apple tree|Beech
Which of these trees grows needles in bundles and woody cones?|Pine|Apple tree|Beech|Sycamore
What word describes pollen reaching a flower’s stigma?|Pollination|Metamorphosis|Camouflage|Evaporation
What word describes a caterpillar changing into a butterfly?|Metamorphosis|Camouflage|Evaporation|Nocturnal
What word describes blending in with the background?|Camouflage|Evaporation|Nocturnal|Pollination
What word describes liquid water turning into vapour from a pond?|Evaporation|Nocturnal|Pollination|Metamorphosis
What word describes being active at night?|Nocturnal|Pollination|Metamorphosis|Camouflage`,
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
What is the woody central part of a tree trunk that no longer transports water called?|Heartwood|Sapwood|Cambium|Phloem
Which family includes the lynx?|Cats|Dogs|Weasels|Bears
Which family includes the jackal?|Dogs|Weasels|Bears|Deer
Which family includes the otter?|Weasels|Bears|Deer|Cats
Which family includes the spectacled bear?|Bears|Deer|Cats|Dogs
Which family includes the moose?|Deer|Cats|Dogs|Weasels
Which island is associated with the ring-tailed lemur?|Madagascar|Sumatra|Borneo|New Guinea
Which Indonesian island is home to the last surviving wild tigers in that country?|Sumatra|Borneo|New Guinea|Mauritius
Which island is associated with the proboscis monkey?|Borneo|New Guinea|Mauritius|Madagascar
Which island is associated with the Raggiana bird-of-paradise?|New Guinea|Mauritius|Madagascar|Sumatra
Which island is associated with the extinct dodo?|Mauritius|Madagascar|Sumatra|Borneo
Which British bird dives from a perch and flashes blue and orange?|Kingfisher|Swift|Green woodpecker|Skylark
Which British bird is famed for spending months continuously airborne?|Swift|Green woodpecker|Skylark|Barn owl
Which British bird has a laughing call known as a yaffle?|Green woodpecker|Skylark|Barn owl|Kingfisher
Which British bird sings while climbing high over open fields?|Skylark|Barn owl|Kingfisher|Swift
Which British bird has a white heart-shaped face and hunts voles?|Barn owl|Kingfisher|Swift|Green woodpecker
What is the study of birds called?|Ornithology|Entomology|Herpetology|Ichthyology
What is the study of insects called?|Entomology|Herpetology|Ichthyology|Botany
What is the study of reptiles and amphibians called?|Herpetology|Ichthyology|Botany|Ornithology
What is the study of fish called?|Ichthyology|Botany|Ornithology|Entomology
What is the study of plants called?|Botany|Ornithology|Entomology|Herpetology
Which naturally occurring pigment gives green leaves their colour?|Chlorophyll|Melanin|Haemoglobin|Beta-carotene
Which naturally occurring pigment helps determine human hair colour?|Melanin|Haemoglobin|Beta-carotene|Lycopene
Which naturally occurring pigment carries oxygen in red blood cells?|Haemoglobin|Beta-carotene|Lycopene|Chlorophyll
Which naturally occurring pigment gives carrots much of their orange colour?|Beta-carotene|Lycopene|Chlorophyll|Melanin
Which naturally occurring pigment colours ripe red tomatoes?|Lycopene|Chlorophyll|Melanin|Haemoglobin
Which animal is linked to the collective noun pride?|Lions|Geese|Starlings|Owls
Which animal is linked to the collective noun gaggle?|Geese|Starlings|Owls|Fish
Which animal is linked to the collective noun murmuration?|Starlings|Owls|Fish|Lions
Which animal is linked to the collective noun parliament?|Owls|Fish|Lions|Geese
Which animal is linked to the collective noun shoal?|Fish|Lions|Geese|Starlings
Which marine animal is a long, soft-bodied echinoderm?|Sea cucumber|Cuttlefish|Manta ray|Sea otter
Which marine animal has an internal cuttlebone?|Cuttlefish|Manta ray|Sea otter|Blue whale
Which marine animal is a flat cartilaginous fish with wing-like fins?|Manta ray|Sea otter|Blue whale|Sea cucumber
Which marine animal uses stones to crack shellfish while floating?|Sea otter|Blue whale|Sea cucumber|Cuttlefish
Which marine animal filters krill through baleen and is the largest animal?|Blue whale|Sea cucumber|Cuttlefish|Manta ray
Which part of a flower produces pollen?|Anther|Stigma|Sepal|Filament
Which part of a flower receives pollen?|Stigma|Sepal|Filament|Petal
Which part of a flower protects the unopened bud?|Sepal|Filament|Petal|Anther
Which part of a flower supports the anther?|Filament|Petal|Anther|Stigma
Which part of a flower often forms a colourful landing platform for insects?|Petal|Anther|Stigma|Sepal`,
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
Which device is worn over your ears to listen privately?|Headphones|Goggles|Gloves
Which part of your body helps you hear music?|Ears|Eyes|Tongue
Which part of your body helps you see colour?|Eyes|Tongue|Teeth
Which part of your body helps you taste sugar?|Tongue|Teeth|Knees
Which part of your body helps you chew food?|Teeth|Knees|Ears
Which part of your body helps you bend your legs halfway down?|Knees|Ears|Eyes
Which object would you use to light up a dark tent?|Torch|Battery|Mouse
Which object would you use to power a toy without plugging it in?|Battery|Mouse|Speaker
Which object would you use to point and click on a desktop computer?|Mouse|Speaker|Scales
Which object would you use to play sound for a whole room?|Speaker|Scales|Torch
Which object would you use to measure a parcel’s mass?|Scales|Torch|Battery
What happens when an ice lolly gets warm?|It melts|It freezes|It floats
What happens when water gets cold enough to become solid?|It freezes|It floats|It sinks
What happens when a cork is placed in water?|It floats|It sinks|It stretches
What happens when a solid steel ball is dropped in water?|It sinks|It stretches|It melts
What happens when a rubber band is gently pulled at both ends?|It stretches|It melts|It freezes
Which material is best for a bouncy ball?|Rubber|Paper|Wool
Which material is best for folding a simple origami bird?|Paper|Wool|Steel
Which material is best for knitting a warm scarf?|Wool|Steel|Cardboard
Which material is best for making a strong railway track?|Steel|Cardboard|Rubber
Which material is usually used to make a sturdy folding delivery box?|Cardboard|Rubber|Paper
Which sense helps you notice a traffic light turning green?|Sight|Hearing|Touch
Which sense helps you notice a distant bell ringing?|Hearing|Touch|Taste
Which sense helps you notice the roughness of sandpaper?|Touch|Taste|Smell
Which sense helps you notice the sweetness of honey?|Taste|Smell|Sight
Which sense helps you notice the scent of a rose?|Smell|Sight|Hearing`,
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
Which organ covers the outside of the human body?|Skin|Liver|Brain|Heart
Which organ pumps blood around the body?|Heart|Liver|Stomach|Kidney
Which organ produces bile?|Liver|Stomach|Kidney|Brain
Which organ contains acid to help digest food?|Stomach|Kidney|Brain|Heart
Which organ filters blood to make urine?|Kidney|Brain|Heart|Liver
Which organ controls voluntary movement?|Brain|Heart|Liver|Stomach
What is the unit for length in the SI system?|Metre|Second|Kilogram|Watt
What is the unit for time in the SI system?|Second|Kilogram|Watt|Volt
What is the unit for mass in the SI system?|Kilogram|Watt|Volt|Metre
What is the unit for power?|Watt|Volt|Metre|Second
What is the unit for electrical potential difference?|Volt|Metre|Second|Kilogram
Which element has the symbol Na?|Sodium|Chlorine|Helium|Calcium
Which element has the symbol Cl?|Chlorine|Helium|Calcium|Gold
Which element has the symbol He?|Helium|Calcium|Gold|Sodium
Which element has the symbol Ca?|Calcium|Gold|Sodium|Chlorine
Which element has the symbol Au?|Gold|Sodium|Chlorine|Helium
Which change is an example of evaporation?|A puddle drying|A nail going rusty|A mirror steaming up|An ice cube forming
Which change is an example of oxidation of iron?|A nail going rusty|A mirror steaming up|An ice cube forming|A sugar cube disappearing in tea
Which change is an example of condensation?|A mirror steaming up|An ice cube forming|A sugar cube disappearing in tea|A puddle drying
Which change is an example of freezing?|An ice cube forming|A sugar cube disappearing in tea|A puddle drying|A nail going rusty
Which change is an example of dissolving?|A sugar cube disappearing in tea|A puddle drying|A nail going rusty|A mirror steaming up
Which part of a computer shows the desktop picture?|Monitor|Microphone|SSD|Webcam
Which part of a computer records your voice?|Microphone|SSD|Webcam|Cooling fan
Which part of a computer stores files even after shutdown using flash memory?|SSD|Webcam|Cooling fan|Monitor
Which part of a computer captures video for a call?|Webcam|Cooling fan|Monitor|Microphone
Which part of a computer moves air over hot components?|Cooling fan|Monitor|Microphone|SSD`,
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
Which temperature scale starts at absolute zero and is used for the SI base unit of temperature?|Kelvin|Celsius|Fahrenheit|Réaumur
Which scientist is associated with inheritance experiments on peas?|Gregor Mendel|Michael Faraday|Dmitri Mendeleev|Edwin Hubble
Which scientist is associated with electromagnetic induction?|Michael Faraday|Dmitri Mendeleev|Edwin Hubble|Louis Pasteur
Which scientist is associated with the 1869 periodic table?|Dmitri Mendeleev|Edwin Hubble|Louis Pasteur|Gregor Mendel
Which scientist is associated with galaxy redshift and distance?|Edwin Hubble|Louis Pasteur|Gregor Mendel|Michael Faraday
Which scientist is associated with the swan-neck flask experiment?|Louis Pasteur|Gregor Mendel|Michael Faraday|Dmitri Mendeleev
Which planet has a moon called Phobos?|Mars|Jupiter|Saturn|Uranus
Which planet has a moon called Europa?|Jupiter|Saturn|Uranus|Neptune
Which planet has a moon called Enceladus?|Saturn|Uranus|Neptune|Mars
Which planet has a moon called Miranda?|Uranus|Neptune|Mars|Jupiter
Which planet has a moon called Triton?|Neptune|Mars|Jupiter|Saturn
What is measured in joules?|Energy|Force|Capacitance|Magnetic flux
What is measured in newtons?|Force|Capacitance|Magnetic flux|Frequency
What is measured in farads?|Capacitance|Magnetic flux|Frequency|Energy
What is measured in webers?|Magnetic flux|Frequency|Energy|Force
What is measured in hertz?|Frequency|Energy|Force|Capacitance
Which chemical element has atomic number 3?|Lithium|Boron|Nitrogen|Fluorine
Which chemical element has atomic number 5?|Boron|Nitrogen|Fluorine|Neon
Which chemical element has atomic number 7?|Nitrogen|Fluorine|Neon|Lithium
Which chemical element has atomic number 9?|Fluorine|Neon|Lithium|Boron
Which chemical element has atomic number 10?|Neon|Lithium|Boron|Nitrogen
Which bone is located in the thigh?|Femur|Humerus|Patella|Radius
Which bone is located in the upper arm?|Humerus|Patella|Radius|Clavicle
Which bone is located in the front of the knee?|Patella|Radius|Clavicle|Femur
Which bone is located in the forearm on the thumb side?|Radius|Clavicle|Femur|Humerus
Which bone is located in the collarbone region?|Clavicle|Femur|Humerus|Patella
Which computer pioneer proposed an imitation game for machines?|Alan Turing|Grace Hopper|Linus Torvalds|Guido van Rossum
Which computer pioneer developed the A-0 compiler system?|Grace Hopper|Linus Torvalds|Guido van Rossum|Margaret Hamilton
Which computer pioneer created the Linux kernel?|Linus Torvalds|Guido van Rossum|Margaret Hamilton|Alan Turing
Which computer pioneer created the Python language?|Guido van Rossum|Margaret Hamilton|Alan Turing|Grace Hopper
Which computer pioneer led the MIT software team for Apollo’s onboard flight software?|Margaret Hamilton|Alan Turing|Grace Hopper|Linus Torvalds
Which atmospheric layer contains most weather?|Troposphere|Stratosphere|Mesosphere|Thermosphere
Which atmospheric layer contains most ozone?|Stratosphere|Mesosphere|Thermosphere|Exosphere
Which atmospheric layer is where most incoming meteors burn up?|Mesosphere|Thermosphere|Exosphere|Troposphere
Which atmospheric layer contains the usual orbit of the International Space Station?|Thermosphere|Exosphere|Troposphere|Stratosphere
Which atmospheric layer is the outermost layer fading into space?|Exosphere|Troposphere|Stratosphere|Mesosphere
Which process moves water through a partially permeable membrane?|Osmosis|Electrolysis|Distillation|Centrifugation
Which process uses electric current to break down compounds?|Electrolysis|Distillation|Centrifugation|Chromatography
Which process separates liquids using boiling and condensation?|Distillation|Centrifugation|Chromatography|Osmosis
Which process separates components by spinning?|Centrifugation|Chromatography|Osmosis|Electrolysis
Which process separates ink colours as solvent travels up paper?|Chromatography|Osmosis|Electrolysis|Distillation`,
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
Which of these is a real animal name?|Seahorse|Sea bicycle|Sea teapot
What has an eye but cannot see?|A needle|A chair|A piano
What has a back and legs but cannot walk?|A chair|A piano|A teapot
What has keys but no locks and can play a tune?|A piano|A teapot|A shoe
What has a spout and handle but cannot pour itself?|A teapot|A shoe|A needle
What has a tongue and a sole but cannot speak?|A shoe|A needle|A chair
Which word sounds just like see?|Sea|Sun|Knight
Which word sounds just like son?|Sun|Knight|Pair
Which word sounds just like night?|Knight|Pair|Flour
Which word sounds just like pear?|Pair|Flour|Sea
Which word sounds just like flower?|Flour|Sea|Sun
Which word can you make by changing the first letter of cat to something for your head?|Hat|Log|Cake
Which word can you make by changing the first letter of dog to part of a tree?|Log|Cake|Rain
Which word can you make by changing the first letter of lake to a birthday treat?|Cake|Rain|Boat
Which word can you make by changing the first letter of pain to wet weather?|Rain|Boat|Hat
Which word can you make by changing the first letter of coat to something you sail?|Boat|Hat|Log
Which animal is hiding inside the word educate?|Cat|Hen|Ant
Which animal is hiding inside the word when?|Hen|Ant|Rat
Which animal is hiding inside the word giant?|Ant|Rat|Owl
Which animal is hiding inside the word pirate?|Rat|Owl|Cat
Which animal is hiding inside the word bowl?|Owl|Cat|Hen
What do you get if you put tooth and paste together?|Toothpaste|Pancake|Snowflake
What do you get if you put pan and cake together?|Pancake|Snowflake|Doorbell
What do you get if you put snow and flake together?|Snowflake|Doorbell|Cupboard
What do you get if you put door and bell together?|Doorbell|Cupboard|Rainbow
What do you get if you put cup and board together?|Cupboard|Rainbow|Pancake`,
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
Which word is spelt incorrectly in every correctly printed dictionary?|Incorrectly|Dictionary|Wrong|Spelt
Which word can be made by rearranging EARTH to name an organ?|Heart|Below|Angel|Ocean
Which word can be made by rearranging ELBOW to mean underneath?|Below|Angel|Ocean|Stone
Which word can be made by rearranging ANGLE to name a winged messenger?|Angel|Ocean|Stone|Heart
Which word can be made by rearranging CANOE to name a huge body of water?|Ocean|Stone|Heart|Below
Which word can be made by rearranging NOTES to name a rock?|Stone|Heart|Below|Angel
What comes next in 2, 4, 8, 16, doubling each time?|32|21|25|34
What comes next in 1, 3, 6, 10, 15, adding one more each time?|21|25|34|42
What comes next in 1, 4, 9, 16, counting square numbers?|25|34|42|32
What comes next in 5, 8, 13, 21, adding the previous two?|34|42|32|21
What comes next in 7, 14, 21, 28, 35, counting in sevens?|42|32|21|25
Which letter is silent in knee?|K|W|B|L
Which letter is silent in write?|W|B|L|P
Which letter is silent in thumb?|B|L|P|K
Which letter is silent in calm in standard British pronunciation?|L|P|K|W
Which first letter is silent in psychology?|P|K|W|B
Which word can follow both foot and snow?|Ball|Room|Light|Box
Which word can follow both bed and bath?|Room|Light|Box|Brush
Which word can follow both moon and sun?|Light|Box|Brush|Ball
Which word can follow both post and lunch?|Box|Brush|Ball|Room
Which word can follow both tooth and hair?|Brush|Ball|Room|Light
Which number equals half a dozen doubled?|12|144|20|15
Which number equals one gross?|144|20|15|13
Which number equals one score?|20|15|13|12
Which number equals a quarter of an hour in minutes?|15|13|12|144
Which number equals a baker’s dozen?|13|12|144|20`,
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
What is unusual about the word bookkeeper?|Three consecutive double letters|No vowels|It reads the same backwards|Every letter is different
What word describes the smell of rain on dry ground?|Petrichor|Borborygmus|Phosphenes|Bruxism
What word describes a rumbling noise in the gut?|Borborygmus|Phosphenes|Bruxism|Piloerection
What word describes flashes seen without light entering the eye?|Phosphenes|Bruxism|Piloerection|Petrichor
What word describes grinding the teeth?|Bruxism|Piloerection|Petrichor|Borborygmus
What word describes the raising of body hairs in goosebumps?|Piloerection|Petrichor|Borborygmus|Phosphenes
Which word is an anagram of RESCUE?|Secure|Stressed|Danger|Night
Which word is an anagram of DESSERTS?|Stressed|Danger|Night|Finder
Which word is an anagram of GARDEN?|Danger|Night|Finder|Secure
Which word is an anagram of THING?|Night|Finder|Secure|Stressed
Which word is an anagram of FRIEND?|Finder|Secure|Stressed|Danger
Which item has opposite faces normally adding to seven?|A die|A standard domino set|A chessboard|A standard dartboard
Which item has 28 tiles in its double-six version?|A standard domino set|A chessboard|A standard dartboard|A roulette wheel
Which item has 64 alternating light and dark squares?|A chessboard|A standard dartboard|A roulette wheel|A die
Which item has 20 numbered sectors?|A standard dartboard|A roulette wheel|A die|A standard domino set
Which item has 37 pockets in the usual European version?|A roulette wheel|A die|A standard domino set|A chessboard
Which number is the result of doubling 1 ten times?|1,024|720|81|55
Which number is the result of multiplying the integers from 1 to 6?|720|81|55|91
Which number is the result of raising 3 to the fourth power?|81|55|91|1,024
Which number is the result of adding the integers from 1 to 10?|55|91|1,024|720
Which number is the result of adding the squares of the integers from 1 to 6?|91|1,024|720|81
What is someone with arachnophobia afraid of?|Spiders|Heights|Enclosed spaces|Dogs
What is someone with acrophobia afraid of?|Heights|Enclosed spaces|Dogs|Snakes
What is someone with claustrophobia afraid of?|Enclosed spaces|Dogs|Snakes|Spiders
What is someone with cynophobia afraid of?|Dogs|Snakes|Spiders|Heights
What is someone with ophidiophobia afraid of?|Snakes|Spiders|Heights|Enclosed spaces
Which punctuation mark stands for the word and?|Ampersand|Ellipsis|Semicolon|Apostrophe
Which punctuation mark often consists of three dots?|Ellipsis|Semicolon|Apostrophe|Hyphen
Which punctuation mark looks like a dot over a comma?|Semicolon|Apostrophe|Hyphen|Ampersand
Which punctuation mark marks omitted letters in don’t?|Apostrophe|Hyphen|Ampersand|Ellipsis
Which punctuation mark joins the parts of a word such as well-being?|Hyphen|Ampersand|Ellipsis|Semicolon
Which abbreviation stands for self-contained underwater breathing apparatus?|Scuba|Laser|Radar|Sonar
Which abbreviation stands for light amplification by stimulated emission of radiation?|Laser|Radar|Sonar|NATO
Which abbreviation stands for radio detection and ranging?|Radar|Sonar|NATO|Scuba
Which abbreviation stands for sound navigation and ranging?|Sonar|NATO|Scuba|Laser
Which abbreviation stands for North Atlantic Treaty Organization?|NATO|Scuba|Laser|Radar
Find the number — how many small cubes in a solid 3 by 3 by 3 cube?|27|28|30|31
Find the number — how many handshakes if eight people shake hands once per pair?|28|30|31|26
Find the number — how many days in April and June on average?|30|31|26|27
Find the number — how many days in the first and last months of the year individually?|31|26|27|28
Find the number — how many letters in the English alphabet if you count each once?|26|27|28|30`,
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
