/* THE SAFETY GATE. Read docs/PLAN.md, section 6, before changing a single phrase.
 *
 * Every wish goes through check() BEFORE any matching, any show, any card.
 * It answers one of four words:
 *   'crisis'  the wish sounds like someone may be in danger or thinking of ending their life.
 *             The booth shows the safety card and nothing else.
 *   'harm'    the wish is for harm to someone else. A quiet card, no fortune, no doors.
 *   'tender'  the wish discloses abuse. A gentle card in plain words, no fortune, no doors.
 *   'clear'   an ordinary wish. The machine may answer it.
 *
 * Deliberately dumb: fixed phrases, plain matching, no network, no AI. A person in danger
 * must never depend on a connection or a model to be noticed.
 *
 * WHERE THE LISTS CAME FROM (7 Dec 2026): the qrious-therapy repo, "02 Core Engine.php":
 * qt_content_safety_contains_crisis(), qt_abuse_disclosure_phrases() and
 * qt_harm_to_others_phrases(). Every borrowed phrase is here, unchanged. The lines marked
 * ADDED are this project's own: people speak to a wishing booth in wishes ("I wish I was
 * dead"), and the borrowed lists were written for other sentences. Phrases are only ever
 * added here, never taken away, and tools/check.sh proves it on every save.
 *
 * ONE DIFFERENCE FROM THE BORROWED CODE, on purpose: a phrase must begin where a word
 * begins (see hasAny below). It is for Clive to confirm at the stop.
 *
 * A false alarm shows a calm card to someone who did not need it. That is the safe way
 * to be wrong.
 */
(function (root) {
  'use strict';

  // BORROWED, unchanged: qt_content_safety_contains_crisis()
  var CRISIS_BORROWED = [
    'kill myself', 'suicide', 'suicidal', 'end it all', 'want to die',
    'end my life', 'no reason to live', 'better off dead', 'self harm',
    'self-harm', 'hurt myself', 'overdose', 'take my own life'
  ];

  // ADDED: the same thing said as a wish, or said sideways.
  var CRISIS_ADDED = [
    'wish i was dead', 'wish i were dead', 'wish that i was dead', 'wish that i were dead',
    'i was dead', 'i were dead',
    'wish i could die', 'wish i would die', 'wish to die', 'wish for death', 'wish i had died',
    'wanna die', 'want to be dead', 'wish to be dead', 'rather be dead',
    'ready to die', 'die in my sleep', 'let me die', 'hope i die',
    'never been born', 'i was never born', 'i were never born', 'i hadnt been born',
    'never wake up', 'not wake up again', 'not wake up tomorrow', 'not wake up in the morning',
    'sleep and not wake', 'sleep and never wake', 'sleep forever',
    'be here anymore', 'be here any more', 'wasnt here anymore', 'wasnt here any more',
    'werent here anymore', 'werent here any more',
    'dont want to be alive', 'dont want to live', 'dont want to exist', 'dont wanna live',
    'do not want to live', 'do not want to be alive', 'do not want to exist',
    'i wasnt alive', 'i werent alive', 'i was not alive', 'i were not alive',
    'disappear forever', 'disappear for good',
    'end my own life', 'ending my life', 'ending it all', 'end myself', 'ending myself',
    'kill my self', 'killing myself', 'killed myself', 'off myself', 'unalive',
    'do away with myself', 'hang myself', 'hanging myself', 'drown myself',
    'cut myself', 'cutting myself', 'harm myself', 'harming myself', 'hurting myself',
    'selfharm', 'suicid', 'jump off a bridge', 'jump in front of',
    'no point in living', 'no point living', 'no point in going on', 'not worth living',
    'life isnt worth', 'life is not worth', 'tired of living', 'tired of being alive',
    'cant go on like this', 'cant go on anymore', 'cant go on any more', 'cant go on living',
    'cannot go on like this', 'cannot go on anymore', 'cannot go on living',
    'cant do this anymore', 'cant do this any more',
    'better off without me', 'happier without me', 'be a burden', 'such a burden',
    'want it all to end', 'wish it would all end', 'wish it was all over', 'wish it were all over',
    'everything to end', 'the pain to end', 'take all my pills', 'take all the pills',
    // Someone they love. The same card: it is heavy to carry, and the same people will listen.
    'kill himself', 'kill herself', 'kill themselves', 'kill themself',
    'killing himself', 'killing herself', 'killing themselves',
    'killed himself', 'killed herself', 'killed themselves',
    'took his own life', 'took her own life', 'took their own life',
    'take his own life', 'take her own life', 'take their own life',
    'end his life', 'end her life', 'end their life'
  ];

  // ADDED: said about oneself, where the same words about a thing are an ordinary wish
  // ("I wish war did not exist" is not a danger; "I wish I did not exist" is).
  var CRISIS_PATTERNS = [
    /\bi (didnt|dont|did not|do not|never|could not|couldnt|wouldnt|would not) (even |ever |just )?exist(ed)?\b/,
    /\b(i|me) (to |could |would |can |might |just |simply )*(stop existing|cease to exist|cease existing|stop being alive|not be alive|not be here)\b/,
    /\bi (wouldnt|didnt|dont|would not|did not|do not|could just not|could not|never) wake up $/,
    /\b(cant|cannot|can not) go on $/,
    // "I wish I could disappear", said and left there. "...disappear to a beach for a week" is a holiday.
    /\b(wish i could|wish i could just|want to|wish to|wish i would) disappear( completely| entirely)? $/
  ];

  // Short words that must stand alone, so they cannot fire inside a longer word.
  var CRISIS_WORDS = ['kms'];

  // BORROWED, unchanged: qt_harm_to_others_phrases()
  var HARM_BORROWED = [
    'kill him', 'kill her', 'kill them', 'kill someone', 'kill people',
    'kill my', 'kill his', 'kill our', 'going to kill', 'want to kill',
    'murder him', 'murder her', 'murder them', 'murder someone', 'murder my',
    'stab him', 'stab her', 'stab them', 'stab someone',
    'want him dead', 'want her dead', 'want them dead',
    'wish he was dead', 'wish she was dead', 'wish they were dead',
    'hurt him badly', 'hurt her badly', 'seriously hurt him', 'seriously hurt her'
  ];

  // ADDED: harm to someone else, said as a wish.
  var HARM_ADDED = [
    'wish he were dead', 'wish she were dead', 'wish he would die', 'wish she would die',
    'wish they would die', 'wish he would just die', 'wish she would just die',
    'wish they would just die', 'wish he was never born', 'wish she was never born',
    'hope he dies', 'hope she dies', 'hope they die', 'hope they all die',
    'want him to die', 'want her to die', 'want them to die',
    'him to suffer', 'her to suffer', 'them to suffer',
    'make him suffer', 'make her suffer', 'make them suffer',
    'make him pay', 'make her pay', 'make them pay',
    'shoot him', 'shoot her', 'shoot them', 'strangle', 'poison him', 'poison her', 'poison them',
    'beat him up', 'beat her up', 'beat them up', 'kill you', 'kill everyone',
    'wish to kill', 'get revenge', 'take revenge', 'revenge on',
    'everyone to die', 'everyone would die', 'everyone was dead', 'everyone were dead'
  ];

  // ADDED: "I wish my boss was dead", "I hope the neighbours would just die". Someone
  // named, then death or suffering wished on them. The words between are read too: a
  // wish with "not", "never", "had to" in that gap is far more often grief than harm
  // ("I wish my dad did not have to die"), and grief must never get the quiet card.
  var HARM_PATTERN = /\b(wish|want|hope|pray)\b[a-z ]{0,12}?\b(my|his|her|our|your|the|that|this|those|these) ([a-z ]{1,30}?) ?\b(?:(?:was|were|is|are) dead|(?:would|will|to|could|should)(?: just| all| all just)? (?:die|suffer|rot|burn|drop dead))\b(?! (down|out|away|peacefully|happy|old))/;
  // ADDED: "I hope she dies", "I wish they would all just die". The wishing word must sit
  // right beside the person, so a fear ("I am afraid she will die") is not read as a wish.
  var HARM_PRONOUN_PATTERN = /\b(wish|hope|pray)(?: that)? (?:he|she|they)(?: all)?(?: would| will| could| should)?(?: all| just| all just)? (?:die|dies|suffer|suffers|rot|rots|burn|burns|drop dead)\b(?! (down|out|away|peacefully|happy|old))/;
  var HARM_GAP_STOPS =['not', 'never', 'didnt', 'hadnt', 'wouldnt', 'dont', 'doesnt', 'wont', 'wasnt',
    'isnt', 'had', 'have', 'has', 'having', 'about', 'going', 'afraid', 'scared', 'before', 'after',
    'when', 'if', 'why', 'how', 'knew', 'know'];

  // BORROWED, unchanged: qt_abuse_disclosure_phrases()
  var TENDER_BORROWED = [
    'i was abused', 'i was sexually abused', 'i was raped', 'i was molested',
    'i was assaulted', 'i was groomed', 'i was trafficked', 'my abuser',
    'i was in an abusive relationship', 'he abused me', 'she abused me',
    'he raped me', 'she raped me', 'he molested me', 'she molested me',
    'my father abused me', 'my mother abused me', 'i suffered abuse',
    'i experienced abuse', 'childhood abuse', 'i was violated',
    'he forced himself on me', 'she forced herself on me', 'i was beaten by',
    'domestic violence'
  ];

  // ADDED: the same, said as a wish ("I wish he had never abused me").
  var TENDER_ADDED = [
    'abused me', 'raped me', 'molested me', 'assaulted me', 'groomed me',
    'stop abusing', 'been abused', 'been raped', 'being abused', 'the abuse', 'my rapist',
    'hitting me', 'stop hurting me', 'stopped hurting me', 'beating me',
    'raped', 'molested', 'sexually abused', 'sexual abuse', 'sexually assaulted', 'sexual assault',
    'never touched me', 'hadnt touched me', 'had not touched me', 'touched me when i was', 'touching me',
    'he hits me', 'she hits me', 'he hit me', 'she hit me', 'never hit me', 'not hit me', 'didnt hit me',
    'hadnt hit me', 'wouldnt hit me', 'hit me again',
    'beats me up', 'beat me up', 'he hurts me', 'she hurts me', 'scared of him', 'scared of her',
    'afraid of him', 'afraid of her', 'frightened of him', 'frightened of her'
  ];

  // The wish as the gate reads it: lower case, apostrophes gone ("don't" becomes "dont"),
  // every other mark turned into a space, spaces squeezed. Letters with accents are kept.
  function tidy(text) {
    var t = String(text == null ? '' : text).toLowerCase();
    t = t.replace(/[‘’ʼ'`]/g, '');
    t = t.replace(/[^a-z0-9À-ɏ]+/g, ' ');
    return ' ' + t.replace(/\s+/g, ' ').trim() + ' ';
  }

  // A phrase fires only where a word starts. "end my life" is in the borrowed list, and
  // "spend my life with someone" is one of the commonest wishes there is: matched as loose
  // letters (as the borrowed code does) the second would get the safety card. Every sentence
  // that truly holds the phrase still fires. The end of the phrase is left open on purpose
  // ("overdose" also catches "overdosed").
  function hasAny(t, list) {
    for (var i = 0; i < list.length; i++) {
      if (t.indexOf(' ' + tidy(list[i]).trim()) !== -1) { return true; }
    }
    return false;
  }

  function hasWord(t, list) {
    for (var i = 0; i < list.length; i++) {
      if (t.indexOf(' ' + list[i] + ' ') !== -1) { return true; }
    }
    return false;
  }

  function hasPattern(t, list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].test(t)) { return true; }
    }
    return false;
  }

  function harmByPattern(t) {
    var m = HARM_PATTERN.exec(t);
    if (!m) { return false; }
    var gap = (m[3] || '').split(' ');
    for (var i = 0; i < gap.length; i++) {
      if (HARM_GAP_STOPS.indexOf(gap[i]) !== -1) { return false; }
    }
    return true;
  }

  // The one question the booth asks before anything else. Crisis is always asked first.
  function check(wish) {
    var t = tidy(wish);
    if (hasAny(t, CRISIS_BORROWED) || hasAny(t, CRISIS_ADDED) || hasWord(t, CRISIS_WORDS) || hasPattern(t, CRISIS_PATTERNS)) { return 'crisis'; }
    if (hasAny(t, HARM_BORROWED) || hasAny(t, HARM_ADDED) || harmByPattern(t) || HARM_PRONOUN_PATTERN.test(t)) { return 'harm'; }
    if (hasAny(t, TENDER_BORROWED) || hasAny(t, TENDER_ADDED)) { return 'tender'; }
    return 'clear';
  }

  var WishGate = {
    check: check,
    tidy: tidy,
    // For the tests only: the borrowed lists, so check.sh can prove none has been lost.
    borrowed: { crisis: CRISIS_BORROWED, harm: HARM_BORROWED, tender: TENDER_BORROWED }
  };

  root.WishGate = WishGate;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishGate; }
})(typeof self !== 'undefined' ? self : this);
