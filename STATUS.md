# Status

## Now (2026-12-07)

RELAY 1 IS AT ITS ONE STOP, WAITING FOR CLIVE. Legs 1, 2 and 3 are done and saved.

The booth works at `public/booth.html` with the real cards and the real shelf:
- 13 themes, 27 common wishes, 168 card lines (66 are Clive's own, from his LineSwiper microbooks; the rest drafted in the Department voice).
- 248 doors on the shelf (111 microbooks, 28 songs, 30 videos, 73 pages, 3 episodes, 3 games), every link opened on 7 Dec 2026.
- 28 of Clive's songs on the golden list.
- Everything is laid out, numbered, for Clive to read at `public/cards-to-check.html`.

NOTHING IS LIVE YET: the server refuses the upload's login (see Known issues). The host's own "brand new" page is still what the address shows.

## Next

1. Clive reads the stop checklist and replies "go", or with changes by number.
2. Leg 4: his changes; the booth moves to the front page; THE DOOR is retired (kept in the repo); `cards-to-check.html` and `check-data.js` come off the live site; every screen is walked; the diary entry and the report are written.

## Waiting for Clive

- THE UPLOAD'S LOGIN: re-enter `FTP_USERNAME` and `FTP_PASSWORD` in the repo's settings on GitHub (Settings, Secrets and variables, Actions), and check FTP is unlocked at the host. Then "Run workflow" on the Actions page puts everything live.
- THE STOP CHECKLIST: open the booth on a phone, read `cards-to-check.html`, reply "go" or changes by number.
- To confirm: the 46 songs (G1 to G46), and the "decided for you" list (D1 to D21), both on `cards-to-check.html`.

## To change a card or the shelf

Change it in `tools/shelf/build_spec.py`, then run the builder (see `tools/shelf/README.md`), then `bash tools/check.sh`.

## Known issues

- THE UPLOAD IS REFUSED: "FTP login refused" on every save since leg 1 (7 Dec 2026). The quick round passes; the server turns the login away.
- THE PADLOCK: the host is not yet serving a certificate for theqriouswishmachine.com (7 Dec 2026), so a browser may warn before opening it. A setting at the host, not in this project.
- The live read at the end of the upload may say "not seen yet" while the name and its padlock are new. It never fails the run.
- If the host's own holding page still shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry.
