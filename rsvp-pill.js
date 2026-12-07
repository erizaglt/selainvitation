/* ==========================================================================
   rsvp-pill.js - FLOATING RSVP BUTTON
   Slides the RSVP pill up from the bottom while the guest is reading, and
   tucks it away again when the main RSVP section is on screen.
   ========================================================================== */

(function () {
  'use strict';

  var cfg = window.INVITE_CONFIG;
  var pill = document.getElementById('pill');
  var rsvpSection = document.getElementById('rsvp-sec');

  function onScroll() {
    var rsvpTop = rsvpSection.getBoundingClientRect().top;

    /* Show once scrolled past the hero, but hide when the RSVP section is near */
    var show =
      window.scrollY > window.innerHeight * cfg.pillScrollFraction &&
      rsvpTop > window.innerHeight * cfg.pillHideFraction;

    pill.classList.toggle('show', show);
  }

  /* passive: true keeps scrolling smooth */
  window.addEventListener('scroll', onScroll, { passive: true });
})();
