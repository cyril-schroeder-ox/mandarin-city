# Rénshēng (人生)

A life game for learning to read Chinese. You start as a baby at home, go to school, university and on a year of travel, then move to a city street of your own with a job, shops and a metro. After that come a career, marriage, a child, retirement and grandchildren, and a photo album of the whole life closes it. Everyone speaks and writes Chinese; tap any word for pinyin and meaning. Each stage has its own words and games, and ends with a life event once 85% of its words have been read without help. It runs in the browser, works offline after the first visit and installs as an app.

Live: https://cyril-schroeder-ox.github.io/mandarin-city/

It shares no progress with Dú. It covers many of the same words and sentences, and plays Dú's recorded clips when they are already on the device.

- `src/js/10-life.js`: the stages of life with their word lists, progress, and the learning rounds the games share.
- `src/js/11-baby.js`: the family home and its games; nine calm ones (bubbles, shadows, bedtime, stacking cubes …) are in `79-calm.js`, the cloth tiger in `80-tiger.js`. `12-kid.js`: the school lane. `13-school.js`: lessons and the exam. `14-more.js`: animals, clothes, sky, hobbies, buses, geography, science, music, time.
- `src/js/15-grown.js`: shared parts of the later stages (word sentences, day plan, milestone, chats, notices, streets built from a list). `16-teen.js`, `17-student.js`, `18-travel.js`, `19-career.js`, `20-family.js` (married, parent), `21-elder.js` (retired, grandparent, the album and a new life): their words, streets and games.
- `src/js/03-world.js` to `08-home.js`: isometric drawing, walking, and the city street.
- `src/js/09-recall.js`: the journal, and blocks, homework or mahjong, where journal words come back at growing intervals.
- `src/js/00-content.js`: dishes, goods, messages, stations. Chinese is written with a space between words.
- `src/js/22-pedia.js`: the encyclopedia 百科: sets by topic and by stage of life, rounds, the map, and the daily finds in the street. `23-games.js` to `25-games3.js`: the mini games behind the games button, each an entry of `ARCADE`; `src/data/games.json` holds character parts, look-alikes and riddle answers. `26-hosts.js` says at which place of which stage a game turns up, and offers games for the recall when they are due; `TRYALL` lists games not met yet, for testing. `27-notes.js`: culture notes, everyday Chinese beside its textbook form and text messages (`src/data/notes/`), on the shelves, on word cards, after visits, and as the games `slang` and `chat`. `28-signs.js`: shop signs in real lettering (the fonts are subset to them by `assets.sh`) and a phone with seven apps, each a short errand of `tapOn` screens. `29-cases.js`: detective stories made of documents. `30-alone.js`: a day in a city without English, with a review at the end. `31-today.js`: the first opening of a real day: greeting, streak (with freezes for missed days) and the daily revision. `32-trips.js`: trips to nine mainland cities, Hong Kong, Taipei, Macau, Singapore and Kuala Lumpur (`src/data/notes/trips.txt`), as the game `trip` and from the city pages of the encyclopedia. `47-night.js`: a station and a night train. `48-dumpling.js`: the dumpling shop (game `rush`). `49-letters.js`: a love story in letters. `99-boot.js` starts the game.
- `src/js/50-typing.js`: writing with pinyin as on a Chinese keyboard (candidates, tone numbers, as in the reader), used in the recall, the daily revision, chats and its own game. `typeReady` says when a word is written, `typeShare` how many of them.
- `src/js/51-listen.js`: listening (word, phrase, sentence, dialogue) and making sentences (order, fill in, write), from `src/data/notes/sentences.txt`, which is sorted by stage of life and explains its own format. `B:` and `C:` lines are recorded by other voices. The speed dial (`RATE`, 02-words.js) applies to everything that is said.
- `src/js/52-first-words.js`: the first two stages by ear: hear a word, tap the thing, see it written, then read it.
- `src/js/53-five.js`: the five-minute day (reviews, eight new words or as many as set, until the whole encyclopedia has come up, a short game, an end), the recap after a dozen new words, and the bonus story in `src/data/notes/story.txt`: a line a day, a chapter every seventh day in a row.
- `src/js/54-partner.js`, `55-notes.js`: notes to each other between the three games, as a code in a link. The first file is the same in all of them; do not change it here.
- `src/js/56-sync.js`, `57-devices.js`: the same life on several devices, through a private GitHub gist of the player's own. The first file is the same in the Spanish game; the second says how this game's progress is merged. `tests/sync.mjs` plays two devices against a pretend GitHub.
- `src/js/58-walk.js`: walking with arrows, WASD or a joystick on touch screens.
- `src/js/59-ride.js`: the taxi ride, which follows the taxi app: giving directions on a map seen from above, talking with the driver, stopping, paying.
- `src/data/pedia/`, `common/`, `texts/`: what the encyclopedia is made of: entries with a clue, common words with a sentence, texts as they stand on signs, menus and labels. `src/pedia.py` cuts the Chinese into words, looks each up, adds sentences from Dú's texts for further common words, and writes `pedia.json`, `dict2.json` and `chars2.json`. `fix.txt` corrects meanings and readings, `readings.txt` holds the characters with two readings and what decides between them (a reading, then the pattern around the character), `cuts.txt` the cutting, `shelves.txt` ties sets to stages. `python3 src/pedia.py -v` prints everything worth a second look.
- `src/data/gloss.json`: words missing from Dú's dictionary, or used here in another sense.
- `src/data/words.txt`, `chars.txt`, `parts.txt`, `senses.txt`: meanings written for a learner, the taught one first. They replace the dictionaries' for words, single characters, character parts and the further senses on a card (`cards.mjs`, `build.mjs`).
- `src/build.mjs`: builds the repository root (served by GitHub Pages) and `dist/claude/` (Claude artifact). Do not edit the built files by hand.

      node src/build.mjs          # rebuild
      node src/build.mjs --dict   # after adding words; needs mandarin-reader next to this repository
      node src/cards.mjs          # after new words: what the word cards show (senses, expressions, parts) from Dú's dictionary
      python3 src/pedia.py        # after changing the encyclopedia; needs jieba, pypinyin and CC-CEDICT
      sh src/assets.sh            # after adding characters: fonts and icons
      node src/words.mjs w.json && python3 src/audio.py w.json <kokoro-multi-lang-v1_0>   # after new words: the voice for the listen button, into audio/; OLD=<the previous w.json> also records again what is read differently since; VOICE=1 also records again the clauses the voice misreads by itself (it is then given the sounds)
      npm install playwright && node tests/run.mjs

Fonts: Noto Sans SC, LXGW WenKai and Zhi Mang Xing (SIL Open Font License), subset. Meanings from CC-CEDICT (CC BY-SA 4.0), characters from Make Me a Hanzi. The outline of the map is from Natural Earth (public domain). Stroke data in `src/data/strokes.json` from hanzi-writer-data (Arphic Public License).
