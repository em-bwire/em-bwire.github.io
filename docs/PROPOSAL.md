# fremwork.me — building an app store for one developer's work

The reasoning behind the site, and what is left to do. The prototype in the
repo root is the argument; this file is the thinking.

---

## Decisions taken

| Question | Answer |
| --- | --- |
| Art direction | **Dark storefront** — per-app accent colour, glassy cards, hand-drawn UI previews inside each poster, motion throughout |
| Breadth | **Finished work only.** Ten apps. Experiments and coursework stay on GitHub until they earn a card |
| A click promises | **A case study first** — problem, what I built, a decision worth explaining, what it taught me — with the live demo as the primary button |
| Screenshots | **Drop-in folder + one command** (`tools/screenshots.sh`), with the drawn preview as the fallback |
| Releases | A **launch band** under the hero plus a chip in the hero, driven by `data/release.js` so an announcement is a data edit, not a redesign |

---

## 1. The core problem is curation, not code

Fifty public repos and seven live URLs is an inventory, not a store. A store is
a *smaller* list with better evidence. Play Store works because:

| Store does this | because the shopper is asking |
| --- | --- |
| Featured rail | "What is worth my time?" |
| Categories | "I want a web thing / a mobile thing" |
| Screenshots | "What does it actually look like?" |
| Install button | "Can I use it right now?" |
| Ratings | "Is it any good?" |

Everything except ratings maps cleanly onto work you can honestly present.
Ratings cannot be faked — you have no users yet, and invented stars are the
fastest way to lose a technical visitor. So the signals here are ones you can
back up: **status** (`Live demo` / `Source only`), **year**, **stack**, and one
honest line about what the project taught you. That last field is the thing no
portfolio template has.

The rule that makes the shelf worth browsing: **if it is here, it is finished.**
Half-built repos stay on GitHub.

## 2. Do not fake "Install"

These are web apps. The honest primary action is **Open the live demo** — it
fires instantly, which is a better demo than any install flow. The store feeling
comes from the frame (browsing, categories, previews, status), not the verb.

A real install story is a later chapter: a PWA shell with one manifest per app,
so each demo can be added to a home screen. Nice to have, not the point.

## 3. Four levels, no more

```
Storefront      hero + featured rail + search + category chips
  └─ The shelf  the grid, filterable, 10 apps
       └─ Case study   preview, problem, what I built, a decision, what I learned
            └─ Live demo  |  Source
```

The case study lives in a slide-over sheet rather than a separate page: one file,
no server routing, and links are still shareable (`#/app/movieland`). Back button
and Esc both close it. If the catalogue grows past ~25 apps, split the sheet into
static pages under `/apps/<slug>/` for proper sharing cards and search indexing.

## 4. Hand-drawn previews instead of placeholder images

Every app's poster is a **miniature of its own interface**, drawn in CSS: a
poster grid for Movieland, a chat thread for the Gemini clone, a table and a
chart for EMS, a kanban board for the project manager, a QR card, a queue of
bubbles. They scale with `em`, so the same markup works at 216px wide in a card
and 700px wide in the case-study hero.

Why this beats stock images or grey boxes:

- **Nothing looks unfinished before you have screenshots.** This is the single
  biggest risk with a portfolio launched in an afternoon.
- **It is honest.** A drawn preview is obviously a preview; a borrowed screenshot
  is a lie.
- **It is free and themeable.** No 4MB PNGs, no art direction, and each one picks
  up the app's accent colour automatically.
- **Real screenshots win when they arrive.** Drop `assets/img/<slug>.jpg` in and
  it fades over the drawn preview. 404 means the preview stays. No layout change.

## 5. The data model is the architecture

One object per app in `data/apps.js`:

```js
{
  slug, name, tagline,
  category: "fullstack",           // web | fullstack | mobile | lab
  tech: ["Laravel", "React"], year: 2025,
  status: "live",                  // live | shipped
  accent: "#22b8cf",               // the app's colour, used everywhere
  preview: "board",                // which drawn interface to show
  featured: true,
  problem, built: [...], decision, learned,
  links: { live, code }
}
```

Adding a project is twenty lines. No CMS, no build, no database. That matters
more than it looks: a portfolio nobody updates is a portfolio that is out of
date, and friction is the reason.

## 6. Design notes

- **One accent per app**, carried from the poster into the case study's section
  numbers, bullet markers and next-app card. Colour becomes a way to tell apps
  apart, not decoration.
- **Dark base, light previews.** Every mini interface is a light surface on a
  dark poster — high contrast, and it reads like a real product screenshot.
- **Motion with a job:** cards rise as they enter the viewport; the preview
  straightens and lifts under the cursor; aura drifts behind the poster; chart
  bars grow once; typing dots blink; the close button rotates. Nothing loops in
  the reader's peripheral vision except the slow aura.
- **Reduced motion is respected.** `prefers-reduced-motion` kills animation and
  reveals everything immediately.
- **Type:** system stack only. No webfont request, no layout shift, no CDN.

## 7. Technical choices

- **Zero dependencies.** One CSS file, one JS file, no framework. Nothing to
  rebuild in three years.
- **`.nojekyll`.** GitHub Pages otherwise runs Jekyll and quietly eats `_`
  folders.
- **Relative paths.** Works at `fremwork.me` and at `em-bwire.github.io` with no
  rebuild. `CNAME` stays.
- **Hash routing.** Shareable app links with no server configuration.
- **Accessibility floor.** Skip link, visible focus rings, real links instead of
  click-handled divs, `aria-modal` sheet, Esc to close, `/` to focus search.
- **The catalogue is a `<script>`, not `fetch()`** — so `index.html` works opened
  straight off the disk, on a plane, or from a USB stick.

## 8. The release spotlight

Announcing an app is a different job from shelving it: it needs a date, a
version, a phone, and a reason to look now. So it is a separate band between the
hero and the catalogue, with a quiet pointer in the hero itself (the store
pattern: one loud thing, one small signpost).

Two rules keep it honest:

- **No dead buttons.** `links.store` is `null` until the app is actually listed;
  the primary button then falls back to "Browse the shelf" instead of pretending.
- **Shapes, not numbers.** The phone mock is drawn from bars, a donut and
  placeholder rows. Inventing a balance or a transaction list on a public launch
  page is a claim you cannot back up, and the shapes read just as well.
- **The band has four honest states**, not one: `launched`, `beta`, `building`,
  `soon`. FinAnchor's own README says no production launch is claimed and M7 is
  blocked, so it is announced as a **beta preview** — a warmer badge, a
  done/pending/blocked readiness strip, and a note that says it is not on a
  store. A plain "1.0 is out" banner would have contradicted the repository the
  same band links to, and the readiness strip turns the gaps into evidence of
  process rather than a disclaimer.

When the app lands on a store, set `links.store` and the primary button becomes
"Get the app". Set `active: false` and the whole band disappears.

## 9. What is actually left (in order of impact)

1. **Screenshots.** 10 apps, one good capture each, 1440px wide, top of the page
   cropped. `tools/screenshots.sh` resizes and strips them. This is most of the
   remaining perceived quality.
2. **Read the case studies as if you were the reviewer.** The prose is written to
   match each repo, but it is written by someone who did not sit in the room —
   correct the details, and keep the `decision` paragraphs, they are the best
   part of the page.
3. **Verify the seven live demos still answer.** A dead "Open the live demo"
   button costs more trust than having no button.
4. Optional next: a changelog feed ("What's new"), `/apps/<slug>/` pages with
   Open Graph images, a PWA manifest, ⌘K launcher search.
