/* ==========================================================================
   TRIBAL DOCTOR — SHOP PAGE
   Filtering / sorting / card markup are unchanged. Motion is ported from the
   home page: the same navbar behaviour, mobile menu, cursor dot, eyebrow rules,
   scroll progress bar, and the "Forest to community" marketplace-preview reveal
   (header rises, cards rise in batches while their photos settle, motif drifts).
   Start states are set from JS (never in CSS), so if GSAP fails or the visitor
   prefers reduced motion, everything is simply visible.
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canAnimate = !!(window.gsap && window.ScrollTrigger) && !prefersReducedMotion;
  if (!canAnimate) root.classList.remove("js");
  if (canAnimate) gsap.registerPlugin(ScrollTrigger);

  const grid = $("#shopGrid");
  const searchInput = $("#searchInput");
  const categoryFilter = $("#categoryFilter");
  const sortSelect = $("#sortSelect");

  /* ---------------- NAVBAR (same logic as home) ---------------- */
  function initNavbar() {
    const navbar = $("#navbar");
    if (!navbar) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      // at the very top the navbar is always shown
      if (currentScrollY <= 40) {
        navbar.classList.remove("nav-hidden");
        navbar.classList.remove("scrolled");
        lastScrollY = currentScrollY;
        ticking = false;
        return;
      }

      navbar.classList.add("scrolled");

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.classList.add("nav-hidden"); // scrolling down
      } else if (currentScrollY < lastScrollY) {
        navbar.classList.remove("nav-hidden"); // scrolling up
      }

      lastScrollY = currentScrollY;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateNavbar);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateNavbar();
  }

  /* ---------------- MOBILE MENU (same logic as home) ---------------- */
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

    const links = $$(".mobile-menu-links a, .mobile-menu-footer span", menu);
    const origSet = set;
    btn.addEventListener("click", () => {
      origSet(!open);
      if (open && canAnimate) {
        gsap.fromTo(links, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.12, clearProps: "transform,opacity" });
      }
    });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => open && set(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) set(false);
    });
    window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
      if (e.matches && open) set(false);
    });
  }

  /* ---------------- SCROLL PROGRESS ---------------- */
  function initProgress() {
    const bar = $("#scrollProgress");
    if (!bar) return;
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------------- EYEBROW RULE DRAWS IN ---------------- */
  function initEyebrows() {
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
        { threshold: 0.6 }
      );
      eyebrows.forEach((el) => io.observe(el));
    } else eyebrows.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------- CURSOR FOLLOW (desktop only) ---------------- */
  function initCursor() {
    if (!canAnimate || window.matchMedia("(pointer: coarse)").matches) return;
    const dot = $("#cursorDot");
    if (!dot) return;

    window.addEventListener("mousemove", (e) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, opacity: 1, duration: 0.35, ease: "power2.out" });
    });
    // delegated, so cards added by filtering are covered too
    let hovering = false;
    document.addEventListener("mouseover", (e) => {
      const on = !!e.target.closest("a, button, select, .shop-search");
      if (on !== hovering) {
        hovering = on;
        gsap.to(dot, { scale: on ? 2.4 : 1, duration: 0.25 });
      }
    });
  }

  /* ---------------- SHOP ---------------- */

  /* populate category dropdown from data.js */
  function initCategories() {
    const categories = [...new Set(PRODUCTS.map((p) => p.category))];
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function cardTemplate(product) {
    return `
      <article class="shop-card" data-reveal>
        <a href="product.html?id=${product.id}" class="shop-card-link" aria-label="${product.name}">
          <div class="shop-card-media">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="shop-card-pill">${product.category}</span>
          </div>
          <div class="shop-card-body">
            <div class="shop-card-row">
              <div>
                <h3>${product.name}</h3>
                ${product.scientificName ? `<p class="shop-card-latin">${product.scientificName}</p>` : ""}
              </div>
              <span class="shop-card-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M5.5 4H12v6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
            <p class="shop-card-desc">${product.description}</p>
            <span class="shop-card-price">${formatPrice(product.price)}</span>
          </div>
        </a>
      </article>
    `;
  }

  /* Cards: same reveal as the home marketplace preview. The start state is set now, then each
     batch rises (y 70 -> 0, staggered 0.14s) while its photo settles (scale 1.18 -> 1). */
  let batchTriggers = [];
  function revealCards() {
    batchTriggers.forEach((t) => t.kill());
    batchTriggers = [];
    if (!canAnimate) return;

    const cards = $$(".shop-card", grid);
    if (!cards.length) return;
    const photoOf = (c) => $("img", c);

    gsap.set(cards, { y: 70, opacity: 0 });
    gsap.set(cards.map(photoOf), { scale: 1.18 });

    const show = (batch) => {
      batch = batch.filter((c) => !c.dataset.shown);
      if (!batch.length) return;
      batch.forEach((c) => {
        c.dataset.shown = "1";
        c.classList.add("is-animating");
        photoOf(c).style.transition = "none"; // GSAP owns the transform until it settles
      });
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.14,
        clearProps: "transform,opacity",
        onComplete: () => batch.forEach((c) => c.classList.remove("is-animating")),
      });
      gsap.fromTo(
        batch.flatMap((c) => $$(".shop-card-body > *", c)),
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.04, delay: 0.25, clearProps: "transform,opacity" }
      );
      gsap.to(batch.map(photoOf), {
        scale: 1,
        duration: 1.8,
        ease: "power2.out",
        stagger: 0.14,
        clearProps: "transform",
        onComplete: () => batch.forEach((c) => (photoOf(c).style.transition = "")),
      });
    };

    batchTriggers = ScrollTrigger.batch(cards, {
      start: "top 88%",
      onEnter: show,
      onEnterBack: show, // cards that were scrolled past before they appeared still show up
    });
    ScrollTrigger.refresh();
  }

  function render() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const sort = sortSelect.value;

    let list = PRODUCTS.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.scientificName.toLowerCase().includes(query);
      const matchesCategory = category === "all" || p.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === "low-high") list.sort((a, b) => a.price - b.price);
    if (sort === "high-low") list.sort((a, b) => b.price - a.price);

    if (list.length === 0) {
      batchTriggers.forEach((t) => t.kill());
      batchTriggers = [];
      grid.innerHTML = `<div class="shop-empty">No products match your search.</div>`;
      return;
    }

    grid.innerHTML = list.map(cardTemplate).join("");
    revealCards();
  }

  /* wraps each word of an element (keeping inline tags like <em>) in a mask + inner span */
  function splitWords(el) {
    if (!el) return [];
    el.setAttribute("aria-label", el.textContent.trim());
    const inners = [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
            const outer = document.createElement("span");
            const inner = document.createElement("span");
            outer.className = "split-word";
            outer.setAttribute("aria-hidden", "true");
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            inners.push(inner);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    walk(el);
    return inners;
  }

  /* Header + controls rise in; the botanical motif drifts against the scroll
     (same helpers and timings as the home marketplace section). */
  function initShopAnimations() {
    if (!canAnimate) return;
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
          }
        );

      const head = $(".page-head");

      // navbar capsule settles in from above (inner element, so the hide-on-scroll transform is untouched)
      gsap.from(".navbar-inner", { y: -26, opacity: 0, duration: 1, ease: "power3.out", delay: 0.1, clearProps: "transform,opacity" });

      // headline: words rise out of a mask, one after another
      const words = splitWords($(".page-head h1"));
      gsap.set(words, { yPercent: 115 });
      const tl = gsap.timeline({ scrollTrigger: once(head, "top 90%") });
      tl.fromTo(".page-head .eyebrow", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" }, 0)
        .to(words, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.09, clearProps: "transform" }, 0.12)
        .fromTo(".page-head-lead", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" }, 0.55)
        .fromTo(".shop-controls", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" }, 0.7);

      // footer columns rise in as the footer arrives
      ScrollTrigger.batch(".footer-brand, .footer-col", {
        start: "top 95%",
        once: true,
        onEnter: (b) => gsap.fromTo(b, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.1, clearProps: "transform,opacity" }),
      });

      gsap.to(".shop-deco", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: ".shop-main",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    } catch (err) {
      console.warn("Shop animation skipped:", err);
      gsap.set([".page-head .eyebrow", ".page-head h1 .split-word > span", ".page-head-lead", ".shop-controls", ".footer-brand", ".footer-col"], { clearProps: "all" });
    }
  }

  /* ---------------- INIT ---------------- */
  searchInput.addEventListener("input", render);
  categoryFilter.addEventListener("change", render);
  sortSelect.addEventListener("change", render);

  initNavbar();
  initMobileMenu();
  initProgress();
  initEyebrows();
  initCursor();
  initCategories();
  render();
  initShopAnimations();

  // images change section heights; recalculate trigger positions once everything has loaded
  window.addEventListener("load", () => {
    if (canAnimate) ScrollTrigger.refresh();
  });
})();