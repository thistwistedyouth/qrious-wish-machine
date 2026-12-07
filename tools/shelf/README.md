# The shelf builder

This folder is how `public/shelf.js` and `public/cards.js` were made (leg 3), and `retired/check-data.js` for the reading page.
Nothing here is uploaded: only `public/` goes to the live site.

- `build_spec.py` - the choices: which microbooks, songs, videos and pages are on the shelf, which
  themes each answers, every card line, every common wish, the hour lines. **To change a card or
  the shelf, change it here, then run the builder.** (A quick one-line fix can also be made straight
  in `public/cards.js` or `public/shelf.js`, but the next build would undo it, so make it here too.)
- `ls_books.json` - Clive's LineSwiper microbooks as published (title, link, opening description),
  read on 7 Dec 2026 from the site's own public list. Clive's own card lines are checked against it.
- `qt_videos.json` - the Qrious Therapy video library as published, read the same day.
- `linkcheck.json` - the result of opening every shelf link (all 248 opened).
- `build.py` - reads the above and writes the two files in `public/`, and `retired/check-data.js`.

To read every card, song and door by number, open `retired/cards-to-check.html` on a computer. It was on the live site for the one stop and came off when the booth opened.

Run it from the top of the repo:

    python -I -X utf8 tools/shelf/build.py tools/shelf public

Add `--check-links` to open every link again (takes a few minutes). Anything that does not open
is left off the shelf and listed on the reading page. Then run `bash tools/check.sh`.
