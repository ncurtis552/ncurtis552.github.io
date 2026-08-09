/* =============================================================================
   main.js — renders the CONTENT object (from content.js) into the page,
   plus small niceties: theme toggle, scroll reveal, sticky-nav shadow.
   You normally don't need to edit this file — edit content.js instead.
   ========================================================================== */

(function () {
  "use strict";

  // Helper: safely read a nested path like "contact.resumeFile" from CONTENT.
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), CONTENT);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- 1. Simple text + href bindings --------------------------------- */
  document.querySelectorAll("[data-bind]").forEach((node) => {
    const val = get(node.getAttribute("data-bind"));
    if (val != null) node.textContent = val;
  });
  document.querySelectorAll("[data-bind-href]").forEach((node) => {
    const val = get(node.getAttribute("data-bind-href"));
    if (val) node.setAttribute("href", val);
    else node.remove(); // hide if empty
  });

  /* ---- Hero background photo (behind the greeting) --------------------- */
  const heroEl = document.querySelector(".hero");
  if (heroEl && CONTENT.heroPhoto) {
    heroEl.style.setProperty("--hero-photo", `url("${CONTENT.heroPhoto}")`);
    heroEl.classList.add("has-photo");
  }

  /* ---- About photo (optional second photo in the About block) ---------- */
  const aboutPhoto = document.getElementById("aboutPhoto");
  if (aboutPhoto) {
    if (CONTENT.aboutPhoto) {
      aboutPhoto.src = CONTENT.aboutPhoto;
    } else {
      aboutPhoto.closest(".about__photo")?.remove();
      document.querySelector(".about")?.classList.add("about--solo");
    }
  }
  const aboutCap = document.getElementById("aboutCaption");
  if (aboutCap) aboutCap.textContent = CONTENT.aboutPhotoCaption || "";

  /* ---- Typing headline: "I am a ___" cycling through typingWords -------- */
  (function typeLoop() {
    const target = document.getElementById("typeText");
    const words = (CONTENT.typingWords || []).filter(Boolean);
    if (!target || !words.length) { if (target) target.textContent = CONTENT.role || ""; return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { target.textContent = words[0]; return; }
    let w = 0, i = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      target.textContent = word.slice(0, i);
      if (!deleting && i < word.length) { i++; setTimeout(tick, 85); }
      else if (!deleting && i === word.length) { deleting = true; setTimeout(tick, 1400); }
      else if (deleting && i > 0) { i--; setTimeout(tick, 45); }
      else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 350); }
    };
    tick();
  })();

  /* ---- 2. Experience --------------------------------------------------- */
  const expList = document.getElementById("experienceList");
  (CONTENT.experience || []).forEach((job) => {
    const item = el("article", "exp");
    item.setAttribute("data-reveal", "");
    const points = (job.points || []).map((p) => `<li>${esc(p)}</li>`).join("");
    const logo = job.logo
      ? `<span class="org-logo"><img src="${esc(job.logo)}" alt="${esc(job.company || "")} logo" loading="lazy" onerror="this.closest('.org-logo')?.remove()" /></span>`
      : "";
    item.innerHTML = `
      <div class="exp__meta">
        ${logo}
        <span class="exp__dates">${esc(job.dates || "")}</span>
        <span class="exp__loc">${esc(job.location || "")}</span>
      </div>
      <div class="exp__body">
        <h3 class="exp__company">${esc(job.company || "")}</h3>
        <p class="exp__title">${esc(job.title || "")}</p>
        <ul class="exp__points">${points}</ul>
      </div>`;
    expList.appendChild(item);
  });

  /* ---- 3. Education ---------------------------------------------------- */
  const eduList = document.getElementById("educationList");
  (CONTENT.education || []).forEach((e) => {
    const card = el("article", "edu-card");
    card.setAttribute("data-reveal", "");
    card.innerHTML = `
      <span class="edu-card__dates">${esc(e.dates || "")}</span>
      <h3 class="edu-card__school">${esc(e.school || "")}</h3>
      <p class="edu-card__detail">${esc(e.detail || "")}</p>
      <p class="edu-card__degree">${esc(e.degree || "")}</p>
      <p class="edu-card__loc">${esc(e.location || "")}</p>`;
    eduList.appendChild(card);
  });

  /* ---- 4. Skills ------------------------------------------------------- */
  const skillsList = document.getElementById("skillsList");
  (CONTENT.skills || []).forEach((group) => {
    const g = el("div", "skill-group");
    g.setAttribute("data-reveal", "");
    const chips = (group.items || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("");
    g.innerHTML = `<h3 class="skill-group__title">${esc(group.category || "")}</h3>
      <div class="chip-list">${chips}</div>`;
    skillsList.appendChild(g);
  });

  /* ---- 5. Projects ----------------------------------------------------- */
  const projList = document.getElementById("projectsList");
  (CONTENT.projects || []).forEach((p) => {
    const card = el("article", "project-card");
    card.setAttribute("data-reveal", "");
    const org = p.org ? `<span class="project-card__org">${esc(p.org)}</span>` : "";
    const points = (p.points || []).map((pt) => `<li>${esc(pt)}</li>`).join("");
    const pointsHtml = points ? `<ul class="project-card__points">${points}</ul>` : "";
    const tags = (p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
    const shots = (p.photos || []).map((ph) =>
      `<button class="shot" data-full="${esc(ph.src)}" data-cap="${esc(ph.caption || "")}" aria-label="Enlarge photo">
         <img src="${esc(ph.src)}" alt="${esc(ph.caption || p.name || "Project photo")}" loading="lazy" />
       </button>`).join("");
    const gallery = shots ? `<div class="project-card__gallery">${shots}</div>` : "";
    card.innerHTML = `
      <div class="project-card__head">
        <div>
          <h3 class="project-card__name">${esc(p.name || "")}</h3>
          ${org}
        </div>
        <span class="project-card__dates">${esc(p.dates || "")}</span>
      </div>
      <p class="project-card__desc">${esc(p.description || "")}</p>
      ${pointsHtml}
      <ul class="tag-list">${tags}</ul>
      ${gallery}`;
    projList.appendChild(card);
  });

  /* ---- Lightbox: click a project photo to view it full-size ------------ */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<button class="lightbox__close" aria-label="Close">&times;</button>
    <figure><img alt="" /><figcaption></figcaption></figure>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  const closeLb = () => { lb.classList.remove("is-open"); lbImg.src = ""; document.body.style.overflow = ""; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".shot");
    if (!b) return;
    lbImg.src = b.dataset.full; lbImg.alt = b.dataset.cap; lbCap.textContent = b.dataset.cap;
    lb.classList.add("is-open"); document.body.style.overflow = "hidden";
  });
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox__close")) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb(); });

  /* ---- 5b. Graphic design gallery -------------------------------------- */
  const D = CONTENT.design || {};
  const designSection = document.getElementById("design");
  if (designSection) {
    const pieces = (D.pieces || []).filter((p) => p && p.src);
    if (!pieces.length) {
      // Nothing to show yet — hide the section and its nav link.
      designSection.remove();
      document.querySelector('.nav__links a[href="#design"]')?.remove();
    } else {
      const heading = document.getElementById("designHeading");
      if (heading && D.heading) heading.textContent = D.heading;
      const intro = document.getElementById("designIntro");
      if (intro) { if (D.intro) intro.textContent = D.intro; else intro.remove(); }
      const gal = document.getElementById("designGallery");
      pieces.forEach((pc) => {
        const fig = el("figure", "design-item");
        fig.setAttribute("data-reveal", "");
        const title = pc.title ? `<figcaption>${esc(pc.title)}</figcaption>` : "";
        fig.innerHTML = `
          <button class="shot shot--free" data-full="${esc(pc.src)}" data-cap="${esc(pc.caption || pc.title || "")}" aria-label="Enlarge image">
            <img src="${esc(pc.src)}" alt="${esc(pc.title || "Graphic design piece")}" loading="lazy" />
          </button>${title}`;
        gal.appendChild(fig);
      });
    }
  }

  /* ---- 6. Interests ---------------------------------------------------- */
  const I = CONTENT.interests || {};
  const photo = document.getElementById("interestsPhoto");
  if (I.photo) photo.src = I.photo;
  document.getElementById("interestsCaption").textContent = I.photoCaption || "";
  document.getElementById("interestsHeading").textContent = I.heading || "";
  document.getElementById("interestsText").textContent = I.text || "";
  const iTags = document.getElementById("interestsTags");
  (I.tags || []).forEach((t) => iTags.appendChild(el("li", null, esc(t))));

  /* ---- 7. Contact links ------------------------------------------------ */
  const C = CONTENT.contact || {};
  const contactLinks = document.getElementById("contactLinks");
  const mk = (label, href, svg) => {
    const a = el("a", "contact-link");
    a.href = href;
    a.innerHTML = `${svg}<span>${esc(label)}</span>`;
    if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    contactLinks.appendChild(a);
  };
  const ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.5 8h4V24h-4V8zM8 8h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-6.9c0-1.65-.03-3.78-2.3-3.78-2.3 0-2.65 1.8-2.65 3.66V24H8V8z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.3-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.48.11-3.08 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.6.23 2.78.11 3.08.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.28 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
  };
  if (C.email) mk(C.email, "mailto:" + C.email, ICON.mail);
  if (C.phone) mk(C.phone, "tel:" + C.phone.replace(/[^0-9+]/g, ""), ICON.phone);
  if (C.linkedin) mk("LinkedIn", C.linkedin, ICON.linkedin);
  if (C.github) mk("GitHub", C.github, ICON.github);
  if (C.resumeFile) mk("Download Résumé", C.resumeFile, ICON.file);

  /* ---- 8. Footer year -------------------------------------------------- */
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  /* ---- 9. Theme toggle (remembers choice) ------------------------------ */
  const root = document.documentElement;
  const saved = localStorage.getItem("nc-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("nc-theme", next);
  });

  /* ---- 10. Sticky-nav shadow + scroll reveal --------------------------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));

  /* ---- 11. Artsy tree sketches in the background ----------------------- */
  // Loose hand-drawn line-art trees. Toggle with CONTENT.treeSketches.
  const TREES = {
    fir: { vb: "0 0 120 210", w: 66, paths: [
      "M60 16 L46 64 L74 64 Z", "M60 50 L38 110 L82 110 Z", "M60 90 L30 158 L90 158 Z",
      "M55 200 L57 158", "M65 200 L63 158",
    ]},
    pine: { vb: "0 0 90 240", w: 52, paths: [
      "M45 14 L33 70 L57 70 Z", "M45 52 L27 126 L63 126 Z", "M45 100 L22 184 L68 184 Z",
      "M41 224 L42 184", "M49 224 L48 184",
    ]},
    bare: { vb: "0 0 150 220", w: 84, paths: [
      "M75 220 L75 118",
      "M75 118 C 70 92 52 90 42 64", "M42 64 C 38 50 32 48 26 38", "M42 64 C 47 50 42 42 49 32",
      "M75 118 C 80 92 98 90 108 64", "M108 64 C 112 50 118 48 124 38", "M108 64 C 103 50 108 42 101 32",
      "M75 140 C 64 126 50 128 42 118", "M75 140 C 86 126 100 128 108 118",
    ]},
    sapling: { vb: "0 0 70 96", w: 40, paths: [
      "M35 94 L35 20",
      "M35 66 C 22 64 16 54 14 46", "M35 66 C 48 64 54 54 56 46",
      "M35 48 C 26 46 22 38 20 32", "M35 48 C 44 46 48 38 50 32",
      "M35 32 C 30 30 27 24 26 20", "M35 32 C 40 30 43 24 44 20",
      "M35 20 C 33 14 35 11 35 8",
    ]},
  };
  const SVGNS = "http://www.w3.org/2000/svg";

  function makeTree(kind) {
    const t = TREES[kind];
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", t.vb);
    svg.setAttribute("class", "tree-sketch");
    svg.setAttribute("aria-hidden", "true");
    t.paths.forEach((d) => {
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return { svg, w: t.w };
  }

  function buildForest() {
    if (!CONTENT.treeSketches) return;
    // Repeating patterns keep the scatter varied but deterministic (stable look).
    const kinds = ["fir", "bare", "pine", "sapling", "pine", "fir", "sapling", "bare"];
    const scales = [1, 0.8, 1.2, 0.65, 0.95, 1.1, 0.7, 0.9];
    const rot = [-4, 3, -2, 5, 0, -3, 4, -1];
    const edges = ["1%", "3.5%", "-1.5%", "6%"]; // distance in from the side (some peek off-edge)
    const jitter = [-40, 60, -15, 30, 0, 45];

    const layer = document.createElement("div");
    layer.className = "forest-decor";
    layer.setAttribute("aria-hidden", "true");

    const docH = () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    const total = docH();
    layer.style.height = total + "px";

    let i = 0, y = 300;
    while (y < total - 220 && i < 16) {
      const kind = kinds[i % kinds.length];
      const { svg, w } = makeTree(kind);
      const scale = scales[i % scales.length];
      const leftSide = i % 2 === 0;
      const edge = edges[i % edges.length];
      const flip = i % 3 === 0 ? " scaleX(-1)" : "";
      svg.style.width = Math.round(w * scale) + "px";
      svg.style.top = Math.round(y) + "px";
      svg.style[leftSide ? "left" : "right"] = edge;
      svg.style.transform = `rotate(${rot[i % rot.length]}deg)${flip}`;
      layer.appendChild(svg);
      y += 470 + jitter[i % jitter.length];
      i++;
    }
    document.body.appendChild(layer);

    // Keep the layer as tall as the page if it grows (e.g. fonts/images settle).
    const resize = () => { layer.style.height = docH() + "px"; };
    window.addEventListener("load", resize);
    window.addEventListener("resize", resize);
  }
  buildForest();

  /* Denser tree scatter floating inside the dark hero (like the reference's
     background icons), layered behind the hero text. */
  function buildHeroForest() {
    const layer = document.getElementById("heroForest");
    if (!layer || !CONTENT.treeSketches) return;
    const spots = [
      { kind: "pine",    top: "6%",  left: "4%",  w: 70, rot: -3 },
      { kind: "fir",     top: "40%", left: "14%", w: 90, rot: 2 },
      { kind: "bare",    top: "12%", left: "30%", w: 96, rot: 0 },
      { kind: "sapling", top: "58%", left: "44%", w: 46, rot: 4 },
      { kind: "fir",     top: "20%", left: "60%", w: 78, rot: -2, flip: true },
      { kind: "pine",    top: "52%", left: "74%", w: 64, rot: 3 },
      { kind: "bare",    top: "8%",  left: "86%", w: 88, rot: -1, flip: true },
      { kind: "sapling", top: "66%", left: "90%", w: 44, rot: -4 },
      { kind: "fir",     top: "70%", left: "24%", w: 66, rot: 1, flip: true },
    ];
    spots.forEach((s) => {
      const { svg, w } = makeTree(s.kind);
      svg.style.width = Math.round((s.w || w)) + "px";
      svg.style.top = s.top;
      svg.style.left = s.left;
      svg.style.transform = `rotate(${s.rot || 0}deg)${s.flip ? " scaleX(-1)" : ""}`;
      layer.appendChild(svg);
    });
  }
  buildHeroForest();

  // Renumber section indices sequentially so hidden sections never leave a gap.
  document.querySelectorAll(".section__index").forEach((node, i) => {
    node.textContent = String(i + 1).padStart(2, "0");
  });

  // Set document title from name
  if (CONTENT.name) document.title = `${CONTENT.name} — ${CONTENT.role || "Portfolio"}`;
})();
