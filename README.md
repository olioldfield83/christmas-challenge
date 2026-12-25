# The Great Christmas Challenge · Phone edition

## Run on a Mac

1. Open Terminal in the project folder (the one containing package.json). Use Node.js 22 or 24 with npm.
2. Run `npm ci` once with internet access. Run `npm run dev` each time you play.
3. On the Mac open http://localhost:3001 and select **Host with phones**. Connect the Mac to the TV if you like. Keep the Mac awake and leave Terminal running. Opening the HTML file directly will not start the multiplayer server.
4. Choose Individuals (default), Pairs or Two teams and a board game length. Choose **Open phone lobby**. Seat names, characters and ages are optional.
5. Connect phones to the same home Wi-Fi. Scan the QR code with the phone camera, open the link and pick your seat, enter a nickname, choose a character and select Junior (7–9), Challenger (10–13) or Adult. You can change this in the lobby before the host starts. Alternatively type the network URL shown under the QR code on the phone, choose **Join a room** and enter the four digits. Never type localhost on a phone.
6. Choose **Everyone answers** for the simultaneous quiz below. For the original game, choose **Start board game**. Players roll, choose a category and answer on their turn. The TV host advances after every result and can operate any turn. Choose **Manage** to see who is connected.
7. Use **Return to lobby** to update the line-up before the next game. Close the room when done and stop the server with Ctrl+C.

## Who plays

For **Single screen**, select 1–8 players before entering names. Six players are selected initially. Odd groups can play in two balanced teams or in pairs with one solo player.

Both phone modes use just the 1–8 players connected when the host starts. The host screen does not count. Empty seats and phones marked Away get no turns or scores. Players can choose any available seats, even if they are not next to each other.

In team modes, pick seats on the desired teams. Empty teams drop out. If everyone picks the same team or each person is on a separate team, the lobby shows Individuals. Otherwise teams keep their chosen numbers and may have different sizes.

Once play begins the line-up stays fixed. A disconnected player can reconnect in the same tab without losing their seat. New players can join in the lobby between games.

## Game settings and awards

Open **Game settings** during setup or in the phone lobby. The host browser remembers saved preferences.

- Pick the categories to include. Board games need at least as many categories as the bauble target.
- Choose 5, 10, 15, 20, 30, 45 or 90 regular questions. This also caps standalone quizzes. Games can be shorter when fresh questions run out.
- In **Everyone answers**, each enabled extra round adds up to two clues. Santa’s Final Gamble adds up to five final questions. Turn these off for a fixed maximum length.
- Answer reveals are silent. Toggle sleigh bells, drumrolls and the victory fanfare with applause on the main screen. The device sound control also silences the timer and music.
- Awards recognise fastest correct answer, accuracy, streaks and category specialists. Ties are shared. Awards do not change scores.

## Seven family quizzes

In the phone lobby, play each quiz on its own or select it as an extra in **Game settings** for **Everyone answers**. There are 700 clues across seven quizzes. The first three have 180 each and the other four have 40 each. The main screen and phones share the clue. For multiple choice, Juniors choose from three answers and everyone else gets four.

- **Movie Emoji Quiz** asks players to identify a film from emoji.
- **Where in the World?** asks for the country from a landmark photo or a flag and two place names. For photos, the reveal names the landmark and links to the [photo credits](PHOTO-CREDITS.md).
- **Only Connect** asks what four clues have in common.
- **Guess the Year** asks when an event took place.
- **Guess the Logo** shows a simplified brand symbol without its name.
- **Who Am I?** gives three hints about a famous person.
- **Closest Wins** takes one private whole-number guess per phone from 0 to 999999. Each player tied for the smallest absolute difference earns one point. Solo players score for a guess within 10% of the answer, including the boundary. Missed guesses never score. The host reveals all guesses and the answer together.

The host browser remembers clues across both modes. Use **Game settings → Reset special round history** to replay an individual deck.

## Timed questions

All ages have **20 seconds** per question by default. Choose 10, 15, 20, 30 or 45 seconds in Game settings. This applies to the board, grand final and Everyone answers. The progress bar counts down and the final five seconds tick on devices with sound enabled. Use **Sound off** on individual devices to avoid echoes.

In Everyone answers, the host sees a countdown for each time limit still in play. Phones show the player’s own countdown. Results appear automatically once everyone has answered or timed out. A timeout scores zero and counts as a miss in the grand final. The host still starts the next round.

The server must receive answers before the deadline. Refreshing, disconnecting or reopening a saved question does not pause the clock. Swapping a board question starts a new countdown.

## Everyone answers

Connect one to eight phones, one per player. Place competing players on different teams or select Individuals during setup. Only connected seats at the start take part. The default quiz has 20 regular trivia questions, up to two optional music clips, two optional Celebrity Eyes clues and five final questions. The board game bauble target does not affect quiz length.

Everyone answers at once. Each age group receives its own question in the same category. Options are shuffled per phone. A tap locks in the first answer. The TV shows progress until all answers are in. The host can choose **Reveal early** to count outstanding answers as skips. Refresh the same tab to reconnect with a locked answer intact.

Regular answers score one point when correct, with no speed bonus. A team’s score is the average points per participating player, including anyone who disconnects. Tied leaders share the win. After the final answer, choose **Reveal podium** and **Return to lobby** to reuse the room. The question bank is still available locally for single-screen games, so this is intended for friendly play.

### Player power-ups

In **Game settings → Everyone answers → surprises**, switch on **Player power-ups** (off by default). Each player has three single-use buttons on their phone, including when playing in teams. Tap one before locking in an answer. Using a power spends it immediately, even if you miss the question.

- **50/50** leaves the correct answer and one alternative, including for Juniors.
- **+10s** extends only your deadline. The host sees a separate timer. Awards still use actual answering time.
- **2× points** earns 2 points for a correct answer and 0 otherwise.

Only one power per player per regular question. Power-ups are unavailable in special quizzes, active Smudge challenges, Santa’s Final Gamble and the board game. A reconnect keeps your choices. Starting a new game restores all three.

### Smudge’s Mischief

Enable **Smudge’s Mischief** in **Game settings** before starting **Everyone answers**. It is off by default. Smudge appears every 5–10 regular questions, pausing on the shared screen and phones before the timer starts. Choose **Play challenge** or **Skip mischief** to play the same question normally. Skipping uses no extra questions. Extra rounds, standalone quizzes and Santa’s Final Gamble keep their normal rules.

- **Double or Nothing** awards 2 points for a correct answer and deducts up to 2 for a wrong or missed answer. Scores stop at zero. The host cannot reveal early.
- **Lightning Round** gives everyone five seconds per question for five consecutive questions worth 2 points each. It only appears when five regular questions remain available.
- **Christmas Generosity** gives 2 points for a correct answer.
- **Revenge of the Underdog** gives 3 points for a correct answer to anyone in last place, including ties. Team ranking uses average points. Everyone else plays for 1 point.
- **All or Nothing** gives 1 point per correct answer and a bonus point each if everyone is correct.
- **Mystery Present** lets each player lock in a parcel on their phone. Smudge randomly picks for anyone still deciding when the host starts. A correct answer earns the hidden value of 1, 2 or 3 points.

### Santa’s Final Gamble

The final five trivia questions are worth two points each. If the question bank is running low, the game keeps at least one regular trivia question and uses up to five fresh questions for the finale. No suitable questions left means no finale.

On the last question everyone sees the category first. Each player gets 20 seconds to tap a private wager from zero to five points, capped at their own score. The host sees who has locked in. Any missing wager defaults to zero. Once all wagers are in or time expires, the configured answer timer starts.

- Correct answers earn two points plus the wager.
- Wrong or missed answers lose only the wager. With a zero wager a correct answer still earns two points.
- The host cannot reveal this question early. The answer appears first, then **Reveal podium** shows each wager and the final scores. Team averages include the individual gains and losses.

## Celebrity Eyes

Choose **Host with phones** and **Open phone lobby**, then **Celebrity Eyes** for a standalone quiz with twenty photos. Everyone answers also includes up to two fresh eye clues by default. Untick the option in the lobby to skip them. The existing emoji questions and board game stay unchanged.

Everyone sees the same eye detail on the host and phones. Pick the name before time runs out for one point. Juniors get three choices and other players get four. The answer reveal includes photo credits. The host browser remembers shown photos across both modes. **Game settings → Reset special round history → Celebrity Eyes** makes them available again.

Portraits are bundled with the game. Only the eye area is displayed in the quiz, but anyone inspecting the underlying image files can see the source portraits. See [photo credits and licences](PHOTO-CREDITS.md).

## Name that tune

Choose **Host with phones** and **Open phone lobby**. Turn on the host speakers, connect 1–8 players and choose **Name that tune** for a standalone music quiz. **Everyone answers** also adds up to two listening questions unless you untick the music option. Board games keep their existing text-based Music category.

- The game includes eight traditional Christmas melodies played with synthesised bells. No files or music subscription are needed.
- The host plays each tune for the selected question duration. Replay restarts the clip without extending the timer. The music stops on reveal. Phones show three choices for Juniors and four for other players. Standalone music rounds award one point per correct answer and have no wager.
- Played titles are remembered separately from trivia questions on this browser. Choose **Game settings → Reset special round history → Name that tune** in the lobby to use them again.

## Live leaderboard

After each regular reveal, the host and phones show the current standings. In Everyone answers, the gold number is the total and the smaller + figure is the latest round’s gain. Arrows show changes since the previous round. Equal scores share a place. Team averages are ranked before rounding. Each phone highlights its player or team.

Answer times run from the server opening a question to receiving the answer, so they include network delay. Speed never affects points. A flame marks two or more consecutive correct answers by a player. A wrong answer, skip or timeout resets their streak.

On the board, ranks follow baubles collected. The grand final still decides the winner.

### Connection help

- If a phone cannot load the game, check both devices are on the same home network. Guest networks may block connections between devices. If macOS asks about Node receiving incoming connections, allow the game on your trusted network.
- If no QR code appears, use **Set Wi-Fi address** and enter your Mac’s local IPv4 address. A Mac may have several addresses. Use **Change network address** in the lobby to choose the Wi-Fi address listed in Mac network settings. You can also open the game on your Mac via its Wi-Fi address before creating a room or specify `LAN_IP=192.168.1.25 npm run dev` with your own address.
- A brief disconnection or a refresh in the same tab keeps your place. If the tab is closed, ask the host to release your seat in the lobby before the next game, then scan again. Keep the host tab open. The room exists in server memory and expires after four idle hours or a server restart. Single-screen saves remain separate in browser storage.
- Use nicknames. This is a family game for a trusted group. The short code lets others find open seats, so lock joining once everyone is in. The local server listens on the network while running. The question pack is available for single-screen play and is not secret.

## Phone profiles and question bank

Choose an open place on the team you want. Type up to 18 characters, choose one of the available character icons and select your age group. Tap Join game. Connected phones and places named by the host keep their characters. Choosing the character of an unclaimed default place swaps its icon with yours. If another player takes your choice first, select a free place and character again. In the lobby the host can release a place to allow a new phone to take it.

There are 3,600 questions across ten categories, each with 100 Junior, 100 Challenger and 160 Adult questions. Open **Question history** on the home screen to see how many questions remain in each category and age group.

### Avoiding repeats

- Host from the same browser profile and address each time. Game modes share a list of asked question IDs in the host’s local storage. Restarting the server does not clear it. Use one host tab at a time. The lobby also keeps played clues for rematches and checks for newer browser history before starting each game. If storage is blocked, keep the tab open. Closing it can lose the history.
- Moving from localhost to Render or changing devices? On the old host, open **Question history → Download history**. On the new host, choose **Question history → Import history** and select the JSON file. This combines played trivia, special clues, photos and tunes without copying player details. Each site needs the updated game. History does not automatically sync between devices.
- Questions count when drawn, including swaps, early reveals and grand finals. Resuming a live question shows it again without drawing another. Everyone in the same age group sees the same question in a simultaneous round. Players joining on their phones do not need their own history.
- A board roll that hits an exhausted category offers other fresh destinations. A swap is unavailable if it would repeat a question. The final can switch categories. The game stops when no eligible question remains.
- Everyone answers uses other available categories and may shorten the quiz. When there are no fresh rounds for all participating ages, the host gets a message instead of recycled questions.
- **Reset history** asks for confirmation. This allows repeats again, except for a question currently open in a saved board game. Clearing the browser’s site data also clears history. Old single-screen saves contribute their recorded IDs. Earlier phone games did not retain a permanent record.
- Keep IDs stable when updating the bank. Append questions within age blocks. Reordering existing entries changes position-based IDs.

## Family setup

Three pairs is the default. Players 2 and 4 are set to the younger and older child respectively. Change the names, tap a character to cycle it, and choose 3 baubles for a quick trial or 6 for a full game. Take turns using one screen. Cast or connect the laptop to the TV if desired. Each side has one swap. A failed final passes play to the next side. The final ends as soon as three answers are right or three are wrong.

## Development and future hosting

- public/engine.js runs the same game rules locally and on the server. public/game.js draws the host board. public/network.js handles the lobby, reconnection and phone UI. server.js coordinates rooms and generates QR codes locally.
- public/questions.js holds the question pack. Each category has three separate age blocks (100 Junior, 100 Challenger and 160 Adult). The first answer is correct before shuffling. A ~ separates a picture clue from the prompt. Use trusted content only. Exhausted pools stay unavailable until the host resets their history.
- Run `npm test` for the nine game configurations and live Socket.IO checks on port 3187. Set TEST_PORT if necessary.
- For Render use a **Web Service** with a single Node instance. Use the folder containing package.json as the root. Build with `npm ci && npm run build` and start with `npm start`. Visit the hosted HTTPS address to create the room. Use the same address on phones. A restart or new deployment clears active rooms. This project has not been deployed.

## UK round references

- https://www.glasgow2026.com/about/finnie
- https://www.teamscotland.scot/finnie-unveiled-as-glasgow-2026-mascot/
- https://www.scottishathletics.org.uk/year-to-go-mascot/
- https://www.brits.co.uk/news/2026/jack-whitehall-is-heading-to-manchester
- https://www.bankofengland.co.uk/news/2026/october/bank-of-england-announces-the-four-animals-that-will-feature-on-our-next-series-of-banknotes
- https://www.royalmint.com/shop/limited-editions/winnie-the-pooh/kindness/
- https://www.gov.uk/government/collections/uk-city-of-culture-2029

- https://www.gov.uk/government/news/premier-league-and-literary-greats-back-national-year-of-reading
- https://www.gov.uk/government/news/full-steam-ahead-for-great-british-railways-as-first-branded-train-unveiled
- https://www.icc-cricket.com/media-releases/full-schedule-unveiled-for-icc-women-s-t20-world-cup-2026
- https://www.icc-cricket.com/media-releases/england-sri-lanka-geared-up-for-opening-match-of-the-icc-women-s-t20-world-cup-2026
- https://www.royalmint.com/aboutus/press-centre/first-coins-of-2026-revealed-by-the-royal-mint/
- https://www.teamgb.com/athlete/matt-weston/373KNIEJTTHmrbQriVsZLV
- https://www.rctcbc.gov.uk/EN/Newsroom/PressReleases/2026/December/CabinetbacksPontypriddsbidtobecomeUKTownofCulture.aspx
- https://www.bafta.org/media-centre/press-releases/winners-announced-2026-film-awards/
- https://www.londonmarathonevents.co.uk/london-marathon/article/2026-tcs-london-marathon-makes-sporting-history-sawe-breaks-landmark-two
- https://www.teamgb.com/article/team-gbs-2026-in-review-the-most-successful-winter-olympics-and-la-2028-hopefuls-shine/1d8XBTqGZ2SDM50u7JzuWI
- https://www.premierleague.com/en/news/4591856
- https://www.royal.uk/news-and-activity/2026-03-31/the-king-and-queen-will-undertake-a-state-visit-to-the-united-states
- https://www.gov.uk/government/publications/visit-a-national-trail-in-england/the-king-charles-iii-england-coast-path-national-trail
- https://thebookerprizes.com/the-booker-library/prize-years/2026
- https://www.eurovision.com/stories/bbc-announces-search-for-burgas-2027-song/

### More UK round references

- [Glasgow 2026 programme and dates](https://www.glasgow2026.com/news/4153255/glasgow-confirmed-as-2026-commonwealth-games-hosts) and [venues](https://helpcentre.glasgow2026.com/hc/en-gb/articles/5003111628191-General-FAQs-Venues)
- [FIFA World Cup 2026 format and hosts](https://gpcustomersupportfwc2026.tickets.fifa.com/hc/en-gb/articles/28783291386653-1-When-and-where-is-the-FIFA-World-Cup-2026-being-held)
- [Royal Mint annual set](https://www.royalmint.com/annual-sets/2026-annual-sets/the-2026-united-kingdom-brilliant-uncirculated-annual-coin-set/) and [HMS Beagle](https://production.royalmint.com/stories/commemorate/a-groundbreaking-voyage-of-exploration/)
- [Elizabeth II centenary](https://www.royal.uk/news-and-activity/2026-04-21/the-100th-anniversary-of-the-birth-of-queen-elizabeth-ii)
- [World Book Day token](https://www.worldbookday.com/wp-content/uploads/2026/02/2026-digital-token-UK.pdf)
- [Brooklands Grand Prix centenary](https://www.brooklandsmuseum.com/whats-on/calendar/grand-prix-centenary-special-event-2026-ticket-holder-information/)
- [History of British television](https://blog.scienceandmediamuseum.org.uk/history-of-british-television-timeline/)
- [UK bank holidays](https://www.gov.uk/bank-holidays)
- [2026 BAFTA Television Awards](https://www.bafta.org/media-centre/press-releases/winners-2026-tv-awards/)
- [2026 BRIT Awards](https://www.brits.co.uk/news/2026/the-brit-awards-2026-winners)
- [Women’s T20 World Cup venues](https://www.icc-cricket.com/media-releases/icc-women-s-t20-world-cup-2026-the-venues)
