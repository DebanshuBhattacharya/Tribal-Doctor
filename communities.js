/* Sample content and reference data. Everything with sample:true is illustrative and is labelled so in the UI. */
(function () {
  "use strict";
  const H = 3600000, now = Date.now();
  const inDays = (n) => { const d = new Date(now + n * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  window.TDC = window.TDC || {};
  TDC.CATEGORIES = { traditional: "Traditional Knowledge", health: "Health Awareness", local: "Local Communities" };
  TDC.GROUPS = [
    { id: "women", name: "Women’s Health", about: "A space to talk about health through every stage of a woman’s life.", rule: "Keep what others share here private. Personal health details are never repeated outside." },
    { id: "child", name: "Child Healthcare", about: "Nutrition, vaccination days and care for young children.", rule: "No photos of other people’s children. A sick child should be seen by a health worker." },
    { id: "healers", name: "Traditional Healers", about: "Healers and keepers exchange what they choose to share.", rule: "Share only with consent. Never ask anyone to stop a doctor’s treatment." },
    { id: "plants", name: "Medicinal Plants", about: "Identification, cultivation and careful collection.", rule: "Do not post the exact location of rare plants." },
    { id: "village", name: "Village Communities", about: "Local news, gatherings and mutual help.", rule: "Respect each village’s customs and speak for yourself." }
  ];
  TDC.POSTS = [
    { id: "p1", sample: true, author: "Sunita", village: "Torpa, Khunti", ts: now - 3 * H, category: "health", group: "child", text: "Cold mornings here now. We are keeping the little ones’ heads and feet covered and checking on the two elders who live alone. Who else is doing rounds in their tola?", likes: 18, comments: [{ author: "Asha", text: "We made a list at the anganwadi so nobody is missed.", ts: now - 2 * H }] },
    { id: "p2", sample: true, author: "Birsa", village: "Bero, Ranchi", ts: now - 20 * H, category: "traditional", group: "plants", text: "My grandmother taught us to leave some Amla on every tree for birds and for next year’s seed. How do families in your village decide how much to gather?", likes: 34, comments: [{ author: "Phulo", text: "We take only what has started to fall.", ts: now - 15 * H }] },
    { id: "p3", sample: true, author: "Phulo", village: "Chainpur, Gumla", ts: now - 46 * H, category: "local", group: "village", text: "The path to the weekly haat is repaired. Anyone taking elders to the health centre can use it again.", likes: 12, comments: [] },
    { id: "p4", sample: true, author: "Asha", village: "Murhu, Khunti", ts: now - 70 * H, category: "health", group: "women", text: "Reminder to each other: carry your mother-and-child card to every check-up, even if you think nothing has changed.", likes: 27, comments: [] }
  ];
  /* Verified means the record’s identity and attribution were reviewed. It never means a remedy is proven. */
  TDC.PLANTS = [
    { id: "k1", sample: true, status: "verified", local: "Amla / Aonla", scientific: "Phyllanthus emblica", region: "Dry forests of Jharkhand", use: "The sour fruit is eaten fresh and preserved as food through winter.", caution: "", contributor: "A family in Khunti", role: "Community contributor" },
    { id: "k2", sample: true, status: "verified", local: "Sakhua / Sarjom (Sal)", scientific: "Shorea robusta", region: "Chotanagpur plateau", use: "Leaves are stitched into plates and bowls, and the flowering is marked at Sarhul.", caution: "Some groves are sacred. Their locations are not recorded.", contributor: "Village elders, Gumla", role: "Community contributors" },
    { id: "k3", sample: true, status: "pending", local: "Kalmegh", scientific: "Andrographis paniculata", region: "Forest edges, after the rains", use: "Known in traditional practice as a very bitter herb associated with fevers.", caution: "Fever can be malaria or dengue. Get tested; do not rely on a plant.", contributor: "Mangra", role: "Traditional healer" },
    { id: "k4", sample: true, status: "pending", local: "Giloy / Guduchi", scientific: "Tinospora cordifolia", region: "Climber on hedges and forest trees", use: "Stems are prepared in traditional practice as a general tonic.", caution: "Look-alikes exist, and liver injury has been reported with Giloy products. Ask a doctor first.", contributor: "Birsa", role: "Community contributor" },
    { id: "k5", sample: true, status: "rejected", local: "Sarpagandha", scientific: "Rauvolfia serpentina", region: "", use: "", caution: "", reason: "No consent from the knowledge holder was recorded.", contributor: "Withheld", role: "" }
  ];
  TDC.QUESTIONS = [
    { id: "q1", sample: true, kind: "medical", text: "My father has had a cough for more than two weeks. Should we wait for it to pass?", village: "Latehar", ts: now - 30 * H, answers: [{ lane: "medical", responder: "Example doctor", role: "Doctor", verified: false, sample: true, text: "Please do not wait. A cough lasting two weeks or more should be checked, including a free sputum test for TB at a government health centre. Go sooner if there is blood, breathlessness or fever." }] },
    { id: "q2", sample: true, kind: "traditional", text: "How do families here dry Mahua flowers so they keep well?", village: "Simdega", ts: now - 90 * H, answers: [{ lane: "traditional", responder: "Example keeper", role: "Knowledge contributor", verified: false, sample: true, text: "We spread them thin on a clean swept floor in full sun, turn them often, and store them only when fully dry." }] }
  ];
  TDC.EVENTS = [
    { id: "e1", sample: true, type: "Medical camp", title: "General health check-up camp", date: inDays(9), time: "10:00", place: "Panchayat Bhawan, Khunti", organiser: "Example health volunteers" },
    { id: "e2", sample: true, type: "Awareness", title: "Winter care for children and elders", date: inDays(16), time: "11:00", place: "Anganwadi centre, Gumla", organiser: "Example women’s group" },
    { id: "e3", sample: true, type: "Knowledge circle", title: "Listening to plant keepers", date: inDays(27), time: "15:00", place: "Community hall, Bero", organiser: "Example Van Gyaan circle" }
  ];
  /* months: 0 = January; omitted = all year */
  TDC.ALERTS = [
    { id: "a1", type: "Seasonal", months: [11, 0, 1], title: "Cold wave care", body: "Layer clothing, keep head and feet covered, and check on elders and babies. Confusion or unusual sleepiness in the cold is an emergency.", source: "https://ncdc.mohfw.gov.in/wp-content/uploads/2024/04/88873217491672207210.pdf", by: "NCDC" },
    { id: "a2", type: "Seasonal", months: [2, 3, 4, 5], title: "Heat safety", body: "Avoid the midday sun, drink water often and watch for dizziness or confusion.", source: "https://ndma.gov.in/Natural-Hazards/Heat-Wave/Dos-Donts", by: "NDMA" },
    { id: "a3", type: "Seasonal", months: [6, 7, 8, 9, 10], title: "Mosquito-borne illness", body: "Sleep under a net, clear standing water and get any fever tested for malaria.", source: "https://ncvbdc.mohfw.gov.in/", by: "NCVBDC" },
    { id: "a4", type: "Vaccination", title: "Routine vaccines are free", body: "Children and pregnant women get scheduled vaccines free. Ask your ANM or ASHA for the next session day.", source: "https://www.mohfw.gov.in/sites/default/files/Universal%20Immunization%20Programme.pdf", by: "Ministry of Health" },
    { id: "a5", type: "Government", title: "Track vaccinations on U-WIN", body: "Pregnant women and children can be registered and get reminders for due doses.", source: "https://pib.gov.in/PressReleasePage.aspx?PRID=2079025", by: "PIB" },
    { id: "a6", type: "Government", title: "Jharkhand health helpline: 104", body: "A toll-free line for medical help and complaints.", source: "https://eparlib.sansad.in/bitstream/123456789/3015021/1/AU4806_9YH4eU.pdf", by: "Lok Sabha answer" }
  ];
  /* District towns, approximate coordinates */
  TDC.PLACES = [["Ranchi", 23.36, 85.33], ["Khunti", 23.07, 85.28], ["Gumla", 23.04, 84.54], ["Lohardaga", 23.43, 84.68], ["Latehar", 23.74, 84.50], ["Simdega", 22.61, 84.50], ["West Singhbhum", 22.55, 85.81, "Chaibasa"], ["Palamu", 24.04, 84.07, "Medininagar"], ["Hazaribagh", 23.99, 85.36]];
  TDC.PEOPLE = [
    { name: "Example doctor", role: "Doctor", district: "Ranchi" }, { name: "Example ASHA worker", role: "Health worker", district: "Khunti" },
    { name: "Example ANM", role: "Health worker", district: "Gumla" }, { name: "Example volunteer", role: "Volunteer", district: "Latehar" }, { name: "Example volunteer", role: "Volunteer", district: "Simdega" }
  ];
})();
/* Data layer. The UI only calls TDC.api.*, and every call returns a Promise.
   Set window.TDC_API_BASE (e.g. "/api/v1") before this script to use the FastAPI backend; the endpoints are listed in the adapter below. */
(function () {
  "use strict";
  const BASE = window.TDC_API_BASE;
  const KEY = "td-communities-v2";
  const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  if (BASE) {
    const call = async (method, path, body) => {
      const r = await fetch(BASE + path, { method, credentials: "include", headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
      if (!r.ok) throw new Error("Request failed: " + r.status);
      return r.status === 204 ? null : r.json();
    };
    const e = encodeURIComponent;
    TDC.api = {
      load: () => call("GET", "/communities/bootstrap"),
      createPost: (d) => call("POST", "/posts", d), deletePost: (id) => call("DELETE", `/posts/${e(id)}`),
      like: (id) => call("POST", `/posts/${e(id)}/like`), comment: (id, text) => call("POST", `/posts/${e(id)}/comments`, { text }),
      submitPlant: (d) => call("POST", "/knowledge", d), ask: (d) => call("POST", "/questions", d),
      join: (id) => call("POST", `/groups/${e(id)}/membership`), register: (id) => call("POST", `/events/${e(id)}/interest`),
      saveProfile: (d) => call("PUT", "/me", d), markRead: (ids) => call("POST", "/notifications/read", { ids }), wipe: () => call("DELETE", "/me/content")
    };
    return;
  }

  /* ---- mock adapter (this browser only) ---- */
  const blank = () => ({ posts: [], plants: [], questions: [], comments: {}, liked: [], joined: [], registered: [], read: [], profile: { name: "", village: "" } });
  let S = blank();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw) S = Object.assign(S, raw);
    else {
      /* carry over posts made on the previous Communities page */
      const old = JSON.parse(localStorage.getItem("td-communities-v1"));
      if (old && Array.isArray(old.posts)) S.posts = old.posts.filter((p) => p && typeof p.x === "string").map((p) => ({ id: p.id, author: p.n || "You", village: p.district || "", ts: p.ts, category: p.t === "knowledge" ? "traditional" : "local", group: "village", text: p.x, image: p.i || "", likes: 0, comments: (old.comments || {})[p.id] || [], mine: true }));
    }
  } catch (e) {}
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { throw new Error("Storage is full or blocked."); } };
  const later = (v) => new Promise((res) => setTimeout(() => res(v), 120));
  const snapshot = () => ({
    posts: S.posts.concat(TDC.POSTS).map((p) => ({ ...p, liked: S.liked.includes(p.id), likes: (p.likes || 0) + (S.liked.includes(p.id) ? 1 : 0), comments: p.mine ? p.comments || [] : (p.comments || []).concat(S.comments[p.id] || []) })),
    plants: S.plants.concat(TDC.PLANTS), questions: S.questions.concat(TDC.QUESTIONS),
    groups: TDC.GROUPS.map((g) => ({ ...g, joined: S.joined.includes(g.id) })),
    events: TDC.EVENTS.map((v) => ({ ...v, registered: S.registered.includes(v.id) })),
    alerts: TDC.ALERTS.filter((a) => !a.months || a.months.includes(new Date().getMonth())),
    people: TDC.PEOPLE, read: S.read.slice(), profile: { ...S.profile }
  });
  const flip = (list, id) => { const i = S[list].indexOf(id); if (i < 0) S[list].push(id); else S[list].splice(i, 1); persist(); return later(i < 0); };
  const add = (list, item) => { S[list].unshift(item); try { persist(); } catch (e) { S[list].shift(); return Promise.reject(e); } return later(item); };
  const author = () => S.profile.name || "You";
  TDC.api = {
    load: () => later(snapshot()),
    createPost: (d) => add("posts", { ...d, id: uid("u"), author: d.anon ? "Anonymous" : author(), ts: Date.now(), likes: 0, comments: [], mine: true }),
    deletePost: (id) => { S.posts = S.posts.filter((p) => p.id !== id); persist(); return later(); },
    like: (id) => flip("liked", id),
    comment: (id, text) => { const c = { author: author(), text, ts: Date.now() }, own = S.posts.find((p) => p.id === id); if (own) (own.comments = own.comments || []).push(c); else (S.comments[id] = S.comments[id] || []).push(c); persist(); return later(c); },
    /* status is always set here (server-side in production), never taken from the form */
    submitPlant: (d) => add("plants", { ...d, id: uid("k"), status: "pending", mine: true }),
    ask: (d) => add("questions", { ...d, id: uid("q"), ts: Date.now(), answers: [], mine: true }),
    join: (id) => flip("joined", id), register: (id) => flip("registered", id),
    saveProfile: (d) => { S.profile = d; persist(); return later(); },
    markRead: (ids) => { S.read = [...new Set(S.read.concat(ids))]; persist(); return later(); },
    wipe: () => { S = blank(); try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.removeItem("td-communities-v1"); } catch (e) {} return later(); }
  };
})();
/* Reusable view components: pure functions that return escaped HTML. */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const ago = (t) => { const m = Math.floor((Date.now() - t) / 60000); if (m < 1) return "just now"; if (m < 60) return m + " min ago"; if (m < 1440) return Math.floor(m / 60) + " h ago"; if (m < 10080) return Math.floor(m / 1440) + " d ago"; return new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short" }); };
  const safeImg = (src) => typeof src === "string" && (src.startsWith("data:image/") || src.startsWith("https://"));
  const icon = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11h-9l-4 4v-4H4z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19c3-5 7-8 11-11M9 14l-.500-4M12 11.500h4"/></svg>'
  };
  const sample = (x) => (x.sample ? '<span class="tag sample">Sample</span>' : "");
  const head = (title, extra = "") => `<div class="sec-h"><h2>${esc(title)}</h2>${extra}</div>`;
  const empty = (msg, act, label) => `<div class="empty"><p>${esc(msg)}</p>${act ? `<button type="button" class="btn2" data-act="${act}">${esc(label)}</button>` : ""}</div>`;
  const skeleton = () => '<div role="status"><span class="cm-sr">Loading</span><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';

  function post(p, open) {
    const id = esc(p.id), cm = p.comments || [];
    return `<article class="post" id="post-${id}"><div class="who"><span class="av" aria-hidden="true">${esc(p.author.slice(0, 2).toUpperCase())}</span><div><b>${esc(p.author)}</b><span class="meta">${p.village ? esc(p.village) + " · " : ""}${ago(p.ts)}</span></div></div>
    <div class="row"><span class="tag">${esc(TDC.CATEGORIES[p.category])}</span>${sample(p)}</div><p class="body">${esc(p.text)}</p>${safeImg(p.image) ? `<img class="photo" src="${esc(p.image)}" alt="Photo attached by ${esc(p.author)}" loading="lazy" />` : ""}
    ${p.category !== "local" ? '<p class="meta">Community experience, not medical advice.</p>' : ""}
    <div class="row"><button type="button" class="text-btn" data-act="like" data-id="${id}" aria-pressed="${!!p.liked}">${icon.heart}${p.likes}<span class="cm-sr"> likes</span></button><button type="button" class="text-btn" data-act="comments" data-id="${id}" aria-expanded="${open}">${icon.chat}${cm.length}<span class="cm-sr"> comments</span></button><button type="button" class="text-btn" data-act="share" data-id="${id}">${icon.share}Share</button>${p.mine ? `<button type="button" class="text-btn" data-act="delete" data-id="${id}">Delete</button>` : ""}</div>
    ${open ? `<div class="comments">${cm.length ? cm.map((c) => `<div><b>${esc(c.author || c.n)}</b> <span class="meta">${ago(c.ts)}</span><div>${esc(c.text || c.t)}</div></div>`).join("") : "<p>No comments yet.</p>"}<form class="inline" data-form="comment" data-id="${id}"><input name="text" maxlength="400" aria-label="Write a comment" placeholder="Write a comment" required /><button class="btn2 solid">Send</button></form></div>` : ""}</article>`;
  }
  const STATUS = { verified: "Verified record", pending: "Pending review", rejected: "Rejected" };
  function plant(k) {
    const off = k.status === "rejected";
    return `<article class="plant"><div class="plant-art">${!off && safeImg(k.image) ? `<img src="${esc(k.image)}" alt="Contributor photo of ${esc(k.local)}" />` : icon.leaf}</div><div class="plant-body"><div class="row"><span class="tag ${esc(k.status)}">${STATUS[k.status]}</span>${sample(k)}</div><h3>${esc(k.local)}</h3><em>${esc(k.scientific || "Scientific name not yet confirmed")}</em>
    ${off ? `<p>Content withheld. ${esc(k.reason || "")}</p>` : `<p class="meta">${esc(k.region)}</p><p><b>Traditional use:</b> ${esc(k.use)}</p>${k.caution ? `<p class="note">${esc(k.caution)}</p>` : ""}<p class="meta">Shared by ${esc(k.contributor)}${k.role ? ", " + esc(k.role) : ""}</p>`}</div></article>`;
  }
  function question(q) {
    const med = q.kind === "medical";
    return `<article><div class="row"><span class="tag">${med ? "Health concern" : "Traditional knowledge"}</span>${sample(q)}<span class="meta">${q.village ? esc(q.village) + " · " : ""}${ago(q.ts)}</span></div><h3>${esc(q.text)}</h3>${(q.answers || []).map((a) => `<div class="answer ${a.lane === "medical" ? "medical" : "traditional"}"><div class="row"><b>${a.lane === "medical" ? "Medical guidance" : "Traditional knowledge, not medical advice"}</b>${a.verified ? '<span class="tag verified">Verified responder</span>' : ""}${sample(a)}</div><p>${esc(a.text)}</p><span class="meta">${esc(a.responder)} · ${esc(a.role)}</span></div>`).join("") || `<p class="meta">Waiting for a ${med ? "verified doctor" : "knowledge contributor"} to respond.</p>`}</article>`;
  }
  const dateBox = (d) => { const x = new Date(d + "T00:00"); return `<span class="date"><b>${x.getDate()}</b>${x.toLocaleDateString("en-IN", { month: "short" })}</span>`; };
  const event = (v) => `<article class="event">${dateBox(v.date)}<div class="stack"><div class="row"><span class="tag">${esc(v.type)}</span>${sample(v)}</div><h3>${esc(v.title)}</h3><p class="meta">${esc(v.time)} · ${esc(v.place)}<br>Organised by ${esc(v.organiser)}</p><div class="row"><button type="button" class="btn2" data-act="register" data-id="${esc(v.id)}" aria-pressed="${!!v.registered}">${v.registered ? "Interest registered" : "I’m interested"}</button></div></div></article>`;
  const alert = (a) => `<article><div class="row"><span class="tag">${esc(a.type)}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p><a class="text-btn" href="${esc(a.source)}" target="_blank" rel="noopener">Source: ${esc(a.by)}${icon.share}</a></article>`;
  const group = (g) => `<article><h3>${esc(g.name)}</h3><p>${esc(g.about)}</p><p class="note">${esc(g.rule)}</p><div class="row"><button type="button" class="btn2" data-act="join" data-id="${esc(g.id)}" aria-pressed="${g.joined}">${g.joined ? "Joined" : "Join"}</button><a class="text-btn" href="#group/${esc(g.id)}">View discussions</a></div></article>`;

  TDC.ui = { esc, ago, icon, head, empty, skeleton, post, plant, question, event, alert, group, dateBox };
})();
/* Views, routing and actions. */
(function () {
  "use strict";
  const U = TDC.ui, A = TDC.api, esc = U.esc;
  const $ = (s, c = document) => c.querySelector(s);
  const view = $("#view"), dlg = $("#dlg");
  let D = null, filter = "foryou", status = "all", district = "", coords = null, query = "";
  const open = new Set();
  const TABS = [["home", "Feed"], ["gyaan", "Van Gyaan"], ["ask", "Ask Your Vaidya"], ["network", "Health Network"], ["alerts", "Health Alerts"], ["groups", "Groups"], ["events", "Camps & Events"]];
  const route = () => { const [r, id] = location.hash.slice(1).split("/"); return { r: TABS.some((t) => t[0] === r) || r === "group" ? r : "home", id }; };

  let toastT;
  const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 3000); };
  const score = (p) => p.likes + (p.comments || []).length * 3;

  function feed() {
    const joined = D.groups.filter((g) => g.joined).map((g) => g.id);
    const list = D.posts.filter((p) => filter === "foryou" || p.category === filter).sort((a, b) => (filter === "foryou" ? joined.includes(b.group) - joined.includes(a.group) : 0) || b.ts - a.ts);
    return list.length ? list.map((p) => U.post(p, open.has(p.id))).join("") : U.empty("No posts in this category yet.", "compose", "Write the first one");
  }
  const chips = (act, list, on) => `<div class="filters" role="group" aria-label="Filter">${list.map(([k, l]) => `<button type="button" class="btn2" data-act="${act}" data-id="${k}" aria-pressed="${k === on}">${l}</button>`).join("")}</div>`;

  const VIEWS = {
    home() {
      const trend = [...D.posts].sort((a, b) => score(b) - score(a)).slice(0, 3);
      const next = D.events.slice(0, 2), alerts = D.alerts.slice(0, 3);
      return `<div class="feature"><article class="gyaan">${U.icon.leaf}<h2>Van Gyaan</h2><p>A living record of medicinal plants in the words of the people who know them, shared with consent and always credited.</p><div class="row"><a class="btn2 light solid" href="#gyaan">Explore the repository</a><button type="button" class="btn2 light" data-act="contribute">Contribute knowledge</button></div></article>
      <article class="askbox"><h2>Ask Your Vaidya</h2><p>Bring a health worry or a question about traditional practice. Medical guidance and traditional knowledge are always kept apart.</p><a class="btn2 solid" href="#ask">Ask a question</a><p class="meta">Emergency? Call 108 or 112.</p></article></div>
      ${U.head("Trending discussions")}<ol class="trend">${trend.map((p, i) => `<li><b>${i + 1}</b><div><a href="#home" data-act="goto" data-id="${esc(p.id)}">${esc(p.text.length > 90 ? p.text.slice(0, 90) + "…" : p.text)}</a><p class="meta">${esc(p.village)} · ${p.likes} likes · ${(p.comments || []).length} comments</p></div></li>`).join("")}</ol>
      <div class="layout"><div class="col">${U.head("Community feed")}${chips("filter", [["foryou", "For You"], ...Object.entries(TDC.CATEGORIES)], filter)}<button type="button" class="prompt" data-act="compose">Share something with your community…</button><div id="feed">${feed()}</div></div>
      <aside class="side" aria-label="Highlights"><section><h2>Popular groups</h2><ul>${D.groups.slice(0, 4).map((g) => `<li><a class="text-btn" href="#group/${g.id}">${esc(g.name)}</a><button type="button" class="btn2" data-act="join" data-id="${g.id}" aria-pressed="${g.joined}">${g.joined ? "Joined" : "Join"}</button></li>`).join("")}</ul></section>
      <section><h2>Upcoming events</h2><ul>${next.map((v) => `<li><a class="text-btn" href="#events">${esc(v.title)}</a>${U.dateBox(v.date)}</li>`).join("")}</ul><p class="meta">Sample listings</p></section>
      <section><h2>Health alerts</h2><ul>${alerts.map((a) => `<li><a class="text-btn" href="#alerts">${esc(a.title)}</a><span class="tag">${esc(a.type)}</span></li>`).join("")}</ul></section></aside></div>`;
    },
    gyaan() {
      const list = D.plants.filter((k) => status === "all" || k.status === status);
      return `${U.head("Van Gyaan", '<button type="button" class="btn2 solid" data-act="contribute">Contribute knowledge</button>')}<p class="note">“Verified record” means a reviewer checked the plant’s identity and attribution. It does not mean a remedy is safe or clinically proven. Sample records show how each status looks.</p><br>${chips("status", [["all", "All"], ["verified", "Verified"], ["pending", "Pending"], ["rejected", "Rejected"]], status)}<br><div class="grid">${list.length ? list.map(U.plant).join("") : U.empty("No records with this status.", "contribute", "Contribute knowledge")}</div>`;
    },
    ask() {
      return `${U.head("Ask Your Vaidya")}<div class="split"><form class="panel" data-form="ask"><p class="urgent">Chest pain, trouble breathing, heavy bleeding, fits, snakebite or poisoning: call <a href="tel:108">108</a> or <a href="tel:112">112</a> now. Do not wait for a reply here.</p>
      <label class="field">What is this about?<select name="kind"><option value="medical">A health concern (for a doctor)</option><option value="traditional">Traditional knowledge</option></select></label>
      <label class="field">Your question<textarea name="text" rows="5" maxlength="600" required></textarea></label><div id="urgentNow" role="alert"></div>
      <label class="field">Village or district (optional)<input name="village" maxlength="60" /></label><p class="meta">Questions may be visible to the community. Leave out names and identity numbers.</p><p class="err" role="alert"></p><button class="btn2 solid">Submit question</button></form>
      <div class="list">${D.questions.map(U.question).join("")}</div></div>`;
    },
    network() {
      const at = coords || (district && TDC.PLACES.filter((p) => p[0] === district).map((p) => [p[1], p[2]])[0]);
      const km = (p) => { const r = Math.PI / 180, x = (p[2] - at[1]) * r * Math.cos(((p[1] + at[0]) * r) / 2), y = (p[1] - at[0]) * r; return Math.hypot(x, y) * 6371; };
      const places = at ? [...TDC.PLACES].sort((a, b) => km(a) - km(b)) : TDC.PLACES;
      const people = D.people.filter((p) => !district || p.district === district);
      const map = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
      return `${U.head("Community Health Network")}<div class="split"><div class="panel"><label class="field">Your district<select id="district"><option value="">All districts</option>${TDC.PLACES.map((p) => `<option${p[0] === district ? " selected" : ""}>${p[0]}</option>`).join("")}</select></label><button type="button" class="btn2" data-act="locate">${coords ? "Using your location" : "Use my location"}</button><p class="meta">Your location stays in this browser and is not saved.</p>
      <h3>Helplines</h3><div class="row"><a class="btn2 solid" href="tel:108">108 Ambulance</a><a class="btn2" href="tel:104">104 Health</a><a class="btn2" href="tel:112">112 Emergency</a><a class="btn2" href="tel:1098">1098 Child help</a></div><p>Your village ASHA, ANM or anganwadi worker is often the quickest first contact.</p><a class="text-btn" target="_blank" rel="noopener" href="${map("primary health centre near " + (coords ? coords.join(",") : (district || "") + " Jharkhand"))}">Find health centres on the map${U.icon.share}</a></div>
      <div class="list"><article><h3>District hospitals</h3><p class="meta">${at ? "Nearest first. Distances are straight-line to the district town, not road distance." : "Choose a district or share location to sort by distance."} Call ahead to confirm services.</p></article>${places.slice(0, at ? 4 : 9).map((p) => `<article><div class="row between"><b>Sadar Hospital, ${esc(p[3] || p[0])}</b><a class="text-btn" target="_blank" rel="noopener" href="${map("Sadar Hospital " + (p[3] || p[0]) + " Jharkhand")}">Directions${U.icon.share}</a></div><span class="meta">${esc(p[0])} district${at ? " · about " + Math.round(km(p)) + " km" : ""}</span></article>`).join("")}
      <article><h3>People in the network</h3><p class="meta">Sample profiles. No real person or contact is listed yet.</p></article>${people.map((p) => `<article><div class="row between"><b>${esc(p.name)}</b><span class="tag sample">Sample</span></div><span class="meta">${esc(p.role)} · ${esc(p.district)}</span></article>`).join("") || "<article><p>No one is listed in this district yet.</p></article>"}</div></div>`;
    },
    alerts() { return `${U.head("Health Alerts")}<p class="note">General seasonal and programme information with its source. This is not a live government feed. For camp and session dates, ask your health centre.</p><div class="list">${D.alerts.map(U.alert).join("")}</div>`; },
    groups() { return `${U.head("Community Groups")}<div class="grid list">${D.groups.map(U.group).join("")}</div>`; },
    group(id) {
      const g = D.groups.find((x) => x.id === id); if (!g) return VIEWS.groups();
      const list = D.posts.filter((p) => p.group === id).sort((a, b) => b.ts - a.ts);
      return `${U.head(g.name, `<a class="text-btn" href="#groups">All groups</a>`)}<div class="list">${U.group(g)}</div><button type="button" class="prompt" data-act="compose" data-id="${g.id}">Post in ${esc(g.name)}…</button>${list.map((p) => U.post(p, open.has(p.id))).join("") || U.empty("No discussions here yet.", "compose", "Start one")}`;
    },
    events() { return `${U.head("Medical Camps & Events")}<p class="note">These are sample listings. Please do not travel to them. Registering interest is saved on this device only and is not a booking.</p><div class="list">${D.events.map(U.event).join("") || U.empty("No upcoming events.")}</div>`; },
    search() {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean), hit = (...f) => words.every((w) => f.join(" ").toLowerCase().includes(w));
      const groups = [["Van Gyaan", D.plants.filter((k) => k.status !== "rejected" && hit(k.local, k.scientific, k.region, k.use)).map(U.plant).join(""), "grid"], ["Discussions", D.posts.filter((p) => hit(p.text, p.author, p.village)).map((p) => U.post(p, open.has(p.id))).join(""), ""], ["Questions", D.questions.filter((q) => hit(q.text, q.village, ...(q.answers || []).map((a) => a.text))).map(U.question).join(""), "list"], ["Groups", D.groups.filter((g) => hit(g.name, g.about)).map(U.group).join(""), "grid list"], ["Events", D.events.filter((v) => hit(v.title, v.place, v.type)).map(U.event).join(""), "list"], ["Alerts", D.alerts.filter((a) => hit(a.title, a.body)).map(U.alert).join(""), "list"]].filter((g) => g[1]);
      return groups.length ? groups.map(([t, h, c]) => `${U.head(t)}<div class="${c}">${h}</div>`).join("") : `${U.head("Search")}${U.empty(`Nothing matches “${query}”.`, "clear", "Clear search")}`;
    }
  };

  function render(animate) {
    if (!D) return;
    const { r, id } = route();
    $("#tabs").innerHTML = TABS.map(([k, l]) => `<a href="#${k}" ${!query && (k === r || (r === "group" && k === "groups")) ? 'aria-current="page"' : ""}>${l}</a>`).join("");
    view.innerHTML = query ? VIEWS.search() : VIEWS[r](id);
    const read = new Set(D.read); $("#unread").hidden = notes().every((n) => read.has(n.id));
    if (animate && window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.fromTo(view.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, stagger: .05, clearProps: "all" });
  }
  async function reload() { D = await A.load(); render(); }
  async function init() {
    view.innerHTML = U.skeleton();
    try { D = await A.load(); render(true); }
    catch (e) { view.innerHTML = U.empty("Communities could not load. Check your connection.", "retry", "Try again"); }
  }
  const notes = () => [
    ...D.posts.filter((p) => p.mine && (p.comments || []).length).map((p) => ({ id: `c-${p.id}-${p.comments.length}`, text: `${p.comments.length} comment(s) on your post`, href: "#home" })),
    ...D.events.filter((v) => v.registered).map((v) => ({ id: "v-" + v.id, text: `Saved interest: ${v.title}, ${v.date}`, href: "#events" })),
    ...D.alerts.slice(0, 3).map((a) => ({ id: a.id, text: a.title, href: "#alerts" }))
  ];

  /* ---------- dialogs ---------- */
  const show = (title, body) => { dlg.innerHTML = `<div class="stack"><div class="row between"><h2 id="dlgTitle">${esc(title)}</h2><button type="button" class="text-btn" data-act="close">Close</button></div>${body}</div>`; if (!dlg.open) dlg.showModal(); };
  const field = (label, name, extra = "") => `<label class="field">${label}<input name="${name}" ${extra} /></label>`;
  const photo = '<label class="field">Photo (optional)<input type="file" name="photo" accept="image/*" /></label>';
  const consent = (text, req) => `<label class="check"><input type="checkbox" name="consent" ${req ? "required" : ""} /><span>${text}</span></label>`;
  function compose(groupId) {
    show("Create post", `<form class="stack" data-form="post"><label class="field">Your post<textarea name="text" rows="5" maxlength="900" required></textarea></label><div class="two"><label class="field">Category<select name="category">${Object.entries(TDC.CATEGORIES).map(([k, v]) => `<option value="${k}"${k === "local" ? " selected" : ""}>${v}</option>`).join("")}</select></label><label class="field">Group<select name="group">${D.groups.map((g) => `<option value="${g.id}"${g.id === (groupId || "village") ? " selected" : ""}>${esc(g.name)}</option>`).join("")}</select></label></div>${field("Village or district", "village", `maxlength="60" value="${esc(D.profile.village)}"`)}${photo}${consent("If this shares someone’s traditional knowledge, they have agreed to it being posted.")}<label class="check"><input type="checkbox" name="anon" /><span>Post anonymously</span></label><p class="err" role="alert"></p><button class="btn2 solid">Publish</button></form>`);
  }
  function contribute() {
    show("Contribute to Van Gyaan", `<form class="stack" data-form="plant"><div class="two">${field("Local name", "local", 'maxlength="60" required')}${field("Scientific name, if known", "scientific", 'maxlength="80"')}</div>${field("Region (district or area, never the exact spot)", "region", 'maxlength="60" required')}<label class="field">Traditional use, as taught (no doses)<textarea name="use" rows="3" maxlength="500" required></textarea></label><label class="field">Cautions<textarea name="caution" rows="2" maxlength="300"></textarea></label><div class="two">${field("Credit this to", "contributor", 'maxlength="60" required')}<label class="field">Contributor is<select name="role"><option>Community contributor</option><option>Traditional healer</option></select></label></div>${photo}${consent("The knowledge holder has agreed to this being published and credited this way.", true)}<p class="meta">New records start as “Pending review”.</p><p class="err" role="alert"></p><button class="btn2 solid">Submit for review</button></form>`);
  }
  function profile() {
    const mine = D.posts.filter((p) => p.mine).length, k = D.plants.filter((p) => p.mine).length, q = D.questions.filter((p) => p.mine).length;
    show("Your profile", `<form class="stack" data-form="profile">${field("Name shown on posts", "name", `maxlength="40" value="${esc(D.profile.name)}"`)}${field("Village or district", "village", `maxlength="60" value="${esc(D.profile.village)}"`)}<button class="btn2 solid">Save</button></form><p>${mine} posts · ${k} knowledge records · ${q} questions</p><p class="meta">In this preview everything is stored on this device.</p><button type="button" class="text-btn" data-act="wipe">Delete everything I added</button>`);
  }
  async function notifications() {
    const list = notes();
    show("Notifications", list.length ? `<ul class="list">${list.map((n) => `<li><a class="text-btn" href="${n.href}" data-act="close">${esc(n.text)}</a></li>`).join("")}</ul>` : U.empty("Nothing new."));
    await A.markRead(list.map((n) => n.id)); reload();
  }
  function readPhoto(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.size) return resolve("");
      if (!file.type.startsWith("image/") || file.size > 15e6) return reject(new Error("Choose an image under 15 MB."));
      const url = URL.createObjectURL(file), im = new Image();
      im.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That image could not be opened.")); };
      /* redrawing on a canvas drops EXIF data, including GPS position */
      im.onload = () => { const s = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", .72)); };
      im.src = url;
    });
  }
  const URGENT = /chest pain|breath|unconscious|faint|bleed|snake|poison|seizure|convuls|fits\b|stroke/i;
  const CRISIS = /suicid|kill (my|him|her)self|end my life|self.?harm|want to die/i;

  /* ---------- events ---------- */
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const act = el.dataset.act, id = el.dataset.id;
    try {
      if (act === "compose") compose(id);
      else if (act === "contribute") contribute();
      else if (act === "profile") D && profile();
      else if (act === "notifications") D && notifications();
      else if (act === "close") dlg.close();
      else if (act === "retry") init();
      else if (act === "clear") { query = $("#q").value = ""; render(); }
      else if (act === "filter") { filter = id; render(); $(`[data-act=filter][data-id="${id}"]`).focus(); }
      else if (act === "status") { status = id; render(); $(`[data-act=status][data-id="${id}"]`).focus(); }
      else if (act === "comments") { open.has(id) ? open.delete(id) : open.add(id); render(); const f = $(`#post-${id} input`) || $(`#post-${id} [data-act=comments]`); f && f.focus(); }
      else if (act === "goto") { e.preventDefault(); filter = "foryou"; open.add(id); render(); $("#post-" + id).scrollIntoView({ block: "center" }); }
      else if (act === "like") { await A.like(id); await reload(); const b = $(`#post-${id} [data-act=like]`); b && b.focus(); }
      else if (act === "join") { const on = await A.join(id); await reload(); toast(on ? "You joined the group" : "You left the group"); }
      else if (act === "register") { const on = await A.register(id); await reload(); toast(on ? "Interest saved" : "Interest removed"); }
      else if (act === "share") {
        const p = D.posts.find((x) => x.id === id), text = `${p.text}\n— ${p.author}, Tribal Doctor Communities`;
        try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast("Post copied"); } }
        catch (x) { if (x.name !== "AbortError") toast("Sharing is not available in this browser."); }
      }
      else if (act === "delete" || act === "wipe") {
        if (!el.dataset.sure) { const t = el.textContent; el.dataset.sure = "1"; el.textContent = "Tap again to confirm"; setTimeout(() => { delete el.dataset.sure; el.textContent = t; }, 4000); return; }
        if (act === "wipe") { await A.wipe(); dlg.close(); } else await A.deletePost(id);
        await reload(); toast("Deleted");
      }
      else if (act === "locate") {
        if (!navigator.geolocation) return toast("Location is not available. Choose a district.");
        el.textContent = "Finding you…";
        navigator.geolocation.getCurrentPosition((p) => { coords = [p.coords.latitude, p.coords.longitude]; district = ""; render(); }, () => { render(); toast("Location not shared. Choose a district instead."); }, { timeout: 8000 });
      }
    } catch (x) { toast("That did not work. Please try again."); }
  });
  document.addEventListener("submit", async (e) => {
    const f = e.target; if (f.id === "searchForm") return e.preventDefault();
    if (!f.dataset.form) return; e.preventDefault();
    const kind = f.dataset.form, btn = $("button:not([type=button])", f), err = $(".err", f);
    const d = Object.fromEntries(new FormData(f));
    Object.keys(d).forEach((k) => typeof d[k] === "string" && (d[k] = d[k].trim()));
    const need = { post: ["text"], plant: ["local", "region", "use", "contributor"], ask: ["text"], comment: ["text"], profile: [] }[kind];
    const fail = (m) => { if (err) err.textContent = m; else toast(m); };
    if (need.some((k) => !d[k])) return fail("Please fill in the required fields.");
    if (kind === "post" && d.category === "traditional" && !d.consent) return fail("Please confirm the knowledge holder has agreed.");
    const label = btn.textContent; btn.disabled = true; btn.textContent = "Saving…";
    try {
      if (kind === "post" || kind === "plant") { d.image = await readPhoto(d.photo); delete d.photo; }
      if (kind === "post") { d.anon = !!d.anon; await A.createPost(d); dlg.close(); filter = "foryou"; query = $("#q").value = ""; if (route().r !== "group") location.hash = "home"; toast("Your post is published"); }
      else if (kind === "plant") { await A.submitPlant(d); dlg.close(); status = "all"; location.hash = "gyaan"; toast("Submitted. Status: pending review"); }
      else if (kind === "ask") { await A.ask(d); toast("Question saved. It is awaiting a response."); }
      else if (kind === "comment") await A.comment(f.dataset.id, d.text);
      else { await A.saveProfile({ name: d.name, village: d.village }); dlg.close(); toast("Profile saved"); }
      await reload();
    } catch (x) { fail(x.message || "Could not save. Please try again."); btn.disabled = false; btn.textContent = label; }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "q") { query = t.value.trim(); render(); }
    else if (t.id === "district") { district = t.value; coords = null; render(); $("#district").focus(); }
    else if (t.closest("[data-form=ask]") && t.name === "text") {
      const box = $("#urgentNow");
      box.innerHTML = CRISIS.test(t.value) ? '<p class="urgent">You do not have to face this alone. Call Tele-MANAS on <a href="tel:14416">14416</a>, or <a href="tel:112">112</a> if you are in danger now, and tell someone near you.</p>' : URGENT.test(t.value) ? '<p class="urgent">This may be an emergency. Call <a href="tel:108">108</a> or <a href="tel:112">112</a> now.</p>' : "";
    }
  });
  addEventListener("hashchange", () => { if (dlg.open) dlg.close(); query = $("#q").value = ""; render(true); if ($(".tabs").getBoundingClientRect().top <= 0) $(".tabs").nextElementSibling.scrollIntoView(); });

  /* ---------- site chrome: loader, navbar, mobile menu ---------- */
  const loader = $("#loader"); if (loader) loader.style.display = "none";
  const nav = $("#navbar"); let last = scrollY;
  const onScroll = () => { const y = scrollY; nav.classList.toggle("scrolled", y > 40); nav.classList.toggle("nav-hidden", y > 100 && y > last); last = y; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const burger = $("#hamburger"), menu = $("#mobileMenu"); let menuOpen = false; menu.inert = true;
  const setMenu = (v) => { menuOpen = v; menu.inert = !v; menu.classList.toggle("open", v); document.body.classList.toggle("menu-open", v); document.body.style.overflow = v ? "hidden" : ""; burger.setAttribute("aria-expanded", v); burger.setAttribute("aria-label", v ? "Close menu" : "Open menu"); };
  burger.addEventListener("click", () => setMenu(!menuOpen));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) { setMenu(false); burger.focus(); } });
  addEventListener("resize", () => { if (menuOpen && getComputedStyle(burger).display === "none") setMenu(false); });

  init();
})();