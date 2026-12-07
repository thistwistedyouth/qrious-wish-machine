/* THE SHELF. PLACEHOLDERS for leg 2. Leg 3 builds the real shelf from the sites. */
(function (root) {
  'use strict';
  var WishShelf = [
    { id: 'ls-home', type: 'microbook', title: 'LineSwiper', url: 'https://lineswiper.com/', teaser: 'Small books you can read in a few minutes.', themes: ['love', 'courage', 'else'] },
    { id: 'qt-home', type: 'page', title: 'Qrious Therapy', url: 'https://qrioustherapy.com/', teaser: 'For anyone tired of running the same loop.', themes: ['courage', 'else'] },
    { id: 'rd-home', type: 'page', title: 'Reflective Dating', url: 'https://reflectivedating.com/', teaser: 'Not a dating site. A reflective one.', themes: ['love'] },
    { id: 'song-placeholder', type: 'song', golden: true, title: 'Same Loop', url: 'https://qrioustherapy.com/video/', teaser: 'A placeholder until leg 3 finds the songs.', themes: ['else'] }
  ];
  root.WishShelf = WishShelf;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishShelf; }
})(typeof self !== 'undefined' ? self : this);
