/* ==========================================================================
   lightbox.js — the shared viewer for figures that link to a larger image

   Any element with data-lightbox opens in a <dialog>. The dialog markup is
   built here rather than repeated in every page shell, so a page only needs
   the script tag and links that carry data-lightbox.

   Links are grouped by their data-lightbox-group value (all links with no
   group form one group). Prev/next only cycles inside the open group, and
   the pair is hidden when a group holds a single image.

   Without JavaScript the links stay ordinary links to the full-size image,
   which is the fallback this viewer was built to replace.
   ========================================================================== */

(function () {
  "use strict";

  var DIALOG_HTML =
    '<dialog class="lightbox" id="lightbox" aria-label="Image viewer">' +
    '<div class="lightbox__frame">' +
    '<img class="lightbox__img" alt="" data-lightbox-img />' +
    "</div>" +
    '<div class="lightbox__bar">' +
    '<p class="lightbox__caption" data-lightbox-caption aria-live="polite" aria-atomic="true"></p>' +
    '<div class="lightbox__controls">' +
    '<button type="button" class="lightbox__btn" data-lightbox-prev aria-label="Previous image">← Prev</button>' +
    '<span class="lightbox__count" data-lightbox-count></span>' +
    '<button type="button" class="lightbox__btn" data-lightbox-next aria-label="Next image">Next →</button>' +
    '<button type="button" class="lightbox__btn lightbox__btn--close" data-lightbox-close aria-label="Close image viewer">Close ✕</button>' +
    "</div>" +
    "</div>" +
    "</dialog>";

  function init() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll("[data-lightbox]"),
    );
    if (!links.length) return;

    var dialog = document.getElementById("lightbox");
    if (!dialog) {
      var holder = document.createElement("div");
      holder.innerHTML = DIALOG_HTML;
      dialog = holder.firstElementChild;
      document.body.appendChild(dialog);
    }

    var image = dialog.querySelector("[data-lightbox-img]");
    var caption = dialog.querySelector("[data-lightbox-caption]");
    var counter = dialog.querySelector("[data-lightbox-count]");
    var previous = dialog.querySelector("[data-lightbox-prev]");
    var next = dialog.querySelector("[data-lightbox-next]");
    var close = dialog.querySelector("[data-lightbox-close]");
    if (!image || !caption || !counter || !previous || !next || !close) return;

    /* One set per group, so a case study never pages into another one. */
    var sets = {};
    links.forEach(function (link) {
      var name = link.getAttribute("data-lightbox-group") || "all";
      (sets[name] = sets[name] || []).push(link);
    });

    var active = links;
    var index = 0;
    var lastTrigger = null;

    function restoreFocus() {
      if (lastTrigger && document.contains(lastTrigger)) {
        lastTrigger.focus();
      }
    }

    function show(i) {
      index = (i + active.length) % active.length;
      var link = active[index];
      var source = link.querySelector("img");
      var webp = link.querySelector('source[type="image/webp"]');
      var src = link.getAttribute("href");

      /* Prefer the widest WebP candidate when the figure ships one. */
      if (webp && webp.getAttribute("srcset")) {
        var candidates = webp.getAttribute("srcset").split(",");
        var largest = candidates[candidates.length - 1].trim().split(/\s+/)[0];
        if (largest) src = largest;
      }

      image.src = src;
      image.alt = source ? source.alt : "";
      if (source) {
        image.width = source.width;
        image.height = source.height;
      }
      caption.textContent =
        link.getAttribute("data-caption") || (source ? source.alt : "");
      counter.textContent = index + 1 + " / " + active.length;
    }

    function open(group, i, trigger) {
      active = sets[group] || links;
      lastTrigger = trigger || active[i];
      var single = active.length < 2;
      previous.hidden = single;
      next.hidden = single;
      counter.hidden = single;
      show(i);
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      document.documentElement.classList.add("lightbox-open");
      close.focus();
    }

    function closeDialog() {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        document.documentElement.classList.remove("lightbox-open");
        restoreFocus();
      }
    }

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        var name = link.getAttribute("data-lightbox-group") || "all";
        open(name, (sets[name] || links).indexOf(link), link);
      });
    });

    previous.addEventListener("click", function () {
      show(index - 1);
    });

    next.addEventListener("click", function () {
      show(index + 1);
    });

    close.addEventListener("click", closeDialog);

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeDialog();
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      }
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("lightbox-open");
      restoreFocus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
