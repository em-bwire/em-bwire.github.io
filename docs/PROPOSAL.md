# fremwork.me — turning the page into an app store

Notes for thinking about the direction. The prototype in the repo root is the
argument; this file is the reasoning behind it.

---

## 1. The core problem is curation, not code

You have **50 public repos**, **7 with a live URL**, and a link tree that says
"here is everything, good luck." A store is not a bigger list — it is a *smaller*
list with better evidence. Play Store works because:

| Store does this | because the shopper is asking |
| --- | --- |
| Featured rail | "What is worth my time?" |
| Categories | "I want a web thing / a mobile thing" |
| Screenshots | "What does it actually look like?" |
| Install button | "Can I use it right now?" |
| Ratings | "Is it any good?" |

Every one of those maps onto something you can keep honest. Ratings you cannot —
you have no users yet, and fake stars are the fastest way to lose a technical
visitor. Replace them with signals you *can* back up:

- **Status pill** — `Live demo` / `In progress` / `Source only` / `Archived`
- **Year** — "2024" quietly tells someone it is not being maintained
- **Stack chips** — a recruiter scans for Laravel, React, Django
- **"What it taught me"** — one honest line. This is the thing no template has,
  and the thing that makes the page feel like *you* rather than a portfolio theme

Recommendation: **15 shelf apps, plus a single "archive" line linking to GitHub.**
Frontend Mentor challenges (QR code, social links, recipe page, blog preview,
product preview) should not each get a card. Pick the best two for a **Lab**
category, and let the rest live in the repo list.

## 2. Do not fake "Install"

They are web apps. The honest primary action is **Open the app** — it fires
instantly, which is a better demo than an install flow. But make the store-ness
visible in everything *around* the button: browsing, categories, screenshots,
status. Store flavour comes from the frame, not the verb.

If you later want a real install story: a tiny PWA shell that adds each live
demo to the home screen via a manifest per app. Nice v3, not v1.

## 3. Four levels, no more

```
Storefront (featured + search + categories)
   └── Catalogue (the grid)
          └── App page (poster, screenshots, stack, links)
                 └── Live demo  |  Source
```

Anything deeper (case studies, blog, changelog) belongs at v2. The prototype
uses a slide-over sheet for level 3 instead of separate pages: one file, no
routing server, links still shareable via `#/app/movieland`.

## 4. The data model is the whole architecture

Every app is one object in `data/apps.js`:

```js
{
  slug: "movieland",
  name: "Movieland",
  tagline: "Find something good to watch, fast.",
  blurb: "…",
  category: "web",          // web | fullstack | mobile | lab | learn
  tech: ["React", "Vite", "REST API"],
  year: 2024,
  status: "live",           // live | beta | source | archived
  accent: "#e5484d",        // the app's colour, used throughout its card
  motif: "rings",           // generated poster texture
  featured: true,
  highlights: ["…", "…"],
  learned: "…",
  links: { live: "https://…", code: "https://github.com/em-bwire/…" }
}
```

Adding a project = adding twenty lines. No CMS, no build, no database. That is
worth protecting: a portfolio you do not update is a portfolio that is out of
date, and friction is why it goes out of date.

The generated posters (accent gradient + motif + monogram) mean the site looks
finished **today**, before you have a single screenshot. Real screenshots then
slot in on top of the same layout.

## 5. The actual work ahead is not coding

It is, in order of impact:

1. **Screenshots.** 15 apps × 1–2 shots. Take them at 1440px wide, crop to the
   interesting part, save as `assets/img/<slug>.jpg`. This is 80% of the
   perceived quality.
2. **Taglines.** "A movie browser using React" → "Find something good to watch,
   fast." Benefit, not inventory.
3. **Blurbs.** What it does, for whom, in three sentences. No "utilising
   cutting-edge technologies."
4. **`learned` lines.** One sentence each, true ones.
5. **A hero screenshot or GIF** for the three featured apps.

## 6. Design directions

**A. Dark storefront** *(built — see `index.html`)*
Near-black base, one accent colour per app, poster tiles, dense grid. Reads as a
product surface, flatters screenshots, hides weak imagery well.

**B. Light and storefront-literal**
White cards, soft shadows, category rows, bigger covers. Closest to Play Store.
Risk: without real screenshots it looks like an empty template.

**C. OS / launcher**
A dark "desktop" of app icons with a Start-menu search. Playful, memorable, and
the search box becomes the centrepiece. Risk: gimmick; harder to read a catalogue.

**D. Editorial gallery**
Large type, wide margins, few apps, generous white space. Best if you want to be
read as a designer. Worst if the catalogue grows past twenty items.

Current pick: **A**. It survives missing screenshots, scales to 40 apps, and keeps
the focus on the apps rather than on the site.

## 7. Technical choices (and why)

- **Zero dependencies.** One CSS file, one JS file, no framework. Nothing to
  rebuild in three years, nothing to break on a GitHub Pages runner.
- **`.nojekyll`.** GitHub Pages runs Jekyll by default; this opts out so folder
  names starting with `_` never get eaten.
- **Relative paths.** Works at `em-bwire.github.io` *and* at `fremwork.me`
  without a rebuild. `CNAME` stays in place.
- **Hash routing.** `#/app/movieland` is shareable with no server config.
- **Accessibility floor.** Skip link, visible focus rings, real links not
  click-handlers on divs, `aria-modal` on the sheet, Esc to close,
  `prefers-reduced-motion` respected.
- **No external fonts or CDNs.** System font at full speed, nothing to leak.

### Later, if you want it
- ⌘K / Spotlight-style launcher over the catalogue
- A "What's new" changelog feed — the most store-like thing missing today
- Separate `/apps/<slug>` pages with Open Graph images for real sharing
- PWA manifest + offline reading of app pages
- Auto-check the live demo URLs and flip a status pill to `Archived` when one dies

## 8. Naming

"Store" is fine as a metaphor but avoid the trademark (Play Store / App Store).
Options that fit the domain: **fremwork apps**, **The Shelf**, **fremwork /apps**,
**Launcher**. The prototype uses the domain mark plus "everything I built, open
for a look."

---

## Open questions

1. **Art direction** — stay dark, go light/Play-Store-literal, or try the
   OS-launcher idea?
2. **Breadth** — 12–15 curated, or all 50 with an archive section?
3. **What should a click promise** — the live demo (current), or a short case
   study with the demo as a secondary button?
4. **Do you want screenshots wired in now** — a drop-in folder convention plus a
   simple script that resizes them?
