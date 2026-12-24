// Append new entries to preserve the IDs stored in host history.
const years=[
 ['London hosted the Summer Olympics for the third time',2012],
 ['The first iPhone went on sale',2007],
 ['Humans first walked on the Moon',1969],
 ['England won the men’s football World Cup',1966],
 ['The first Harry Potter book was published in the UK',1997],
 ['The first episode of Doctor Who aired on BBC TV',1963],
 ['The Titanic sank on its maiden voyage',1912],
 ['Queen Elizabeth II was crowned at Westminster Abbey',1953],
 ['Toy Story first opened in US cinemas',1995],
 ['The Berlin Wall came down',1989],
 ['The Great Fire of London began',1666],
 ['The Second World War ended',1945],
 ['The London Eye opened to paying passengers',2000],
 ['The first video was uploaded to YouTube',2005],
 ['The UK held its referendum on leaving the EU',2016],
 ['The first episode of Bluey aired in Australia',2018],
 ['England won the UEFA Women’s Euros at Wembley',2022],
 ['King Charles III was crowned',2023],
 ['Paris hosted its most recent Summer Olympics before 2026',2024],
 ['The first modern Olympic Games took place in Athens',1896]
];
const people=[
 ['I paint and invent','I worked in Renaissance Italy','I painted the Mona Lisa','Leonardo da Vinci'],
 ['I am a sprinter','I ran for Jamaica','My surname is a flash of lightning','Usain Bolt'],
 ['I was born in Germany','I became a physicist','My famous equation is E = mc²','Albert Einstein'],
 ['I played football for England','I wore number 7 at Manchester United','I married a Spice Girl','David Beckham'],
 ['I am a singer from Pennsylvania','My album titles include Red and 1989','My fans are Swifties','Taylor Swift'],
 ['I was an astronaut','I flew on Apollo 11','I took the first step on the Moon','Neil Armstrong'],
 ['I am a British broadcaster','I tell stories about wildlife','I narrated The Blue Planet','David Attenborough'],
 ['I wrote plays and poems','I was born in Stratford-upon-Avon','I wrote Romeo and Juliet','William Shakespeare'],
 ['I am a tennis player from Scotland','I won Olympic singles gold twice','I won Wimbledon in 2013 and 2016','Andy Murray'],
 ['I was a nurse','I worked in the Crimean War','They called me the Lady with the Lamp','Florence Nightingale'],
 ['I sing and play guitar','I have red hair','My hits include Shape of You','Ed Sheeran'],
 ['I painted many self-portraits','I was born in the Netherlands','I painted The Starry Night','Vincent van Gogh'],
 ['I played football for Argentina','I wore number 10 at Barcelona','I lifted the World Cup in Qatar','Lionel Messi'],
 ['I was a scientist born in Warsaw','I studied radioactivity','I won Nobel prizes in physics and chemistry','Marie Curie'],
 ['I was a British queen','I lived at Balmoral for part of each year','I celebrated my Platinum Jubilee in 2022','Elizabeth II'],
 ['I am a chef from Britain','I am known for losing my temper on TV','I hosted Kitchen Nightmares','Gordon Ramsay'],
 ['I wrote stories for children','I was born in Wales','I wrote Matilda and The BFG','Roald Dahl'],
 ['I am a gymnast from the USA','I won four gold medals in Rio','My first name is Simone','Simone Biles'],
 ['I was born in Barbados','I founded Fenty Beauty','I sang Umbrella','Rihanna'],
 ['I drove for McLaren and Mercedes','I race with the number 44','I became the first Black Formula One world champion','Lewis Hamilton']
];
const estimates=[
 ['How many minutes are in a week?',10080],
 ['How many keys are on a standard full-size piano?',88],
 ['How many squares are on a standard Scrabble board?',225],
 ['How many minutes are in a day?',1440],
 ['How many teeth are in a complete adult set, including wisdom teeth?',32],
 ['How many hours are there from midnight on 1 December to midnight at the start of Christmas Day?',576],
 ['How many seconds are in an hour?',3600],
 ['How many dots are on all six faces of five standard dice combined?',105],
 ['How many doors would 15 advent calendars have altogether if each has 24 doors?',360],
 ['How many metres long is a marathon?',42195],
 ['How many slices are there in 16 pizzas cut into eight slices each?',128],
 ['How many spaces are on a classic UK Monopoly board, including GO?',40],
 ['How many centimetres are in 25 metres?',2500],
 ['How many tiles are in an English Scrabble set, including blanks?',100],
 ['How many days are there from 1 December to 31 January, counting both dates?',62],
 ['How many pips are on all the pieces in a standard double-six domino set?',168],
 ['How many little coloured squares are visible on all six faces of a classic 3 × 3 cube puzzle?',54],
 ['How many hours are in a leap year?',8784],
 ['How many players start on the pitch across eight full football teams?',88],
 ['How many millimetres long is the longer side of A4 paper?',297]
];
// Each position matches a simplified, unlabelled symbol in public/party.js.
const brands=[
 ['Target','Tesco','Argos','Aldi'],
 ['YouTube','Netflix','TikTok','Spotify'],
 ['Mastercard','Visa','PayPal','American Express'],
 ['McDonald’s','Burger King','KFC','Subway'],
 ['Mitsubishi','Toyota','Honda','Mazda'],
 ['Audi','BMW','Mercedes-Benz','Volkswagen'],
 ['Microsoft','Apple','Google','Samsung'],
 ['Pepsi','Coca-Cola','Fanta','Sprite'],
 ['Domino’s','Pizza Hut','Pizza Express','Papa Johns'],
 ['Spotify','Amazon Music','SoundCloud','Deezer'],
 ['Mercedes-Benz','Audi','Tesla','Volvo'],
 ['Adidas','Nike','Puma','Reebok'],
 ['Shell','BP','Esso','Texaco'],
 ['HSBC','Barclays','NatWest','Santander'],
 ['Google Chrome','Firefox','Safari','Microsoft Edge'],
 ['Vodafone','O2','Three','EE'],
 ['Chanel','Prada','Dior','Gucci'],
 ['Dropbox','Google Drive','iCloud','OneDrive'],
 ['BMW','Mini','Volkswagen','Ford'],
 ['Instagram','Snapchat','Pinterest','Facebook']
];
const other=(list,i)=>[list[i],...list.filter((_,j)=>j!==i)];
const names=people.map(row=>row[3]);
const rows={
 year:years.map(([clue,y],i)=>{
  const offsets=y>=2022?[-6,-4,-1]:[[-3,2,5],[-5,-2,3],[-2,1,4],[-6,-4,-1]][i%4];
  return [clue,String(y),...offsets.map(n=>String(y+n))];
 }),
 who:people.map((row,i)=>[row.slice(0,3),...other(names,i)]),
 logo:brands.map((answers,i)=>[i,...answers]),
 closest:estimates.map(([clue,n])=>[clue,String(n)])
};
module.exports=rows;
