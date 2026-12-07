/* ==========================================================================
   reveal.js - SCROLL REVEAL
   Section content starts faded and slightly low, then glides into place the
   first time it scrolls into view. (Styles: css/07-animations.css)
   ========================================================================== */

(function () {
  'use strict';

  /* Everything directly inside a section, except the corner florals */
  var targets = document.querySelectorAll('.sec > *:not(.fl)');

  /* Mark each element as "ready to reveal" (hidden state) */
  targets.forEach(function (el) {
    el.classList.add('rv');
  });

  if ('IntersectionObserver' in window) {
    /* Modern browsers: reveal when 12% of the element is visible */
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');      // play the reveal
          observer.unobserve(entry.target);      // only reveal once
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Very old browsers: skip the effect and show everything */
    targets.forEach(function (el) {
      el.classList.add('in');
    });
  }
})();
