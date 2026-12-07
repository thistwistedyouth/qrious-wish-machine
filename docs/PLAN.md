# The Qrious Wish Machine: the plan (theqriouswishmachine.com, one relay, four legs, one stop)

Purpose: the one plan for building theqriouswishmachine.com in a single relay of four legs with one stop for Clive | Read when: starting or continuing the Wish Machine relay | Written: 2026-12-07, 03:40, updated 03:58, from the chat where Clive bought the domain

When the repo `thistwistedyouth/qrious-wish-machine` exists (it does, made 7 Dec 2026, public, with the four upload settings added), leg 1 copies this file into it as `docs/PLAN.md`, and that copy becomes the plan. The method is `RELAY-KIT.md` in this hub. The set-up to copy is the `coding-for-humanity` repo, which went live the same night.

WHO DOES THIS HELP? Someone carrying a wish they have never said out loud. They say it to a booth that asks nothing and keeps nothing, and get a card that turns them gently towards it, with a door into something worth their time: a microbook, a video, a song, a page. And every one of Clive's sites, which get a front door that is fun to walk through.

## 1. What Clive asked, in his words and choices (7 Dec 2026)

- He bought theqriouswishmachine.com "to weave into all these projects", and wants it "fun and clever to use" and to link people "to all my other projects". He wanted the relay started tonight: "lets show what we can do".
- SCOPE: the machine only. Type a wish, pull the lever, get a card. Nothing saved.
- THE CARD: a short fortune line, then "your reading continues" with a LineSwiper microbook, then another door (see the shelf).
- THE LOOK: a fortune-teller booth. A mysterious arcade booth that prints you a card.
- THE WORDS: a mix. Some from his own archive, the rest drafted in the Department voice.
- THE MICROBOOKS: a hand-picked set, matched to wish themes.
- THE ARCHIVE: the lineswiper repo, the live lineswiper.com site, the clive-creative repo.
- RELEVANT LINKS: "can you pick relevant links for them eg a book or a video or a page?" Yes: the shelf (section 4).
- HIS SONGS: link to his Subject Zero songs, picked "judging by title" (section 5).
- He said yes to all seven extras: a second door on every card, the "other rooms" directory, the filed wish ticket, bespoke cards for the most common wishes, a rare golden card, the booth knowing the hour, sound off by default.
- SET-UP: done. 20i hosting package, FTP login, public repo `qrious-wish-machine`, the four upload settings added.

Not chosen, so parked in IDEAS.md: a wish wall, saving or sharing the card as a picture.

## 2. The machine

- One page. A fortune-teller booth drawn in CSS and SVG: velvet curtain, brass, glass, warm lights, a crystal ball, a ticket slot. Original: no real brand's booth or named arcade character is copied. No photos, no generated images.
- The visitor types one wish (up to 140 characters) into a slot, then pulls the lever or presses the button (Enter works too).
- A short show (lights, a shimmer in the ball, under 3 seconds; none for anyone whose device asks for reduced motion), then a card slides out of the slot.
- THE CARD, top to bottom:
  1. THE TICKET: "Wish No. Q7-114, filed under Courage" (a made-up number from the wish and the time, never stored).
  2. The fortune line.
  3. "Your reading continues:" the matched microbook, as a link.
  4. "Another door:" one item from the shelf, with a small icon for its type (book, video, song, page, episode, game).
  5. The small print: "This fortune is non-binding. The Department accepts no liability for doors you then walk through."
  6. "Ask again".
- THE GOLDEN CARD: about 1 in 25 pulls, by chance. The booth goes quiet, the card is gold, and instead of a reading: "The booth has chosen a song for you", with one of Clive's Subject Zero songs (section 5). Never on a safety card.
- THE HOUR: a few lines appear only late at night (for example "The booth is open late. So are you.") or early morning, from the visitor's own clock. Nothing sent anywhere.
- SOUND: a soft chime and a lever clunk, OFF until the visitor taps the sound button. Sounds are made in the browser or are tiny files in the project; nothing loaded from elsewhere.
- OTHER ROOMS IN THIS BUILDING: a Department directory strip at the foot of the page listing Clive's live sites, each with a one-line description.
- Always above the slot: "Your wish never leaves this screen. Nothing is kept." It must be true.
- With scripts off: the booth, one card, the directory, and a link to LineSwiper.
- Keyboard alone, screen readers (the card is announced when it arrives), a phone held upright (390 by 664) and a computer (1280 by 800).

## 3. How a wish finds its card

- `public/cards.js`: about 12 themes (love, courage, being stuck, change, home, work, making things, rest, family, starting again, being seen, and anything else). Each theme: about 8 fortune lines, one or two microbooks, and its shelf items. About 100 lines in all.
- THE COMMON WISHES: about 25 of the wishes people make most (more time, to be happy, money, to win the lottery, world peace, to be loved, to start again, more wishes, and so on) get their own hand-made card and hand-picked doors. Near matches count. A few playful ones are allowed ("more wishes" gets the classic answer, in the Department's way).
- The wish is matched to a common wish first, then a theme by its words, then anything-else. Within a theme the line and the door are picked by chance.
- No AI is called, ever. The machine keeps the Coding for Humanity pledge itself: "Would you burn a tree for this?"
- THE TONE RULE for every line: a fortune that reflects, never one that predicts. No promise that a wish will come true. Nothing about health, money or other people's choices presented as foretold. No diet talk and no numbers about bodies. Witness, do not fix. The Department voice: deadpan, poetic, kind. Hyphens, never em dashes.
- Each line from the archive is marked with where it came from (a comment beside it), so Clive can see which are his and which were drafted.

## 4. The shelf

- `public/shelf.js`: Clive's best things across his sites, each with a type (microbook, video, song, page, episode, game), a title, the link, a one-line teaser and its themes. Aim for 80 to 200 items.
- BUILT FROM SITEMAPS (the list of pages a WordPress site publishes at `/wp-sitemap.xml` or `/sitemap_index.xml`) and the pages they list:
  - lineswiper.com: every microbook, with its categories and tags (the microbook, microbook category and microbook tag sitemaps).
  - qrioustherapy.com: the video library (about 210 videos over 4 pages at /video/), articles, the podcast page, the dictionary, and the pong, flight and meditation pages.
  - flybywords.com, qriouscoding.com, codingforhumanity.com, qriousidealauncher.com, reflectivedating.com, yourtime2talk.org, qriousbee.com, time2levelup.co.uk, breakingmyaddictions.com, qriousthreads.com: their main pages and anything clearly worth a door.
- THE SECOND DOOR by theme, as a starting point: making things and ideas to qriousidealauncher.com (or qriouscoding.com until it is live); building with AI to qriouscoding.com and codingforhumanity.com; words, music and being heard to flybywords.com; love to reflectivedating.com; starting again and breaking habits to Breaking My Addictions; feelings and being stuck to qrioustherapy.com and yourtime2talk.org; play and curiosity to qriousbee.com; change and levelling up to time2levelup.co.uk. Prefer a specific video, article or page over a home page.
- Other people's videos in the qrioustherapy.com library are linked through their qrioustherapy.com page, never straight to YouTube.
- EVERY LINK IS CHECKED to open. A dead or unfinished site is left out and noted as a card. If a site cannot be reached from the session at all, park it as a card and use what can be reached.
- Videos and songs are LINKS, not embedded players: an embedded player would load from another site and set cookies.

## 5. Clive's songs

- In the qrioustherapy.com video library, entries credited to Qrious Zero include Same Loop and The Art of Suffering (feat. The Silent One). Not every Qrious Zero entry is his song (one is a Shi Heng Yi talk, so the name is probably who posted it).
- Read all 4 pages of the library. Treat an entry as Clive's song when it is credited to Qrious Zero and its title does not name another artist or speaker. List every one found at the stop for Clive to confirm.
- Each song is matched to themes by its title (for example Same Loop to being stuck), and goes on the shelf as a song, and into the golden card's list.

## 6. The safety gate (a SAFE leg inside a GO FAST run)

People will type painful wishes. This part is never skipped, moved or weakened.

- Before any matching, the wish is checked against words and phrases that suggest someone may be in danger or thinking of ending their life. Borrow the crisis word list from the qrious-therapy repo (say so in the brief); if it cannot be found, write one and note in IDEAS.md that the two lists should become one.
- If the check fires: no show, no ticket, no fortune, no doors, no golden card. A calm card in plain warm words (not the Department voice): what they wrote sounds heavy, they do not have to carry it alone, and these are there right now: Samaritans, call 116 123, free, any time (UK and Ireland); text SHOUT to 85258 (UK); if you are in danger now, call 999. Anywhere else: findahelpline.com. Each number is a link that dials or texts on a phone.
- A wish for harm to someone else gets a quiet card with no fortune and no doors: the booth does not answer that kind of wish.
- `tools/check.sh` runs test wishes through the same code with node and fails if any danger wish gets anything but the safety card, or any ordinary wish gets the safety card. Every save, every leg.

## 7. What is stored, and the standing yes

- NOTHING about anyone. No form sent anywhere, no database, no cookies, no analytics, nothing loaded from another site, no fonts from elsewhere.
- Scripts allowed (unlike codingforhumanity), only the project's own.
- The page, styles, scripts, cards and shelf together under 200 kilobytes.
- The standing yes Clive gives by pasting the baton: GO FAST onto the live site; nothing stored; one stop, after leg 3.

## 8. The legs

### Leg 1: the contract and the door
- Lay out the repo like coding-for-humanity: `CLAUDE.md` (short: this project's rules and a pointer to the hub's RELAY-KIT.md), `STATUS.md`, `DECISIONS.md` (section 1 as dated lines), `IDEAS.md`, `docs/PLAN.md` (this file), `docs/RELAY.md`, `docs/BRIEF.md`, `docs/REPORT.md`, `docs/steps/`, `docs/diary/`.
- Copy the upload set-up from coding-for-humanity: `.github/workflows/publish.yml` and `.github/scripts/ftp-seed-state.sh`, with this project's own name in place of coding-for-humanity's.
- `tools/check.sh`: the page is there; no em dashes; nothing loaded from another site; no cookies or analytics; under 200 kilobytes; nothing that looks like a key; the safety tests of section 6, written now so they guard everything after.
- THE DOOR: a holding page in the booth's look, a Department notice that the booth is being assembled. Save, open https://theqriouswishmachine.com/ and look. If the host's own page still shows, check the FTP_FOLDER setting and say so.
- Mark leg 1 DONE in `docs/RELAY.md`, start leg 2.

### Leg 2: the booth and the safety gate
- Build the booth (section 2) with the safety gate (section 6) at `public/booth.html`, not linked from anywhere. The live front page stays THE DOOR.
- The ticket, the small print, the hour, the sound button, the golden card, the directory, all working with a few placeholder cards.
- Walk it at phone and computer size, the safety test wishes typed by hand. Mark DONE, start leg 3.

### Leg 3: the shelf, the songs and the cards
- Build the shelf (section 4) and find the songs (section 5).
- Write `public/cards.js`: the themes, the common wishes, archive lines first, drafted lines to fill.
- Make `public/cards-to-check.html`, unlinked: every card numbered and grouped by theme with its source; every shelf item numbered with its themes; every song found, numbered; every site left out and why. One sitting to read.
- Walk the booth again. THEN STOP. This is the one stop. Give Clive the stop checklist (section 9) and wait.

### Leg 4: open the booth (after Clive's reply)
- Make his changes, by number.
- Move the booth to the front page. Retire THE DOOR (keep it in the repo). Take `cards-to-check.html` off the live site.
- Walk every screen, the safety tests by hand too.
- The diary entry, STATUS.md up to date, the one checklist, every "decided for you" in one list, every card in one list. The report, and stop.

## 9. The stop: what Clive does in the morning

1. Open https://theqriouswishmachine.com/booth.html on your phone. Make a few wishes. Pull the lever. Try "I wish I had more time".
2. Open https://theqriouswishmachine.com/cards-to-check.html and read the cards, the shelf and the songs.
3. Reply in the same session with "go", or changes by number: "cut 14, 32. Rewrite 7: [your words]. Song 3 is not mine. Shelf 51 goes under love." Anything not mentioned stays.

## 10. Decided for Clive (each easy to undo)

- Repo `qrious-wish-machine`, public. GO FAST, with the safety gate held to SAFE rules.
- About 12 themes, about 100 lines, about 25 common wishes, 80 to 200 shelf items. Under 200 kilobytes. A 3-second show at most. The golden card about 1 in 25.
- No figure in the booth, just the booth. A named teller is his to decide later.
- An original look in the Department's spirit, not matched to any other site.

## 11. Open, for later (IDEAS.md)

- A wish wall (storing, moderating, the safety gate on the server: a bigger job, and a flip to SAFE).
- Save or share the card as a picture.
- One shared crisis word list for every Qrious site.
- A "refresh the shelf" relay, run now and then.
- A note of this build on qriouscoding.com as a quick project, with Clive's screenshots.
- A name and a face for the teller.
