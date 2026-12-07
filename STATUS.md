# Status

## Now (2026-12-07)

RELAY 1 IS AT ITS ONE STOP, WAITING FOR CLIVE. Legs 1, 2 and 3 are done and saved.

The booth works at `public/booth.html` with the real cards and the real shelf:
- 13 themes, 27 common wishes, 168 card lines (66 are Clive's own, from his LineSwiper microbooks; the rest drafted in the Department voice).
- 248 doors on the shelf (111 microbooks, 28 songs, 30 videos, 73 pages, 3 episodes, 3 games), every link opened on 7 Dec 2026.
- 28 of Clive's songs on the golden list.
- Everything is laid out, numbered, for Clive to read at `public/cards-to-check.html`.

THE UPLOAD WORKS NOW, BUT LANDS ONE FOLDER TOO DEEP. The booth is live and walked at https://theqriouswishmachine.com/public_html/booth.html and the reading page at https://theqriouswishmachine.com/public_html/cards-to-check.html. The front address still shows the host's "brand new" page until the `FTP_FOLDER` setting is changed (see Waiting for Clive).

## Next

1. Clive reads the stop checklist and replies "go", or with changes by number.
2. Leg 4: his changes; the booth moves to the front page; THE DOOR is retired (kept in the repo); `cards-to-check.html` and `check-data.js` come off the live site; every screen is walked; the diary entry and the report are written.

## Waiting for Clive

- THE UPLOAD'S FOLDER: on GitHub (the repo, then Settings, Secrets and variables, Actions), change `FTP_FOLDER` to `./` and then "Run workflow" on the Actions page. After that, delete the stray `public_html` folder inside the site at the host's file manager.
- THE STOP CHECKLIST: open the booth on a phone, read `cards-to-check.html`, reply "go" or changes by number.
- To confirm: the 46 songs (G1 to G46), and the "decided for you" list (D1 to D21), both on `cards-to-check.html`.

## To change a card or the shelf

Change it in `tools/shelf/build_spec.py`, then run the builder (see `tools/shelf/README.md`), then `bash tools/check.sh`.

## Known issues

- THE UPLOAD LANDS IN `/public_html/` inside the site (7 Dec 2026): the `FTP_FOLDER` setting names a folder the login is already inside. The login itself is fixed.
- THE PADLOCK is now in place (checked later on 7 Dec 2026). No longer an issue.
- The live read at the end of the upload may say "not seen yet" while the name and its padlock are new. It never fails the run.
- If the host's own holding page still shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry.
