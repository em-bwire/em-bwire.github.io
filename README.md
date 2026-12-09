# fremwork.me

The storefront for apps built by [Emmanuel Bwire](https://github.com/em-bwire).
Static site, hosted on GitHub Pages, served at **https://fremwork.me**.

No build step. No dependencies. Open `index.html` and it runs.

```
index.html          markup: hero, featured rail, catalogue, about, detail sheet
assets/css/style.css  all styling (dark base, per-app accent colours)
assets/js/app.js      renders the catalogue, search, filters, hash routing
data/apps.js          THE CATALOGUE — one object per app
assets/img/           screenshots (assets/img/<slug>.jpg)
docs/PROPOSAL.md      the thinking behind the design
```

## Add or edit an app

Open `data/apps.js` and add an object:

```js
{
  slug: "my-app",                       // also the deep link: #/app/my-app
  name: "My App",
  tagline: "One line of benefit, not a stack list.",
  blurb: "Three sentences: what it does, for whom, what is interesting about it.",
  category: "web",                      // web | fullstack | mobile | lab | learn
  tech: ["React", "Supabase"],
  year: 2026,
  status: "live",                       // live | beta | source | archived
  accent: "#58e0a8",                    // the app's colour
  motif: "rings",                       // grid | rings | blobs | stripes | dots
  featured: false,                      // three max
  highlights: ["…", "…", "…"],
  learned: "One honest sentence about what it taught you.",
  links: { live: "https://…", code: "https://github.com/em-bwire/…" }
}
```

Reload. Done.

## Screenshots

Save `assets/img/<slug>.jpg` (1440px wide, cropped to the interesting part).
Until then the app gets a generated poster, so nothing looks broken.

## Local preview

```sh
python3 -m http.server 3000
# open http://localhost:3000
```

Opening `index.html` directly from disk also works, because the catalogue is a
`<script>` and not a `fetch()`.
