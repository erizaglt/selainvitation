/* ==========================================================================
   countdown.js - LIVE COUNTDOWN
   Updates the Days / Hours / Mins / Secs boxes every second.
   ========================================================================== */

(function () {
  'use strict';

  var target = window.INVITE_CONFIG.eventTime;

  /* Number boxes in the details section */
  var daysEl = document.getElementById('cd');
  var hoursEl = document.getElementById('ch');
  var minsEl = document.getElementById('cm');
  var secsEl = document.getElementById('cs');

  function tick() {
    /* Milliseconds remaining (never below zero once the event starts) */
    var diff = Math.max(0, target - Date.now());

    /* Break the remainder into days, hours, minutes and seconds */
    var days = Math.floor(diff / 864e5);          // 1 day  = 86,400,000 ms
    var hours = Math.floor((diff % 864e5) / 36e5); // 1 hour =  3,600,000 ms
    var mins = Math.floor((diff % 36e5) / 6e4);    // 1 min  =     60,000 ms
    var secs = Math.floor((diff % 6e4) / 1e3);     // 1 sec  =      1,000 ms

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minsEl.textContent = mins;
    secsEl.textContent = secs;
  }

  /* Show the correct time immediately, then refresh every second */
  tick();
  setInterval(tick, 1000);
})();
