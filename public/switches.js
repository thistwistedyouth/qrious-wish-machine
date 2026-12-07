/* A SWITCH FOR EVERY PART. Change true to false, save, and that part is gone from the
 * booth; change it back and it returns. Nothing else needs touching.
 *
 * There is no switch for the safety gate. It is always on.
 */
(function (root) {
  'use strict';
  var WishSwitches = {
    show: true,     // the lights and the shimmer before the card (never shown to anyone who asks for less motion)
    sound: true,    // the sound button (the sound itself is off until a visitor taps it)
    golden: true,   // the rare golden card with one of Clive's songs
    hour: true,     // the lines that appear only late at night or early in the morning
    common: true,   // the hand-made cards for the wishes people make most
    ticket: true,   // "Wish No. Q7-114, filed under Courage"
    rooms: true     // "Other rooms in this building", the directory at the foot
  };
  root.WishSwitches = WishSwitches;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishSwitches; }
})(typeof self !== 'undefined' ? self : this);
