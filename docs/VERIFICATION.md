# Google OAuth verification — what was wrong and how to clear it

The last attempt returned two issues. Neither was about the app; both were about the
website the consent screen points at.

| Issue | Real cause | Fix |
|---|---|---|
| *"The website of your home page URL `https://fremwork.me/` is not registered to you"* | The domain is not verified in **Google Search Console** by the account that owns the Cloud project. The search console check is done against the *home page* host, so pointing the consent screen at the app page does not fix it by itself — the domain has to be proven. | Verify `fremwork.me` (below), then wait 24 h. |
| *"Your privacy policy page at `https://fremwork.me/` does not have sufficient content"* | There was no privacy policy at all — the consent screen pointed at the portfolio root; the crawler found a list of apps. | A real policy now exists at **`/privacy/`**. Point the consent screen at it. |

## What is published now

| Page | URL | Purpose |
|---|---|---|
| App home page | `https://fremwork.me/financhor/` | The page Google wants as **Application home page** — describes FinAnchor only |
| Privacy policy | `https://fremwork.me/privacy/` | 16 sections, includes the Google Limited Use disclosure |
| Terms of service | `https://fremwork.me/terms/` | Optional for Google, expected for a store listing |
| Portfolio | `https://fremwork.me/` | Unchanged, now links to all three in the footer |

Also added: `robots.txt` and `sitemap.xml`, so the crawler can find all four pages.

## Step 1 — prove you own the domain

### What the DNS actually shows (checked 9 Dec 2026)

| Record | Value | Verdict |
|---|---|---|
| `fremwork.me` A | 185.199.108–111.153 | ✓ GitHub Pages |
| `fremwork.me` NS | `dns1/dns2.registrar-servers.com` | Namecheap DNS — edit records there, not at GitHub |
| `fremwork.me` TXT | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | **No `google-site-verification` record** — this is the whole failure |
| `fremwork.me` MX | `eforward1–5.registrar-servers.com` | ✓ Namecheap Email Forwarding already active, so `privacy@fremwork.me` takes minutes to create |
| GitHub Pages | cname `fremwork.me`, https enforced, cert approved (exp 2027-03-09) | ✓ nothing wrong on the hosting side |

So the site is correctly served on the domain; the only missing piece is proof of
ownership. Run `./tools/check-domain.sh` at any time to re-check all of the above,
including whether a new TXT record has propagated.

Do this **with the same Google account that owns the Cloud project**. Two methods;
the first is the most durable.

### Option A — DNS (recommended, covers every URL on the domain)

1. Go to <https://search.google.com/search-console> → **Add property** → choose **Domain**.
2. Enter `fremwork.me` (the apex — a `www` property will not satisfy Google here).
3. Google gives you a TXT record like `google-site-verification=abc123…`.
4. At Namecheap: **Domain List → Manage → Advanced DNS → Add New Record** →
   Type **TXT Record**, Host **`@`**, Value `google-site-verification=…`, TTL **Automatic**.
   `fremwork.me` resolves through `registrar-servers.com`, so Namecheap is where this goes.
5. **Add a new record — do not edit the SPF record.** Multiple TXT records coexist on the
   apex; overwriting the SPF one breaks your email forwarding.
6. Back in Search Console press **Verify**. Usually a few minutes; propagation is quick on
   Namecheap's anycast DNS. `./tools/check-domain.sh` will show the record the moment it lands.

### Option B — HTML file or meta tag (works because GitHub Pages serves the root)

1. In Search Console choose **URL prefix** → `https://fremwork.me/`.
2. Pick **HTML file**: download `googleXXXXXXX.html` and put it at the **repository root**
   (next to `index.html`) — GitHub Pages will serve it at `https://fremwork.me/googleXXXXXXX.html`.
   Commit and push it; I can do that for you if you drop the file in the repo.
3. Or pick **HTML tag**: it gives you a `<meta name="google-site-verification" content="…">`.
   Paste that token here and I will add it to `index.html` (there is a commented placeholder
   waiting in the `<head>`).

Verify, then **wait 24 hours** before retrying the OAuth verification — Google's systems
cache the ownership state. This is stated in the rejection email and it is not optional:
retrying before then gives the same error even with a perfect record.

Two traps worth avoiding:

- **Same Google account.** The Search Console property must belong to an account that is an
  **Owner** of the Cloud project. A colleague's verification, or a second personal account,
  will not count.
- **Apex, not www.** Google checks the *authorized domain* (`fremwork.me`). A URL-prefix
  property for `https://www.fremwork.me/` alone will not satisfy it.

## Step 2 — fix the consent screen fields

Google Cloud Console → **APIs & Services → OAuth consent screen → Edit app**:

| Field | Value |
|---|---|
| App name | `FinAnchor` |
| User support email | your address |
| App logo | 120×120 PNG (optional, required above certain scope counts) |
| **Application home page** | `https://fremwork.me/financhor/` |
| **Application privacy policy link** | `https://fremwork.me/privacy/` |
| Application terms of service link | `https://fremwork.me/terms/` |
| **Authorized domains** | `fremwork.me` |
| Developer contact email | your address |

The app name on the consent screen must appear on the home page — it does, in the `<h1>`
and the title.

## Step 3 — scopes

Google classifies scopes into three tiers, and the tier decides how heavy verification is:

- **Non-sensitive** (`openid`, `email`, `profile`) — no review.
- **Sensitive** — review, but no third-party assessment. `.../auth/drive.file` is here.
- **Restricted** — review **plus** a paid CASA security assessment. Full `.../auth/drive` is here.

FinAnchor only needs to write its own backup file, so **request `drive.file`, not `drive`**.
That keeps you out of the CASA assessment entirely. The privacy policy already describes
this scope as "app-created files only".

## What a reviewer looks for in the privacy policy

Mapping, so you can defend it if asked:

| Reviewer expectation | Where it is |
|---|---|
| Who the developer is, how to contact them | "Who we are", "Contact" |
| What is collected and why | "What stays on your device", "Google user data" |
| Exactly how Google user data is used | "Google user data" table |
| Limited Use disclosure, verbatim | callout under "Google user data" |
| Whether data is sold, used for ads or model training | "The short version", "Google user data" |
| Third parties named | Supabase, Google, Sentry (optional) |
| Retention periods | "How long we keep data" |
| How a user deletes their data | "Deleting your data" — step by step |
| Children's data | "Children" |
| Policy is public, no login, on the same domain as the home page | Yes |

## Two things to confirm before retrying

1. **`privacy@fremwork.me` must actually receive mail.** It is the address in both the
   policy and the terms. Set up forwarding at your registrar (usually free), or tell me
   your real address and I will swap it in both pages.
2. **The policy must match the build you submit.** It currently describes the beta exactly
   as the README does — offline ledger, reviewed SMS capture, optional Drive backup,
   optional telemetry off by default. If a build changes any of that, update the page the
   same week.

## After approval

Google Play has its own, separate declarations — do not confuse them with this review:

- **SMS permissions** (`READ_SMS`) need a Play Console declaration and a policy exception,
  because Google restricts SMS access to default handlers. FinAnchor's case is a
  non-default SMS financial-notification parser; be ready to justify it or ship without
  SMS capture and rely on manual entry.
- **Data safety form** must match `/privacy/` field by field.
- **Privacy policy URL** in the Play listing → `https://fremwork.me/privacy/`.
