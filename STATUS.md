# Status

## Now (2026-12-07)

RELAY 1 IS RUNNING. Leg 1 (the contract and the door) is done: the holding page is the front page, the safety gate and its tests are written and guard every save from here, and the upload runs on every save to `main`.

The booth itself is not built yet. Leg 2 builds it at `public/booth.html`, unlinked.

## Next

1. Leg 2: the booth and the safety gate, at `/booth.html`.
2. Leg 3: the shelf, the songs and the cards. Then THE ONE STOP, with a checklist for Clive.
3. Leg 4, after Clive's reply: his changes by number, and the booth moves to the front page.

## Waiting for Clive

- Nothing until the stop after leg 3.

## Known issues

- THE PADLOCK: the host is not yet serving a certificate for theqriouswishmachine.com (7 Dec 2026), so a browser may warn before opening it. A setting at the host, not in this project.
- The live read at the end of the upload may say "not seen yet" while the name and its padlock are new. It never fails the run.
- If the host's own holding page still shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry.
