/* ------------------------------------------------------------------
   fremwork.me — catalogue
   Only finished, presentable work lives here. Adding an app = adding
   one object below; nothing to build, nothing to install.

   category : web | fullstack | mobile | lab
   status   : live (has a working demo) | shipped (complete, source only)
   preview  : movies | chat | dashboard | gallery | notes | board |
              shop | recipe | qr | links

   The prose in problem / built / decision / learned is written to be
   true of each project — edit it to match your memory of the work.
------------------------------------------------------------------- */
window.CATALOG = {
  updated: "2026-12-09",
  apps: [
    {
      slug: "movieland",
      name: "Movieland",
      tagline: "Find something good to watch, fast.",
      category: "web",
      tech: ["React", "Vite", "TMDB API"],
      year: 2024,
      status: "live",
      accent: "#e5484d",
      preview: "movies",
      featured: true,
      problem:
        "Choosing something to watch is a browsing problem: endless rows of posters and no way to narrow them down. The goal was a page that answers “what should I watch tonight?” in two clicks.",
      built: [
        "A trending feed on the home page, driven by TMDB's discover endpoint",
        "Search that queries as you type, debounced so a keystroke is not a request",
        "A detail view with cast, runtime and rating, so a title can be judged without leaving the app"
      ],
      decision:
        "The API returns posters in three aspect ratios and leaves fields missing on older titles. Rather than patch every component, each title is normalised into one shape at the fetch layer, so no view ever checks for nulls.",
      learned:
        "Designing around someone else's API is mostly about handling everything it does not give you.",
      links: {
        live: "https://movieland-five-xi.vercel.app",
        code: "https://github.com/em-bwire/movieland-react-api-app"
      }
    },
    {
      slug: "ems",
      name: "EMS",
      tagline: "Staff records, roles and attendance in one place.",
      category: "fullstack",
      tech: ["Laravel", "PHP", "MySQL", "Blade"],
      year: 2024,
      status: "live",
      accent: "#30a46c",
      preview: "dashboard",
      featured: true,
      problem:
        "A small organisation tracked its staff in spreadsheets — one file per department, inconsistent permissions, and attendance in a notebook. Admins needed a single place to see people, roles and who was actually in.",
      built: [
        "Authentication with roles: a staff member sees their own record, an admin sees everyone",
        "CRUD for staff, departments and attendance, with server-side validation on every form",
        "Server-rendered Blade views, so it stays usable on a phone and a weak connection"
      ],
      decision:
        "Permissions are enforced in middleware, not in views. Hiding a button is not access control — the route has to refuse the request as well.",
      learned:
        "A business app is twenty percent screens and eighty percent permissions and edge cases.",
      links: {
        live: "https://ems-pi.vercel.app",
        code: "https://github.com/em-bwire/EMS"
      }
    },
    {
      slug: "gemini-clone",
      name: "Gemini Clone",
      tagline: "An AI chat interface, rebuilt from scratch.",
      category: "web",
      tech: ["React", "Gemini API", "CSS"],
      year: 2024,
      status: "live",
      accent: "#4c8dff",
      preview: "chat",
      featured: true,
      problem:
        "Chat interfaces look simple until the answer arrives one token at a time. I rebuilt Gemini's interface to understand the state and streaming problems that sit underneath it.",
      built: [
        "Responses rendered as they stream in, with the view following the bottom while you are at the bottom",
        "Conversation history in a sidebar, restored after a refresh",
        "A composer that sends on Enter, breaks the line on Shift+Enter, and grows as you type"
      ],
      decision:
        "Auto-scroll only when the user is already at the bottom. Scrolling up to read is a signal that they have stopped following the stream — pulling them back down is the rudest thing a chat UI can do.",
      learned: "Streaming is a UI problem before it is an API problem.",
      links: {
        live: "https://gemini-clone-green-xi.vercel.app",
        code: "https://github.com/em-bwire/gemini-clone-app"
      }
    },
    {
      slug: "travel-journal",
      name: "Travel Journal",
      tagline: "A scrapbook of the places I have been.",
      category: "web",
      tech: ["React", "CSS", "Props"],
      year: 2024,
      status: "live",
      accent: "#f5a524",
      preview: "gallery",
      problem:
        "Trip photos end up in camera roll purgatory. This was a small personal app to give each place a photo, a date and a few lines — and to practise building something from data instead of markup.",
      built: [
        "One card component rendered from a data array, so adding a trip means adding an object",
        "Each location pin links out to the place on a map",
        "A layout that keeps the photograph the hero and the text secondary"
      ],
      decision:
        "The journal is data, not markup. Ten trips or a hundred, the component does not change — only the array does.",
      learned: "One well-shaped component plus a data array covers more ground than it looks like it will.",
      links: {
        live: "https://my-travel-journal-app.vercel.app",
        code: "https://github.com/em-bwire/my-travel-journal-app"
      }
    },
    {
      slug: "notes",
      name: "Notes",
      tagline: "Quick, quiet note taking.",
      category: "fullstack",
      tech: ["PHP", "MySQL", "Bootstrap"],
      year: 2025,
      status: "shipped",
      accent: "#a78bfa",
      preview: "notes",
      problem:
        "Every notes app wants an account, a sync service and a subscription. I wanted create, edit, delete and search — on a server I controlled.",
      built: [
        "Full CRUD over a normalised notes table, validated on the server",
        "Prepared statements on every query, and hashed passwords for accounts",
        "Search across titles and bodies without loading the whole table into memory"
      ],
      decision:
        "Validation lives on the server even though the interface validates too. The browser check is a courtesy; the server check is the actual rule.",
      learned: "The boring database habits matter more than the interface ever will.",
      links: { code: "https://github.com/em-bwire/notes-app" }
    },
    {
      slug: "project-management",
      name: "Project Management",
      tagline: "Boards, tasks and deadlines for small teams.",
      category: "fullstack",
      tech: ["Laravel", "React", "MySQL", "REST API"],
      year: 2025,
      status: "shipped",
      accent: "#22b8cf",
      preview: "board",
      problem:
        "Small teams do not need issue tracking with a configuration manual. They need a board, owners and due dates — something a team can start using the same afternoon.",
      built: [
        "A Laravel JSON API consumed by a separate React client, in one repository",
        "Tasks that move from backlog to in progress to done, with owners and due dates",
        "API resources, so the shape the client receives is defined in exactly one place"
      ],
      decision:
        "The API contract was written down before either side was built. Two codebases drift the moment the shape of a response is implicit.",
      learned: "Keeping a client and an API in agreement is a design problem, not a testing problem.",
      links: { code: "https://github.com/em-bwire/project-management-laravel-react-app" }
    },
    {
      slug: "pet-shop",
      name: "Pet Shop",
      tagline: "A storefront for a small pet business.",
      category: "fullstack",
      tech: ["Laravel", "Blade", "MySQL"],
      year: 2026,
      status: "shipped",
      accent: "#f472b6",
      preview: "shop",
      problem:
        "A small pet business was selling through direct messages: no catalogue, no stock count, and orders written down by hand at the end of the day.",
      built: [
        "A product catalogue with categories and stock, managed from a plain admin",
        "A cart that persists across pages, and a checkout that records a real order",
        "Eloquent relationships for orders and line items, so history stays readable a year later"
      ],
      decision:
        "Order lines store the price at the time of purchase, not a pointer to today's price. A shop's history has to survive its own price changes.",
      learned: "An order is where a shop stops being a list of products.",
      links: { code: "https://github.com/em-bwire/pet-shop-laravel" }
    },
    {
      slug: "recipe-page",
      name: "Recipe Page",
      tagline: "A recipe page built to a spec, exactly.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#fb923c",
      preview: "recipe",
      problem:
        "A Frontend Mentor challenge: match a supplied design at two breakpoints, with no framework and no design system to lean on.",
      built: [
        "Semantic markup — an article, sections, and an ordered list for the method",
        "Fluid type and spacing that hold the layout together between breakpoints",
        "A nutrition table that reads correctly to a screen reader"
      ],
      decision:
        "Every spacing value came from the design rather than a generated scale. Keeping to a small set of tokens is what made the two breakpoints agree with each other.",
      learned: "Matching someone else's spec is faster practice than starting from a blank page.",
      links: {
        live: "https://recipe-page-livid-two.vercel.app",
        code: "https://github.com/em-bwire/recipe-page"
      }
    },
    {
      slug: "qr-component",
      name: "QR Component",
      tagline: "Small, responsive, pixel-exact.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#34d399",
      preview: "qr",
      problem:
        "The smallest challenge in the set: one card, one image, a heading and a paragraph. The point was precision, not features.",
      built: [
        "Mobile-first CSS with a single breakpoint",
        "Contrast and alt text checked rather than assumed",
        "The whole component in under a hundred lines"
      ],
      decision:
        "No framework, no utility classes, no build step — because with a card this small, anything extra would be hiding the layout rather than helping it.",
      learned: "Constraints make small work sharp.",
      links: {
        live: "https://responsive-qr-code-component-one.vercel.app",
        code: "https://github.com/em-bwire/responsive-qr-code-component"
      }
    },
    {
      slug: "social-links",
      name: "Social Links",
      tagline: "A profile card with somewhere to go.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#c084fc",
      preview: "links",
      problem:
        "A link-in-bio page that has to feel like a set of buttons rather than a list of text — and stay centred at any width without magic numbers.",
      built: [
        "Hover and keyboard focus states on every link",
        "A centred layout built from flexbox, not fixed margins",
        "One accent colour, used only where it means something"
      ],
      decision:
        "The focus ring was designed at the same time as the hover state. Keyboard users get the same feedback as mouse users, instead of the browser default.",
      learned: "Interaction states are the difference between a picture and a page.",
      links: {
        live: "https://social-links-profile-main-silk-alpha.vercel.app",
        code: "https://github.com/em-bwire/social-links-profile-main"
      }
    }
  ]
};
