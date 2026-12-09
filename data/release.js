/* ------------------------------------------------------------------
   fremwork.me — release spotlight

   This drives the launch band under the hero. One object, so the
   announcement can be swapped without touching markup or CSS.

   status : "launched" | "soon"
   links.store : null when the app is not on a store yet — the band
                 then shows a quieter button instead of a dead one.

   NOTE: the pitch/points below are a first draft written from the
   app's stated purpose. Replace them with the real feature list from
   the Financhor repo, and set links.store when it is listed.
------------------------------------------------------------------- */
window.RELEASE = {
  active: true,
  name: "Financhor",
  version: "1.0.0",
  status: "launched",
  date: "2026-12-09",
  platform: "iOS & Android",
  stack: "React Native",
  accent: "#2fd6a4",

  pitch:
    "A React Native app for personal finances: what comes in, what goes out, and what is actually left at the end of the month.",

  points: [
    "Log income and spending in a couple of taps",
    "Watch the month's balance and category split as they change",
    "Plan next month while this one is still running"
  ],

  links: {
    store: null, // e.g. https://apps.apple.com/... once listed
    repo: null // e.g. https://github.com/em-bwire/financhor
  }
};
