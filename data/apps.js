/* ------------------------------------------------------------------
   fremwork.me — app catalogue
   Adding an app = adding one object below. Nothing to build, nothing
   to install. Reload the page and it is live.

   category : web | fullstack | mobile | lab | learn
   status   : live | beta | source | archived
   motif    : grid | rings | blobs | stripes | dots
------------------------------------------------------------------- */
window.CATALOG = {
  updated: "2026-12-09",
  apps: [
    {
      slug: "movieland",
      name: "Movieland",
      tagline: "Find something good to watch, fast.",
      blurb:
        "A movie browser built on the TMDB API. Trending titles on the front page, search that updates as you type, and a detail view with cast, rating and runtime so you can stop scrolling and start watching.",
      category: "web",
      tech: ["React", "Vite", "REST API"],
      year: 2024,
      status: "live",
      accent: "#e5484d",
      motif: "rings",
      featured: true,
      highlights: [
        "Debounced search against TMDB with loading and empty states",
        "Responsive poster grid that holds up from phone to desktop",
        "API keys kept out of the bundle via environment variables"
      ],
      learned:
        "How to design around someone else's API — including its rate limits, its missing fields and its inconsistent image sizes.",
      links: {
        live: "https://movieland-five-xi.vercel.app",
        code: "https://github.com/em-bwire/movieland-react-api-app"
      }
    },
    {
      slug: "ems",
      name: "EMS",
      tagline: "Staff records, roles and attendance in one place.",
      blurb:
        "An employee management system for a small organisation: profiles, departments, roles and attendance, with authentication and role-based access so staff and admins see different things.",
      category: "fullstack",
      tech: ["Laravel", "PHP", "MySQL", "Blade"],
      year: 2024,
      status: "live",
      accent: "#30a46c",
      motif: "grid",
      featured: true,
      highlights: [
        "Role-based access control across every route",
        "CRUD for staff, departments and attendance records",
        "Server-rendered Blade views with form validation"
      ],
      learned:
        "That most of a business app is permissions and edge cases — the CRUD screens are the easy part.",
      links: {
        live: "https://ems-pi.vercel.app",
        code: "https://github.com/em-bwire/EMS"
      }
    },
    {
      slug: "gemini-clone",
      name: "Gemini Clone",
      tagline: "An AI chat interface, rebuilt from scratch.",
      blurb:
        "A working clone of the Gemini chat experience: streaming-style responses, conversation history in the sidebar, and a prompt box that handles keyboard shortcuts the way you expect.",
      category: "web",
      tech: ["React", "Gemini API", "CSS"],
      year: 2024,
      status: "live",
      accent: "#4c8dff",
      motif: "blobs",
      featured: true,
      highlights: [
        "Conversation state managed without a heavy library",
        "Streaming text output and auto-scroll behaviour",
        "Prompt history that survives a refresh"
      ],
      learned:
        "Streaming changes the whole UI problem: the interface has to look alive while it is still receiving answers.",
      links: {
        live: "https://gemini-clone-green-xi.vercel.app",
        code: "https://github.com/em-bwire/gemini-clone-app"
      }
    },
    {
      slug: "travel-journal",
      name: "Travel Journal",
      tagline: "A scrapbook of the places I have been.",
      blurb:
        "A small React app that renders a personal travel journal: entries with a photo, a location, a date and a few lines about the trip.",
      category: "web",
      tech: ["React", "Props", "CSS"],
      year: 2024,
      status: "live",
      accent: "#f5a524",
      motif: "stripes",
      highlights: [
        "Data-driven UI — one component, many entries",
        "Map pin links straight to the location",
        "Reusable card component with clean props"
      ],
      learned: "How far a single well-shaped component and a data array can take you.",
      links: {
        live: "https://my-travel-journal-app.vercel.app",
        code: "https://github.com/em-bwire/my-travel-journal-app"
      }
    },
    {
      slug: "notes-app",
      name: "Notes",
      tagline: "Quick, quiet note taking.",
      blurb:
        "A notes application with create, edit, delete and search. Built server-side with PHP and a MySQL database, with prepared statements throughout.",
      category: "fullstack",
      tech: ["PHP", "MySQL", "Bootstrap"],
      year: 2025,
      status: "source",
      accent: "#a78bfa",
      motif: "dots",
      highlights: [
        "Full CRUD with server-side validation",
        "Prepared statements on every query",
        "Session-based auth for private notes"
      ],
      learned: "Why the boring database habits matter more than the interface.",
      links: { code: "https://github.com/em-bwire/notes-app" }
    },
    {
      slug: "project-management",
      name: "Project Management",
      tagline: "Boards, tasks and deadlines for small teams.",
      blurb:
        "A Laravel + React application for tracking projects and the tasks inside them, with a JSON API on one side and a single-page client on the other.",
      category: "fullstack",
      tech: ["Laravel", "React", "MySQL", "REST API"],
      year: 2025,
      status: "source",
      accent: "#22b8cf",
      motif: "grid",
      highlights: [
        "Laravel API resources consumed by a React client",
        "Task status flow from backlog to done",
        "Two codebases in one repo with a shared contract"
      ],
      learned:
        "Keeping the API and the client in agreement is a design problem, not a testing problem.",
      links: { code: "https://github.com/em-bwire/project-management-laravel-react-app" }
    },
    {
      slug: "pet-shop",
      name: "Pet Shop",
      tagline: "A storefront for a small pet business.",
      blurb:
        "A catalogue and ordering flow for a pet shop: products, categories, a cart and an order record, built with Laravel and Blade templates.",
      category: "fullstack",
      tech: ["Laravel", "Blade", "MySQL"],
      year: 2026,
      status: "source",
      accent: "#f472b6",
      motif: "blobs",
      highlights: [
        "Product catalogue with category filtering",
        "Cart and checkout stored against a user",
        "Eloquent relationships for orders and line items"
      ],
      learned: "Modelling an order is where a shop stops being a list of products.",
      links: { code: "https://github.com/em-bwire/pet-shop-laravel" }
    },
    {
      slug: "saas-django",
      name: "SaaS Starter",
      tagline: "A multi-tenant skeleton in Django.",
      blurb:
        "A starting point for a subscription product: accounts, organisation-scoped data, and the settings screens you always end up building anyway.",
      category: "fullstack",
      tech: ["Django", "Python", "PostgreSQL"],
      year: 2025,
      status: "source",
      accent: "#2dd4bf",
      motif: "rings",
      highlights: [
        "Custom user model from day one",
        "Data scoped per organisation",
        "Django admin used as an internal tool"
      ],
      learned: "Getting the user model wrong at the start is expensive later — so start there.",
      links: { code: "https://github.com/em-bwire/saas-fullstack-django" }
    },
    {
      slug: "quiz-game",
      name: "Quiz Game",
      tagline: "A terminal quiz that keeps score.",
      blurb:
        "A Python quiz game: question bank, shuffled answers, score tracking and a summary at the end. Runs in the terminal, no dependencies.",
      category: "lab",
      tech: ["Python", "CLI"],
      year: 2025,
      status: "source",
      accent: "#fbbf24",
      motif: "dots",
      highlights: [
        "Question bank separated from game logic",
        "Input validation that never crashes",
        "Clean end-of-round score report"
      ],
      learned: "Small programs still deserve structure — it is what makes them readable.",
      links: { code: "https://github.com/em-bwire/python_projects" }
    },
    {
      slug: "find-app",
      name: "Find",
      tagline: "A location app for React Native.",
      blurb:
        "A mobile app experiment: map view, nearby search and a place detail sheet. Built with React Native to find out how much of the web muscle transfers to mobile.",
      category: "mobile",
      tech: ["React Native", "Expo", "Maps API"],
      year: 2024,
      status: "source",
      accent: "#60a5fa",
      motif: "grid",
      highlights: [
        "Map and list views of the same data",
        "Native bottom sheet for place details",
        "Shared API layer between mobile and web ideas"
      ],
      learned: "Layout is easy to port; gestures, permissions and back buttons are not.",
      links: { code: "https://github.com/em-bwire/find-app-react-native" }
    },
    {
      slug: "modern-bank",
      name: "Modern Bank",
      tagline: "A dashboard concept for a digital bank.",
      blurb:
        "A UI study: balances, transaction feed, cards and charts, built to practise dense dashboard layout without a design system to lean on.",
      category: "lab",
      tech: ["React", "CSS", "Charts"],
      year: 2024,
      status: "source",
      accent: "#818cf8",
      motif: "stripes",
      highlights: [
        "Information-dense layout that stays readable",
        "Card carousel and transaction table",
        "Custom chart styling without a UI kit"
      ],
      learned: "Dashboards are an exercise in hierarchy: what deserves the largest numbers.",
      links: { code: "https://github.com/em-bwire/modern-bank-ui-app" }
    },
    {
      slug: "recipe-page",
      name: "Recipe Page",
      tagline: "A Frontend Mentor challenge, done properly.",
      blurb:
        "A single recipe page built to match a design spec exactly: typography, spacing and the mobile breakpoint, with semantic markup underneath.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#fb923c",
      motif: "blobs",
      highlights: [
        "Semantic, accessible markup",
        "Precise spacing at both breakpoints",
        "No framework — just layout fundamentals"
      ],
      learned: "Matching a spec is a faster way to improve than starting from a blank page.",
      links: {
        live: "https://recipe-page-livid-two.vercel.app",
        code: "https://github.com/em-bwire/recipe-page"
      }
    },
    {
      slug: "qr-component",
      name: "QR Component",
      tagline: "Small, responsive, pixel-exact.",
      blurb:
        "A Frontend Mentor QR code component: one card, one image, a headline and a paragraph — and a lesson in how much a card depends on its spacing.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#34d399",
      motif: "grid",
      highlights: [
        "Mobile-first, fluid type",
        "Accessible alt text and contrast",
        "Under 100 lines of CSS"
      ],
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
      blurb: "A link-in-bio profile card with hover and focus states that actually feel like buttons.",
      category: "lab",
      tech: ["HTML", "CSS"],
      year: 2024,
      status: "live",
      accent: "#c084fc",
      motif: "dots",
      highlights: [
        "Keyboard-visible focus states",
        "Hover feedback on every link",
        "Centred layout without magic numbers"
      ],
      learned: "Interaction states are the difference between a picture and a page.",
      links: {
        live: "https://social-links-profile-main-silk-alpha.vercel.app",
        code: "https://github.com/em-bwire/social-links-profile-main"
      }
    },
    {
      slug: "react-course",
      name: "React Course",
      tagline: "React, learned by building.",
      blurb:
        "A course repository: components, state, hooks, routing and the projects built along the way. Useful as a reference when I need to explain a pattern to someone else.",
      category: "learn",
      tech: ["React", "JavaScript"],
      year: 2024,
      status: "source",
      accent: "#61dafb",
      motif: "rings",
      highlights: [
        "Notes and example code side by side",
        "Projects that grow in difficulty",
        "Hooks explained with before/after examples"
      ],
      learned: "Teaching a thing is the fastest way to find the holes in your own understanding.",
      links: { code: "https://github.com/em-bwire/react-course-2024" }
    }
  ]
};
