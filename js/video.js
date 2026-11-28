/* ==========================================================================
   video.js — the case-study clips

   Each clip is a silent, looping demonstration. It has no autoplay attribute:
   this script decides. A clip plays when at least half of it is on screen and
   pauses when it leaves, so nothing runs off screen. A reader who has asked
   their system for reduced motion gets the poster and a Play button, and
   nothing moves until they press it.

   The poster is the fallback everywhere else: with JavaScript off, or before
   either event, the frame shows the still.

   data-video-state on the wrapper is what the tests read: "playing" or
   "paused". It is also a hook for styling.
   ========================================================================== */

(function () {
  "use strict";

  function init() {
    var frames = Array.prototype.slice.call(
      document.querySelectorAll("[data-case-video]"),
    );
    if (!frames.length) return;

    var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var canObserve = typeof window.IntersectionObserver === "function";

    frames.forEach(function (frame) {
      var video = frame.querySelector("video");
      var toggle = frame.querySelector("[data-video-toggle]");
      var label = frame.querySelector("[data-video-label]");
      if (!video || !toggle) return;

      function setState(playing) {
        frame.setAttribute("data-video-state", playing ? "playing" : "paused");
        toggle.setAttribute(
          "aria-label",
          playing ? "Pause the clip" : "Play the clip",
        );
        if (label) label.textContent = playing ? "Pause" : "Play";
      }

      function play() {
        var attempt = video.play();
        if (attempt && typeof attempt.then === "function") {
          attempt.then(
            function () {
              setState(true);
            },
            function () {
              /* A blocked play leaves the poster up and the button honest. */
              setState(false);
            },
          );
        } else {
          setState(true);
        }
      }

      function pause() {
        video.pause();
        setState(false);
      }

      toggle.addEventListener("click", function () {
        if (video.paused) play();
        else pause();
      });

      video.addEventListener("play", function () {
        setState(true);
      });
      video.addEventListener("pause", function () {
        setState(false);
      });

      setState(false);

      if (!canObserve) return;

      /* A clip the reader asked not to see move still gets the observer, so
         the button keeps working; it just never starts on its own. */
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (motion.matches) {
              if (!video.paused) pause();
              return;
            }
            if (entry.isIntersecting) play();
            else if (!video.paused) pause();
          });
        },
        { threshold: 0.5 },
      );
      observer.observe(frame);

      if (typeof motion.addEventListener === "function") {
        motion.addEventListener("change", function (event) {
          if (event.matches && !video.paused) pause();
        });
      }

      document.addEventListener("visibilitychange", function () {
        if (document.hidden && !video.paused) pause();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
