# fremwork.me

A storefront for the finished work of [Emmanuel Bwire](https://github.com/em-bwire).
Static site, GitHub Pages, served at **https://fremwork.me**.

No build step. No dependencies. Open `index.html` and it runs.

```
index.html             markup: hero, featured rail, the shelf, about, case-study sheet
assets/css/style.css   all styling, including the drawn UI previews
assets/js/app.js       catalogue rendering, search, filters, hash routing, case studies
data/apps.js           THE CATALOGUE — one object per app
assets/img/            real screenshots, <slug>.jpg (optional, they win over previews)
tools/captures/        raw screenshots to be processed
tools/screenshots.sh   resizes captures into assets/img/
docs/PROPOSAL.md       the design reasoning and what is left to do
```

## Adding an app

Only finished work goes on the shelf. Open `data/apps.js` and add an object:

```js
{
  slug: "my-app",                     // also its link: #/app/my-app
  name: "My App",
  tagline: "One line of benefit, not a stack list.",
  category: "web",                    // web | fullstack | mobile | lab
  tech: ["React", "Supabase"],
  year: 2026,
  status: "live",                     // live (demo exists) | shipped (source only)
  accent: "#58e0a8",                  // the app's colour
  preview: "movies",                  // which drawn preview to show (see below)
  featured: false,                    // three max
  problem: "The problem it solves, in two sentences.",
  built: ["What you actually built.", "Three lines is right."],
  decision: "One technical decision worth explaining.",
  learned: "One honest sentence about what it taught you.",
  links: { live: "https://…", code: "https://github.com/em-bwire/…" }
}
```

Reload. Done.

**`preview`** picks the drawn interface shown on the card and in the case study
hero: `movies`, `chat`, `dashboard`, `gallery`, `notes`, `board`, `shop`,
`recipe`, `qr`, `links`. To add a new one, add a function to `MOCKS` in
`assets/js/app.js` and a block of CSS to match — everything inside a preview is
sized in `em`, so it scales from card to hero automatically.

## Screenshots

```sh
# 1. drop captures here, named after the slug
cp ~/Desktop/movieland.png tools/captures/movieland.png

# 2. resize + compress into assets/img/
./tools/screenshots.sh

# 3. commit assets/img/movieland.jpg
```

Needs ImageMagick. Output is 1440px wide, JPEG quality 82, metadata stripped.
Any app without a capture keeps its drawn preview, so the site never looks
broken — the `<img>` 404s and removes itself.

## Local preview

```sh
python3 -m http.server 3000
# http://localhost:3000
```

Opening `index.html` straight from disk also works, because the catalogue is a
`<script>` and not a `fetch()`.
