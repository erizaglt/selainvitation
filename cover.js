/* ==========================================================================
   cover.js - ENVELOPE OPENING
   Tapping the envelope zooms into the seal, fades the cover out, then
   reveals the invitation and the floating RSVP pill.
   ========================================================================== */

(function () {
  'use strict';

  var cfg = window.INVITE_CONFIG;

  /* ----- Grab the elements we need ----- */
  var cover = document.getElementById('cover');       // full-screen envelope
  var page = document.getElementById('page');         // the invitation card
  var pill = document.getElementById('pill');         // floating RSVP button
  var envelope = document.getElementById('envelope'); // tappable envelope area
  var toggle = document.getElementById('musicToggle'); // mute / unmute button

  /* Guard so repeated taps don't re-run the animation */
  var opened = false;

  /* ----- Background music ----- */
  var music = new Audio(cfg.musicSrc);
  music.loop = true;               // repeat until the guest leaves
  music.volume = cfg.musicVolume;
  music.preload = 'auto';

  function openInvite() {
    if (opened) return;
    opened = true;

    /* Start the music. This must run inside the click handler,
       otherwise browsers block autoplay. */
    music.play().catch(function () {
      /* Playback blocked or file missing: the invitation still opens */
    });
    toggle.hidden = false;       // show the mute button

    /* Un-hide the invitation and pill (they start hidden in the HTML) */
    page.hidden = false;
    pill.hidden = false;

    /* Always start reading from the top */
    window.scrollTo(0, 0);

    /* Wait one frame so the browser registers the un-hidden state,
       then trigger the CSS transitions */
    requestAnimationFrame(function () {
      cover.classList.add('opening');   // zoom + fade the cover
      page.classList.add('shown');      // fade the card in
    });

    /* After the animation ends, take the cover out of the layout */
    setTimeout(function () {
      cover.classList.add('hidden');
    }, cfg.coverRemoveDelay);
  }

  envelope.addEventListener('click', openInvite);

  /* ----- Mute / unmute button ----- */
  toggle.addEventListener('click', function () {
    if (music.paused) {
      music.play();
      toggle.classList.remove('off');
    } else {
      music.pause();
      toggle.classList.add('off');
    }
  });

  /* Pause when the tab/app is hidden, resume only if it was playing */
  var wasPlaying = false;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      wasPlaying = !music.paused;
      music.pause();
    } else if (wasPlaying) {
      music.play().catch(function () {});
    }
  });
})();
