WHO DOES THIS HELP?
Someone carrying a wish they have never said out loud. They say it to a booth that asks nothing and keeps nothing, and get a card that turns them gently towards it, with a door into something worth their time. And every one of Clive's sites, which get a front door that is fun to walk through.

# The Qrious Wish Machine: the rules every session reads first

## What this is
One page at theqriouswishmachine.com: a fortune-teller booth. Type a wish, pull the lever, get a card. Nothing is saved, nothing is sent, no AI is called. The plan is `docs/PLAN.md`. The method is `RELAY-KIT.md` in Clive's private hub (the `clive-hub` repo); the public version of it is on qriouscoding.com.

## Who I am
Clive. I am not a coder. Explain every step in plain words, explain any jargon the first time, and give me exact things to paste or click.

## The mode
GO FAST: a save to `main` goes straight onto the live site. THE SAFETY GATE IS HELD TO SAFE RULES inside that: `public/gate.js`, the safety card, the quiet card, the gentle card and `tools/safety-test.js` are never weakened, moved or gone round, and a change a visitor in danger would notice waits for Clive's yes.

## Rules, no exceptions
- No passwords, keys or tokens in any file, any saved change or the chat. The server's login is in GitHub's locked settings and nowhere else. The server's address and login name are not written in any file either.
- This project is PUBLIC: anyone can read every file and every note. Nothing private goes in it.
- No em dashes anywhere. Commas, full stops, hyphens.
- THE PROMISE IS TRUE: "Your wish never leaves this screen. Nothing is kept." No form, no request, no cookie, no storage on the device, no analytics, nothing loaded from another site, no fonts from elsewhere, no embedded players. Only the project's own scripts. `tools/check.sh` holds it to that.
- THE SAFETY GATE COMES FIRST. Every wish goes through `WishGate.check()` before any show, any matching, any card. A wish that sounds like danger gets the safety card and nothing else: no show, no ticket, no fortune, no doors, no golden card. Phrases are only ever added to the gate, never taken away.
- THE TONE RULE for every fortune: it reflects, it never predicts. No promise that a wish will come true. Nothing about health, money or other people's choices presented as foretold. No diet talk and no numbers about bodies. Witness, do not fix. Deadpan, poetic, kind.
- No AI is called, ever. "Would you burn a tree for this?"
- Original look: no real brand's booth and no named arcade character is copied. No photos, no generated images.
- Light: everything a visitor is sent stays under 200 kilobytes.
- It works for everyone: by keyboard alone, with a screen reader (the card is announced when it arrives), with scripts off (the booth, one card, the directory, a link to LineSwiper), with less motion asked for, on a phone held upright (390 by 664) and on a computer (1280 by 800).
- Every link on the shelf is checked to open. Other people's videos are linked through their qrioustherapy.com page, never straight to YouTube.
- Retire, do not delete: what is replaced moves to `retired/` with a line saying why.
- Nothing is built that is not in `docs/PLAN.md` or a brief in `docs/steps/`. A new idea costs one line in `IDEAS.md` first.

## How a change reaches the live site
A save to `main` is live within a few minutes: GitHub runs `bash tools/check.sh` (the safety tests are part of it), then uploads the folder `public/` to the server (`.github/workflows/publish.yml`). Run the quick round yourself first. After the save, open https://theqriouswishmachine.com/ and look. A green tick on GitHub is not proof, and a red cross is not proof either.

## Every session
- Starts by reading `STATUS.md` and `DECISIONS.md`, and reads `DECISIONS.md` before asking Clive anything.
- When Clive decides something, adds one line to `DECISIONS.md`: the date and his words in quotes. Choices made without him go under their own heading there, each easy to undo.
- Writes each piece of work as a brief in `docs/steps/` first, copied from `docs/BRIEF.md`.
- Ends by bringing `STATUS.md` up to date and giving the report in the shape of `docs/REPORT.md`.

## Where things are
| File | What it is |
|---|---|
| `CLAUDE.md` | These rules |
| `STATUS.md` | Now, next, what waits for Clive, known issues |
| `DECISIONS.md` | One line per decision, in his words |
| `IDEAS.md` | Parked ideas |
| `PARTS.md` | What this project offers other builds, one line each; the garage on qriouscoding.com reads it. Keep a part's line true when it changes |
| `docs/PLAN.md` | The plan |
| `docs/RELAY.md` | How a leg runs here, the legs, the baton |
| `docs/steps/` | One brief for each leg |
| `docs/diary/` | The project's own diary |
| `docs/BRIEF.md`, `docs/REPORT.md` | The blank brief, and the shape of every report |
| `public/` | The live site |
| `retired/` | What was replaced: THE DOOR, and the reading page from the one stop |
| `tools/shelf/` | How the shelf and the cards are built; change a card here |
| `public/gate.js` | THE SAFETY GATE |
| `public/switches.js` | A switch for every part (from leg 2) |
| `tools/check.sh`, `tools/safety-test.js` | The quick round, and the safety tests inside it |
| `.github/workflows/publish.yml` | What GitHub does on every save to `main` |
