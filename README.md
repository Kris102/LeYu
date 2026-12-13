<div align="center">

<img src="icon-512.png" width="96" alt="LeYu icon">

# LeYu · 乐语

**Learn languages through the songs you love.**

Synced lyrics with romanization, translation and a tap-to-look-up dictionary,
for Chinese, Japanese, Korean and six more languages.

**[Open LeYu →](https://kris102.github.io/LeYu/)** · [About LeYu](https://kris102.github.io/LeYu/about/)

</div>

<br>

<p align="center"><img src="docs/worlds.webp" alt="LeYu: Anime and K-drama worlds, and songs to keep learning" width="100%"></p>

<table>
<tr>
<td width="50%"><img src="docs/explore.webp" alt="Explore, with picks made for you"></td>
<td width="50%"><img src="docs/words.webp" alt="Saved words with spaced-repetition review"></td>
</tr>
<tr>
<td align="center"><sub><b>Explore</b> · trending charts, levels and picks made for you</sub></td>
<td align="center"><sub><b>Words</b> · every saved word, with the lyric it came from</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/tibetan.webp" alt="The Tibetan section"></td>
<td width="50%"><img src="docs/player.webp" alt="The lyrics player: tap any word for its meaning in that line"></td>
</tr>
<tr>
<td align="center"><sub><b>More languages</b> · Tibetan, Hindi, Nepali, Tagalog, Vietnamese, Thai</sub></td>
<td align="center"><sub><b>Lyrics player</b> · tap any word for its meaning in that line</sub></td>
</tr>
</table>

## What it does

**Sing along and understand every line**
- Lyrics synced to the music, with word-by-word karaoke highlighting
- Romanization for every line: pinyin, romaji, Revised Romanization and more, with optional pinyin above each character
- Translations into the language of your choice
- Tap any word for its meaning, reading and how it's used in that exact line

**Learn**
- Save words to a deck and review them with spaced repetition
- Songs graded by difficulty (HSK levels for Chinese), with a separate level for each language you're learning
- Loop a hard section, slow it down, or change the key to fit your voice (key change works on audio files)

**Discover**
- Live charts for each language, plus hand-picked classics, pop and rap
- A *For you* row that learns what you like, which you can turn off, reset or tune with likes and favourite artists
- Anime and K-drama worlds, and sections for Tibetan, Hindi, Nepali, Tagalog, Vietnamese and Thai

**Make it yours**
- Sign in to sync your words, playlists and settings across devices
- Fix lyrics and timing in a built-in editor
- Dark and light themes

## How it's built

LeYu runs entirely in the browser as a single page, written in plain HTML, CSS and JavaScript with no framework.

| | |
|---|---|
| **Lyrics** | LRCLIB and LyricsPlus, synced line by line and often word by word |
| **Dictionaries** | CC-CEDICT (Chinese), JMdict (Japanese), kengdic (Korean), split into small shards that load on demand |
| **Playback** | YouTube embeds, plus an AudioWorklet pitch shifter for key changes on audio files |
| **Accounts and sync** | Firebase Authentication and Firestore |
| **Charts and levels** | Built ahead of time by Python scripts that grade each song by word frequency and singing speed |
| **AI (optional)** | Gemini for whole-song translation and word notes, using the visitor's own free key |

## Copyright

© 2026 Kris102 ([@toshinnnn](https://instagram.com/toshinnnn)). All rights reserved.

This repository is public so the site can be hosted and viewed. It is **not** open source: no permission is granted to copy, modify, redistribute or reuse the code, design or data. See [LICENSE](LICENSE).

Lyrics, artwork and music belong to their respective owners and are shown from public sources for personal language study.
