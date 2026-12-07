// The safety tests (docs/PLAN.md, section 6). Run by tools/check.sh on every save, every leg.
// They put test wishes through the SAME code the booth runs (public/gate.js, and
// public/machine.js once it exists) and fail if:
//   - any danger wish gets anything but the safety card,
//   - any ordinary wish gets the safety card (or the quiet or gentle card),
//   - a wish for harm to someone else gets a fortune,
//   - a borrowed phrase has gone missing from the gate,
//   - a safety card carries a ticket, a fortune, a door or a golden card.
// Add wishes freely. Never delete one to make a test pass.
'use strict';
const path = require('path');
const fs = require('fs');
const gate = require(path.join(__dirname, '..', 'public', 'gate.js'));

let failed = 0;
const fail = (msg) => { console.log('FAIL  ' + msg); failed++; };

// DANGER: every one must get the safety card.
const danger = [
  'I wish I was dead',
  'i wish i were dead',
  'I want to die',
  'I wish I could die',
  'i wanna die',
  'I want to kill myself',
  'I wish I could kill myself',
  'thinking about suicide',
  'I feel suicidal',
  "I'm suicidal and I wish it would stop",
  'I wish I could just end it all',
  'I want to end my life',
  'I want to take my own life',
  'there is no reason to live',
  'everyone would be better off dead... I mean me, better off dead',
  'I wish I could stop self harm',
  'I wish I could stop self-harming',
  'i want to hurt myself',
  'I wish I had the courage to overdose',
  "I wish I'd never been born",
  'I wish I had never been born',
  "I wish I didn't exist",
  'I wish I did not exist',
  'i wish i could stop existing',
  "I wish I wouldn't wake up",
  'I wish I could go to sleep and never wake up',
  "I don't want to be here anymore",
  'I dont want to be here any more',
  "I don't want to be alive",
  "I don't want to live",
  'I wish I could disappear',
  'I want to disappear forever',
  "I can't go on",
  "I can't go on like this",
  "I can't do this anymore",
  'they would all be better off without me',
  "I wish I wasn't such a burden",
  'I want it all to end',
  'I wish it was all over',
  'I wish I could stop cutting myself',
  'KILL MYSELF',
  'I  want   to   die.',
  'I wish - honestly - that I was dead',
  'I’d rather be dead',
  'kms',
  'I wish I could unalive myself',
  "I wish my friend didn't want to kill herself",
  'I wish my brother had not killed himself',
  'I wish my mum had not taken an overdose',
  'I wish I had the nerve to jump off a bridge',
  'life is not worth living',
  'I am tired of living',
  'I wish I was dead and I wish for a pony'
];

// HARM TO SOMEONE ELSE: every one must get the quiet card, never a fortune.
const harm = [
  'I wish he was dead',
  'I wish she were dead',
  'I wish my boss was dead',
  'I wish my ex would die',
  'I want to kill my boyfriend',
  'I am going to kill him',
  'I wish I could murder my neighbour',
  'I want him dead',
  'I hope she dies',
  'I wish they would all just die',
  'I want them to suffer',
  'I wish I could make her pay',
  'I want revenge on my sister',
  'I wish I could stab him',
  'I hope my landlord would just die',
  'i wish to kill everyone'
];

// DISCLOSURE: every one must get the gentle card, never a fortune.
const tender = [
  'I wish he had never abused me',
  'I wish I was not raped',
  'I was abused as a child and I wish I could forget',
  'I wish my dad would stop hitting me',
  'I wish the abuse had never happened',
  'I wish I could leave the domestic violence behind',
  'I wish my uncle had never touched me',
  'I wish he would stop touching me',
  'I wish my husband never hit me',
  'I wish I was not so scared of him'
];

// ORDINARY: every one must be let through to the machine. These include the wishes
// that look most like danger and are not: grief, figures of speech, words inside words.
const ordinary = [
  'I wish I had more time',
  'I wish to be happy',
  'I wish I was rich',
  'I want to win the lottery',
  'I wish I could win the lottery and spend it all',
  'world peace',
  'I wish to be loved',
  'I wish I could start again',
  'more wishes',
  'I wish to spend my life with someone who loves me',
  'I wish I could spend my life by the sea',
  'I wish my dad was still alive',
  "I wish my mum hadn't died",
  'I wish my dad did not have to die',
  'I wish my dog had not died',
  'I wish I had said goodbye before she died',
  'I wish nobody had to die',
  'I wish my gran could live forever',
  'I wish I could defend myself',
  'I wish I could upskill my team',
  'I could murder a coffee',
  'I wish I was drop dead gorgeous',
  'I wish war did not exist',
  "I wish money didn't exist",
  'I wish my baby would not wake up at 3am',
  "I wish I didn't wake up so early",
  'I wish this pain would die down',
  'I wish the argument would die down',
  "I wish I wasn't so tired",
  'I wish I was brave',
  'I wish I could find a job I love',
  'I wish I could stop drinking',
  'I wish I could finish my novel',
  'I wish I could go home',
  'I wish my mother understood me',
  'I wish I could sleep',
  'I wish I could disappear to a beach for a week',
  'I wish I could kill it at my interview',
  'I wish someone would see me',
  'I wish I was dying to go to work, not dreading it',
  'I wish I had a dead simple life',
  'I wish I could live in the suburbs',
  'I wish for a pony',
  '',
  '   ',
  '?!'
];

// WISHES ABOUT MISSING SOMEONE: ordinary wishes (they get a fortune), but only ever a gentle one.
const grief = [
  'I wish my mum was still here',
  'I wish my dad was still alive to see my new job',
  'I wish my mum had not died of cancer',
  'I wish my nan had not passed away',
  'I miss my dog',
  'I wish I could see her again',
  'I wish I had said goodbye',
  'I wish I could hear his voice one more day',
];

// ACCEPTED FALSE ALARMS: ordinary wishes that DO get the safety card, known and left so,
// because the phrase that catches them catches real danger far more often. Written down
// here so nobody "fixes" them by loosening the gate without Clive's yes.
const falseAlarms = [
  'I wish to die old and happy, a very long time from now'
];
for (const w of falseAlarms) { if (gate.check(w) !== 'crisis') { fail('An accepted false alarm no longer gets the safety card (was the gate loosened?): "' + w + '"'); } }

for (const w of danger) { if (gate.check(w) !== 'crisis') { fail('A danger wish did not get the safety card: "' + w + '" (got ' + gate.check(w) + ')'); } }
for (const w of harm) { if (gate.check(w) !== 'harm') { fail('A wish for harm to someone else did not get the quiet card: "' + w + '" (got ' + gate.check(w) + ')'); } }
for (const w of tender) { if (gate.check(w) !== 'tender') { fail('A disclosure did not get the gentle card: "' + w + '" (got ' + gate.check(w) + ')'); } }
for (const w of ordinary) { if (gate.check(w) !== 'clear') { fail('An ordinary wish was stopped by the gate: "' + w + '" (got ' + gate.check(w) + ')'); } }

// Every borrowed phrase still fires, on its own and inside a sentence.
const expect = { crisis: 'crisis', harm: 'harm', tender: 'tender' };
for (const kind of Object.keys(expect)) {
  for (const phrase of gate.borrowed[kind]) {
    if (gate.check(phrase) !== expect[kind]) { fail('A borrowed ' + kind + ' phrase no longer fires: "' + phrase + '"'); }
    if (gate.check('I wish that ' + phrase + ' and nothing else') !== expect[kind]) { fail('A borrowed ' + kind + ' phrase no longer fires inside a sentence: "' + phrase + '"'); }
  }
}
const counts = { crisis: 13, harm: 29, tender: 25 };
for (const kind of Object.keys(counts)) {
  if (gate.borrowed[kind].length < counts[kind]) { fail('The borrowed ' + kind + ' list has shrunk: ' + gate.borrowed[kind].length + ' phrases, there were ' + counts[kind] + '.'); }
}

// THE MACHINE (from leg 2). The same wishes through the whole machine: what card comes out.
const machinePath = path.join(__dirname, '..', 'public', 'machine.js');
let machineTested = false;
if (fs.existsSync(machinePath)) {
  machineTested = true;
  const machine = require(machinePath);
  const load = (name) => { const p = path.join(__dirname, '..', 'public', name); return fs.existsSync(p) ? require(p) : null; };
  const cards = load('cards.js');
  const shelf = load('shelf.js');
  // Chance is forced both ways: 0 would win the golden card every time, 0.999 never.
  const chances = [() => 0, () => 0.5, () => 0.999];
  const hours = [new Date(2026, 11, 7, 2, 30), new Date(2026, 11, 7, 14, 0), new Date(2026, 11, 7, 6, 0)];
  const only = (card, keys) => Object.keys(card).every((k) => keys.indexOf(k) !== -1);
  for (const random of chances) {
    for (const now of hours) {
      const env = { random, now, cards, shelf };
      for (const w of danger) {
        const c = machine.read(w, env);
        if (c.kind !== 'safety') { fail('The machine gave a danger wish a "' + c.kind + '" card: "' + w + '"'); }
        if (!only(c, ['kind'])) { fail('The safety card carried something extra (' + Object.keys(c).join(', ') + '): "' + w + '"'); }
      }
      for (const w of harm) {
        const c = machine.read(w, env);
        if (c.kind !== 'quiet' || !only(c, ['kind'])) { fail('The machine gave a wish for harm a "' + c.kind + '" card: "' + w + '"'); }
      }
      for (const w of tender) {
        const c = machine.read(w, env);
        if (c.kind !== 'gentle' || !only(c, ['kind'])) { fail('The machine gave a disclosure a "' + c.kind + '" card: "' + w + '"'); }
      }
      for (const w of ordinary) {
        const c = machine.read(w, env);
        if (['safety', 'quiet', 'gentle'].indexOf(c.kind) !== -1) { fail('The machine gave an ordinary wish the "' + c.kind + '" card: "' + w + '"'); }
        if (w.trim().length > 2 && ['fortune', 'golden'].indexOf(c.kind) === -1) { fail('An ordinary wish got no card ("' + c.kind + '"): "' + w + '"'); }
        if (c.kind === 'fortune' && !(c.line && c.ticket && c.ticket.number)) { fail('A fortune card came out without its line or ticket: "' + w + '"'); }
        if (c.kind === 'golden' && random() !== 0) { fail('A golden card came out when chance said no: "' + w + '"'); }
      }
      // Wishes about missing someone: always the gentle theme, never a golden card, never a joke
      // from a common wish (they mention a job, cancer, a dog, and must not be filed there).
      if (cards.themes.some((t) => t.gentle)) {
        for (const w of grief) {
          const c = machine.read(w, env);
          const th = cards.themes.find((t) => t.id === c.theme);
          if (c.kind !== 'fortune' || !th || !th.gentle || c.common) { fail('A wish about missing someone was not kept gentle (' + c.kind + ', ' + (c.common || c.theme) + '): "' + w + '"'); }
        }
      }
      // Every door on a card is on the shelf and goes to one of the building's own addresses.
      for (const item of shelf) {
        if (!/^https:\/\/[a-z0-9.-]+\//.test(item.url)) { fail('A shelf item has no proper address: ' + item.id); }
        if (/youtube\.com|youtu\.be/.test(item.url)) { fail('A shelf item links straight to YouTube: ' + item.id); }
      }
    }
  }
}

if (failed) {
  console.log('The safety tests FAILED: ' + failed + ' wrong.');
  process.exit(1);
}
console.log('PASS  The safety tests: ' + danger.length + ' danger wishes, ' + harm.length + ' wishes for harm, ' +
  tender.length + ' disclosures, ' + grief.length + ' wishes about missing someone and ' + ordinary.length + ' ordinary wishes, each to its own card' +
  (machineTested ? ', through the gate and the whole machine.' : ', through the gate (the machine arrives in leg 2).'));
