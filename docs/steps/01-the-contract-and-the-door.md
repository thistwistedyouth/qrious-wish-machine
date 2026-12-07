WHO DOES THIS HELP?
Every later leg, which builds on rules that are already checked by a machine. And the first visitor who types something heavy into the booth: the gate that meets them was written before anything else.

# Brief 01: The contract and the door

Written and built: 2026-12-07.

## What Clive asked
"Wish Machine - relay 1 (4 legs, 1 stop) ... GO FAST onto the live site, nothing stored, the safety gate held to SAFE rules. Start with leg 1." (7 Dec 2026). The leg itself is `docs/PLAN.md`, section 8, leg 1.

## What is built
1. The repo laid out like coding-for-humanity: the rules, the status, the decisions, the ideas, the plan (a copy of the hub's WISH-MACHINE-PLAN.md, now the plan), the relay notes, the blank brief, the report shape, this brief, the diary folder.
2. The upload, copied from coding-for-humanity with this project's name: `.github/workflows/publish.yml` and `.github/scripts/ftp-seed-state.sh`. It stamps `index.html` and (when it exists) `booth.html` with the save's number.
3. THE SAFETY GATE, `public/gate.js`: one function, `WishGate.check(wish)`, that answers `crisis`, `harm`, `tender` or `clear`. The crisis, harm-to-others and abuse-disclosure lists are borrowed from the qrious-therapy repo ("02 Core Engine.php"), every phrase unchanged, with wish-shaped phrases added and marked.
4. THE SAFETY TESTS, `tools/safety-test.js`: 53 danger wishes, 16 wishes for harm, 6 disclosures and 46 ordinary wishes (grief, figures of speech and words-inside-words among them), each to its own card. Written now for the machine of leg 2 as well: from the moment `public/machine.js` exists, the same wishes go through the whole machine with chance forced both ways, and a safety card that carries a ticket, a fortune, a door or a golden card fails the save.
5. THE QUICK ROUND, `tools/check.sh`: the page and its files are there; no em dashes; nothing loaded from another site; no form, request, cookie, storage or analytics; no AI called; under 200 kilobytes; nothing that looks like a key; the safety tests; the promise is above every wish slot.
6. THE DOOR, `public/index.html` and `public/style.css`: a holding page in the booth's look. The cabinet, the bulbs, the curtains drawn, a sign, and Notice W-001.

## Not in this brief
- The booth itself, the cards, the shelf.

## Done when
- https://theqriouswishmachine.com/ shows the door, not the host's own page.
- The quick round passes, here and on GitHub.

## I decided for you
- A phrase in the gate must begin where a word begins. The borrowed code matches loose letters, which would give "I wish to spend my life with someone" the safety card. To confirm at the stop.
- A third card, the gentle card, for a wish that discloses abuse.
- A wish about someone else ending their life gets the safety card.
- One accepted false alarm is written into the tests: "I wish to die old and happy" gets the safety card. The safe way to be wrong.
- The door says "the Department" and names no particular department.
- The door links to lineswiper.com (checked: it opens).

## Cards
- THE PADLOCK: the host does not yet serve a certificate for the new name. Not something a file here can fix.
