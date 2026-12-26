# Rénshēng (人生)

A life game for learning to read Chinese. You start as a baby at home, go to school, university and on a year of travel, then move to a city street of your own with a job, shops and a metro. After that come a career, marriage, a child, retirement and grandchildren, and a photo album of the whole life closes it. Everyone speaks and writes Chinese; tap any word for pinyin and meaning. Each stage has its own words and games, and ends with a life event once 85% of its words have been read without help. It runs in the browser, works offline after the first visit and installs as an app.

Live: https://cyril-schroeder-ox.github.io/mandarin-city/

It shares no data with Dú, apart from playing Dú's recorded clips when they are already on the device.

- `src/js/10-life.js`: the stages of life with their word lists, progress, and the learning rounds the games share.
- `src/js/11-baby.js`: the family home and its games. `12-kid.js`: the school lane. `13-school.js`: lessons and the exam. `14-more.js`: animals, clothes, sky, hobbies, buses, geography, science, music, time.
- `src/js/15-grown.js`: shared parts of the later stages (word sentences, day plan, milestone, chats, notices, streets built from a list). `16-teen.js`, `17-student.js`, `18-travel.js`, `19-career.js`, `20-family.js` (married, parent), `21-elder.js` (retired, grandparent, the album and a new life): their words, streets and games.
- `src/js/03-world.js` to `08-home.js`: isometric drawing, walking, and the city street.
- `src/js/09-recall.js`: the journal, and blocks, homework or mahjong, where journal words come back at growing intervals.
- `src/js/00-content.js`: dishes, goods, messages, stations. Chinese is written with a space between words.
- `src/data/gloss.json`: words missing from Dú's dictionary, or used here in another sense.
- `src/build.mjs`: builds the repository root (served by GitHub Pages) and `dist/claude/` (Claude artifact). Do not edit the built files by hand.

      node src/build.mjs          # rebuild
      node src/build.mjs --dict   # after adding words; needs mandarin-reader next to this repository
      sh src/assets.sh            # after adding characters: fonts and icons
      npm install playwright && node tests/run.mjs

Fonts: Noto Sans SC and Zhi Mang Xing (SIL Open Font License), subset. Meanings from CC-CEDICT (CC BY-SA 4.0), characters from Make Me a Hanzi. Stroke data in `src/data/strokes.json` from hanzi-writer-data (Arphic Public License).
