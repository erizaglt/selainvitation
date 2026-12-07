/* ==========================================================================
   config.js - EVENT SETTINGS
   Edit the event details here. Other scripts read from window.INVITE_CONFIG.
   ========================================================================== */

window.INVITE_CONFIG = {
  /*
   * Countdown target: Dec 19, 2026, 2:00 PM Philippine Time (UTC+8).
   * Date.UTC() months are 0-based (0 = Jan, 11 = Dec), and 2 PM PHT = 06:00 UTC.
   */
  eventTime: Date.UTC(2026, 11, 19, 6, 0, 0),

  /* Background music (path is relative to html/index.html) */
  musicSrc: '../music/background-music.mp3',
  musicVolume: 0.6,            // 0 (silent) to 1 (full)

  /* How long (ms) to wait before removing the cover from the page */
  coverRemoveDelay: 1300,

  /* Floating RSVP pill shows after scrolling past this fraction of screen height */
  pillScrollFraction: 0.8,

  /* ...and hides again once the RSVP section is higher than this fraction */
  pillHideFraction: 0.6
};
