# PARTS: what the Wish Machine offers other builds

Purpose: the parts of this project worth taking into another build, one line each | Read when: planning a new build that could borrow from here, or changing a part listed below (keep its line true) | Last true: 2026-12-08

This file is read by the garage on qriouscoding.com (behind the members' door), which lists the parts of every project in one place and points back here. Keep the facts here, not there.

HOW A PART IS TAKEN: copy the files into the new project (never load them from this site), then add one line to the new project's `docs/SOURCES.md`: the file, "qrious-wish-machine" and its path, the save it was copied at, and what was changed. Qrious Fruity's `docs/SOURCES.md` is the model.

THIS REPO IS PUBLIC, so anyone can read these files. A part made of Clive's own words or picks is his: ask him before it goes on a site that is not his.

## Safety

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The safety gate | Reads every word a person types before anything is shown: crisis, abuse told, harm to others, and the quiet and gentle cards that answer | `public/gate.js`; the cards `safetyCard`, `quietCard`, `gentleCard` in `public/booth.js` | Nothing else: plain script | COPY IT WHOLE, WITH ITS TESTS (`tools/safety-test.js`). Read `docs/PLAN.md` section 6 first. Qrious Fruity's copy has grown extra checks since (its `docs/SOURCES.md`): a fix in one does not reach the other |
| The safety test wishes | The danger, harm, disclosure, ordinary and grief messages the gate must pass | `tools/safety-test.js` | Node | Add your own beside them; never drop one |

## Content (lists to reuse)

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The Qrious Therapy video list | 210 videos from the qrioustherapy.com library: page address, title, who by, YouTube id, tags, channel, and a SENSITIVE mark | `tools/shelf/qt_videos.json` | Nothing: data | Respect the sensitive mark. Link other people's videos through their qrioustherapy.com page, not straight to YouTube (`docs/PLAN.md` section 4) |
| The LineSwiper microbook list | 572 microbooks: id, link, date, title, categories, tags, access and the opening description | `tools/shelf/ls_books.json` | Nothing: data | A snapshot of 7 Dec 2026; lineswiper.com is the truth. Some books are on hard subjects: Fruity left those out of its pearls |
| Clive's songs | The golden list of his own Subject Zero / Qrious Zero songs | `SONGS` in `tools/shelf/build_spec.py` | Nothing | Credit them as he does |
| The shelf | Clive's best things across his sites, each with a type, title, link, teaser and themes; every link opened before it was shelved | `public/shelf.js` (made by `tools/shelf/build.py` from `build_spec.py`) | Nothing | Change `build_spec.py` and rebuild, or the next build undoes a hand edit |
| The cards | Fortune lines in the Department voice, by theme and by common wish; Clive's own lines marked with their book | `public/cards.js` | Nothing | A fortune that reflects, never one that predicts |

## Plumbing

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The upload on every save | GitHub uploads `public/` to the host by FTP on each save to `main` | `.github/workflows/publish.yml`, `.github/scripts/ftp-seed-state.sh` | The four upload secrets, typed by Clive in GitHub's settings | Put the new project's own name in the copy |
| A switch for every part | Turn any part off by changing one word, and the rest keeps working | `public/switches.js` | Nothing | |
| The quick round | No em dashes, nothing loaded from another site, no cookies, the size cap, nothing that looks like a key, the safety tests | `tools/check.sh` | Bash, Node | |
