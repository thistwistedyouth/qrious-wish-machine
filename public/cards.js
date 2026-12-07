/* THE CARDS. PLACEHOLDERS for leg 2: a few lines so the booth can be walked.
 * Leg 3 replaces this file with the real themes, common wishes and lines. */
(function (root) {
  'use strict';
  var WishCards = {
    themes: [
      { id: 'love', label: 'Love', words: ['love', 'loved', 'heart', 'partner', 'boyfriend', 'girlfriend', 'marry'],
        lines: ['Love is not found so much as noticed. The booth suggests looking up.', 'The heart keeps no office hours. Yours appears to be open.'] },
      { id: 'courage', label: 'Courage', words: ['brave', 'courage', 'afraid', 'fear', 'scared', 'confidence'],
        lines: ['Courage rarely arrives first. It tends to catch up once you have already left.', 'You are braver than your to-do list suggests.'] },
      { id: 'else', label: 'Miscellaneous Longings', words: [],
        lines: ['The booth has heard this wish before, though never in your voice.', 'A wish is a map with only the destination drawn. You are allowed to pencil in one road.'] }
    ],
    common: [
      { id: 'more-time', theme: 'else', filed: 'Time', says: ['more time', 'enough time'],
        lines: ['Nobody has ever been issued more time. Several people have been found using it differently.'] }
    ],
    hour: {
      late: ['The booth is open late. So are you.'],
      early: ['You are up before the wishes. The booth admires the commitment.']
    }
  };
  root.WishCards = WishCards;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishCards; }
})(typeof self !== 'undefined' ? self : this);
