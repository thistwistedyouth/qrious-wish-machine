WHO DOES THIS HELP?
Anyone who arrives at theqriouswishmachine.com with a wish: the booth is now the first thing they meet. And anyone the golden card sends to one of Clive's songs, who is told plainly what they are walking into.

# Brief 04: Open the booth (A SAFE LEG)

Written and built: 2026-12-07, after Clive's reply at the one stop.

## What Clive asked (his reply, in his words)
- "Songs are all mine"
- "perhaps add a warning that they are being directed to work from The departments subject zero. All lyrics are provided for contemplation..."
- "leave the gate for the moment will rework that."

And `docs/PLAN.md`, section 8, leg 4: make his changes; move the booth to the front page; retire THE DOOR; take the reading page off the live site; walk every screen, the safety tests by hand too; the diary entry, `STATUS.md`, the one checklist, every "decided for you" in one list, every card in one list; the report; stop.

## What is built
1. THE SONG NOTICE. Every song on a card, golden or ordinary, carries one line under it: "Notice: you are being directed to work from the Department's Subject Zero. All lyrics are provided for contemplation." (`public/booth.js`, `SONG_NOTICE`.)
2. THE SONGS: confirmed as his, nothing to change. 28 on the golden list, 18 left off.
3. THE GATE: not touched. `public/gate.js` and `tools/safety-test.js` are byte for byte as they were at the stop.
4. THE BOOTH IS THE FRONT PAGE. `public/booth.html` became `public/index.html`. The "do not list me" mark came off.
5. THE DOOR IS RETIRED to `retired/the-door.html`, with a line in `retired/README.md` saying why.
6. THE READING PAGE IS OFF THE LIVE SITE: `cards-to-check.html` and `check-data.js` moved to `retired/`. The page still opens there on a computer. The quick round now fails if either comes back into `public/`, and checks that the front page is the booth.

## Not in this brief
- Any rework of the gate: Clive's to start.
- Deleting the stray `public_html` folder at the host: Clive's, at the host's file manager.

## I decided for you
See `DECISIONS.md`, "Leg 4". The whole run's choices, the checklist and the parked cards are gathered in `docs/diary/001-the-booth-opens.md`.
