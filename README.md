# Thameen

*Thameen* (ثمين) means precious.

A Ramadan companion built around **one Name of Allah a day**, made for the BuildGood Ramadan Buildathon (Moonshot track).

Exhausted Muslims (working adults, parents, students) often lose their dead moments to scrolling. Thameen replaces that with a short daily loop: meet a Name of Allah, see where it appears in the Quran, live by it, and make it your dua. Short daily facts and family games fill the afternoon slump and the time after iftar.

## What's in the app

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | One calm home screen. Today's Name sits in the sky, a firefly glows brighter each night you finish a Name, and "Something heavy today?" maps a feeling to a Name. |
| Name cards | `al-wakeel-card.html`, `al-fattah-card.html`, `al-jabbar-card.html`, `al-shakur-card.html` | Tap-through cards: meaning, Quran and Sunnah, reflections, living by the Name, dua, and a video to learn more. |
| Did you know? | `nuggets.html` | Five short, sourced pieces a day, each on its own geometric tile. The five tiles join into the day's pattern and a 30-day Ramadan mosaic. Then it stops, on purpose. |
| Games | `games.html` | **Guess Who** (clues from hard to easy, scores on paper) and **Family Board** (a two-team quiz board that keeps score). |

## Design

- **The sky follows the time of day:** dawn, day, sunset and night, each with its own palette (`theme.css`, `theme.js`). A switch at the bottom of the home screen lets you preview each one.
- **The firefly** keeps count of the nights you complete a Name card and glows brighter as Ramadan goes on.
- Type: Cormorant Garamond for headings, Manrope for text, Amiri for Arabic.
- Shared files: `theme.css`, `theme.js` (every page) and `card.css` (Name cards).

## Running it

There is no build step and nothing to install. Every page is plain HTML, CSS and JavaScript.

- Open `index.html` in a browser, or
- Serve the folder with any static server, for example `python3 -m http.server`, then visit `http://localhost:8000`.

It works on GitHub Pages as is: push the folder and enable Pages on the branch.

Fonts load from Google Fonts (Cormorant Garamond, Manrope, Amiri). Without an internet connection the pages fall back to system fonts.

## Adding content

All content sits in plain JavaScript arrays at the top of each page's script, so new items need no other code changes.

- **Nuggets:** add an object to `NUGGETS` in `nuggets.html` (`kind`, `title`, `body` or `quote`, optional `discovery` and `prompt`, `source`, `url`).
- **Guess Who:** add a figure to `WHO_AM_I` in `games.html`. Each figure has one or more `sets` of three clues (hard, medium, easy), and sets rotate between plays.
- **Family Board:** edit `BOARD` in `games.html` (four categories of four questions).
- **Names:** each Name is its own card file. Add the new file and list it in `NAMES` in `index.html`.

## Content and sourcing

- Quran references and hadith were checked against classical sources through the Qaf library. Each item links to the passage it was checked against.
- Hadith are sahih unless a grading is shown (one nugget is graded hasan, and says so).
- Quran translations in the cards are placeholders, to be replaced by the Quran Foundation API.
- English renderings of hadith and classical quotes are the team's own unless credited.
- No prophets or Companions are depicted. Artwork is sky, skyline and geometric pattern only.

## Credits

- Learn-more videos: Yaqeen Institute (Dr. Omar Suleiman), AlMaghrib Institute, Ali Hammuda.
- Al-Fattah reflection paraphrased from Jinan Yousuf's book.

## Status

Hackathon build: 4 Names of Allah, 32 "Did you know?" pieces, Guess Who (10 figures) and the Family Board. Still open: a final name for the board game and a few items for Al-Jabbar.
