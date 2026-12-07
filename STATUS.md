# Status

## Now (2026-12-07)

RELAY 1 IS RUNNING. Legs 1 and 2 are done and saved. The booth works at `public/booth.html` with placeholder cards: the lever, the show, the ticket, the hour, the sound button, the golden card, the directory, and the three plain cards behind the safety gate.

NOTHING IS LIVE YET: the server refuses the upload's login (see Known issues). The host's own "brand new" page is still what the address shows.

## Next

1. Leg 3: the shelf, the songs and the cards. Then THE ONE STOP, with a checklist for Clive.
2. Leg 4, after Clive's reply: his changes by number, and the booth moves to the front page.

## Waiting for Clive

- THE UPLOAD'S LOGIN: re-enter `FTP_USERNAME` and `FTP_PASSWORD` in the repo's settings on GitHub (Settings, Secrets and variables, Actions), and check FTP is unlocked at the host. Then any save, or "Run workflow" on the Actions page, puts everything live.

## Known issues

- THE UPLOAD IS REFUSED: "FTP login refused" on every save since leg 1 (7 Dec 2026). The quick round passes; the server turns the login away.
- THE PADLOCK: the host is not yet serving a certificate for theqriouswishmachine.com (7 Dec 2026), so a browser may warn before opening it. A setting at the host, not in this project.
- The live read at the end of the upload may say "not seen yet" while the name and its padlock are new. It never fails the run.
- If the host's own holding page still shows after an upload, the upload went to the wrong folder: check the `FTP_FOLDER` entry.
