/* ------------------------------------------------------------------
   fremwork.me — release spotlight

   Drives the band under the hero. One object per announcement.

   status : "launched" | "beta" | "building" | "soon"
            "beta" announces a preview build: the v1.0 feature set is
            implemented and locally tested, but device, provider and
            store evidence is still open, so it is explicitly not a
            shipped release and there is no store listing.

   gates  : done | pending | blocked — what is actually ready.
   screenshots : drop  assets/img/financhor-home.jpg  etc. in and the
            strip appears. Empty until the PNGs are available.
------------------------------------------------------------------- */
window.RELEASE = {
  active: true,

  name: "FinAnchor",
  version: "1.0",
  channel: "beta",
  status: "beta",
  badge: "Beta preview",
  updated: "2026-12-09",

  platform: "Android-first · Expo",
  stack: "React Native · Expo Router · SQLite · Supabase",
  accent: "#2fd6a4", // placeholder brand tint until the icon's colours are confirmed

  pitch:
    "Your money, anchored. An offline-first finance app for Kenya: M-Pesa and bank SMS become a reviewed ledger, and a month's income becomes a zero-based budget a household can actually keep.",

  points: [
    "Record an expense in under ten seconds, with no connection at all",
    "M-Pesa and bank SMS parsed on device, and reviewed before anything reaches the ledger",
    "Every shilling of the month allocated to envelopes, with rollover and soft-limit warnings",
    "Household contributions, Google Drive backup, app lock and app-wide amount masking"
  ],

  gates: [
    { label: "Offline ledger & budget", state: "done" },
    { label: "SMS capture (Android)", state: "pending" },
    { label: "Cloud backup & auth", state: "pending" },
    { label: "Store release", state: "blocked" }
  ],

  note:
    "The beta build is feature-complete against v1.0 and covered by a local test gate. Device, provider and store evidence is still open, so this is a preview of the beta — not a released app, and not on a store.",

  screenshots: [],

  links: {
    store: null,
    repo: "https://github.com/em-bwire/financhor"
  }
};
