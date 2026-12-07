# Status

## Now (2026-12-07)

THE BOOTH IS OPEN. Relay 1 is finished: four legs, one stop.

https://theqriouswishmachine.com/ is the booth. Type a wish, pull the lever, get a card.
- 13 themes, 27 common wishes, 168 card lines (66 are Clive's own, from his LineSwiper microbooks).
- 248 doors on the shelf, every link opened on 7 Dec 2026.
- 28 of Clive's songs on the golden list, each with his notice under it.
- The safety gate reads every wish first. Walked live on 7 Dec 2026: nine safety wishes typed by hand, each to its plain card.
- The whole machine weighs about 155 kilobytes of its 200.

The story of the build, the one checklist, every choice made for Clive and every parked card are in `docs/diary/001-the-booth-opens.md`.

## Next

Nothing is running. The next piece of work is Clive's to choose: the gate rework, or card changes by number.

## Waiting for Clive

- A STRAY FOLDER TO DELETE: an early upload left a folder called `public_html` inside the site. It still shows an old copy of the booth and the reading page at `/public_html/`. Delete that one folder at the host's file manager. Nothing else there should be touched.
- THE GATE: "leave the gate for the moment will rework that" (7 Dec 2026). Untouched until he starts.
- CARD CHANGES, any time: open `retired/cards-to-check.html` on a computer and say the number.

## To change a card or the shelf

Change it in `tools/shelf/build_spec.py`, then run the builder (see `tools/shelf/README.md`), then `bash tools/check.sh`, then save.

## Known issues

- A second, older copy of the site answers at `/public_html/` until Clive deletes that stray folder at the host.
- Time 2 Level Up is not in the directory or on the shelf: its address opens to an empty page.
- The scripts-off card and the less-motion styles were checked in the page's source, not by hand in a browser with those settings on.
- The live read at the end of the upload may say "not seen yet". It never fails the run. Open the address yourself.
- If the host's own holding page ever shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry (it should be `./`).
