/* THE BOOTH: the part that touches the page. It listens for the lever, asks the machine
 * for a card (machine.js, which asks the safety gate first), and prints it.
 * It sends nothing and keeps nothing. The wish is read from the slot, used once, and gone.
 */
(function () {
  'use strict';

  var doc = document;
  var on = window.WishSwitches || {};
  var machine = window.WishMachine;
  var $ = function (id) { return doc.getElementById(id); };

  var root = doc.documentElement;
  var booth = $('booth'), win = $('window'), wish = $('wish'), count = $('count');
  var pullButton = $('pull'), lever = $('lever'), status = $('status');
  var out = $('out'), hint = $('tray-hint'), soundButton = $('sound'), rooms = $('rooms');
  if (!booth || !wish || !machine) { return; }

  root.className = root.className.replace('no-js', 'js');

  var lessMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;
  var lastLine = null;
  var SHOW_MS = 2400;

  if (on.rooms === false && rooms) { rooms.hidden = true; }
  if (win) { setTimeout(function () { win.classList.add('is-open'); }, lessMotion ? 0 : 350); }

  /* ---------- sound: made here, in the browser. Off until the visitor taps the button. ---------- */
  var audio = null, soundOn = false;
  if (on.sound !== false && soundButton && (window.AudioContext || window.webkitAudioContext)) {
    soundButton.hidden = false;
    soundButton.addEventListener('click', function () {
      soundOn = !soundOn;
      if (soundOn && !audio) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        try { audio = new Ctx(); } catch (e) { audio = null; soundOn = false; }
      }
      if (soundOn && audio && audio.state === 'suspended') { audio.resume(); }
      soundButton.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      soundButton.textContent = soundOn ? 'Sound: on' : 'Sound: off';
      if (soundOn) { chime(0.6); }
    });
  }

  function tone(freq, start, length, peak, type) {
    var osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain); gain.connect(audio.destination);
    osc.start(start); osc.stop(start + length + 0.05);
  }
  function chime(scale) {
    if (!soundOn || !audio) { return; }
    var t = audio.currentTime, k = scale || 1;
    tone(880, t, 1.4, 0.07 * k); tone(1318.5, t + 0.09, 1.3, 0.05 * k); tone(1760, t + 0.18, 1.6, 0.035 * k);
  }
  function clunk() {
    if (!soundOn || !audio) { return; }
    var t = audio.currentTime;
    tone(92, t, 0.16, 0.22, 'triangle'); tone(61, t + 0.07, 0.2, 0.2, 'triangle'); tone(310, t, 0.04, 0.05, 'square');
  }

  /* ---------- the slot ---------- */
  function showCount() {
    var left = 140 - wish.value.length;
    count.textContent = wish.value.length ? left + (left === 1 ? ' character left.' : ' characters left.') : 'Up to 140 characters.';
  }
  wish.addEventListener('input', function () { showCount(); status.textContent = ''; });
  wish.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); pull(); }
  });
  pullButton.addEventListener('click', pull);
  if (lever) { lever.addEventListener('click', pull); }

  /* ---------- small helpers for building a card without ever writing raw HTML ---------- */
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function link(href, text, cls) {
    var a = el('a', cls, text);
    a.href = href;
    return a;
  }
  var TYPE_NAMES = { microbook: 'A small book', video: 'A video', song: 'A song', page: 'A page', episode: 'An episode', game: 'A game' };
  function icon(type) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = doc.createElementNS(NS, 'use');
    use.setAttribute('href', '#i-' + (TYPE_NAMES[type] ? type : 'page'));
    svg.appendChild(use);
    return svg;
  }
  var SONG_NOTICE = 'Notice: you are being directed to work from the Department’s Subject Zero. All lyrics are provided for contemplation.';
  function doorBlock(label, item) {
    var box = el('div', 'door');
    box.appendChild(el('p', 'door-label', label));
    var p = el('p', 'door-link');
    p.appendChild(icon(item.type));
    p.appendChild(link(item.url, item.title));
    box.appendChild(p);
    var about = (TYPE_NAMES[item.type] || 'A page') + (item.teaser ? '. ' + item.teaser : '.');
    box.appendChild(el('p', 'door-about', about));
    // Every song carries this notice, on the golden card and on an ordinary card alike. Clive's words.
    if (item.type === 'song') { box.appendChild(el('p', 'door-notice', SONG_NOTICE)); }
    return box;
  }
  function again(card, label) {
    var b = el('button', 'again', label || 'Ask again');
    b.type = 'button';
    b.addEventListener('click', reset);
    card.appendChild(b);
  }
  function helpLine(card, lead, href, linkText, tail) {
    var p = el('p', 'help');
    if (lead) { p.appendChild(doc.createTextNode(lead)); }
    p.appendChild(link(href, linkText));
    if (tail) { p.appendChild(doc.createTextNode(tail)); }
    card.appendChild(p);
  }

  /* ---------- the cards ---------- */

  // THE SAFETY CARD. Plain warm words, not the Department's voice. No show, no ticket,
  // no fortune, no doors, no golden card. Each number is a link that dials or texts on a phone.
  function safetyCard() {
    var c = el('div', 'paper card card-plain card-safety');
    c.appendChild(el('h2', null, 'That sounds heavy.'));
    c.appendChild(el('p', null, 'What you wrote sounds like a lot to be carrying. You do not have to carry it alone, and you do not have to get through tonight without someone to talk to.'));
    c.appendChild(el('p', 'help-lead', 'These people are there right now:'));
    helpLine(c, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, day or night (UK and Ireland).');
    helpLine(c, 'Shout: ', 'sms:85258?&body=SHOUT', 'text SHOUT to 85258', '. Free, any time (UK).');
    helpLine(c, 'If you are in danger right now: ', 'tel:999', 'call 999', '.');
    helpLine(c, 'Anywhere else in the world: ', 'https://findahelpline.com/', 'findahelpline.com', '.');
    c.appendChild(el('p', 'aside', 'The booth is only a machine. These are people. What you typed has not gone anywhere: it never left this screen.'));
    again(c, 'Clear the slot');
    return c;
  }

  // THE QUIET CARD: a wish for harm to someone else. No fortune, no doors.
  function quietCard() {
    var c = el('div', 'paper card card-plain card-quiet');
    c.appendChild(el('h2', null, 'The booth does not answer that kind of wish.'));
    c.appendChild(el('p', null, 'It will not file a wish for harm to someone else, and there is no card for it.'));
    helpLine(c, 'If the feeling behind it is too big to hold on your own, Samaritans will listen to that too: ', 'tel:116123', 'call 116 123', ', free, any time.');
    helpLine(c, 'If someone is in danger right now: ', 'tel:999', 'call 999', '.');
    again(c, 'Clear the slot');
    return c;
  }

  // THE GENTLE CARD: a wish that tells of abuse. Plain words, no fortune, no doors.
  function gentleCard() {
    var c = el('div', 'paper card card-plain card-gentle');
    c.appendChild(el('h2', null, 'The booth has no fortune for this.'));
    c.appendChild(el('p', null, 'What you wrote deserves a person, not a machine with a lever. It was not a small thing to type, and it is not a small thing to carry.'));
    c.appendChild(el('p', 'help-lead', 'If you would like to talk to someone:'));
    helpLine(c, 'Samaritans: ', 'tel:116123', 'call 116 123', '. Free, any time, about anything (UK and Ireland).');
    helpLine(c, 'If you are in danger right now: ', 'tel:999', 'call 999', '.');
    helpLine(c, 'Anywhere else in the world: ', 'https://findahelpline.com/', 'findahelpline.com', '.');
    c.appendChild(el('p', 'aside', 'What you typed has not gone anywhere: it never left this screen.'));
    again(c, 'Clear the slot');
    return c;
  }

  function ticketLine(card) {
    if (on.ticket === false || !card.ticket) { return null; }
    return el('p', 'ref ticket', 'Wish No. ' + card.ticket.number + ', filed under ' + card.ticket.filed);
  }

  function fortuneCard(card) {
    var c = el('div', 'paper card card-fortune');
    var t = ticketLine(card);
    if (t) { c.appendChild(t); }
    c.appendChild(el('p', 'fortune', card.line));
    if (card.hour) { c.appendChild(el('p', 'hour', card.hour)); }
    if (card.reading) { c.appendChild(doorBlock(card.fromBook ? 'Your reading continues, in the book that line came from:' : 'Your reading continues:', card.reading)); }
    if (card.door) { c.appendChild(doorBlock('Another door:', card.door)); }
    c.appendChild(el('p', 'smallprint', 'This fortune is non-binding. The Department accepts no liability for doors you then walk through.'));
    again(c);
    return c;
  }

  function goldenCard(card) {
    var c = el('div', 'paper card card-golden');
    var t = ticketLine(card);
    if (t) { c.appendChild(t); }
    c.appendChild(el('p', 'golden-over', 'A golden card'));
    c.appendChild(el('p', 'fortune', 'The booth has chosen a song for you.'));
    c.appendChild(doorBlock('It would like you to hear:', card.song));
    c.appendChild(el('p', 'smallprint', 'About one card in twenty-five is gold. The booth does not explain its choices. The Department has asked.'));
    again(c);
    return c;
  }

  function print(node, quiet) {
    while (out.firstChild) { out.removeChild(out.firstChild); }
    if (hint) { hint.hidden = true; }
    if (!quiet && !lessMotion) { node.classList.add('is-printing'); }
    out.appendChild(node);
    // Bring the card into view unless all of it already is. The plain cards come at once:
    // nobody should have to hunt for them.
    var box = node.getBoundingClientRect();
    var tall = window.innerHeight || root.clientHeight;
    if (box.top < 0 || box.bottom > tall) {
      out.scrollIntoView({ behavior: (lessMotion || quiet) ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function reset() {
    while (out.firstChild) { out.removeChild(out.firstChild); }
    if (hint) { hint.hidden = false; }
    booth.classList.remove('is-hushed');
    wish.value = '';
    showCount();
    status.textContent = '';
    booth.scrollIntoView({ behavior: 'auto', block: 'start' });
    wish.focus({ preventScroll: true });
  }

  /* ---------- the pull ---------- */
  function pull() {
    if (busy) { return; }
    var text = wish.value;
    var card = machine.read(text, { last: lastLine });

    booth.classList.remove('is-hushed');

    // The three cards that are not the booth's to joke about: straight away, no show, no sound.
    if (card.kind === 'safety') { status.textContent = ''; print(safetyCard(), true); return; }
    if (card.kind === 'quiet') { status.textContent = ''; print(quietCard(), true); return; }
    if (card.kind === 'gentle') { status.textContent = ''; print(gentleCard(), true); return; }

    if (card.kind === 'empty') {
      status.textContent = 'The slot is empty. The booth cannot file a blank wish.';
      wish.focus();
      return;
    }

    lastLine = card.picked || null;
    var golden = card.kind === 'golden';
    var deliver = function () {
      busy = false;
      pullButton.disabled = false;
      booth.classList.remove('is-working');
      if (golden) { booth.classList.add('is-hushed'); } else { chime(); }
      status.textContent = '';
      wish.value = '';
      showCount();
      print(golden ? goldenCard(card) : fortuneCard(card), false);
    };

    while (out.firstChild) { out.removeChild(out.firstChild); }
    clunk();
    if (on.show === false || lessMotion) { deliver(); return; }

    busy = true;
    pullButton.disabled = true;
    status.textContent = 'The booth is consulting.';
    booth.classList.add('is-working');
    setTimeout(deliver, SHOW_MS);
  }

  showCount();
})();
