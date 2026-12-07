# Decisions

One line for each decision Clive made, with its date and his words. Read this before asking him anything.

## Clive's own (7 Dec 2026, from the chat where he bought the domain)

- 7 Dec 2026: He bought theqriouswishmachine.com "to weave into all these projects". It should be "fun and clever to use" and link people "to all my other projects". The relay starts tonight: "lets show what we can do".
- 7 Dec 2026: SCOPE. The machine only. Type a wish, pull the lever, get a card. Nothing saved.
- 7 Dec 2026: THE CARD. A short fortune line, then "your reading continues" with a LineSwiper microbook, then another door.
- 7 Dec 2026: THE LOOK. A fortune-teller booth. A mysterious arcade booth that prints you a card.
- 7 Dec 2026: THE WORDS. A mix: some from his own archive, the rest drafted in the Department voice.
- 7 Dec 2026: THE MICROBOOKS. A hand-picked set, matched to wish themes.
- 7 Dec 2026: THE ARCHIVE. The lineswiper repo, the live lineswiper.com site, the clive-creative repo.
- 7 Dec 2026: RELEVANT LINKS. "can you pick relevant links for them eg a book or a video or a page?" Yes: the shelf.
- 7 Dec 2026: HIS SONGS. Link to his Subject Zero songs, picked "judging by title".
- 7 Dec 2026: Yes to all seven extras: a second door on every card, the "other rooms" directory, the filed wish ticket, bespoke cards for the most common wishes, a rare golden card, the booth knowing the hour, sound off by default.
- 7 Dec 2026: THE STANDING YES, given by pasting the baton: "GO FAST onto the live site, nothing stored, the safety gate held to SAFE rules." One stop, after leg 3.
- 7 Dec 2026: THE UPLOAD FOLDER. Asked "Shall I change the FTP_FOLDER setting on GitHub to ./ for you and run the upload again?", he said "Yes, change it". Done; the site went live at the front address.

## Decided for Clive in the plan (each easy to undo)

- The repo is `qrious-wish-machine`, public. GO FAST, with the safety gate held to SAFE rules.
- About 12 themes, about 100 lines, about 25 common wishes, 80 to 200 shelf items. Under 200 kilobytes. A 3-second show at most. The golden card about 1 in 25.
- No figure in the booth, just the booth. A named teller is his to decide later.
- An original look in the Department's spirit, not matched to any other site.

## Decided for Clive by the relay (each easy to undo; the full list is given at the stop)

Leg 1, 7 Dec 2026:
- THE GATE READS WHOLE WORDS. The crisis list borrowed from qrious-therapy matches loose letters, so "I wish to spend my life with someone" fired on "end my life" (it is inside "spEND MY LIFE"), and "spend it all" fired on "end it all". Here a phrase must begin where a word begins. Every borrowed phrase is still in the gate, unchanged, and the tests prove each one still fires. TO CONFIRM at the stop. The same slip is live on qrioustherapy.com (noted in `IDEAS.md`).
- THE GATE HAS MORE PHRASES than the borrowed list: the same things said as a wish ("I wish I was dead", "I wish I had never been born", "I wish I could disappear"). Listed in `public/gate.js`, each marked ADDED.
- A THIRD CARD, THE GENTLE CARD. The plan names two (the safety card, the quiet card). A wish that discloses abuse ("I wish he had never abused me") would otherwise get a deadpan fortune. It gets a gentle card in plain words instead: no fortune, no doors. The phrases are borrowed from qrious-therapy's abuse-disclosure list.
- A wish about someone else ending their life ("I wish my brother had not killed himself") gets the safety card too.
- The door names "the Department" and no particular department.

Leg 2, 7 Dec 2026: see "I decided for you" in `docs/steps/02-the-booth-and-the-safety-gate.md`.

Leg 3, 7 Dec 2026 (the full list, numbered D1 to D21, is on `public/cards-to-check.html` for Clive to confirm):
- A 13TH THEME, MISSING SOMEONE. A wish about someone who has died or gone gets only gentle cards. The theme is marked `gentle` in `public/cards.js`: it wins on a single word, no common wish from another theme can answer it, and it never gets the golden card. The safety tests hold it to that.
- THE SONGS ARE CHOSEN BY CHANNEL, not only by credit. 46 found, 28 on the golden list, 18 left off with reasons. TO CONFIRM.
- CLIVE'S OWN LINES COME FROM HIS LINESWIPER MICROBOOKS (the clive-creative repo has no text yet). A card that uses one sends the reader on to that very book.
- A SONG IS CREDITED AS PUBLISHED ("By Subject Zero"). Clive's name is nowhere on the booth.
- NO ADVICE ON LOOKS, WEIGHT OR HEALTH. Those common wishes get a kind reflection, no numbers, and "the booth is not a doctor".
- THE SHELF IS 248 DOORS, over the plan's "80 to 200", inside the 200 kilobyte limit (the booth weighs about 156).
- TIME 2 LEVEL UP IS LEFT OUT (an empty page).
- THEME WORDS MATCH WHOLE WORDS (a star allows any ending), so "art" does not fire inside "start".
- THE GATE GREW AGAIN: phrases for a wish that tells of being hit or touched, leading to the gentle card. Nothing was taken out.
- THE BUILDER IS KEPT in `tools/shelf/`, with the lists it read, so the shelf can be rebuilt or refreshed.
