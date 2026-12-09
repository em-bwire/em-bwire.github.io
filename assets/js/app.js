/* ============================================================
   fremwork.me — tiny storefront engine
   No dependencies, no build step. Reads window.CATALOG.
   Routing is a single hash check, so links are shareable and the
   browser Back button does the obvious thing.
   ============================================================ */
(function () {
  "use strict";

  const APPS = (window.CATALOG && window.CATALOG.apps) || [];
  const UPDATED = (window.CATALOG && window.CATALOG.updated) || "";

  const CATS = [
    { id: "all", label: "All" },
    { id: "web", label: "Web apps" },
    { id: "fullstack", label: "Full-stack" },
    { id: "mobile", label: "Mobile" },
    { id: "lab", label: "Lab" },
    { id: "learn", label: "Learning" }
  ];

  const STATUS = {
    live: "Live demo",
    beta: "In progress",
    source: "Source only",
    archived: "Archived"
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const catLabel = (id) => (CATS.find((c) => c.id === id) || {}).label || id;
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  /* ---------- shared fragments ---------- */

  // Abstract poster per app: motif texture + monogram, tinted by accent.
  function art(app) {
    const monogram = app.name.replace(/[^A-Za-z]/g, "").slice(0, 1).toUpperCase();
    return `<div class="art" data-motif="${esc(app.motif || "grid")}" style="--a:${esc(
      app.accent || "#58e0a8"
    )}" aria-hidden="true"><span class="glyph">${esc(monogram)}<span>.</span></span></div>`;
  }

  function pill(status) {
    const s = STATUS[status] ? status : "source";
    return `<span class="pill" data-status="${s}">${esc(STATUS[s])}</span>`;
  }

  function tags(list) {
    return `<div class="tech">${(list || [])
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("")}</div>`;
  }

  const arrow =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* ---------- featured rail ---------- */

  const featHost = $("#featGrid");
  if (featHost) {
    featHost.innerHTML = APPS.filter((a) => a.featured)
      .slice(0, 3)
      .map(
        (app) => `
      <a class="feat" href="#/app/${esc(app.slug)}" style="--a:${esc(app.accent)}">
        ${art(app)}
        <div class="body">
          <h3>${esc(app.name)} ${pill(app.status)}</h3>
          <p>${esc(app.tagline)}</p>
          <div class="row">${tags(app.tech.slice(0, 3))}</div>
        </div>
      </a>`
      )
      .join("");
  }

  /* ---------- filters + grid ---------- */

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
      app.blurb,
      catLabel(app.category),
      (app.tech || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => hay.includes(term));
  }

  function renderGrid() {
    const grid = $("#grid");
    if (!grid) return;

    const list = APPS.filter(matches).sort((a, b) => {
      if (a.status === "live" && b.status !== "live") return -1;
      if (b.status === "live" && a.status !== "live") return 1;
      return (b.year || 0) - (a.year || 0);
    });

    grid.innerHTML = list
      .map(
        (app) => `
      <a class="card" href="#/app/${esc(app.slug)}" style="--a:${esc(app.accent)}">
        ${art(app)}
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
        : `Showing ${list.length} of ${APPS.length} apps`;
    }
  }

  /* ---------- detail sheet ---------- */

  const sheet = $("#sheet");
  const sheetBody = $("#sheetBody");
  const panel = $(".sheet-panel");
  let lastFocus = null;

  const linkBtn = (href, label, primary) =>
    `<a class="btn ${primary ? "primary" : ""}" href="${esc(href)}" target="_blank" rel="noopener">${esc(
      label
    )}${arrow}</a>`;

  function renderDetail(app) {
    const live = app.links && app.links.live;
    sheetBody.innerHTML = `
      <div class="d-hero" style="--a:${esc(app.accent)}">${art(app)}</div>
      <div class="d-body" style="--a:${esc(app.accent)}">
        <div class="d-head">
          <h2 id="sheetTitle">${esc(app.name)}</h2>
          <p class="d-tag">${esc(app.tagline)}</p>
          <div class="d-actions">
            ${live ? linkBtn(live, "Open the app", true) : ""}
            ${app.links && app.links.code ? linkBtn(app.links.code, "View source", false) : ""}
          </div>
        </div>

        <dl class="d-dl">
          <div><dt>Status</dt><dd>${pill(app.status)}</dd></div>
          <div><dt>Category</dt><dd>${esc(catLabel(app.category))}</dd></div>
          <div><dt>Year</dt><dd>${esc(app.year)}</dd></div>
          <div><dt>Stack</dt><dd>${esc((app.tech || []).join(" · "))}</dd></div>
        </dl>

        <div class="d-section">
          <h3>What it is</h3>
          <p>${esc(app.blurb)}</p>
        </div>

        ${
          app.highlights && app.highlights.length
            ? `<div class="d-section"><h3>What's inside</h3><ul class="hl">${app.highlights
                .map((h) => `<li>${esc(h)}</li>`)
                .join("")}</ul></div>`
            : ""
        }

        ${
          app.learned
            ? `<div class="d-section"><h3>What it taught me</h3><p class="note">${esc(
                app.learned
              )}</p></div>`
            : ""
        }

        ${
          live
            ? `<div class="shot">
                 <div class="shot-bar"><i></i><i></i><i></i>
                   <span class="shot-url">${esc(live.replace(/^https?:\/\//, ""))}</span>
                 </div>
                 <div class="shot-body"><p class="ph"><b>Screenshot slot</b>
                   Drop an image at assets/img/${esc(app.slug)}.jpg and it shows up here.</p></div>
               </div>`
            : `<div class="d-section"><h3>Try it</h3><p class="muted">No live deployment for this one — clone the repo and run it locally.</p></div>`
        }
      </div>`;
  }

  function showDetail(app) {
    lastFocus = document.activeElement;
    renderDetail(app);
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    panel.scrollTop = 0;
    document.title = `${app.name} — fremwork.me`;
    const closeBtn = $(".sheet-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function hideDetail() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = "";
    document.title = "fremwork — apps by Emmanuel Bwire";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function route() {
    const m = (location.hash || "").match(/^#\/app\/([\w-]+)$/);
    if (!m) {
      hideDetail();
      return;
    }
    const app = APPS.find((a) => a.slug === m[1]);
    if (app) showDetail(app);
    else hideDetail();
  }

  function closeSheet() {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    hideDetail();
  }

  /* ---------- wiring ---------- */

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

  /* ---------- boot ---------- */

  renderFilters();
  renderGrid();
  route();

  const count = $("#appcount");
  if (count) count.textContent = `${APPS.length} apps`;

  const upd = $("#updated");
  if (upd && UPDATED) {
    upd.textContent = new Date(UPDATED + "T00:00:00").toLocaleDateString(undefined, {
      month: "short",
      year: "numeric"
    });
  }

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
