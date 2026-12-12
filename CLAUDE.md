# Happy Cars Auto Repair website

## The business

- **Happy Cars Auto Repair**, 2622 Old Lebanon Pike, Suite B, Nashville, TN 37214 (Donelson)
- Tone: calm and understated. Don't call the shop "honest" or "trustworthy" in our own words; let the customer reviews say it.
  Don't promise same-day repairs or specific turnaround times.
- Phone: (615) 400-6967
- Family-owned; owner Romel Del Rio, 20 years of experience. Cash and card accepted. Across the street from Party Fowl.
- Facebook: https://www.facebook.com/HappyCarsRomel/ (linked in the footer and in `sameAs`)
- Hours (Nashville time): Mon–Fri 8:30am–6pm, Sat 8:30am–5pm, Sun closed (from the Google listing)
- Services (from public listings): diagnostics, brakes, oil changes/maintenance/tune-ups/tire rotations, engine (timing belts),
  transmission, pre-purchase inspections, general mechanical repair
- Parking: **coming soon, not operating.** The nav shows "Airport Parking · Coming soon" as plain text, not a link.
  `parking.html` is a noindex "coming soon" page kept only for old links; it's not in the sitemap.
- Domain registered at Porkbun; DNS points to GitHub Pages

## How the site works

- Plain static HTML/CSS/JS, no build step. Pages: `index.html`, `services.html`, `parking.html`, `404.html`
- All styles in `assets/style.css`; all behaviour in `assets/site.js`. Pages load them as `style.css?v=N` / `site.js?v=N`:
  bump `N` in every HTML file whenever either file changes, so browsers don't mix old styles with new pages.
- The phone number is written directly into each page (header, hero, visit section, footer, mobile call bar).
  If it changes, search and replace `400-6967` and `+16154006967` across all HTML files.
- The header, footer, hours table and closing call band are repeated in every page; keep them in sync when editing.
- Design (owner-approved): clean white layout, logo yellow + ink, Inter font, hero with the logo. Services are a list
  with yellow icon circles and dividers, no boxes. Reviews carousel sits on white. The owners didn't like the
  illustrated hero or dark bands; don't bring them back without asking.
- The "Your neighborhood mechanic" section shows the owners' family photo (`assets/family.jpg`, `family-800.jpg`,
  metadata stripped) with a yellow offset block behind it. It replaced four stat boxes that repeated the text.
- Settings at the top of `assets/site.js` (the `EDIT ME` block):
  - `REVIEWS`: the home-page carousel, `{ name?, source, date, text }`, shown in list order. Use the reviewer's **exact**
    wording; "…" marks left-out parts. Never invent or paraphrase reviews. Current set: 5 Google reviews (read via
    Birdeye, which mirrors the Google listing), 1 Yelp review (Michelle N.), 3 recent unnamed reviews from Loc8NearMe.
  - `HOURS`: drives the "Open now" badge and highlights today's row. If hours change, update both
    `HOURS` and the hours tables in the HTML pages.
- `CNAME` holds `happycarsnashville.com` for GitHub Pages. Never delete it.
- `sitemap.xml` and `robots.txt` are for Google Search Console. Add any new page to `sitemap.xml`.
- Local preview: `python3 -m http.server 8000`

## Deploying

- GitHub Pages serves `main` of `cristydelriof/happycars-site`. Every push to `main` deploys within a minute or two.
- **Rule: after every change, commit and push straight to `main`.** No branches or pull requests needed.
- The old auto-push LaunchAgent (`com.happycars.autopush`) is retired. Don't reinstall it.
- HTTPS: "Enforce HTTPS" in the repo's Pages settings is to be turned on once GitHub's certificate is ready.

## Open TODOs (search the code for `TODO`)

- [ ] Have the shop double-check the services list on `services.html`
- [ ] When parking launches: build out `parking.html`, link it in the nav, add it back to `sitemap.xml`
- [ ] Enforce HTTPS on GitHub Pages
- [ ] Keep the Google Business Profile in step with the site (hours, phone, website link)

## SEO (Google)

- Target searches: "auto repair Donelson", "mechanic Donelson Nashville", "car repair Nashville 37214" and similar.
- Home title leads with the brand ("Happy Cars Auto Repair | Auto Repair in Donelson, Nashville TN") so brand searches find it;
  other titles lead with "Auto Repair (Services) in Donelson, Nashville TN". index.html also has `WebSite` JSON-LD (site name). Keep "Donelson" and "Nashville" in titles, H1s and descriptions.
- Structured data (JSON-LD `AutoRepair`) is in the head of index.html and services.html: keep both copies identical, and keep
  name, address, phone and hours exactly matching the Google Business Profile. services.html also has `FAQPage` data that must
  match the visible FAQ.
- No self-written review/rating markup (Google ignores or penalizes self-serving review stars).
- Bump `<lastmod>` in sitemap.xml when page content changes.

