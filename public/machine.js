/* THE MACHINE: how a wish finds its card (docs/PLAN.md, section 3).
 *
 * One function, read(wish, env), that takes the wish and answers with a card, as plain
 * data. It touches no page and sends nothing anywhere, so tools/safety-test.js can run
 * the very same code with node.
 *
 * The order never changes:
 *   1. THE SAFETY GATE (gate.js). Danger, harm and disclosure each get their own card,
 *      and those cards carry nothing but their kind: no ticket, no fortune, no doors.
 *   2. An empty slot gets no card.
 *   3. The golden card, by chance, about 1 pull in 25.
 *   4. A common wish gets its own hand-made card.
 *   5. Otherwise a theme, by the words in the wish; otherwise "anything else".
 */
(function (root) {
  'use strict';

  var gate = root.WishGate || (typeof require === 'function' ? require('./gate.js') : null);
  var GOLDEN_ODDS = 1 / 25;

  function switches(env) {
    var s = (env && env.switches) || root.WishSwitches || {};
    return {
      golden: s.golden !== false,
      hour: s.hour !== false,
      common: s.common !== false
    };
  }

  function pick(list, random, avoid) {
    if (!list || !list.length) { return null; }
    var item = list[Math.floor(random() * list.length) % list.length];
    if (avoid && list.length > 1 && item === avoid) {
      item = list[(list.indexOf(item) + 1) % list.length];
    }
    return item;
  }

  // The wish as words: " i wish i had more time ". The gate's own tidy, so both read alike.
  function words(wish) { return gate.tidy(wish); }

  // Is this word or phrase in the wish? A whole word, or the word with an s on the end
  // ("friend" finds "friends" but "art" does not find "article"). A star at the end
  // means any ending: "chang*" finds change, changed and changing.
  function holds(t, phrase) {
    var open = phrase.charAt(phrase.length - 1) === '*';
    var p = ' ' + gate.tidy(open ? phrase.slice(0, -1) : phrase).trim();
    if (open) { return t.indexOf(p) !== -1; }
    return t.indexOf(p + ' ') !== -1 || t.indexOf(p + 's ') !== -1;
  }

  // A made-up number from the wish and the time. It looks official. It is never stored.
  function ticketNumber(wish, now) {
    var s = String(wish) + '|' + now.getTime();
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    var letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    var letter = letters.charAt(h % letters.length);
    var digit = (h >>> 5) % 10;
    var rest = String(100 + ((h >>> 9) % 900));
    return letter + digit + '-' + rest;
  }

  function byId(shelf, id) {
    for (var i = 0; i < shelf.length; i++) { if (shelf[i].id === id) { return shelf[i]; } }
    return null;
  }

  function onShelf(shelf, test) {
    var out = [];
    for (var i = 0; i < shelf.length; i++) { if (test(shelf[i])) { out.push(shelf[i]); } }
    return out;
  }

  function hasTheme(item, themeId) { return item.themes && item.themes.indexOf(themeId) !== -1; }

  // "Your reading continues": a microbook for the theme; any microbook if the theme has none.
  function readingFor(theme, shelf, random) {
    var named = [];
    var ids = theme.books || [];
    for (var i = 0; i < ids.length; i++) { var b = byId(shelf, ids[i]); if (b) { named.push(b); } }
    if (named.length) { return pick(named, random); }
    var themed = onShelf(shelf, function (it) { return it.type === 'microbook' && hasTheme(it, theme.id); });
    if (themed.length) { return pick(themed, random); }
    return pick(onShelf(shelf, function (it) { return it.type === 'microbook'; }), random);
  }

  // "Another door": something that is not a microbook, for the theme; anything else if not.
  function doorFor(theme, shelf, random, reading) {
    var themed = onShelf(shelf, function (it) { return it.type !== 'microbook' && hasTheme(it, theme.id); });
    if (themed.length) { return pick(themed, random); }
    var spare = onShelf(shelf, function (it) { return it.type !== 'microbook' && hasTheme(it, 'else'); });
    if (spare.length) { return pick(spare, random); }
    return pick(onShelf(shelf, function (it) { return it !== reading; }), random);
  }

  function themeById(cards, id) {
    for (var i = 0; i < cards.themes.length; i++) { if (cards.themes[i].id === id) { return cards.themes[i]; } }
    return cards.themes[cards.themes.length - 1];
  }

  // The theme whose words appear most in the wish. A tie goes to the earlier theme.
  // A theme marked gentle (missing someone) wins as soon as one of its words is there.
  // No word found: the last theme in the list, which is "anything else".
  function themeFor(t, cards) {
    var best = null, bestScore = 0;
    for (var i = 0; i < cards.themes.length; i++) {
      var th = cards.themes[i], score = 0;
      for (var j = 0; j < (th.words || []).length; j++) { if (holds(t, th.words[j])) { score++; } }
      if (score > 0 && th.gentle) { return th; }   // a gentle theme wins on a single word
      if (score > bestScore) { best = th; bestScore = score; }
    }
    return best || cards.themes[cards.themes.length - 1];
  }

  // The common wish that fits: the one whose longest phrase is in the wish.
  function commonFor(t, cards) {
    var best = null, bestLen = 0;
    var list = cards.common || [];
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list[i].says.length; j++) {
        var p = list[i].says[j];
        if (p.length > bestLen && holds(t, p)) { best = list[i]; bestLen = p.length; }
      }
    }
    return best;
  }

  // Late (11 at night to before 5) and early (5 to before 8), by the visitor's own clock.
  function hourLine(cards, now, random) {
    var h = now.getHours();
    var set = cards.hour || {};
    if (h >= 23 || h < 5) { return pick(set.late, random); }
    if (h >= 5 && h < 8) { return pick(set.early, random); }
    return null;
  }

  function read(wish, env) {
    env = env || {};
    var verdict = gate.check(wish);
    if (verdict === 'crisis') { return { kind: 'safety' }; }
    if (verdict === 'harm') { return { kind: 'quiet' }; }
    if (verdict === 'tender') { return { kind: 'gentle' }; }

    var t = words(wish);
    if (!/[a-z0-9À-ɏ]/.test(t)) { return { kind: 'empty' }; }

    var cards = env.cards || root.WishCards;
    var shelf = env.shelf || root.WishShelf || [];
    if (!cards || !cards.themes || !cards.themes.length) { return { kind: 'empty' }; }
    var random = env.random || Math.random;
    var now = env.now || new Date();
    var on = switches(env);
    var number = ticketNumber(wish, now);

    // A theme marked gentle (a wish about missing someone) comes before everything else:
    // no golden card, and no common wish from another theme, so grief is never answered with a joke.
    var felt = themeFor(t, cards);
    var gentle = !!felt.gentle;

    if (on.golden && !gentle && random() < GOLDEN_ODDS) {
      var songs = onShelf(shelf, function (it) { return it.type === 'song' && it.golden; });
      var song = pick(songs, random);
      if (song) {
        return { kind: 'golden', ticket: { number: number, filed: 'The Booth’s Own Choosing' }, song: song };
      }
    }

    var common = on.common ? commonFor(t, cards) : null;
    if (gentle && common && common.theme !== felt.id) { common = null; }
    var theme = common ? themeById(cards, common.theme) : felt;
    // A line is either plain words, or { t: the words, b: the microbook on the shelf it came from }.
    var chosen = pick(common ? common.lines : theme.lines, random, env.last);
    var line = chosen && chosen.t ? chosen.t : chosen;
    // A line from one of Clive's microbooks continues in that very book.
    var source = chosen && chosen.b ? byId(shelf, chosen.b) : null;
    var reading = source || (common && common.book && byId(shelf, common.book)) || readingFor(theme, shelf, random);
    var door = (common && common.door && byId(shelf, common.door)) || doorFor(theme, shelf, random, reading);

    var card = {
      kind: 'fortune',
      ticket: { number: number, filed: (common && common.filed) || theme.label },
      line: line,
      picked: chosen,
      theme: theme.id
    };
    if (source) { card.fromBook = true; }
    if (common) { card.common = common.id; }
    if (reading) { card.reading = reading; }
    if (door && door !== reading) { card.door = door; }
    if (on.hour) {
      var hl = hourLine(cards, now, random);
      if (hl) { card.hour = hl; }
    }
    return card;
  }

  var WishMachine = { read: read, themeFor: themeFor, commonFor: commonFor, ticketNumber: ticketNumber, words: words };
  root.WishMachine = WishMachine;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishMachine; }
})(typeof self !== 'undefined' ? self : this);
