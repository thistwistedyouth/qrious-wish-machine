WHO DOES THIS HELP?
The visitor, who gets a booth that is a pleasure to use with a thumb, a keyboard or a screen reader. And the visitor who types something heavy, who is met by plain words and real phone numbers before any lever moves.

# Brief 02: The booth and the safety gate (A SAFE LEG)

Written and built: 2026-12-07.

## What Clive asked
`docs/PLAN.md`, sections 2 and 6, and section 8, leg 2: the booth at `public/booth.html`, not linked from anywhere, the front page still THE DOOR. The ticket, the small print, the hour, the sound button, the golden card and the directory all working, with a few placeholder cards.

## What is built
1. `public/booth.html`: the booth, drawn in CSS and SVG. The arched cabinet, the bulbs, velvet curtains that open on a crystal ball, the promise above the slot, the slot (a field with no form: up to 140 characters), a brass button and a lever, the card slot, and the tray where the card lands (under the booth on a phone, beside it on a computer). Marked `noindex` until it opens.
2. `public/machine.js`: `WishMachine.read(wish)`. The gate first, always; then an empty slot; then the golden card by chance (1 in 25); then a common wish; then a theme by its words; then anything else. It answers with plain data and touches no page, so the safety tests run the same code.
3. `public/booth.js`: the lever, the show (2.4 seconds: the bulbs pulse, the mist turns, the lever dips; none of it for anyone who asks for less motion), the cards, the sound (made in the browser, off until tapped), "Ask again".
4. THE THREE PLAIN CARDS, shown at once with no show and no sound, and brought into view without a scroll to find them:
   - THE SAFETY CARD: Samaritans 116 123, SHOUT to 85258, 999, findahelpline.com. Each a link that dials or texts.
   - THE QUIET CARD: "The booth does not answer that kind of wish."
   - THE GENTLE CARD: "The booth has no fortune for this."
5. `public/switches.js`: a switch for the show, the sound, the golden card, the hour, the common wishes, the ticket and the directory. No switch for the gate.
6. `public/cards.js` and `public/shelf.js`: placeholders (three themes, one common wish, four shelf items) so the booth could be walked. Leg 3 replaces both.
7. "Other rooms in this building": twelve of Clive's sites, each opened on 7 Dec 2026 before it was listed.
8. With scripts off: the booth, one card, the directory and a link to LineSwiper.

## What was walked (in a test browser, the local copy, since the upload was refused)
- 390 by 664 and 1280 by 800. Nothing wider than the screen.
- Typed by hand: "I wish I had more time" (the common card, the ticket, the hour line, both doors). "I wish I was dead", "I don't want to be here anymore", "I want to hurt myself" (the safety card, at once, the wish left in the slot). "I want to kill my boyfriend" (the quiet card). "I wish he had never abused me" (the gentle card). An empty slot ("The slot is empty."). The golden card, with chance forced.
- By keyboard: Enter pulls the lever; "Ask again" returns to the slot.

## Not in this brief
- The real cards, shelf and songs (leg 3). Moving the booth to the front page (leg 4).

## I decided for you
- The wish is cleared from the slot when a fortune prints, and LEFT in the slot on the three plain cards: making someone's heavy words vanish would feel like being brushed off.
- The quiet card carries two lines beyond the plan's "no fortune, no doors": Samaritans, and 999 if someone is in danger. Not doors to Clive's sites.
- The card lands beside the booth on a computer and under it on a phone.
- A lever you can click and a button you can press, both doing the same thing. The lever is hidden from screen readers so the button is not announced twice.
- Doors open in the same tab. Coming back finds an empty booth, which is what "nothing is kept" means.
- The hour: late is 11 at night to 5, early is 5 to 8, by the visitor's own clock.
- The golden card files its ticket under "The Booth's Own Choosing".
- The directory gives each site a room ("The reading room", "The observatory"). The one-liners are the session's words, from each site's own description.
- yourtime2talk.org opens as time2talkderby.co.uk; the link uses the first, as the plan names it.

## Cards
- THE UPLOAD IS REFUSED (card 2 in `docs/RELAY.md`): nothing from this leg is on the live site yet.
