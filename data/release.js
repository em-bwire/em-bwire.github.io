/* ------------------------------------------------------------------
   fremwork.me — release spotlight

   Drives the band under the hero. One object per announcement.

   status : "launched" | "building" | "soon"
            "building" is the honest state for FinAnchor: the v1.0
            feature set is implemented and locally tested, but device,
            provider and store evidence is still open, so nothing is
            announced as shipped.

   gates  : done | pending | blocked — what is actually ready.
   screenshots : drop  assets/img/financhor-home.jpg  etc. in and the
            strip appears. Empty until the PNGs are available.
------------------------------------------------------------------- */
window.RELEASE = {
  active: true,

  name: "FinAnchor",
  version: "1.0",
  status: "building",
  stage: "In development",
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
    "Feature-complete against v1.0 and covered by a local test gate. Device, provider and store evidence is still open, so there is no public release and no store listing yet.",

  screenshots: [],

  links: {
    store: null,
    repo: "https://github.com/em-bwire/financhor"
  }
};
