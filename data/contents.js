/* ==========================================================================
   contents.js — data for the contents drawer
   One entry per page, keyed by the <body data-page="..."> value. Add,
   remove, or reorder items here; js/contents.js renders them into #toc.

   The drawer is JavaScript-only: its trigger is hidden in the HTML and
   revealed by main.js. Rendering this list here therefore removes no
   control from the no-JavaScript page.
   ========================================================================== */

window.SITE_CONTENTS = {
  index: {
    kicker: "Portfolio",
    foot: "The AGB Gazette · Portfolio Edition",
    items: [
      { id: "highlights", num: "01", label: "Highlights" },
      { id: "career", num: "02", label: "Career" },
      { id: "skills", num: "03", label: "Skills" },
      { id: "toolkit", num: "04", label: "Toolkit" },
      { id: "training", num: "05", label: "Training" },
      { id: "contact", num: "—", label: "Contact" },
    ],
  },

  "case-studies": {
    kicker: "Case Studies",
    foot: "The AGB Gazette · Case Studies Edition",
    items: [
      { id: "problem", num: "01", label: "Context" },
      { id: "system", num: "02", label: "How it fits" },
      { id: "work", num: "03", label: "Case studies" },
      { id: "current", num: "04", label: "Current work" },
      { id: "earlier", num: "05", label: "Earlier work" },
      { id: "training", num: "06", label: "Training" },
      { id: "engineering", num: "07", label: "Engineering" },
      { id: "evidence", num: "08", label: "Evidence" },
      { id: "limits", num: "09", label: "Limits" },
      { id: "contact", num: "—", label: "Contact" },
    ],
  },

  "km-standards-alignment": {
    kicker: "KM Standards",
    foot: "The AGB Gazette · KM Standards Edition",
    items: [
      { id: "alignment", num: "01", label: "Alignment" },
      { id: "iso", num: "02", label: "ISO 30401" },
      { id: "ckm", num: "03", label: "CKM / MCKM" },
      { id: "itil", num: "04", label: "ITIL 4" },
      { id: "kcs", num: "05", label: "KCS" },
      { id: "apqc", num: "06", label: "APQC" },
      { id: "limits", num: "07", label: "Limits" },
      { id: "contact", num: "—", label: "Contact" },
    ],
  },

  photography: {
    kicker: "Off the Clock",
    foot: "The AGB Gazette · Off the Clock",
    items: [
      { id: "gallery", num: "01", label: "Plates" },
      { id: "journal", num: "02", label: "Field journal" },
      { id: "notes", num: "03", label: "After hours" },
      { id: "contact", num: "—", label: "Contact" },
    ],
  },
};
