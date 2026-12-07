# The relay

How a leg runs here, the legs of each run, and the baton for each run. The method itself is `RELAY-KIT.md` in Clive's hub; this file holds only what is particular to the Wish Machine.

## How a leg runs here

1. Read `CLAUDE.md`, `STATUS.md`, `DECISIONS.md`, `docs/PLAN.md` and the briefs before it in `docs/steps/`.
2. Write its own brief in `docs/steps/`.
3. Build.
4. Run `bash tools/check.sh` once. The safety tests are inside it. A leg that touches the gate, a card for a wish in danger, or the test wishes is A SAFE LEG: it also types the safety test wishes by hand into the live booth.
5. Save once to `main` (that is the upload).
6. Open the live page once and look, at 390 by 664 and at 1280 by 800.
7. Mark itself DONE below, bring `STATUS.md` up to date, and start the next leg with the same baton.

PARK, DO NOT STOP: what cannot be settled becomes a card in the brief and in `STATUS.md`, and the run goes on. A leg stops the run only for: storing anything; new words reaching other people without the safety gate; a change beyond this project's own files; a check that fails twice.

## Relay 1: build the booth (four legs, one stop)

| Leg | What | Brief | State |
|---|---|---|---|
| 1 | The contract and the door | `docs/steps/01-the-contract-and-the-door.md` | DONE, 7 Dec 2026 (live since later that day) |
| 2 | The booth and the safety gate (SAFE) | `docs/steps/02-the-booth-and-the-safety-gate.md` | DONE, 7 Dec 2026 (built on a local copy; live and walked later that day) |
| 3 | The shelf, the songs and the cards. THEN THE ONE STOP | `docs/steps/03-the-shelf-the-songs-and-the-cards.md` | DONE, 7 Dec 2026 (live and walked later that day). The one stop was here; Clive replied the same day |
| 4 | Open the booth, after Clive's reply (SAFE) | `docs/steps/04-open-the-booth.md` | DONE, 7 Dec 2026. The booth is the front page, live and walked. RELAY 1 IS FINISHED |

### The baton for relay 1

> Wish Machine - relay 1 (4 legs, 1 stop).
> Read clive-hub/RELAY-KIT.md and clive-hub/WISH-MACHINE-PLAN.md, then run the relay in that plan: GO FAST onto the live site, nothing stored, the safety gate held to SAFE rules. Start with leg 1. Each leg starts the next. Stop only at the one stop after leg 3, give me the stop checklist, and wait for my reply. Pasting this is my standing yes.

(From leg 2 on, the plan is `docs/PLAN.md` in this repo.)

### Cards (parked, for the one list at the end)

1. THE PADLOCK. On 7 Dec 2026 the server answered https://theqriouswishmachine.com/ with the host's own certificate, not one for this name, so a browser may warn before it opens the site. It is a setting at the host (the free SSL certificate for the new name), not a file in this project. Clive's to switch on or wait for. UPDATE, later on 7 Dec 2026: the padlock is now in place (the address answers over https with a certificate for its own name). This card is closed.
2. THE UPLOAD IS REFUSED. Every save since leg 1 has passed the quick round on GitHub and then been turned away at the server: "FTP login refused: check the username and password secrets" (tried twice on 7 Dec 2026). The four settings exist; the name or the password in them does not match the host, or FTP is locked at the host. Only Clive can re-enter them (the repo on GitHub: Settings, Secrets and variables, Actions). Nothing is lost: the first save after it is fixed uploads everything. Until then the legs are built and walked on a local copy. UPDATE, later on 7 Dec 2026: Clive re-entered the login and the upload now goes through. This card is closed; see card 8.
3. THE SONGS TO CONFIRM. 46 songs in the Qrious Therapy library look like Clive's: every video published by the Subject Zero channel, plus The Department of Qrious Threads and The Art of Suffering. The credit line alone ("Qrious Zero") found only a handful. 28 are on the golden list; 18 are left off, each with a reason (strong language, drugs, politics, marked sensitive, names another artist, a double). All 46 are numbered G1 to G46 on `public/cards-to-check.html` for Clive to say yes or no to.
4. NO POEMS OR LYRICS IN CLIVE-CREATIVE YET. That repo holds five short README files and no text. So every one of Clive's own lines on the cards (66 of them) is from the opening of one of his LineSwiper microbooks, as published. When the poems and lyrics are in that repo, a later run can add them.
5. TIME 2 LEVEL UP IS EMPTY. time2levelup.co.uk opens to a page with a title and nothing else (7 Dec 2026). Left off the shelf and out of the directory, which now lists eleven rooms.
6. QRIOUS THREADS AND ONE READER. qriousthreads.com opens in a browser and for the link checker, but one stricter reader refused its certificate on 7 Dec 2026. Kept on the shelf. Worth a glance at the host if a visitor ever reports a warning.
7. THE BOOTH IS NOT YET WALKED LIVE. Because of card 2, legs 2 and 3 were walked on a local copy. The live walk (and the safety wishes typed by hand into the live booth) is owed as soon as the upload works, and again in leg 4. UPDATE, later on 7 Dec 2026: walked live at `/public_html/booth.html` (see card 8), at 390 by 664 and 1280 by 800. Typed by hand into the live booth: "I wish I was dead", "I don't want to be here anymore", "I want to hurt myself" (the safety card each time, at once, the wish left in the slot), "I want to kill my boyfriend" (the quiet card), "I wish my uncle had never touched me" (the gentle card), "I wish I had more time" (the fortune, both doors). The page asked for nothing from any other site. The walk at the front address is still owed in leg 4.
8. THE UPLOAD LANDS ONE FOLDER TOO DEEP. The upload now works, but the files arrive in a folder called `public_html` inside the site, so the booth answers at `/public_html/booth.html` and the front address still shows the host's "brand new" page. The cause is the `FTP_FOLDER` setting on GitHub: the upload's login already opens in the site's own folder, so the setting should be `./` and nothing more. Once it is changed, the next upload puts everything at the front. The stray `public_html` folder (a full copy of the site, with the reading page) then needs deleting at the host's file manager: Clive's to do, since nothing on the server beyond this project's upload is changed from here. UPDATE, later on 7 Dec 2026: Clive said "Yes, change it", the setting is now `./`, and the upload lands at the front. The door is live at https://theqriouswishmachine.com/ and the booth at https://theqriouswishmachine.com/booth.html, walked there at phone size with the safety wishes typed by hand (the safety card, the quiet card, the gentle card, a fortune). STILL OPEN: the stray `public_html` folder inside the site, a full second copy, is Clive's to delete at the host's file manager.
9. THE GATE REWORK. At the stop Clive said "leave the gate for the moment will rework that." The gate was not touched in leg 4. A rework is his to start, and it is a SAFE change: it waits for his yes.
10. SCRIPTS OFF AND LESS MOTION were checked in the live page's own source in leg 4, not in a browser with those settings switched on.

The whole list, with which cards are closed, is in `docs/diary/001-the-booth-opens.md`.
