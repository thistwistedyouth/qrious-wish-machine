# Status

## Now (2026-12-07)

RELAY 1 IS AT ITS ONE STOP, WAITING FOR CLIVE. Legs 1, 2 and 3 are done and saved.

The booth works at `public/booth.html` with the real cards and the real shelf:
- 13 themes, 27 common wishes, 168 card lines (66 are Clive's own, from his LineSwiper microbooks; the rest drafted in the Department voice).
- 248 doors on the shelf (111 microbooks, 28 songs, 30 videos, 73 pages, 3 episodes, 3 games), every link opened on 7 Dec 2026.
- 28 of Clive's songs on the golden list.
- Everything is laid out, numbered, for Clive to read at `public/cards-to-check.html`.

IT IS LIVE. The front page is THE DOOR (https://theqriouswishmachine.com/). The booth is at https://theqriouswishmachine.com/booth.html and the reading page at https://theqriouswishmachine.com/cards-to-check.html, neither linked from anywhere. The live booth was walked on 7 Dec 2026 with the safety wishes typed by hand.

## Next

1. Clive reads the stop checklist and replies "go", or with changes by number.
2. Leg 4: his changes; the booth moves to the front page; THE DOOR is retired (kept in the repo); `cards-to-check.html` and `check-data.js` come off the live site; every screen is walked; the diary entry and the report are written.

## Waiting for Clive

- A STRAY FOLDER TO DELETE: an early upload left a folder called `public_html` inside the site, holding a full second copy (it answers at `/public_html/booth.html`). Delete that folder at the host's file manager. Nothing else there should be touched.
- THE STOP CHECKLIST: open the booth on a phone, read `cards-to-check.html`, reply "go" or changes by number.
- To confirm: the 46 songs (G1 to G46), and the "decided for you" list (D1 to D21), both on `cards-to-check.html`.

## To change a card or the shelf

Change it in `tools/shelf/build_spec.py`, then run the builder (see `tools/shelf/README.md`), then `bash tools/check.sh`.

## Known issues

- A second copy of the site answers at `/public_html/` until Clive deletes that stray folder at the host (7 Dec 2026). The upload itself is fixed: the `FTP_FOLDER` setting is `./`.
- THE PADLOCK is now in place (checked later on 7 Dec 2026). No longer an issue.
- The live read at the end of the upload may say "not seen yet" while the name and its padlock are new. It never fails the run.
- If the host's own holding page still shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry.
