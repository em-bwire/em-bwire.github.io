/* ============================================================
   fremwork.me — storefront engine
   No dependencies, no build step. Reads window.CATALOG.
   Every app gets a hand-built UI preview (pure CSS, scales with
   font-size) and a case study in a slide-over sheet.
   ============================================================ */
(function () {
  "use strict";

  const APPS = (window.CATALOG && window.CATALOG.apps) || [];

  const CATS = [
    { id: "all", label: "All" },
    { id: "web", label: "Web apps" },
    { id: "fullstack", label: "Full-stack" },
    { id: "mobile", label: "Mobile" },
    { id: "lab", label: "Challenges" }
  ];

  const STATUS = { live: "Live demo", shipped: "Source only", beta: "In progress" };

  const TYPE = {
    web: "Web application",
    fullstack: "Full-stack application",
    mobile: "Mobile application",
    lab: "Front-end challenge"
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const catLabel = (id) => (CATS.find((c) => c.id === id) || {}).label || id;
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  /* =========================================================
     1. UI previews — miniature interfaces, drawn in CSS
     ========================================================= */

  const chrome = (extra) => `
    <div class="m-top">
      <span class="m-logo"></span>
      <span class="m-links"><i></i><i></i><i></i></span>
      ${extra || '<span class="m-cta"></span>'}
    </div>`;

  const MOCKS = {
    movies: () => `
      ${chrome()}
      <div class="m-body">
        <div class="m-searchbar"><i></i></div>
        <div class="m-posters">${"<i></i>".repeat(8)}</div>
      </div>`,

    chat: () => `
      <div class="m-split">
        <aside class="m-rail">
          <span class="m-logo"></span>
          <i></i><i></i><i></i><i></i>
        </aside>
        <div class="m-thread">
          <span class="bub bub--in" style="width:64%"></span>
          <span class="bub bub--out" style="width:78%"></span>
          <span class="bub bub--in" style="width:88%"></span>
          <span class="bub bub--in" style="width:46%"></span>
          <span class="typing"><i></i><i></i><i></i></span>
        </div>
      </div>`,

    dashboard: () => `
      ${chrome()}
      <div class="m-body">
        <div class="m-stats"><span><i></i><b></b></span><span><i></i><b></b></span><span><i></i><b></b></span></div>
        <div class="m-chart">${[38, 62, 45, 78, 54, 88, 66, 94]
          .map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`)
          .join("")}</div>
        <div class="m-rows"><span></span><span></span><span></span></div>
      </div>`,

    gallery: () => `
      <div class="m-body m-body--tight">
        <div class="m-photo"></div>
        <div class="m-cards"><span><b></b><i></i></span><span><b></b><i></i></span></div>
      </div>`,

    notes: () => `
      <div class="m-split">
        <aside class="m-list">
          <span class="on"></span><span></span><span></span><span></span><span></span>
        </aside>
        <div class="m-editor">
          <b></b><i></i><i></i><i class="short"></i><i></i><i class="short"></i>
        </div>
      </div>`,

    board: () => `
      <div class="m-board">
        <div class="m-col"><span></span><span></span><span></span></div>
        <div class="m-col"><span class="hot"></span><span></span></div>
        <div class="m-col"><span></span><span></span></div>
      </div>`,

    shop: () => `
      ${chrome('<span class="m-cart"><i></i></span>')}
      <div class="m-body">
        <div class="m-products">
          <span><b></b><i></i></span><span><b></b><i></i></span><span><b></b><i></i></span>
        </div>
        <div class="m-lines"><i></i><i></i></div>
      </div>`,

    recipe: () => `
      <div class="m-body m-body--tight">
        <div class="m-photo m-photo--wide"></div>
        <div class="m-text"><b></b><i></i><i></i><i class="short"></i></div>
      </div>`,

    qr: () => `
      <div class="m-body m-body--centre">
        <div class="m-qr"></div>
        <div class="m-text m-text--centre"><b></b><i></i><i class="short"></i></div>
      </div>`,

    links: () => `
      <div class="m-body m-body--centre">
        <div class="m-avatar"></div>
        <div class="m-text m-text--centre"><b style="width:50%"></b><i style="width:36%"></i></div>
        <span class="m-pill"></span><span class="m-pill"></span><span class="m-pill"></span>
      </div>`
  };

  // Poster: accent wash + soft aura + the floating preview window.
  function poster(app, opts) {
    const o = opts || {};
    const mock = (MOCKS[app.preview] || MOCKS.movies)();
    const body = `<div class="mock mock--${esc(app.preview)}">${mock}</div>`;
    // A real screenshot wins over the drawn preview if one exists.
    const shot = `<img class="shot-img" src="assets/img/${esc(app.slug)}.jpg" alt="" loading="lazy" decoding="async">`;
    return `<div class="art${o.tall ? " art--tall" : ""}" style="--a:${esc(app.accent)}">
      <span class="aura" aria-hidden="true"></span>
      <span class="poster-grid" aria-hidden="true"></span>
      ${o.browser ? browserFrame(app, body) : body}
      ${shot}
    </div>`;
  }

  function browserFrame(app, body) {
    const host = app.links && app.links.live ? app.links.live.replace(/^https?:\/\//, "") : "localhost:8000";
    return `<div class="browser">
      <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${esc(host)}</span></div>
      <div class="browser-view">${body}</div>
    </div>`;
  }

  // If assets/img/<slug>.jpg exists it fades in over the drawn preview;
  // if it 404s the <img> is removed and the preview stays.
  function wireShots(root) {
    (root || document).querySelectorAll(".shot-img:not([data-wired])").forEach((img) => {
      img.dataset.wired = "1";
      img.addEventListener("load", () => {
        const art = img.closest(".art");
        if (art) art.classList.add("has-img");
      });
      img.addEventListener("error", () => img.remove());
    });
  }

  const pill = (status) => {
    const s = STATUS[status] ? status : "shipped";
    return `<span class="pill" data-status="${s}">${esc(STATUS[s])}</span>`;
  };

  const tags = (list, n) =>
    `<div class="tech">${(list || [])
      .slice(0, n || 99)
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("")}</div>`;

  const arrow =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* =========================================================
     2. Featured rail
     ========================================================= */

  const featHost = $("#featGrid");
  if (featHost) {
    featHost.innerHTML = APPS.filter((a) => a.featured)
      .slice(0, 3)
      .map(
        (app, i) => `
      <a class="feat reveal" href="#/app/${esc(app.slug)}" style="--a:${esc(
          app.accent
        )};--d:${i * 90}ms">
        ${poster(app, { tall: i === 0 })}
        <div class="body">
          <h3>${esc(app.name)} <span class="h3pill">${pill(app.status)}</span></h3>
          <p>${esc(app.tagline)}</p>
          <div class="row">${tags(app.tech, 3)}</div>
        </div>
      </a>`
      )
      .join("");
  }

  /* =========================================================
     3. Filters + grid
     ========================================================= */

  let activeCat = "all";
  let query = "";

  const countFor = (id) =>
    id === "all" ? APPS.length : APPS.filter((a) => a.category === id).length;

  function renderFilters() {
    const host = $("#filters");
    if (!host) return;
    host.innerHTML = CATS.filter((c) => c.id === "all" || countFor(c.id))
      .map(
        (c) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${
          c.id === activeCat
        }">${esc(c.label)}<span class="n">${countFor(c.id)}</span></button>`
      )
      .join("");
  }

  function matches(app) {
    if (activeCat !== "all" && app.category !== activeCat) return false;
    if (!query) return true;
    const hay = [
      app.name,
      app.tagline,
      app.problem,
      TYPE[app.category] || app.category,
      (app.tech || []).join(" "),
      app.year
    ]
      .join(" ")
      .toLowerCase();
    return query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => hay.includes(term));
  }

  const sorted = (list) =>
    list.slice().sort((a, b) => {
      if (a.status === "live" && b.status !== "live") return -1;
      if (b.status === "live" && a.status !== "live") return 1;
      return (b.year || 0) - (a.year || 0);
    });

  function renderGrid() {
    const grid = $("#grid");
    if (!grid) return;

    const list = sorted(APPS.filter(matches));

    grid.innerHTML = list
      .map(
        (app, i) => `
      <a class="card reveal" href="#/app/${esc(app.slug)}" style="--a:${esc(app.accent)};--d:${
          (i % 4) * 70
        }ms">
        ${poster(app)}
        <div class="body">
          <h3>${esc(app.name)}</h3>
          <p class="tagline">${esc(app.tagline)}</p>
          <div class="meta">
            <span class="cat">${esc(catLabel(app.category))} · ${esc(app.year)}</span>
            ${pill(app.status)}
          </div>
        </div>
      </a>`
      )
      .join("");

    const empty = $("#empty");
    if (empty) empty.hidden = list.length > 0;

    const rc = $("#resultcount");
    if (rc) {
      rc.textContent = query
        ? `${list.length} result${list.length === 1 ? "" : "s"} for “${query}”`
        : `${list.length} finished app${list.length === 1 ? "" : "s"} on the shelf`;
    }

    wireShots(grid);
    if (query) grid.querySelectorAll(".reveal").forEach((n) => n.classList.add("in"));
    revealNow(grid);
  }

  /* =========================================================
     4. Case-study sheet
     ========================================================= */

  const sheet = $("#sheet");
  const sheetBody = $("#sheetBody");
  const panel = $(".sheet-panel");
  let lastFocus = null;

  const linkBtn = (href, label, primary) =>
    `<a class="btn ${primary ? "primary" : ""}" href="${esc(href)}" target="_blank" rel="noopener">${esc(
      label
    )}${arrow}</a>`;

  function renderCase(app) {
    const live = app.links && app.links.live;
    const idx = APPS.findIndex((a) => a.slug === app.slug);
    const next = APPS[(idx + 1) % APPS.length];

    sheetBody.innerHTML = `
      <div class="case-hero">${poster(app, { browser: true })}</div>

      <div class="case-body" style="--a:${esc(app.accent)}">
        <header class="case-head">
          <p class="case-kicker">${esc(TYPE[app.category] || "Application")} · ${esc(app.year)}</p>
          <h2 id="sheetTitle">${esc(app.name)}</h2>
          <p class="case-tag">${esc(app.tagline)}</p>
          <div class="case-actions">
            ${live ? linkBtn(live, "Open the live demo", true) : ""}
            ${app.links && app.links.code ? linkBtn(app.links.code, "Read the source", !live) : ""}
          </div>
        </header>

        <dl class="case-meta">
          <div><dt>Role</dt><dd>Design &amp; build</dd></div>
          <div><dt>Status</dt><dd>${pill(app.status)}</dd></div>
          <div><dt>Stack</dt><dd>${esc((app.tech || []).join(" · "))}</dd></div>
        </dl>

        <section class="case-sec">
          <p class="sec-label"><span>01</span> The problem</p>
          <p class="lead">${esc(app.problem)}</p>
        </section>

        <section class="case-sec">
          <p class="sec-label"><span>02</span> What I built</p>
          <ol class="built">
            ${(app.built || []).map((b) => `<li>${esc(b)}</li>`).join("")}
          </ol>
        </section>

        ${
          app.decision
            ? `<section class="case-sec">
                 <p class="sec-label"><span>03</span> A decision worth explaining</p>
                 <p class="body-text">${esc(app.decision)}</p>
               </section>`
            : ""
        }

        ${
          app.learned
            ? `<section class="case-sec">
                 <p class="sec-label"><span>04</span> What it taught me</p>
                 <blockquote class="learned">${esc(app.learned)}</blockquote>
               </section>`
            : ""
        }

        <nav class="case-next" aria-label="More apps">
          <a href="#/app/${esc(next.slug)}" style="--a:${esc(next.accent)}">
            <span class="next-label">Next on the shelf</span>
            <span class="next-name">${esc(next.name)} ${pill(next.status)}</span>
            <span class="next-tag">${esc(next.tagline)}</span>
          </a>
        </nav>
      </div>`;
  }

  function showCase(app) {
    const active = document.activeElement;
    if (active && !sheet.contains(active)) lastFocus = active;
    renderCase(app);
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    panel.scrollTop = 0;
    document.title = `${app.name} — fremwork.me`;
    wireShots(sheetBody);
    const btn = $(".sheet-close");
    if (btn) btn.focus({ preventScroll: true });
    // restart the sheet animation on every open
    panel.style.animation = "none";
    void panel.offsetWidth;
    panel.style.animation = "";
  }

  function hideCase() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = "";
    document.title = "fremwork — apps by Emmanuel Bwire";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }

  function route() {
    const m = (location.hash || "").match(/^#\/app\/([\w-]+)$/);
    if (!m) return hideCase();
    const app = APPS.find((a) => a.slug === m[1]);
    if (app) showCase(app);
    else hideCase();
  }

  function closeSheet() {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    hideCase();
  }

  /* =========================================================
     5. Reveal on scroll
     ========================================================= */

  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
        )
      : null;

  function revealNow(root) {
    const nodes = (root || document).querySelectorAll(".reveal:not(.in)");
    if (!io) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    nodes.forEach((n) => io.observe(n));
  }

  /* =========================================================
     6. Wiring
     ========================================================= */

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) {
      e.preventDefault();
      closeSheet();
      return;
    }
    const chip = e.target.closest("[data-cat]");
    if (chip) {
      activeCat = chip.dataset.cat;
      renderFilters();
      renderGrid();
      return;
    }
    const tryBtn = e.target.closest("[data-try]");
    if (tryBtn) {
      query = tryBtn.dataset.try;
      const input = $("#q");
      if (input) input.value = query;
      activeCat = "all";
      renderFilters();
      renderGrid();
    }
  });

  const q = $("#q");
  if (q) {
    q.addEventListener("input", () => {
      query = q.value.trim();
      renderGrid();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheet.hidden) {
      closeSheet();
      return;
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) {
      e.preventDefault();
      if (q) q.focus();
    }
  });

  window.addEventListener("hashchange", route);

  // If IntersectionObserver is unavailable or never fires (embedded frames,
  // print, old browsers) the page must still be readable.
  setTimeout(() => {
    document.querySelectorAll(".reveal:not(.in)").forEach((n) => n.classList.add("in"));
  }, 1400);


  /* =========================================================
     7. Release spotlight
     ========================================================= */

  // A phone with a drawn finance UI. Shapes only — no invented
  // numbers, no screenshots needed.
  function phoneMock() {
    return `
      <div class="phone" aria-hidden="true">
        <span class="phone-notch"></span>
        <div class="ps">
          <div class="ps-top"><span class="ps-av"></span><span class="ps-t"></span><span class="ps-dot"></span></div>
          <div class="ps-bal"><span class="ps-l"></span><b class="ps-a"></b><span class="ps-d"></span></div>
          <div class="ps-mid">
            <div class="ps-donut"></div>
            <div class="ps-bars">
              ${[54, 78, 42, 68, 92, 61, 84].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}
            </div>
          </div>
          <div class="ps-rows"><span></span><span></span><span></span></div>
          <div class="ps-nav"><i class="on"></i><i></i><i></i><i></i></div>
        </div>
      </div>`;
  }

  function renderRelease() {
    const R = window.RELEASE;
    const sec = $("#release");
    if (!R || !R.active || !sec || !$("#releaseBand")) return;

    const shortVer = String(R.version || "").replace(/^(\d+\.\d+)\.\d+$/, "$1");
    const channel = R.channel ? " " + R.channel : "";
    const store = R.links && R.links.store;
    const repo = R.links && R.links.repo;

    // The main action has to be a real destination, never a promise.
    const primary = store
      ? { href: store, label: "Get the app" }
      : repo
      ? { href: repo, label: "Read the source" }
      : { href: "#catalog", label: "Browse the shelf" };

    const badge =
      R.badge ||
      (R.status === "launched"
        ? "New release"
        : R.status === "soon"
        ? "Coming soon"
        : R.status === "beta"
        ? "Beta preview"
        : R.stage || "In development");

    const datePrefix = R.status === "launched" ? "Released " : R.status === "beta" ? "" : "Updated ";

    const shots = (R.screenshots || []).filter(Boolean);

    sec.hidden = false;
    sec.style.setProperty("--a", R.accent || "#2fd6a4");
    sec.querySelector("#releaseBand").innerHTML = `
      <div class="rel-band reveal">
        <div class="rel-copy">
          <p class="rel-badge" data-status="${esc(R.status)}">
            <span class="dot" aria-hidden="true"></span>
            ${esc(badge)}
            <span class="rel-sep" aria-hidden="true">·</span>
            <time datetime="${esc(R.updated)}">${esc(datePrefix)}${esc(relDate(R.updated))}</time>
          </p>
          <h2 id="rel-h">${esc(R.name)} <span class="rel-ver">v${esc(R.version)}${esc(channel)}</span></h2>
          <p class="rel-pitch">${esc(R.pitch)}</p>
          <ul class="rel-points">
            ${(R.points || []).map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
          ${
            R.gates && R.gates.length
              ? `<ul class="rel-gates" aria-label="Release readiness">
                   ${R.gates
                     .map(
                       (g) =>
                         `<li data-state="${esc(g.state)}"><span aria-hidden="true"></span>${esc(g.label)}</li>`
                     )
                     .join("")}
                 </ul>`
              : ""
          }
          ${R.note ? `<p class="rel-note">${esc(R.note)}</p>` : ""}
          <div class="rel-foot">
            <div class="rel-cta">
              <a class="btn primary" href="${esc(primary.href)}"${
                primary.href.startsWith("#") ? "" : ' target="_blank" rel="noopener"'
              }>${esc(primary.label)}${arrow}</a>
              ${
                store && repo
                  ? `<a class="btn" href="${esc(repo)}" target="_blank" rel="noopener">Source${arrow}</a>`
                  : ""
              }
            </div>
            <dl class="rel-meta">
              <div><dt>Platform</dt><dd>${esc(R.platform)}</dd></div>
              <div><dt>Built with</dt><dd>${esc(R.stack)}</dd></div>
            </dl>
          </div>
        </div>
        <div class="rel-art">
          <span class="aura" aria-hidden="true"></span>
          ${phoneMock()}
        </div>
      </div>
      ${
        shots.length
          ? `<div class="rel-shots" aria-label="${esc(R.name)} screens">
               ${shots.map((src) => `<figure class="rel-shot"><img src="${esc(src)}" alt="" loading="lazy" decoding="async"></figure>`).join("")}
             </div>`
          : ""
      }`;

    const wn = $("#whatsnew");
    if (wn) {
      wn.hidden = false;
      const t = wn.querySelector(".wn-text");
      const verb =
        R.status === "launched"
          ? "is out"
          : R.status === "beta"
          ? "preview is open"
          : R.status === "soon"
          ? "is coming"
          : "is in development";
      if (t)
        t.innerHTML =
          `<b>${esc(R.name)} ${esc(shortVer)}${esc(channel)}</b> ${verb}` +
          (R.status === "launched" ? ` — built with ${esc(R.stack.split(" · ")[0])}` : "");
    }
    wireShots(sec);
  }

  function relDate(d) {
    if (!d) return "";
    const dt = new Date(d + "T00:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  /* =========================================================
     8. Boot
     ========================================================= */

  renderFilters();
  renderGrid();
  renderRelease();
  route();
  wireShots(document);
  revealNow(document);

  const n = APPS.length;
  const count = $("#appcount");
  if (count) count.textContent = `${n} app${n === 1 ? "" : "s"}`;
  const fact = $("#factcount");
  if (fact) fact.textContent = n;

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
