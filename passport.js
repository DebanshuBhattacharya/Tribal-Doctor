/* Tribal Doctor — Knowledge Passport. Replace passportData with an API response later. */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // Shown only if an image fails to load
  const placeholder =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 1000'><rect width='1600' height='1000' fill='#e6d5bf'/><g fill='none' stroke='#536b4f' stroke-width='4' opacity='.8'><path d='M800 980V420'/><path d='M800 700C700 650 630 560 650 460c90 20 150 110 150 240Z'/><path d='M800 600C900 550 970 460 950 360c-90 20-150 110-150 240Z'/></g></svg>",
    );

  // Record comes from passport-data.js, chosen by ?id=
  const passportData = TKP_getRecord(location.search);

  function loadImg(im, src) {
    im.onerror = () => {
      im.onerror = null;
      im.src = placeholder;
    };
    im.referrerPolicy = "no-referrer";
    im.src = src;
  }

  function renderPassportData() {
    const d = passportData,
      k = d.knowledge;
    document.title = `${d.id} — Knowledge Passport · Tribal Doctor`;
    const region = d.region || "";
    const mrz =
      (d.id + "<<" + (d.plant.commonName || "") + "<<" + ((d.region || "").split(",")[0] || "UNRECORDED") + "<<" + (d.year || ""))
        .toUpperCase()
        .replace(/[^A-Z0-9<-]/g, "<") + "<".repeat(40);
    const map = {
      id: d.id,
      commonName: d.plant.commonName,
      scientificName: d.plant.scientificName,
      family: d.plant.family,
      localNames: d.plant.localNames,
      region,
      regionUpper: region.replace(",", " ·").toUpperCase(),
      community: d.community,
      year: d.year,
      issued: d.issued,
      status: d.status,
      contribName: d.contributor && d.contributor.name,
      use: k.use,
      method: k.method,
      part: k.part,
      context: k.context,
      originMain: d.origin && d.origin.main,
      originSub: d.origin && d.origin.sub,
      coords: d.coords,
      source: d.source,
      mrz,
    };
    // Empty or missing values show a dash, never "undefined"
    $$("[data-bind]").forEach((el) => {
      const v = map[el.dataset.bind];
      el.textContent = v == null || String(v).trim() === "" ? "—" : v;
    });
    $$("[data-img]").forEach((el) => {
      if (el.dataset.img === "hero") el.alt = d.plant.commonName + " photograph";
      loadImg(el, d.images[el.dataset.img]);
    });
    const coordsEl = $(".coords");
    if (coordsEl && !d.coords) coordsEl.style.display = "none";

    // Passport photo window: one stacked slide per gallery image
    const gallery = d.images.gallery && d.images.gallery.length
      ? d.images.gallery
      : [{ src: d.images.hero, caption: "" }];
    const box = $("#ppImgs");
    box.innerHTML = "";
    gallery.forEach((g) => {
      const slide = document.createElement("div");
      slide.className = "slide";
      const im = document.createElement("img");
      im.alt = g.caption || d.plant.commonName;
      loadImg(im, g.src);
      slide.appendChild(im);
      if (g.caption) {
        const cap = document.createElement("span");
        cap.className = "pp-cap";
        cap.textContent = g.caption;
        slide.appendChild(cap);
      }
      box.appendChild(slide);
    });

    // Decorative QR placeholder seeded by ID (not scannable)
    let s = 0;
    for (const c of d.id) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const f = (x, y) =>
      `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    let out = f(0, 0) + f(14, 0) + f(0, 14);
    for (let y = 0; y < 21; y++)
      for (let x = 0; x < 21; x++) {
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
        if (r() > 0.52) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    $("#qr").innerHTML = out;
  }

  // "Related records": the next few plants in the register
  function renderRelated() {
    const track = $(".rel-track");
    if (!track || typeof TKP_all !== "function") return;
    const all = TKP_all();
    const i = all.findIndex((p) => p.id === passportData.id);
    const others = all.filter((p) => p.id !== passportData.id);
    const start = i < 0 ? 0 : i % Math.max(others.length, 1);
    const picks = others.slice(start).concat(others.slice(0, start)).slice(0, 4);
    track.innerHTML = "";
    picks.forEach((p, n) => {
      const a = document.createElement("a");
      a.className = "rel";
      a.href = TKP_url(p.id);
      const num = document.createElement("span");
      num.textContent = String(n + 1).padStart(2, "0");
      const h3 = document.createElement("h3");
      h3.textContent = p.commonName;
      const em = document.createElement("em");
      em.textContent = p.scientificName;
      a.append(num, h3, em);
      track.appendChild(a);
    });
  }

  // Optional exhibit details: shown only when the record really has them
  function renderExhibit() {
    const d = passportData;
    const extra = { category: d.plant.category, history: d.history, review: d.review, updated: d.updated };
    Object.keys(extra).forEach((key) => {
      $$(`[data-bind="${key}"]`).forEach((el) => (el.textContent = extra[key] || "—"));
    });
    $$(".opt").forEach((row) => (row.hidden = $("dd", row).textContent === "—"));
    if (d.contributor && d.contributor.consent === false) $(".credit").textContent = "Contributor not named";

    const all = typeof TKP_all === "function" ? TKP_all() : [];
    const n = all.findIndex((p) => p.id === d.id);
    if (n >= 0) $("#exhibit").textContent = `Exhibit ${n + 1} of ${all.length}`;

    const refs = d.references || [];
    if (refs.length) $("#evidence").textContent = "References attached to this record:";
    refs.forEach((r) => {
      const li = document.createElement("li");
      const item = document.createElement(r.url ? "a" : "span");
      item.textContent = r.title || r.url || r;
      if (r.url) item.href = r.url;
      li.append(item);
      $("#refs").append(li);
    });

    [
      ["Knowledge recorded", d.year],
      ["Community contribution", (d.contributor && d.contributor.consent !== false && d.contributor.name) || d.community],
      ["Community review", d.review],
      ["Passport issued", d.issued],
      ["Last updated", d.updated],
    ].filter((s) => s[1]).forEach(([title, detail]) => {
      const li = document.createElement("li");
      const h3 = document.createElement("h3");
      const p = document.createElement("p");
      h3.textContent = title;
      p.textContent = detail;
      li.append(h3, p);
      $("#timeline").append(li);
    });
  }

  function initActions() {
    $("#save").addEventListener("click", () => print());
    $("#share").addEventListener("click", async () => {
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: location.href });
        else {
          await navigator.clipboard.writeText(location.href);
          $("#msg").textContent = "Link copied.";
        }
      } catch (e) {
        if (e.name !== "AbortError") $("#msg").textContent = "Couldn’t share. Copy the address from your browser.";
      }
    });
  }

  // Restrained motion; everything stays visible if GSAP is missing
  function initPage() {
    if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".frame img", { scale: 1.1, duration: 2, ease: "power2.out" });
    gsap.from(".intro > *, .name", { opacity: 0, y: 24, stagger: 0.1, duration: 1 });
    $$(".rv").forEach((el) =>
      gsap.from(el, { opacity: 0, y: 28, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
    );
    gsap.from(".thread", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".journey", start: "top 75%", end: "bottom 60%", scrub: true } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  renderPassportData();
  renderExhibit();
  renderRelated();
  initActions();
  initPage();
})();