/* ==========================================================================
   TRIBAL DOCTOR — PAGE TRANSITION (behaviour)
   Internal link click: a forest-green screen with a small leaf sweeps in from
   the left. On the next page it carries on to the right and reveals it.
   Coming back (Back button), the same sweep plays in reverse: in from the
   right, then out to the left. Browsers without cross-page view transitions
   only get the second half.
   Load this file in <head> WITHOUT defer / async / type="module", otherwise the
   reverse sweep can miss its moment.
   Self-contained: no libraries, works with or without GSAP.

   Tune it here:
   ========================================================================== */
(function () {
  "use strict";

  const SWEEP_MS = 500; // length of each sweep (cover, then reveal)
  const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
  const STUCK_MS = 8000; // navigation never happened: give the page back
  const FLAG = "td-page-transition"; // also read by the script in <head>

  const root = document.documentElement;
  root.style.setProperty("--pt-sweep", SWEEP_MS + "ms");
  root.style.setProperty("--pt-ease", EASE);

  /* ---- Back: the reverse sweep (drawn by the CSS) ----
     Must be listening before the page's first frame, so it lives outside init. */
  let settle = () => {}; // set by init: puts the green screen back to rest
  window.addEventListener("pagereveal", (e) => {
    const transition = e.viewTransition;
    if (!transition) return;
    const move = window.navigation && window.navigation.activation;
    const back =
      !!move &&
      move.navigationType === "traverse" &&
      !!move.from &&
      move.entry.index < move.from.index;
    if (!back) {
      // every other navigation keeps using the green screen below
      transition.ready.catch(() => {});
      transition.skipTransition();
      return;
    }
    root.classList.add("pt-back-vt");
    root.classList.remove("pt-arriving");
    const done = () => {
      settle();
      const loader = document.getElementById("loader");
      if (loader) loader.remove();
      root.classList.remove("pt-back-vt");
    };
    transition.finished.then(done, done);
  });

  const init = () => {
    if (window.__tdPageTransition) return; // never two overlays
    window.__tdPageTransition = true;

    // Safe session storage (private mode / blocked storage must never break navigation)
    const store = {
      get: () => {
        try {
          return sessionStorage.getItem(FLAG);
        } catch (e) {
          return null;
        }
      },
      set: () => {
        try {
          sessionStorage.setItem(FLAG, "1");
        } catch (e) {}
      },
      clear: () => {
        try {
          sessionStorage.removeItem(FLAG);
        } catch (e) {}
      },
    };

    // reduced motion: leave every link completely alone (plain, instant navigation)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("pt-arriving");
      store.clear();
      return;
    }

    /* ---- the green screen ---- */
    const veil = document.createElement("div");
    veil.className = "page-transition";
    veil.setAttribute("aria-hidden", "true");
    veil.innerHTML =
      '<div class="page-transition-panel"><div class="page-transition-mark"><svg viewBox="0 0 28 28" fill="none" stroke="#F3EBDD" stroke-width="1.2">' +
      '<path d="M14 2C14 2 6 8 6 16C6 20.4183 9.58172 24 14 24C18.4183 24 22 20.4183 22 16C22 8 14 2 14 2Z"/>' +
      '<path d="M14 24V14"/></svg></div></div>';
    document.body.appendChild(veil);

    /* ---- which way are we travelling? ----
       Each history entry gets a number. Landing on a lower number than the
       one we just left means the visitor went Back. */
    const INDEX_KEY = "td-page-index";
    let goingBack = false;
    const trackDirection = () => {
      try {
        const last = Number(sessionStorage.getItem(INDEX_KEY)) || 0;
        const state = history.state;
        let index = state && state.tdIndex;
        if (!index) {
          index = last + 1;
          history.replaceState({ ...state, tdIndex: index }, "");
        }
        goingBack = index < last;
        sessionStorage.setItem(INDEX_KEY, String(index));
      } catch (e) {
        goingBack = false;
      }
    };
    trackDirection();
    window.addEventListener("hashchange", trackDirection);

    /* ---- revealing (the incoming page itself stays perfectly still) ---- */
    let revealTimer = 0;
    // back to the resting state: panel tucked against the left edge, hidden
    const resetVeil = () => {
      clearTimeout(revealTimer);
      veil.classList.remove(
        "is-active",
        "is-revealing",
        "is-instant",
        "is-back",
      );
      root.classList.remove("pt-entering");
    };
    settle = resetVeil;
    const reveal = (back) => {
      veil.classList.remove("is-instant");
      veil.classList.toggle("is-back", !!back);
      void veil.offsetWidth; // style flush, so the sweep actually runs
      veil.classList.add("is-revealing");
      veil.classList.remove("is-active");
      clearTimeout(revealTimer);
      revealTimer = setTimeout(resetVeil, SWEEP_MS + 50);
    };
    const coverInstantly = () => {
      resetVeil();
      root.classList.add("pt-entering");
      veil.classList.add("is-instant", "is-active");
    };
    // sweep away only once the page underneath has had a chance to paint
    const enterPage = () => {
      let done = false;
      const go = () => {
        if (done || leaving) return;
        done = true;
        reveal(goingBack);
      };
      requestAnimationFrame(() => requestAnimationFrame(go));
      setTimeout(go, 600); // frames are paused in background tabs
    };

    /* ---- leaving: which clicks get the transition ---- */
    const pagePath = (url) => url.pathname.replace(/\/index\.html?$/i, "/");
    const isPageLink = (e, a) => {
      if (e.defaultPrevented || e.button !== 0) return false;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
      if (a.hasAttribute("download") || a.hasAttribute("data-no-transition"))
        return false;
      if (a.target && a.target !== "_self") return false;
      if (/\bexternal\b/.test(a.getAttribute("rel") || "")) return false;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#")) return false;
      let url;
      try {
        url = new URL(href, document.baseURI);
      } catch (err) {
        return false;
      }
      // also rules out mailto:, tel:, javascript: and other sites
      if (url.protocol !== location.protocol || url.host !== location.host)
        return false;
      // images, PDFs and other files are not pages
      if (/\.(?!(html?|php)$)[a-z0-9]+$/i.test(url.pathname)) return false;
      // this same page (including its #sections): leave it to the browser
      return !(
        pagePath(url) === pagePath(location) && url.search === location.search
      );
    };

    let leaving = false;
    let goTimer = 0;
    let stuckTimer = 0;
    const release = () => {
      leaving = false;
      clearTimeout(goTimer);
      clearTimeout(stuckTimer);
      root.classList.remove("pt-leaving", "pt-from-menu");
    };
    const giveBack = () => {
      release();
      reveal();
    };

    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || !isPageLink(e, a)) return;
      e.preventDefault();
      // one transition at a time (including a reveal that is still running)
      if (leaving || veil.classList.contains("is-revealing")) return;
      leaving = true;
      const dest = a.href;

      // arm the navigation first: nothing in the visuals below can block it
      goTimer = setTimeout(() => {
        try {
          window.location.assign(dest);
        } catch (err) {
          giveBack();
        }
      }, SWEEP_MS + 40); // a beat after the page is fully covered
      stuckTimer = setTimeout(giveBack, STUCK_MS);

      store.set();
      resetVeil();
      root.classList.add("pt-leaving");
      if (a.closest(".mobile-menu")) root.classList.add("pt-from-menu");
      void veil.offsetWidth;
      veil.classList.add("is-active");
    });

    // Esc stops a slow navigation in the browser, so show the page again
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !leaving) return;
      store.clear(); // cancelled: the next page load is not an arrival
      giveBack();
    });

    /* ---- warm the next page up while the visitor is deciding ---- */
    const prefetched = new Set();
    const prefetch = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || prefetched.has(a.href) || !isPageLink({ button: 0 }, a)) return;
      prefetched.add(a.href);
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = a.href;
      document.head.appendChild(l);
    };
    document.addEventListener("pointerover", prefetch, { passive: true });
    document.addEventListener("touchstart", prefetch, { passive: true });

    /* ---- Back / Forward restoring this page from the browser cache ---- */
    window.addEventListener("pagehide", (e) => {
      clearTimeout(goTimer);
      clearTimeout(stuckTimer);
      // store the page already covered, so returning to it never flashes
      if (e.persisted) coverInstantly();
    });
    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      store.clear();
      root.classList.remove("pt-arriving");
      trackDirection();
      coverInstantly();
      release();
      enterPage();
    });

    /* ---- arriving from another page ---- */
    // Only take over if the visitor can't see the page yet. If slow scripts let
    // the <head> cover time out (or a page has no head script and has already
    // painted), don't throw the green screen back over it.
    const arriving = root.classList.contains("pt-arriving")
      ? getComputedStyle(root, "::before").visibility !== "hidden"
      : store.get() === "1" && !performance.getEntriesByType("paint").length;
    store.clear();
    if (arriving) {
      coverInstantly();
      // the start-up loader is for first visits only: never stack two screens
      const loader = document.getElementById("loader");
      if (loader) loader.remove();

      const ready = () => {
        // brief grace for web fonts so the text doesn't re-flow in view
        const fonts = document.fonts && document.fonts.ready;
        Promise.race([fonts, new Promise((r) => setTimeout(r, 250))]).then(
          enterPage,
          enterPage,
        );
      };
      // runs after the other DOMContentLoaded set-up (enterPage waits two frames)
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", ready, { once: true });
      else ready();
    }
    root.classList.remove("pt-arriving");
  };

  // safe wherever the <script> tag sits, including inside <head>
  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });
})();
