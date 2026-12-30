(() => {
  "use strict";

  // Well-known poisonous species in data/plants.json. NOT a complete safety list:
  // have a botanist review it before students rely on it.
  const TOXIC = new Set([
    "Abrus precatorius", "Aconitum ferox", "Adenium obesum", "Adenia venenata",
    "Anamirta cocculus", "Argemone mexicana", "Argemone ochroleuca", "Aristolochia indica",
    "Brugmansia suaveolens", "Calotropis gigantea", "Calotropis procera", "Citrullus colocynthis",
    "Croton tiglium", "Datura innoxia", "Datura metel", "Datura stramonium", "Dioscorea hispida",
    "Eranda communis", "Euphorbia antiquorum", "Euphorbia caducifolia", "Euphorbia neriifolia",
    "Hyoscyamus niger", "Jatropha curcas", "Jatropha gossypiifolia", "Jatropha multifida",
    "Lantana camara", "Melia azedarach", "Nerium oleander", "Peganum harmala",
    "Rauvolfia serpentina", "Rauvolfia tetraphylla", "Ricinus communis",
    "Semecarpus anacardium", "Urginea indica", "Xanthium strumarium",
  ]);
  const PAGE = 48;
  const $ = (id) => document.getElementById(id);
  let plants = [], herbs = new Set(), letter = "", shown = PAGE, opened = 0;

  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;
  // Cards rise in as they scroll into view, one after another.
  const reveal = motion && new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      reveal.unobserve(e.target);
      e.target.style.animationDelay = `${Math.min(i, 8) * 70}ms`;
      e.target.classList.replace("pre", "in");
      // hand the transform back to the hover effect once the entrance is over
      e.target.addEventListener("animationend", () => e.target.classList.remove("in"), { once: true });
    });
  });

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };

  // ---------- study notes, filters and the study list ----------
  const ALIASES = { "Swertia chirata": "Swertia chirayita" }; // library name → study note name
  const PARTS = ["Root", "Rhizome", "Bulb", "Stem", "Bark", "Leaf", "Fruit", "Seed", "Aerial parts", "Whole plant", "resin", "latex"];
  const FACTS = [["family", "Family"], ["part", "Part used"], ["constituents", "Key constituents"], ["group", "Chemical class"], ["use", "Traditional or historical use"], ["caution", "Caution"]];
  const notes = new Map();
  const note = (p) => notes.get(ALIASES[p.scientific_name] || p.scientific_name);
  const hasPart = (n, part) => n.part.toLowerCase().includes(part.toLowerCase());
  const LIST = "td-study-list";
  let study = new Set(), current = null;
  try { study = new Set(JSON.parse(localStorage.getItem(LIST)) || []); } catch {}

  function refreshList() {
    const mine = plants.filter((p) => study.has(p.scientific_name)).length;
    $("listLabel").textContent = `My study list (${mine})`;
    $("quizList").disabled = !mine;
    if (current) {
      const saved = study.has(current.scientific_name);
      $("dStar").textContent = saved ? "★ In my study list" : "☆ Add to my study list";
      $("dStar").setAttribute("aria-pressed", String(saved));
    }
  }

  function toggle(p) {
    if (!study.delete(p.scientific_name)) study.add(p.scientific_name);
    try { localStorage.setItem(LIST, JSON.stringify([...study])); } catch {} // still works until the page is closed
    refreshList();
  }

  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [a[i], a[k]] = [a[k], a[i]];
    }
    return a;
  };

  // Plants with study notes get harder questions; the others are asked about their names.
  function question(p) {
    const n = note(p);
    const [ask, value] = n
      ? shuffle([
          ["Which family does {p} belong to?", (x) => note(x)?.family],
          ["Which part of {p} is mainly used?", (x) => note(x)?.part],
          ["Which are key constituents of {p}?", (x) => note(x)?.constituents],
          ["Which caution belongs to {p}?", (x) => note(x)?.caution],
        ])[0]
      : shuffle([
          ["What is the Hindi name of {p}?", (x) => x.hindi_name],
          ["What is the English name of {p}?", (x) => x.english_name],
        ])[0];
    const answer = value(p);
    const wrong = [];
    for (const other of shuffle(plants)) {
      const v = value(other);
      if (v && v !== answer && other.scientific_name !== p.scientific_name && !wrong.includes(v)) wrong.push(v);
      if (wrong.length === 3) break;
    }
    return { text: ask.replace("{p}", p.scientific_name), answer, choices: shuffle([answer, ...wrong]) };
  }

  function quiz() {
    const deck = shuffle(plants.filter((p) => study.has(p.scientific_name))).slice(0, 10);
    let at = 0, score = 0;
    const show = () => {
      const body = $("quizBody");
      if (at >= deck.length) {
        const again = el("button", "btn btn-primary", "Try again");
        again.type = "button";
        again.addEventListener("click", () => { $("quiz").close(); quiz(); });
        return body.replaceChildren(el("h2", "", `You scored ${score} out of ${deck.length}.`), again);
      }
      const q = question(deck[at]);
      const next = el("button", "btn btn-primary", "Next");
      next.type = "button";
      next.hidden = true;
      next.addEventListener("click", () => { at++; show(); });
      const buttons = q.choices.map((choice) => {
        const b = el("button", "lib-choice", choice);
        b.type = "button";
        b.addEventListener("click", () => {
          if (choice === q.answer) score++;
          else b.classList.add("wrong");
          buttons.forEach((other) => {
            other.disabled = true;
            if (other.textContent === q.answer) other.classList.add("right");
          });
          next.hidden = false;
        });
        return b;
      });
      body.replaceChildren(el("p", "lib-source", `Question ${at + 1} of ${deck.length}`), el("h3", "", q.text), ...buttons, next);
    };
    show();
    $("quiz").showModal();
  }

  function matches() {
    const family = $("fFamily").value, group = $("fGroup").value, part = $("fPart").value;
    const q = $("search").value.trim().toLowerCase();
    return plants.filter((p) =>
      (!letter || p.english_name.startsWith(letter)) &&
      (!$("toxicOnly").checked || TOXIC.has(p.scientific_name)) &&
      (!$("notesOnly").checked || note(p)) &&
      (!$("listOnly").checked || study.has(p.scientific_name)) &&
      (!family || note(p)?.family === family) &&
      (!group || note(p)?.group === group) &&
      (!part || (note(p) && hasPart(note(p), part))) &&
      (!q || [p.english_name, p.hindi_name, p.scientific_name, ...[].concat(p.aliases || [])]
        .join(" ").toLowerCase().includes(q)));
  }

  // The hover colour starts where the pointer enters and drains to where it leaves.
  // With a mouse, the card also leans towards the pointer.
  function hover(card) {
    const at = (e) => {
      const box = card.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top, w: box.width, h: box.height };
    };
    const origin = (e) => {
      const { x, y } = at(e);
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    };
    card.addEventListener("pointerenter", origin);
    card.addEventListener("pointerleave", (e) => {
      origin(e);
      card.style.removeProperty("--tx");
      card.style.removeProperty("--ty");
    });
    card.addEventListener("pointermove", (e) => {
      if (!motion || e.pointerType !== "mouse") return;
      const { x, y, w, h } = at(e);
      card.style.setProperty("--tx", `${(0.5 - y / h) * 8}deg`);
      card.style.setProperty("--ty", `${(x / w - 0.5) * 8}deg`);
    });
  }

  // Cards before index `still` are already on screen, so they are not animated again.
  function render(still = 0) {
    if (reveal) reveal.disconnect();
    const list = matches();
    $("count").textContent = list.length
      ? `${list.length} plant${list.length === 1 ? "" : "s"}`
      : "No plants match your search.";
    $("grid").replaceChildren(...list.slice(0, shown).map((p, index) => {
      const card = el("button", "lib-card", "");
      card.type = "button";
      card.append(el("strong", "", p.english_name), el("span", "lib-latin", p.scientific_name), el("span", "", p.hindi_name || ""));
      if (TOXIC.has(p.scientific_name)) card.append(el("span", "lib-tag", "Poisonous"));
      card.addEventListener("click", () => open(p, card));
      hover(card);
      if (note(p)) card.append(el("span", "lib-notes", "Study notes"));
      const cell = el("div", "lib-cell", "");
      const star = el("button", "lib-star", "");
      star.type = "button";
      const paint = () => {
        const saved = study.has(p.scientific_name);
        star.textContent = saved ? "★" : "☆";
        star.setAttribute("aria-pressed", String(saved));
        star.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${p.english_name} ${saved ? "from" : "to"} my study list`);
      };
      paint();
      star.addEventListener("click", () => {
        toggle(p);
        paint();
        if ($("listOnly").checked) render(shown);
      });
      cell.append(card, star);
      if (reveal && index >= still) {
        card.classList.add("pre");
        reveal.observe(card);
      }
      return cell;
    }));
    $("more").hidden = list.length <= shown;
  }

  async function open(p, card) {
    if (breaking) return; // a card is still breaking open
    const request = ++opened;
    current = p;
    refreshList();
    const n = note(p);
    $("dNotes").hidden = !n;
    if (n) $("dFacts").replaceChildren(...FACTS.flatMap(([key, label]) => [el("dt", "", label), el("dd", "", n[key])]));
    if (n) $("dFacts").querySelectorAll("dd").forEach((d, i) => (d.dataset.label = FACTS[i][1]));
    if (n) [...$("dFacts").children].forEach((c, i) => c.style.setProperty("--i", i));
    const aliases = [].concat(p.aliases || []);
    $("dName").textContent = p.english_name;
    $("dLatin").textContent = p.scientific_name;
    $("dHindi").textContent = p.hindi_name || "";
    $("dAliases").textContent = aliases.length ? `Also known as: ${aliases.join(", ")}` : "";
    $("dToxic").hidden = !TOXIC.has(p.scientific_name);
    $("dHerb").hidden = !herbs.has(p.scientific_name.toLowerCase());
    const img = $("dImage");
    img.hidden = true;
    img.removeAttribute("src");
    $("dText").textContent = "Loading description…";
    $("dWiki").href = "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(p.scientific_name);
    $("dWiki").textContent = "Search Wikipedia";
    // Every card breaks open in its own way; neighbouring cards differ.
    breakOut(card, plants.indexOf(p) % BURSTS.length);

    try {
      const res = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(p.scientific_name.replace(/ /g, "_")));
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      if (request !== opened) return; // another plant was opened meanwhile
      if (data.type === "disambiguation" || !data.extract) throw new Error("no summary");
      $("dText").textContent = data.extract;
      $("dWiki").href = data.content_urls.desktop.page;
      $("dWiki").textContent = "Source: Wikipedia (CC BY-SA)";
      if (data.thumbnail) {
        img.src = data.thumbnail.source;
        img.alt = p.english_name;
        img.hidden = false;
      }
    } catch {
      if (request === opened) $("dText").textContent = "No description could be loaded.";
    }
  }

  // ---------- the card cracks, shatters, and a field guide rises out ----------
  // An open field guide, drawn here so no image file is needed. It shows the clicked plant's name.
  const bookFor = (p) => {
    const xml = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const text = (y, size, value, extra = "") => `<text x='126' y='${y}' text-anchor='middle' font-family='Georgia, serif' font-size='${size}' fill='#23402f' ${extra}>${xml(value)}</text>`;
    const fit = (t, size) => Math.min(size, 300 / Math.max(String(t || "").length, 1));
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='440' height='320' viewBox='0 0 440 320'>
<rect x='6' y='20' width='428' height='290' rx='14' fill='#1f4a37'/>
<path d='M22 34Q130 8 220 40V296Q130 270 22 290Z' fill='#f7f1e1'/><path d='M418 34Q310 8 220 40V296Q310 270 418 290Z' fill='#efe6cf'/>
<path d='M220 40V296' stroke='#b7a57f' stroke-width='3'/>
${text(130, fit(p.english_name, 30), p.english_name)}${text(166, fit(p.scientific_name, 17), p.scientific_name, "font-style='italic'")}${text(204, 18, p.hindi_name)}
<path d='M322 262C316 200 334 150 320 80' fill='none' stroke='#2f5d46' stroke-width='5' stroke-linecap='round'/>
<path fill='#5f9470' d='M320 220C284 226 260 206 256 182C292 178 316 194 320 220ZM324 182C358 188 382 164 386 138C354 134 328 154 324 182ZM325 138C292 140 270 120 266 98C298 96 322 112 325 138ZM320 92C306 74 308 60 322 48C336 62 336 76 320 92Z'/>
<path d='M360 30V96L372 84L384 96V34Z' fill='#a3432f'/></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  };
  const CRACK = 420, FLIGHT = 1300, FADE = 260, GRAVITY = 2300; // milliseconds, and px per second squared
  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10); // no sudden starts or stops

  // How the pot travels: extra height of its arc (px), how much it swells towards you, and how far it tilts.
  const BURSTS = [
    { arc: 150, swell: 0.12, tilt: -7 },  // leaps out
    { arc: 40, swell: 0.4, tilt: 3 },     // surges towards you
    { arc: 260, swell: 0.05, tilt: 12 },  // is tossed high
  ];
  let breaking = false, broken = null;

  // Cracks run from the point of impact to the edges, crossed by two uneven rings.
  // Neighbouring pieces share corners, so together they make up the whole card.
  function fracture(w, h) {
    const hit = { x: w * rand(0.38, 0.62), y: h * rand(0.38, 0.62) };
    const rays = 11, turn = rand(0, Math.PI * 2);
    const angles = Array.from({ length: rays }, (_, i) => (turn + ((i + rand(-0.3, 0.3)) / rays) * Math.PI * 2) % (Math.PI * 2)).sort((a, b) => a - b);
    const edge = (a) => {
      const dx = Math.cos(a), dy = Math.sin(a);
      const reach = Math.min(dx > 0 ? (w - hit.x) / dx : dx < 0 ? -hit.x / dx : Infinity, dy > 0 ? (h - hit.y) / dy : dy < 0 ? -hit.y / dy : Infinity);
      return { x: hit.x + dx * reach, y: hit.y + dy * reach };
    };
    const along = (p, f) => ({ x: hit.x + (p.x - hit.x) * f, y: hit.y + (p.y - hit.y) * f });
    const ends = angles.map(edge);
    const inner = ends.map((p) => along(p, rand(0.2, 0.36)));
    const outer = ends.map((p) => along(p, rand(0.52, 0.74)));
    const corners = [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => ({ x, y, a: (Math.atan2(y - hit.y, x - hit.x) + Math.PI * 2) % (Math.PI * 2) }));
    const shapes = [];
    angles.forEach((a, i) => {
      const n = (i + 1) % rays, span = (angles[n] - a + Math.PI * 2) % (Math.PI * 2);
      const between = corners.map((c) => ({ ...c, d: (c.a - a + Math.PI * 2) % (Math.PI * 2) })).filter((c) => c.d < span).sort((p, q) => p.d - q.d);
      shapes.push([hit, inner[i], inner[n]], [inner[i], outer[i], outer[n], inner[n]], [outer[i], ends[i], ...between, ends[n], outer[n]]);
    });
    const line = (points) => "M" + points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L");
    const cracks = [...ends.map((p, i) => line([hit, inner[i], outer[i], p])), line([...inner, inner[0]]), line([...outer, outer[0]])];
    return { hit, shapes, cracks };
  }

  async function breakOut(card, style) {
    if (!motion || !card.animate) return showDetails();
    breaking = true;
    const layer = el("div", "burst", "");
    layer.dataset.style = style;
    try {
      const from = card.getBoundingClientRect();
      const { hit, shapes, cracks } = fracture(from.width, from.height);
      const impact = { x: from.left + hit.x, y: from.top + hit.y };
      const place = (node) => Object.assign(node.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });

      const shade = el("div", "burst-shade", "");

      // Each piece is a copy of the card cut to shape, with its own speed and spin.
      const shards = shapes.map((points) => {
        const holder = el("div", "shard-holder", "");
        const piece = card.cloneNode(true);
        piece.classList.remove("pre", "in");
        piece.classList.add("shard");
        if (card.matches(":hover")) piece.classList.add("lit");
        piece.style.clipPath = `polygon(${points.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(",")})`;
        piece.style.backgroundImage = `linear-gradient(${rand(0, 360)}deg, rgba(255,255,255,.7), transparent 45%, rgba(60,40,20,.18))`;
        const cx = points.reduce((s, p) => s + p.x, 0) / points.length, cy = points.reduce((s, p) => s + p.y, 0) / points.length;
        const dist = Math.hypot(cx - hit.x, cy - hit.y) || 1;
        const speed = rand(170, 330) + 9000 / (dist + 30); // pieces near the impact fly fastest
        place(holder);
        holder.style.transformOrigin = `${cx}px ${cy}px`;
        holder.append(piece);
        return {
          node: holder,
          vx: ((cx - hit.x) / dist) * speed + rand(-60, 60),
          vy: ((cy - hit.y) / dist) * speed - rand(150, 420),
          vz: rand(-80, 420),
          axis: [rand(-1, 1), rand(-1, 1), rand(-0.6, 0.6)],
          spin: rand(180, 620) * (Math.random() < 0.5 ? -1 : 1),
        };
      });

      // Small crumbs of soil and clay.
      const crumbs = Array.from({ length: 36 }, (_, i) => {
        const node = el("i", "crumb", "");
        const size = rand(3, 9), angle = rand(0, Math.PI * 2), speed = rand(120, 620);
        Object.assign(node.style, { left: `${impact.x}px`, top: `${impact.y}px`, width: `${size}px`, height: `${size * rand(0.6, 1)}px`, background: ["#4f8a62", "#2f5d46", "#b9844f", "#cfe8df"][i % 4] });
        return { node, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - rand(120, 380), spin: rand(-700, 700) };
      });

      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.classList.add("cracks");
      svg.setAttribute("viewBox", `0 0 ${from.width} ${from.height}`);
      place(svg);
      const lines = cracks.map((d, i) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("pathLength", "1");
        path.style.strokeWidth = `${i < cracks.length - 2 ? rand(1.2, 2.4) : 1}px`;
        svg.append(path);
        return path;
      });

      const flash = el("div", "burst-flash", "");
      Object.assign(flash.style, { left: `${impact.x}px`, top: `${impact.y}px` });
      const pot = el("img", "burst-pot", "");
      pot.src = bookFor(current);
      pot.alt = "";
      await pot.decode().catch(() => {});
      const height = Math.min(innerHeight * 0.45, 320, innerWidth * 0.65); // keeps the wide book on screen
      const goal = { x: innerWidth / 2, y: innerHeight / 2 };
      Object.assign(pot.style, { height: `${height}px`, top: `${-height / 2}px`, visibility: "hidden" });

      layer.append(shade, ...shards.map((s) => s.node), svg, pot, ...crumbs.map((c) => c.node), flash);
      document.body.append(layer);
      card.style.visibility = "hidden";
      broken = card;

      const { arc, swell, tilt } = BURSTS[style];
      const draw = (ms) => {
        const t = (ms - CRACK) / 1000; // seconds since the card gave way
        if (t < 0) {
          // pressure builds: the cracks spread while the card trembles and bulges
          const k = clamp(ms / CRACK);
          const shake = `translate(${Math.sin(ms * 0.09) * 3 * k}px, ${Math.cos(ms * 0.12) * 2 * k}px) scale(${1 + 0.05 * k * k})`;
          shards.forEach((s) => (s.node.style.transform = shake));
          svg.style.transform = shake;
          lines.forEach((line, i) => (line.style.strokeDashoffset = 1 - clamp(k * 1.5 - (i >= lines.length - 2 ? 0.45 : 0))));
        } else {
          svg.style.opacity = 0;
          shards.forEach((s) => {
            s.node.style.transform = `translate3d(${s.vx * t}px, ${s.vy * t + 0.5 * GRAVITY * t * t}px, ${s.vz * t}px) rotate3d(${s.axis.join(",")}, ${s.spin * t}deg)`;
            s.node.style.opacity = 1 - clamp((t - 0.65) / 0.5);
          });
          crumbs.forEach((c) => {
            c.node.style.transform = `translate(${c.vx * t}px, ${c.vy * t + 0.5 * GRAVITY * t * t}px) rotate(${c.spin * t}deg)`;
            c.node.style.opacity = 1 - clamp((t - 0.55) / 0.4);
          });
          flash.style.opacity = 1 - clamp(t / 0.22);
          flash.style.transform = `scale(${0.4 + t * 6})`;

          // the pot follows one continuous arc from the break to the middle of the screen
          const p = clamp(t / (FLIGHT / 1000)), e = smooth(p), lift = Math.sin(Math.PI * e);
          const x = impact.x + (goal.x - impact.x) * e;
          const y = impact.y + (goal.y - impact.y) * e - arc * lift;
          const size = 0.18 + 0.82 * (1 - (1 - p) ** 3) + swell * lift;
          const sway = tilt * Math.sin(p * Math.PI * 2.5) * (1 - p);
          pot.style.visibility = "visible";
          pot.style.transform = `translate(${x}px, ${y}px) translateX(-50%) rotate(${sway}deg) scale(${size})`;
          pot.style.opacity = clamp(p * 9);
        }
        shade.style.opacity = smooth(clamp((ms - CRACK) / 900));
        const gone = clamp((ms - CRACK - FLIGHT) / FADE);
        if (gone > 0) pot.style.opacity = 1 - gone;
      };

      await new Promise((done) => {
        let began;
        const step = (now) => {
          began ??= now;
          const ms = now - began;
          draw(ms);
          if (ms < CRACK + FLIGHT + FADE) requestAnimationFrame(step);
          else done();
        };
        draw(0);
        requestAnimationFrame(step);
      });
      showDetails();
    } catch {
      showDetails(); // never leave the visitor without the details
    } finally {
      layer.remove();
      breaking = false;
    }
  }

  // The card pops back together when the details are closed.
  $("dialog").addEventListener("close", () => {
    if (!broken) return;
    broken.style.visibility = "";
    broken.animate([{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
      { duration: 450, easing: "cubic-bezier(.2,.9,.3,1.4)" });
    broken = null;
  });

  // ---------- leaves, popup header and tilt ----------
  const leaf = (cls, vars) => {
    const node = el("i", `pt-leaf ${cls}`, "");
    node.setAttribute("aria-hidden", "true");
    Object.entries(vars).forEach(([k, v]) => node.style.setProperty(k, v));
    return node;
  };
  const head = el("div", "pop-head", "");
  $("dName").before(head);
  head.append($("dName"), $("dLatin"), $("dHindi"), $("dImage"));
  const panel = (...nodes) => { const p = el("div", "pop-panel", ""); p.append(...nodes); return p; };
  const about = panel($("dAliases"), $("dHerb"), $("dText"), $("dWiki"), $("dWiki").nextElementSibling);
  const study_ = panel($("dNotes"));
  const tabs = el("div", "pop-tabs", "");
  const pick = (i) => {
    [about, study_].forEach((p, k) => (p.hidden = k !== i));
    [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
  };
  ["About", "Study notes"].forEach((name, i) => {
    const b = el("button", "", name);
    b.type = "button";
    b.addEventListener("click", () => pick(i));
    tabs.append(b);
  });
  const actions = el("div", "pop-actions", "");
  actions.append($("dStar"));
  $("dToxic").after(tabs, about, study_, actions);
  head.insertAdjacentHTML("beforeend", '<svg class="pop-vine" viewBox="0 0 190 90" aria-hidden="true"><path pathLength="1" d="M190 80C140 88 130 30 85 45S40 80 10 60"/><path pathLength="1" d="M140 60Q120 20 155 15Q165 45 140 60M85 45Q60 15 95 5Q112 30 85 45M48 69Q25 90 55 88Q68 72 48 69"/></svg>');

  function showDetails() {
    const d = $("dialog");
    head.classList.toggle("toxic", TOXIC.has(current.scientific_name));
    head.querySelectorAll(".pt-leaf").forEach((n) => n.remove());
    if (motion) {
      for (let i = 0; i < 22; i++) head.append(leaf("pt-burst", { "--x": `${Math.random() * 520 - 260}px`, "--y": `${Math.random() * 220 - 130}px`, "--r": `${Math.random() * 720 - 360}deg` }));
    }
    tabs.hidden = $("dNotes").hidden;
    pick(0);
    d.showModal();
    d.scrollTop = 0;
  }

  let closing = false;
  function closeDetails() {
    const d = $("dialog");
    if (!motion || !d.animate) return d.close();
    if (closing) return;
    closing = true;
    d.animate([{}, { opacity: 0, transform: "translateY(60px) scale(.7) rotate(-4deg)" }], { duration: 280, easing: "ease-in" })
      .onfinish = () => { closing = false; d.close(); };
  }
  $("dialog").addEventListener("cancel", (e) => { e.preventDefault(); closeDetails(); });
  $("dialog").addEventListener("click", (e) => { if (e.target === $("dialog")) closeDetails(); });

  if (motion) {
    const top = document.querySelector(".page-head");
    for (let i = 0; i < 12; i++) top.append(leaf("pt-fall", { left: `${i * 8.5}%`, "--t": `${7 + (i % 5)}s`, "--d": `${(i * 7) % 9}s` }));
  }

  // ---------- sparks, spotlight, popup progress and typing hint ----------
  const bar = el("div", "pop-progress", "");
  bar.setAttribute("aria-hidden", "true");
  $("dialog").prepend(bar);
  const read = () => {
    const d = $("dialog"), max = d.scrollHeight - d.clientHeight;
    bar.style.transform = `scaleX(${max > 4 ? d.scrollTop / max : 0})`;
  };
  $("dialog").addEventListener("scroll", read, { passive: true });
  $("dialog").addEventListener("close", () => (bar.style.transform = "scaleX(0)"));

  function sparks(x, y, host, count) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2, far = 30 + Math.random() * 50;
      const n = leaf("pt-burst pt-spark", { "--x": `${Math.cos(a) * far}px`, "--y": `${Math.sin(a) * far}px`, "--r": `${Math.random() * 540 - 270}deg` });
      Object.assign(n.style, { left: `${x}px`, top: `${y}px` });
      n.addEventListener("animationend", () => n.remove());
      host.append(n);
    }
  }

  if (motion) {
    document.addEventListener("click", (e) => {
      const hit = e.target.closest(".lib-star, #dStar, .btn, .lib-letters button, .lib-choice, .pop-head");
      if (!hit || !e.clientX) return; // keyboard clicks have no position
      const big = hit.matches(".lib-star, #dStar, .pop-head, .lib-choice");
      sparks(e.clientX, e.clientY, hit.closest("dialog") || document.body, big ? 14 : 7);
    }, true);

    // the search box types out example names while it is idle
    const names = ["Neem", "तुलसी", "Withania", "Aloe", "Haldi"];
    let word = 0, at = 0, step = 1;
    const type = () => {
      const box = $("search");
      let wait = 120;
      if (document.activeElement !== box && !box.value) {
        const chars = [...names[word]];
        at += step;
        box.placeholder = `Search plants… try ${chars.slice(0, at).join("")}`;
        if (at >= chars.length) { step = -1; wait = 1400; }
        else if (at <= 0) { step = 1; word = (word + 1) % names.length; }
      }
      setTimeout(type, wait);
    };
    type();
  }

  $("dStar").addEventListener("click", () => { toggle(current); render(shown); });
  $("quizList").addEventListener("click", quiz);
  $("quizClose").addEventListener("click", () => $("quiz").close());
  ["fFamily", "fGroup", "fPart", "notesOnly", "listOnly"].forEach((id) => $(id).addEventListener("change", () => reset()));

  const reset = () => { shown = PAGE; render(); };
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("scrollProgress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", progress, { passive: true });
  $("search").addEventListener("input", reset);
  $("toxicOnly").addEventListener("change", reset);
  $("more").addEventListener("click", () => { const still = shown; shown += PAGE; render(still); });
  $("close").addEventListener("click", closeDetails);

  // ---------- navbar and mobile menu, behaving as on the shop page ----------
  const navbar = $("navbar"), menu = $("mobileMenu"), burger = $("hamburger");
  let lastY = scrollY, queued = false;
  const updateNavbar = () => {
    const y = scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    if (y <= 40 || y < lastY) navbar.classList.remove("nav-hidden"); // at the top, or scrolling up
    else if (y > lastY && y > 100) navbar.classList.add("nav-hidden"); // scrolling down
    lastY = y;
    queued = false;
  };
  addEventListener("scroll", () => {
    if (!queued) requestAnimationFrame(updateNavbar);
    queued = true;
  }, { passive: true });
  updateNavbar();

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    setMenu(open);
    if (open && motion && window.gsap) {
      gsap.fromTo(menu.querySelectorAll(".mobile-menu-links a, .mobile-menu-footer span"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.12, clearProps: "transform,opacity" });
    }
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });
  matchMedia("(min-width: 769px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // the capsule settles in from above
  if (motion && window.gsap) gsap.from(".navbar-inner", { y: -26, opacity: 0, duration: 1, ease: "power3.out", delay: 0.1, clearProps: "transform,opacity" });

  ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].forEach((name) => {
    const b = el("button", "", name);
    b.type = "button";
    b.style.setProperty("--i", $("letters").children.length);
    b.setAttribute("aria-pressed", String(name === "All"));
    b.addEventListener("click", () => {
      letter = name === "All" ? "" : name;
      [...$("letters").children].forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      reset();
    });
    $("letters").append(b);
  });

  const load = (url) => fetch(url).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });

  load("data/explore-plants.json").then((data) => {
    plants = data.sort((a, b) => a.english_name.localeCompare(b.english_name));
    render();
    refreshList();
    return load("data/monographs.json").then((notesData) => {
      notesData.plants.forEach((n) => notes.set(n.scientific, n));
      const found = plants.map(note).filter(Boolean);
      const fill = (id, values) => values.forEach((v) => $(id).add(new Option(v[0].toUpperCase() + v.slice(1), v)));
      fill("fFamily", [...new Set(found.map((n) => n.family))].sort());
      fill("fGroup", [...new Set(found.map((n) => n.group))].sort());
      fill("fPart", PARTS.filter((part) => found.some((n) => hasPart(n, part))));
      render(shown);
    }).catch(() => {}); // the library still works without the notes
  }).catch(() => {
    $("count").textContent = "Could not load the plants. Open this page through a local server, not by double-clicking it.";
  });

})();