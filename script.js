/* ==========================================================================
   TRIBAL DOCTOR — SCRIPT
   Organized init functions, each responsible for one part of the experience.
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Animate only when GSAP loaded and the visitor hasn't asked for reduced motion.
  // Otherwise drop the "js" flag so every pre-animation hidden state in the CSS switches off
  // and the page simply shows its content.
  const canAnimate =
    !!(window.gsap && window.ScrollTrigger) && !prefersReducedMotion;
  if (!canAnimate) root.classList.remove("js");
  if (canAnimate) {
    gsap.registerPlugin(ScrollTrigger);
    // the mobile address bar showing/hiding must not recalculate every pin mid-scroll
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  /* ---------------- LOADER ----------------
     Fades out, and hands off to the hero reveal while it is still ~half faded,
     so the heading appears to arrive out of the loader instead of after a blank beat. */
  function initLoader(onReveal) {
    const loader = $("#loader");
    if (!loader) return onReveal();

    if (!canAnimate) {
      loader.style.display = "none";
      return onReveal();
    }

    const tl = gsap.timeline();
    tl.to($(".loader-mark", loader), {
      scale: 1.08,
      duration: 0.6,
      ease: "power1.inOut",
    })
      .to(
        loader,
        {
          opacity: 0,
          duration: 0.7,
          ease: "power2.inOut",
          onComplete: () => {
            loader.style.display = "none";
          },
        },
        "+=0.05",
      )
      .add(onReveal, "-=0.45");
  }

  /* ---------------- NAVBAR ---------------- */
  function initNavbar() {
    const navbar = $("#navbar");
    if (!navbar) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      // At the very top — always show navbar
      if (currentScrollY <= 40) {
        navbar.classList.remove("nav-hidden");
        navbar.classList.remove("scrolled");

        lastScrollY = currentScrollY;
        ticking = false;
        return;
      }

      // Add scrolled state
      navbar.classList.add("scrolled");

      // ignore tiny finger jitter, and never hide while the menu is open
      if (
        Math.abs(currentScrollY - lastScrollY) < 6 ||
        document.body.classList.contains("menu-open")
      ) {
        ticking = false;
        return;
      }

      // Scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.classList.add("nav-hidden");
      }

      // Scrolling up
      else if (currentScrollY < lastScrollY) {
        navbar.classList.remove("nav-hidden");
      }

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    updateNavbar();
  }

  /* ---------------- MOBILE MENU ---------------- */
  function initMobileMenu() {
    const btn = $("#hamburger");
    const menu = $("#mobileMenu");
    if (!btn || !menu) return;

    let open = false;
    const set = (next) => {
      open = next;
      menu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    };

    btn.addEventListener("click", () => set(!open));
    $$("a", menu).forEach((a) =>
      a.addEventListener("click", () => open && set(false)),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) set(false);
    });
    // if the window is widened past the mobile breakpoint while open, close it
    window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
      if (e.matches && open) set(false);
    });
  }

  /* ---------------- HERO ANIMATIONS ----------------
     Sets every starting state immediately (while the loader still covers the page),
     builds the timeline paused, and returns a function that plays it. */
  function initHeroAnimations() {
    if (!canAnimate) return () => {};

    const inners = $$(".hero-heading .line-inner");
    const eyebrow = $(".hero-eyebrow");
    const sub = $(".hero-sub");
    const ctas = $(".hero-ctas");
    const stats = $(".hero-stats");

    // Each heading line's text sits below its clipping mask, then slides up into it.
    gsap.set(inners, { yPercent: 118 });
    gsap.set(eyebrow, { opacity: 0, y: 10 });
    gsap.set([sub, stats], { opacity: 0, y: 16 });
    gsap.set(ctas, { opacity: 0, y: 12 });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "power3.out" },
    });
    tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.7 }, 0.1)
      .to(
        inners,
        { yPercent: 0, duration: 1.05, ease: "power4.out", stagger: 0.12 },
        0.22,
      )
      .to(sub, { opacity: 1, y: 0, duration: 0.8 }, 0.75)
      .to(ctas, { opacity: 1, y: 0, duration: 0.7 }, 0.9)
      .to(stats, { opacity: 1, y: 0, duration: 0.7 }, 1.1);

    return () => tl.play();
  }

  /* ---------------- GENERIC SCROLL REVEALS ---------------- */
  function initScrollAnimations() {
    if (!canAnimate) return;

    // trust strip words
    gsap.set(".trust-track span", { y: 10 });
    gsap.to(".trust-track span", {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: { trigger: ".trust-strip", start: "top 85%" },
    });
  }

  /* ---------------- MEDICINE × HERB CHECK ----------------
     The whole section is one pinned scene. Scrolling plays a four-step story on the phone
     (snap -> recognise -> herbs -> why) while the matching step opens on the left.
     Desktop pins the full scene; mobile pins just the steps + phone. Start states are set from
     here (never in CSS) and `is-live` is only added when this runs, so without GSAP, with
     reduced motion, or on short screens the section simply flows and every step stays readable.
     matchMedia reverts everything on breakpoint change. */
  function initScanxAnimation() {
    const root = $(".scx");
    if (!canAnimate || !root) return;
    try {
      const q = (s) => gsap.utils.toArray(s, root);
      const steps = q(".scx-step");
      const floats = q(".scx-float");
      const [s1, s2, s3, s4] = q(".scx-screen");
      const mm = gsap.matchMedia();

      const setStep = (k) => {
        steps.forEach((s, i) => {
          s.classList.toggle("is-active", i === k);
          s.classList.toggle("is-done", i < k);
        });
        floats.forEach((f) =>
          f.classList.toggle("is-on", Number(f.dataset.step) === k),
        );
      };
      const stepAt = (p) => (p < 0.27 ? 0 : p < 0.54 ? 1 : p < 0.8 ? 2 : 3);

      const build = (pinTarget, screens) => {
        root.classList.add("is-live");
        let last = -1;

        // ---- start states ----
        gsap.set([s2, s3], { autoAlpha: 0 });
        gsap.set(s4, { autoAlpha: 0, yPercent: 100 });
        gsap.set(".scx-corner", { scale: 1.3, autoAlpha: 0.4 });
        gsap.set(".scx-sweep", { autoAlpha: 0, top: "6%" });
        gsap.set(".scx-detect", { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".scx-tag", { autoAlpha: 0, y: 6 });
        const s2items = q(
          ".scx-appbar, .scx-med, .scx-medsub, .scx-facts > div, .scx-checking-label, .scx-bar",
        ).filter((el) => s2.contains(el));
        gsap.set(s2items, { autoAlpha: 0, y: 14 });
        gsap.set(".scx-bar i", { scaleX: 0 });
        gsap.set(".scx-found", { autoAlpha: 0, y: 10 });
        gsap.set(".scx-s3 .scx-appbar, .scx-herb", { autoAlpha: 0, y: 18 });
        gsap.set(".scx-herb .scx-chip", {
          scale: 0.6,
          transformOrigin: "left center",
        });
        gsap.set(".scx-hero img", { scale: 1.22 });
        gsap.set(".scx-detail > *", { autoAlpha: 0, y: 12 });
        gsap.set(".scx-cta", { autoAlpha: 0, y: 12 });
        gsap.set(".scx-glow", { opacity: 0.6 });
        setStep(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinTarget,
            start: "top top",
            end: () => "+=" + Math.round(window.innerHeight * screens),
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const k = stepAt(self.progress);
              if (k !== last) {
                last = k;
                setStep(k);
              }
            },
          },
        });
        tl.to({}, { duration: 1 }, 0) // spans the whole pin
          .fromTo(
            ".scx-rail-fill",
            { scaleY: 0 },
            { scaleY: 1, duration: 1, immediateRender: true },
            0,
          )
          .to(".scx-glow", { opacity: 1, duration: 1 }, 0)
          .fromTo(
            ".scx-phone",
            { rotation: -1.4 },
            { rotation: 1.4, duration: 1 },
            0,
          )
          .to(".scx-hint", { autoAlpha: 0, duration: 0.04 }, 0.03)
          // 1. camera: frame locks on, one scan pass, the label is detected
          .to(
            ".scx-corner",
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.08,
              stagger: 0.01,
              ease: "power2.out",
            },
            0.01,
          )
          .to(".scx-sweep", { autoAlpha: 1, duration: 0.02 }, 0.05)
          .to(".scx-sweep", { top: "92%", duration: 0.12 }, 0.05)
          .to(".scx-sweep", { autoAlpha: 0, duration: 0.02 }, 0.17)
          .to(
            ".scx-detect",
            { strokeDashoffset: 0, duration: 0.06, ease: "power1.inOut" },
            0.15,
          )
          .to(
            ".scx-tag",
            { autoAlpha: 1, y: 0, duration: 0.04, ease: "power2.out" },
            0.2,
          )
          .to(".scx-shutter i", { scale: 0.8, duration: 0.015 }, 0.235)
          .to(".scx-shutter i", { scale: 1, duration: 0.015 }, 0.25)
          // 2. photo -> recognised medicine
          .to(s1, { autoAlpha: 0, scale: 1.06, duration: 0.04 }, 0.26)
          .to(s2, { autoAlpha: 1, duration: 0.04 }, 0.26)
          .to(
            s2items,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.05,
              stagger: 0.012,
              ease: "power2.out",
            },
            0.3,
          )
          .to(
            ".scx-bar i",
            { scaleX: 1, duration: 0.1, ease: "power1.inOut" },
            0.4,
          )
          .to(
            ".scx-found",
            { autoAlpha: 1, y: 0, duration: 0.04, ease: "power2.out" },
            0.49,
          )
          // 3. the herb shortlist
          .to(s2, { autoAlpha: 0, y: -12, duration: 0.04 }, 0.53)
          .to(s3, { autoAlpha: 1, duration: 0.04 }, 0.53)
          .to(
            ".scx-s3 .scx-appbar, .scx-herb",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.05,
              stagger: 0.03,
              ease: "power2.out",
            },
            0.57,
          )
          .to(
            ".scx-herb .scx-chip",
            { scale: 1, duration: 0.04, stagger: 0.03, ease: "back.out(2)" },
            0.63,
          )
          // 4. the "why": a detail sheet slides up over the list
          .to(s3, { scale: 0.94, duration: 0.06 }, 0.78)
          .to(s4, { autoAlpha: 1, duration: 0.01 }, 0.78)
          .to(s4, { yPercent: 0, duration: 0.06, ease: "power3.out" }, 0.78)
          .to(
            ".scx-hero img",
            { scale: 1, duration: 0.12, ease: "power2.out" },
            0.8,
          )
          .to(
            ".scx-detail > *",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.04,
              stagger: 0.03,
              ease: "power2.out",
            },
            0.84,
          )
          // call to action
          .to(
            ".scx-cta",
            { autoAlpha: 1, y: 0, duration: 0.05, ease: "power2.out" },
            0.88,
          );

        return () => root.classList.remove("is-live", "is-reset");
      };

      mm.add("(min-width: 901px)", () => build(".scx-pin", 3.2));

      mm.add("(max-width: 900px)", () => build(".scx-stage", 2.4));
    } catch (err) {
      console.warn("Medicine check animation skipped:", err);
      root.classList.remove("is-live");
    }
  }

  /* ---------------- FINAL CTA (closing editorial page) ----------------
     Rules draw in, the headline rises line by line, the plate is drawn, then the copy and button
     arrive. Start states are set here (never in CSS) so the section is fully visible if GSAP fails;
     reduced-motion visitors never reach this code. */
  function initFinalCtaAnimation() {
    const root = $(".final-cta");
    if (!canAnimate || !root) return;
    try {
      const q = (s) => gsap.utils.toArray(s, root);
      const lines = q(".fin-line-in");
      const rules = q(".fin-rule");
      const meta = q(".fin-eyebrow, .fin-meta-r");
      const strokes = q(".fin-plant path, .fin-plant circle");
      const cap = q(".fin-cap");
      const copy = q(".fin-copy p, .fin-copy .btn");
      const closing = q(".fin-sign");

      gsap.set(lines, { yPercent: 115 });
      gsap.set(rules, { scaleX: 0 });
      gsap.set(meta, { autoAlpha: 0, y: 8 });
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(cap, { autoAlpha: 0 });
      gsap.set(copy, { autoAlpha: 0, y: 16 });
      gsap.set(closing, { autoAlpha: 0 });

      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root, start: "top 62%", once: true },
        })
        .to(
          rules,
          { scaleX: 1, duration: 1.4, ease: "power2.inOut", stagger: 0.25 },
          0,
        )
        .to(
          meta,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            clearProps: "transform",
          },
          0.1,
        )
        .to(
          lines,
          { yPercent: 0, duration: 1.2, stagger: 0.17, ease: "power4.out" },
          0.25,
        )
        .to(
          strokes,
          {
            strokeDashoffset: 0,
            duration: 2,
            stagger: 0.04,
            ease: "power2.inOut",
          },
          0.7,
        )
        .to(cap, { autoAlpha: 1, duration: 0.8 }, 2.1)
        .to(
          copy,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            clearProps: "transform",
          },
          1.2,
        )
        .to(closing, { autoAlpha: 1, duration: 0.9 }, 1.7);
    } catch (err) {
      console.warn("Final CTA animation skipped:", err);
      gsap.set(root.querySelectorAll("*"), { clearProps: "all" });
    }
  }

  /* ---------------- KNOWLEDGE PASSPORT ---------------- */
  function initPassportTimeline() {
    if (!canAnimate) return;
    const list = $("#ppSteps");
    if (!list) return;
    const steps = gsap.utils.toArray(".pp-step", list);
    const ticks = gsap.utils.toArray(".pp-tick");
    const count = $("#ppCount");
    const name = $("#ppName");
    const lineFill = $("#ppLineFill");

    function setActive(i) {
      steps.forEach((s, n) => {
        s.classList.toggle("is-active", n === i);
        s.classList.toggle("is-done", n < i);
      });
      ticks.forEach((t, n) => t.classList.toggle("is-on", n <= i));
      if (count) count.textContent = String(i + 1).padStart(2, "0");
      if (name) name.textContent = steps[i].dataset.label || "";
    }

    steps.forEach((s, i) => {
      gsap.fromTo(
        s,
        { y: 24 },
        {
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: s, start: "top 90%", once: true },
        },
      );
      ScrollTrigger.create({
        trigger: s,
        start: "top 58%",
        end: "bottom 58%",
        onToggle: (self) => {
          if (self.isActive) setActive(i);
        },
      });
    });

    if (lineFill) {
      gsap.to(lineFill, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: list,
          start: "top 58%",
          end: "bottom 58%",
          scrub: true,
        },
      });
    }

    gsap.fromTo(
      "#ppDoc",
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#ppDoc", start: "top 85%", once: true },
      },
    );
  }

  /* ---------------- CURSOR FOLLOW (desktop only, tasteful) ---------------- */
  function initCursor() {
    if (!canAnimate || window.matchMedia("(pointer: coarse)").matches) return;
    const dot = $("#cursorDot");
    if (!dot) return;

    // quickTo reuses one tween instead of creating a new one on every mouse move
    const toX = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power2.out" });
    const toY = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power2.out" });
    window.addEventListener("mousemove", (e) => {
      dot.style.opacity = 1;
      toX(e.clientX);
      toY(e.clientY);
    });

    $$("a, button, [data-magnetic]").forEach((el) => {
      el.addEventListener("mouseenter", () =>
        gsap.to(dot, { scale: 2.4, duration: 0.25 }),
      );
      el.addEventListener("mouseleave", () =>
        gsap.to(dot, { scale: 1, duration: 0.25 }),
      );
    });
  }

  /* ---------------- INIT ALL ---------------- */
  function bootstrap() {
    initNavbar();
    initMobileMenu();

    const playHero = initHeroAnimations();
    initScrollAnimations();
    initPassportTimeline();
    // initProductInteractions();
    // initSustainabilityAnimation();
    initScanxAnimation();
    initFinalCtaAnimation();
    // initCounters();
    // initMagneticButtons();
    initCursor();

    return playHero;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const playHero = bootstrap();

    // Wait for the web fonts (max 1.5s) before revealing the hero. Otherwise the heading is
    // set in a fallback font, then re-flows mid-animation when the real font arrives.
    const fontsReady =
      document.fonts && document.fonts.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise((r) => setTimeout(r, 1500)),
          ])
        : Promise.resolve();

    fontsReady.then(() => {
      if (canAnimate) ScrollTrigger.refresh();
      initLoader(playHero);
    });

    // images change section heights; recalculate trigger positions once everything has loaded
    window.addEventListener("load", () => {
      if (canAnimate) ScrollTrigger.refresh();
    });
  });
})();
/* ==========================================================================
   TRIBAL DOCTOR — PREMIUM MOTION (v3)
   Loaded after script.js.
   - Slow, readable pacing: sections hold on screen while their content reveals
   - Sticky story with chapter-by-chapter photo wipes
   - Layered hero parallax, fireflies, scroll progress
   Skipped entirely for reduced-motion visitors.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- reading progress hairline ---- */
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const updateBar = () => {
    const el = document.documentElement;
    const max = el.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
  };
  let barQueued = false;
  const queueBar = () => {
    if (barQueued) return;
    barQueued = true;
    requestAnimationFrame(() => {
      barQueued = false;
      updateBar();
    });
  };
  window.addEventListener("scroll", queueBar, { passive: true });
  window.addEventListener("resize", queueBar);
  updateBar();

  /* ---- eyebrow rules draw in ---- */
  const eyebrows = $$(".eyebrow");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.6 },
    );
    eyebrows.forEach((el) => io.observe(el));
  } else eyebrows.forEach((el) => el.classList.add("is-in"));

  // /* ---- hero photos: if one fails to load, hide the broken-image icon and alt text ---- */
  // const heroImgs = $$("#heroVisualMain img, #heroVisualSecondary img");
  // const checkImgs = () =>
  //   heroImgs.forEach((im) => {
  //     if (im.complete && im.naturalWidth === 0) im.style.visibility = "hidden";
  //   });
  // heroImgs.forEach((im) => im.addEventListener("error", checkImgs));
  // checkImgs();
  // window.addEventListener("load", () => setTimeout(checkImgs, 50));

  if (reduce || !window.gsap || !window.ScrollTrigger) return;

  const splitWords = (el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.textContent = "";
    return text.split(" ").map((w, i, a) => {
      const s = document.createElement("span");
      s.className = "w";
      s.setAttribute("aria-hidden", "true");
      s.textContent = w;
      el.appendChild(s);
      if (i < a.length - 1) el.appendChild(document.createTextNode(" "));
      return s;
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    const wide = window.innerWidth >= 1025 && window.innerHeight >= 700;
    const scrub = 1.1;

    /* =========================== HERO =========================== */
    /* The hero pins: photos rise a little, then the centre photo zooms in. */
    const hero = $(".hero");
    if (hero && $(".hero-zoom", hero)) {
      hero.classList.add("is-zooming");
      const zoom = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: wide ? "+=360%" : "+=300%",
          pin: true,
          scrub: 0.4,
          // the navbar's blur is costly to redraw over moving photos
          onToggle: (self) => document.documentElement.classList.toggle("hero-zooming", self.isActive),
          anticipatePin: 1,
          refreshPriority: 1,
        },
      });
      const shade = document.createElement("div");
      shade.className = "zoom-shade";
      $(".hero-zoom", hero).append(shade);
      // decode the photos up front rather than mid-scroll
      $$(".zoom-layer img", hero).forEach((img) => img.decode().catch(() => {}));
      // weaker laptops draw two fewer photos
      if ((navigator.hardwareConcurrency || 8) <= 4) {
        $$(".zoom-layer", hero).slice(5).forEach((layer) => layer.remove());
      }
      const layers = $$(".zoom-layer", hero);
      // 1. photos move up while the text lifts away
      zoom
        .fromTo(layers, { y: () => window.innerHeight * 0.12 }, { y: 0, duration: 0.35 }, 0)
        .to($(".hero-grid", hero), { autoAlpha: 0, y: -80, duration: 0.3 }, 0.05)
        .to($(".zoom-shade", hero), { opacity: 0, duration: 0.3 }, 0.15);
      // 2. zoom through to the centre photo
      layers.forEach((layer, i) => {
        // the centre photo is full size and scaled down, so it stays sharp
        if (i === 0) zoom.fromTo(layer, { scale: 0.25 }, { scale: 1, duration: 0.65 }, 0.35);
        else zoom.to(layer, { scale: [4, 5, 6, 5, 6, 8, 9][i], duration: 0.65 }, 0.35);
      });
      const invite = document.createElement("div");
      invite.className = "zoom-invite";
      invite.innerHTML = `
        <h2>Where Nature Remembers</h2>
        <p>Explore the plants, practices and traditions rooted in generations of knowledge.</p>`;
      hero.append(invite);
      zoom
        .fromTo(invite, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.95)
        .to({}, { duration: 0.5 }); // pause before the next section
    }

    /* =========================== STORY (horizontal editorial canvas) =========================== */
    (() => {
      const root = $("#story");
      const pin = root && $(".story-pin", root);
      const track = pin && $(".story-track", pin);
      if (!track) return;
      const chapters = $$(".story-chapter", track),
        fill = $(".story-progress-fill", root),
        labels = $$(".story-progress b", root);
      $$(".story-title", root).forEach((el) => {
        // masked word spans for the heading reveals
        if (el.dataset.split) return;
        el.dataset.split = "1";
        el.innerHTML = el.textContent
          .trim()
          .split(/\s+/)
          .map((w) => `<span class="story-word"><span>${w}</span></span>`)
          .join(" ");
      });

      if (window.__storyMM) window.__storyMM.revert(); // re-init safe
      const mm = (window.__storyMM = gsap.matchMedia());

      mm.add(
        "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
        () => {
          root.classList.add("is-pinned");
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const run = () => dist() * 1.1; // scroll distance of the horizontal travel
          const hold = () => window.innerHeight * 0.9; // extra pinned scroll so the last chapter can be appreciated

          ScrollTrigger.create({
            trigger: pin,
            start: "top top",
            end: () => "+=" + (run() + hold()),
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          let cur = -1;
          const h = gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => "+=" + run(),
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                fill.style.transform = `scaleX(${self.progress})`;
                const center =
                  -gsap.getProperty(track, "x") + window.innerWidth * 0.5;
                let k = 0;
                chapters.forEach((ch, i) => {
                  if (ch.offsetLeft <= center) k = i;
                });
                if (k !== cur) {
                  cur = k;
                  labels.forEach((l, i) =>
                    l.classList.toggle("on", i <= k - 1),
                  );
                } // c0 is the intro panel
              },
            },
          });

          chapters.forEach((ch, i) => {
            const win = {
              trigger: ch,
              containerAnimation: h,
              start: "left right",
              end: "right left",
              scrub: true,
              invalidateOnRefresh: true,
            };
            // different parallax speeds: photos drift slower than the canvas, type and annotations faster
            $$("[data-depth]", ch).forEach((el) => {
              const d = parseFloat(el.dataset.depth);
              gsap.fromTo(
                el,
                { x: () => d * window.innerWidth },
                {
                  x: () => -d * window.innerWidth,
                  ease: "none",
                  scrollTrigger: win,
                },
              );
            });
            // entrance: mask wipe, settle, labels, headline words, notes, leader lines
            const st =
              i === 0
                ? {
                    trigger: pin,
                    start: "top 60%",
                    toggleActions: "play none none reverse",
                  }
                : {
                    trigger: ch,
                    containerAnimation: h,
                    start: "left 72%",
                    toggleActions: "play none none reverse",
                  };
            gsap
              .timeline({ scrollTrigger: st })
              .fromTo(
                $$(".story-mask", ch),
                { clipPath: "inset(0% 0% 100% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.3,
                  ease: "power3.inOut",
                  stagger: 0.3,
                },
                0,
              )
              .fromTo(
                $$(".story-mask img", ch),
                { scale: 1.08 },
                { scale: 1, duration: 1.6, ease: "power2.out", stagger: 0.3 },
                0,
              )
              .fromTo(
                $$(".story-tag, .eyebrow", ch),
                { autoAlpha: 0, x: -16 },
                { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.1 },
                0.2,
              )
              .fromTo(
                $$(".story-word > span", ch),
                { yPercent: 115 },
                {
                  yPercent: 0,
                  duration: 0.9,
                  stagger: 0.06,
                  ease: "power3.out",
                },
                0.35,
              )
              .fromTo(
                $$(".story-desc, .story-intro, .story-closing, .btn", ch),
                { autoAlpha: 0, y: 14 },
                { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.14 },
                0.75,
              )
              .fromTo(
                $$(".story-note", ch),
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.14 },
                0.95,
              )
              .fromTo(
                $$(".story-line path", ch),
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  duration: 1.1,
                  ease: "power2.inOut",
                  stagger: 0.25,
                },
                1.1,
              )
              .fromTo(
                $$(".story-line circle", ch),
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.4, stagger: 0.25 },
                1.5,
              );
          });
          return () => root.classList.remove("is-pinned");
        },
      );
    })();

    /* ================== SLOW-PACED SECTIONS ================== */
    // Wrap a section's content in a sticky 100vh stage and lengthen the section,
    // then reveal the content in order while the visitor scrolls through it.
    const dwell = (sel, extraVh, build, onUpdate) => {
      const sec = $(sel);
      if (!sec) return () => {};
      const wrap = document.createElement("div");
      wrap.className = "dwell";
      while (sec.firstChild) wrap.appendChild(sec.firstChild);
      sec.appendChild(wrap);
      sec.classList.add("is-dwell");
      sec.style.height = `calc(var(--vh) + ${extraVh}vh)`;
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: sec,
          start: "top 55%", // reveal while the stage is rising into view, so it is seen
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: onUpdate ? (self) => onUpdate(self.progress) : undefined,
        },
      });
      tl.to({}, { duration: 1 }, 0); // timeline always spans the full scroll
      build(tl);
      // undo everything so the section can be rebuilt after a zoom / resize
      return () => {
        if (tl.scrollTrigger) tl.scrollTrigger.kill();
        tl.kill();
        while (wrap.firstChild) sec.insertBefore(wrap.firstChild, wrap);
        wrap.remove();
        sec.classList.remove("is-dwell");
        sec.style.height = "";
      };
    };
    const drift = (tl, sel) =>
      tl.fromTo(
        sel,
        { yPercent: -8 },
        { yPercent: 8, ease: "none", duration: 1 },
        0,
      );

    // Layout is chosen by width only (not height), so it also works at 100% / 80%
    // browser zoom on short laptop screens. matchMedia rebuilds it when zoom
    // changes the breakpoint, and reverts it cleanly.
    const slowMM = gsap.matchMedia();
    slowMM.add("(min-width: 1025px)", () => {
      const undoWhy = dwell(".why", 90, (tl) => {
        // ---- speed controls (timeline runs 0 -> 1 across the whole scroll) ----
        // REVEAL: how much of the scroll the photo mask takes (bigger = slower)
        // The other numbers are start times of each step.
        const REVEAL = 0.4;
        const words = splitWords($(".why-statement"));
        gsap.set(words, { opacity: 0.14 });
        tl.fromTo(
          ".why-media",
          { clipPath: "inset(100% 0% 0% 0% round 0 0 24px 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0 0 24px 24px)",
            duration: REVEAL,
            ease: "power2.inOut",
          },
          0,
        );
        // photo settles in and keeps a slow drift for the whole scroll;
        // it is always larger than its frame, so no empty bands can show
        tl.fromTo(
          ".why-media img",
          { scale: 1.22 },
          { scale: 1.04, ease: "none", duration: 1 },
          0,
        );
        tl.fromTo(
          words,
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.025, duration: 0.06, ease: "none" },
          REVEAL * 0.6,
        );
        tl.to(
          ".why-line path",
          { strokeDashoffset: 0, duration: 0.1, ease: "none" },
          0.5,
        );
        tl.fromTo(
          ".why-text",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.15 },
          0.6,
        );
      });

      const undoSus = dwell(".sustainability", 90, (tl) => {
        tl.fromTo(
          ".sus-media",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.3,
            ease: "power3.inOut",
          },
          0,
        );
        drift(tl, ".sus-media img");
        tl.fromTo(
          ".sus-copy > h2, .sus-copy > .sus-lead",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.14 },
          0.08,
        );
        tl.fromTo(
          ".sus-item",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.14,
            clearProps: "transform",
          },
          0.3,
        );
      });
      return () => {
        undoWhy();
        undoSus();
      };
    });
    // Phones and tablets: no pinning, each piece eases in as it scrolls into view
    const enter = (el, from, to, trigger = el) =>
      gsap.fromTo(el, from, {
        duration: 0.8,
        ease: "power3.out",
        ...to,
        scrollTrigger: { trigger, start: "top 88%", once: true },
      });
    const fadeUp = (sel) =>
      $$(sel).forEach((el) =>
        enter(
          el,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, clearProps: "transform" },
        ),
      );
    const wipeUp = (sel) =>
      $$(sel).forEach((el) =>
        enter(
          el,
          { clipPath: "inset(18% 0% 0% 0%)", autoAlpha: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 1,
            clearProps: "clipPath",
          },
        ),
      );

    slowMM.add("(max-width: 1024px)", () => {
      gsap.set(".why-media", { clipPath: "none" });
      fadeUp(
        ".why-copy > .eyebrow, .why-statement, .why-text, .sus-copy > h2, .sus-lead, .sus-item",
      );
      // .why-media stays unclipped (it must never be left hidden), so animate its photo
      $$(".why-media img").forEach((el) =>
        enter(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }),
      );
      wipeUp(".sus-media");
      $$(".why-line path").forEach((el) =>
        enter(el, { strokeDashoffset: 200 }, { strokeDashoffset: 0 }),
      );
    });

    // Phones: the story is stacked (not horizontal), so give it its own reveals
    slowMM.add("(max-width: 768px)", () => {
      const story = $("#story");
      if (!story) return;
      fadeUp(
        "#story .eyebrow, #story .story-tag, #story .story-desc, #story .story-intro, #story .story-note, #story .story-cta",
      );
      wipeUp("#story .story-mask");
      $$("h2, .story-title", story).forEach((h) => {
        const words = $$(".story-word > span", h);
        if (words.length)
          enter(words, { yPercent: 115 }, { yPercent: 0, stagger: 0.05 }, h);
      });
    });

    /* ================== COMMUNITY (editorial collage reveal, no pinning) ==================
       Start states are set here, not in CSS, so the section stays visible if GSAP fails.
       Reduced-motion visitors never reach this code. */
    const community = $(".community");
    if (community) {
      try {
        const st = { trigger: community, start: "top 70%", once: true };
        // each frame wipes in from a different edge, staggered
        const wipes = [
          [".cc-a", "inset(0% 0% 100% 0%)", 0],
          [".cc-b", "inset(100% 0% 0% 0%)", 0.25],
          [".cc-c", "inset(0% 100% 0% 0%)", 0.45],
        ];
        wipes.forEach(([sel, from, delay]) => {
          gsap.fromTo(
            sel,
            { clipPath: from },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              delay,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: st,
            },
          );
          gsap.fromTo(
            sel + " img",
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.8,
              delay,
              ease: "power2.out",
              scrollTrigger: st,
            },
          );
        });
        gsap.fromTo(
          ".community-line-in",
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1,
            stagger: 0.12,
            delay: 0.15,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: st,
          },
        );
        gsap.fromTo(
          ".community-eyebrow, .community-text, .community-link, .community-credit",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            delay: 0.45,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: st,
          },
        );
        // images drift inside their frames (frames stay put, so gaps never change); desktop only
        if (wide) {
          const drift = {
            trigger: community,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          };
          gsap.fromTo(
            ".cc-a img",
            { yPercent: -4 },
            { yPercent: 4, ease: "none", scrollTrigger: drift },
          );
          gsap.fromTo(
            ".cc-b img",
            { yPercent: 4 },
            { yPercent: -4, ease: "none", scrollTrigger: drift },
          );
          gsap.fromTo(
            ".cc-c img",
            { yPercent: -3 },
            { yPercent: 3, ease: "none", scrollTrigger: drift },
          );
        }
      } catch (err) {
        console.warn("Community reveal skipped:", err);
      }
    }

    /* ================== MARKETPLACE PREVIEW ("Forest to community") ==================
       Plain scroll reveals, no pinning. Hidden start states are set from here (not in CSS), so the
       section stays fully visible if GSAP fails; reduced-motion visitors never reach this code. */
    const mp = $(".mp");
    if (mp) {
      try {
        const once = (trigger, start) => ({ trigger, start, once: true });
        const rise = (targets, vars, st) =>
          gsap.fromTo(
            targets,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              ...vars,
              scrollTrigger: st,
            },
          );

        rise(".mp-eyebrow, .mp-title", { stagger: 0.12 }, once(mp, "top 72%"));
        rise(".mp-lead", { delay: 0.3 }, once(mp, "top 72%"));

        // cards + photos: set the start state now, then reveal in batches as they scroll into view
        const cards = $$(".mp-card", mp);
        const photos = cards.map((c) => $("img", c));
        gsap.set(cards, { y: 70, opacity: 0 });
        gsap.set(photos, { scale: 1.18 });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.14,
              clearProps: "transform,opacity",
            });
            gsap.to(
              batch.map((c) => $("img", c)),
              {
                scale: 1,
                duration: 1.8,
                ease: "power2.out",
                stagger: 0.14,
                clearProps: "transform",
              },
            );
          },
        });

        // the botanical motif drifts slowly against the scroll
        gsap.to(".mp-deco", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: mp,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      } catch (err) {
        console.warn("Marketplace preview animation skipped:", err);
        gsap.set(
          [
            ".mp-card",
            ".mp-card img",
            ".mp-eyebrow",
            ".mp-title",
            ".mp-lead",
            ".mp-cta",
          ],
          { clearProps: "all" },
        );
      }
    }

    /* ================== AI IDENTIFICATION PREVIEW (static, illustrative) ================== */
    (() => {
      const sec = $(".identify");
      if (!sec) return;
      const frame = $("#idvFrame"),
        photo = $(".idv-photo", sec),
        scan = $(".idv-scan", sec);
      const corners = $$(".idv-corner", sec),
        label = $(".idv-label", sec);
      const card = $("#idvCard"),
        fill = $("#idvBarFill"),
        num = $("#idvScoreNum");
      if (!frame || !card) return;

      try {
        // 1) photograph: clip-path reveal, then corners + label settle in
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: frame, start: "top 80%", once: true },
          })
          .fromTo(
            frame,
            { clipPath: "inset(100% 0% 0% 0% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              duration: 1.4,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0,
          )
          .fromTo(
            corners,
            { autoAlpha: 0, scale: 0.7 },
            { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.08 },
            0.9,
          )
          .fromTo(
            label,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            1.1,
          );

        // 2) subtle parallax + scale while scrolling past
        if (photo) {
          gsap.fromTo(
            photo,
            { scale: 1.14, yPercent: -2.5 },
            {
              scale: 1.06,
              yPercent: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }

        // 3) scanning line: continuous, paused while off-screen
        if (scan) {
          scan.style.animation = "none"; // hand over from the CSS fallback
          const sweep = gsap.fromTo(
            scan,
            { yPercent: -100 },
            {
              yPercent: 300,
              duration: 4.6,
              ease: "sine.inOut",
              repeat: -1,
              repeatDelay: 0.5,
            },
          );
          sweep.pause();
          ScrollTrigger.create({
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? sweep.play() : sweep.pause()),
          });
        }

        // 4) copy: staggered upward reveal
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: ".idv-copy",
              start: "top 78%",
              once: true,
            },
          })
          .fromTo(
            ".idv-eyebrow",
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            0,
          )
          .fromTo(
            ".idv-line > span",
            { yPercent: 115 },
            { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out" },
            0.1,
          )
          .fromTo(
            ".idv-desc",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
            0.55,
          );

        // 5) sample card + confidence bar 0 -> 98%
        const bar = { v: 0 };
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          })
          .fromTo(
            card,
            { autoAlpha: 0, y: 44 },
            { autoAlpha: 1, y: 0, duration: 1, clearProps: "transform" },
            0,
          )
          .fromTo(
            ".idv-card-main > *",
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 },
            0.35,
          )
          .fromTo(
            fill,
            { scaleX: 0 },
            { scaleX: 0.98, duration: 1.6, ease: "power2.inOut" },
            0.6,
          )
          .to(
            bar,
            {
              v: 98,
              duration: 1.6,
              ease: "power2.inOut",
              onUpdate: () => {
                if (num) num.textContent = Math.round(bar.v);
              },
            },
            0.6,
          )
          .fromTo(
            ".idv-info-block",
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 },
            0.9,
          )
          .fromTo(
            ".idv-actions",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            1.2,
          );
      } catch (err) {
        console.warn("Identify preview animation skipped:", err);
        gsap.set(sec.querySelectorAll("*"), { clearProps: "all" });
      }
    })();

    // measure triggers in page order, so pinned sections above are accounted for
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    window.addEventListener("load", () => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh(true);
      });
    });
  });
})();

/* ==========================================================================
   PERFORMANCE — pause looping animations in sections that are off-screen
   (style.css pauses everything inside an .is-offscreen section).
   ========================================================================== */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    "section, .hero, .trust-strip, .footer",
  );
  if (!targets.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) =>
        en.target.classList.toggle("is-offscreen", !en.isIntersecting),
      );
    },
    { rootMargin: "120px 0px 120px 0px" },
  );
  targets.forEach((t) => io.observe(t));
})();