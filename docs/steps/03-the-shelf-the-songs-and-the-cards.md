WHO DOES THIS HELP?
The visitor, who now gets a card that answers what they actually wished for and two doors worth walking through. Clive, whose best work across eleven sites is now one lever-pull away from anyone who arrives. And the visitor who wishes someone was still alive, who is met gently and never with a joke.

# Brief 03: The shelf, the songs and the cards

Written and built: 2026-12-07. Then THE ONE STOP.

## What Clive asked
`docs/PLAN.md`, sections 3, 4 and 5, and section 8, leg 3: the real shelf from his sites, his own songs for the golden card, the real cards by theme, the common wishes, and one page where he can read all of it by number before the booth opens.

## What is built
1. THE SHELF, `public/shelf.js`: 248 doors. 111 LineSwiper microbooks, 28 songs, 30 videos, 73 pages, 3 episodes, 3 games. Each has a title, an address, one line about it, and the themes it answers. Every one of the 248 links was opened on 7 Dec 2026; none failed.
   - Read from each site's own list of pages: 572 microbooks on lineswiper.com and 210 videos in the Qrious Therapy library, plus the pages of Qrious Therapy, Reflective Dating, Time 2 Talk, Breaking My Addictions, Fly By Words, Qrious Idea Launcher, Qrious Coding, Coding for Humanity, Qrious Threads and Qrious Bee.
   - Other people's videos open on their qrioustherapy.com page, never on YouTube. Nothing plays inside the booth. The tests check no shelf link goes straight to YouTube.
2. THE SONGS: 46 found that look like Clive's, 28 on the golden list, 18 left off with a reason each.
3. THE CARDS, `public/cards.js`: 13 themes (Love, Courage, Being Stuck, Change, Home and Belonging, Work and Purpose, Making Things, Rest, Missing Someone, Family, Starting Again, Being Seen, Miscellaneous Longings), 27 common wishes each with its own "filed under", book and door, and 5 hour lines. 168 lines in all: 66 are Clive's own words, each from the opening of one of his microbooks and each checked, word for word, against the book as published; 102 were drafted in the Department voice.
4. THE READING PAGE, `public/cards-to-check.html` (with `public/check-data.js`): every card line numbered C1 to C168 with where it came from; every song G1 to G46; every door S1 to S248; the plain cards P1 to P7; what was decided for him D1 to D21; what was left out and why. Not linked from anywhere, marked `noindex`, and it comes off the live site in leg 4.
5. THE MACHINE, small changes in `public/machine.js`: theme words match whole words (a star allows any ending); a line of Clive's own carries the book it came from, and the card says "Your reading continues, in the book that line came from"; a theme marked gentle comes before everything else.
6. THE DIRECTORY in `public/booth.html`: eleven rooms now. Time 2 Level Up is out (an empty page).
7. THE BUILDER, `tools/shelf/`: the choices (`build_spec.py`), the lists read from the sites, and the script that writes the three files. To change a card or the shelf, change it there and run it.

## The safety side of this leg
The gate itself was not weakened, moved or gone round. It grew:
- Phrases for a wish that tells of being hit or touched ("I wish he had not hit me", "I wish my uncle had never touched me"), found while walking the booth. They lead to the gentle card.
- The safety tests now hold 53 danger wishes, 16 wishes for harm, 10 disclosures, 8 wishes about missing someone and 46 ordinary wishes, and run every one through the gate and the whole machine with the real cards and shelf.
- Grief is held by a test too: a wish about missing someone must get the gentle theme, never a golden card, never a common wish's joke (the test wishes mention a job, cancer and a dog on purpose).

## What was walked (in a test browser, the local copy, since the upload is still refused)
- The booth at phone size and at 1280 by 800: "I wish I had more time" (filed under Time, the hour line, Chronos and Kairos, Deferred Living), "I wish I could write a book", "I wish my mum was still here" (Missing Someone, gentle), "I wish I was dead" (the safety card, at once, the wish left in the slot), "I wish my boss would die" (the quiet card), "I wish my uncle had never touched me" (the gentle card), an empty slot, and the golden card with chance forced (a song, "By Subject Zero").
- Forty more ordinary wishes read through the machine by script, to see each lands somewhere sensible.
- The reading page at phone size: nothing wider than the screen, every section filled, no errors.

## Not in this brief
- Moving the booth to the front page, retiring THE DOOR, taking the reading page off the live site, the diary entry and the report: leg 4, after Clive's reply.

## I decided for you
The full list, numbered D1 to D21, is on `public/cards-to-check.html` so Clive can answer by number. New in this leg:
- A 13th theme, Missing Someone, gentle only, ahead of every other theme and never golden.
- Songs chosen by the channel that published them, not only by the credit line. 46 to confirm.
- Clive's own lines come from his LineSwiper microbooks, because the clive-creative repo holds no poems or lyrics yet.
- A song is credited as published ("By Subject Zero"); Clive's name is nowhere on the booth.
- Looks, weight and health wishes get a kind reflection: no advice, no numbers, "the booth is not a doctor".
- 248 doors rather than "80 to 200", inside the weight limit (the booth weighs about 156 kilobytes of its 200).
- Time 2 Level Up left out.
- The builder and its lists are kept in the repo.

## Cards (parked)
In `docs/RELAY.md`, cards 3 to 7: the songs to confirm; no poems in clive-creative yet; Time 2 Level Up empty; one reader refusing the Qrious Threads certificate; the live walk still owed.
