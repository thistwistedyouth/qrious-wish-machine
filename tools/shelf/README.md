# The shelf builder

This folder is how `public/shelf.js`, `public/cards.js` and `public/check-data.js` were made (leg 3).
Nothing here is uploaded: only `public/` goes to the live site.

- `build_spec.py` - the choices: which microbooks, songs, videos and pages are on the shelf, which
  themes each answers, every card line, every common wish, the hour lines. **To change a card or
  the shelf, change it here, then run the builder.** (A quick one-line fix can also be made straight
  in `public/cards.js` or `public/shelf.js`, but the next build would undo it, so make it here too.)
- `ls_books.json` - Clive's LineSwiper microbooks as published (title, link, opening description),
  read on 7 Dec 2026 from the site's own public list. Clive's own card lines are checked against it.
- `qt_videos.json` - the Qrious Therapy video library as published, read the same day.
- `linkcheck.json` - the result of opening every shelf link (all 248 opened).
- `build.py` - reads the above and writes the three files in `public/`.

Run it from the top of the repo:

    python -I -X utf8 tools/shelf/build.py tools/shelf public

Add `--check-links` to open every link again (takes a few minutes). Anything that does not open
is left off the shelf and listed on the reading page. Then run `bash tools/check.sh`.
