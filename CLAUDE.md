# Happy Cars Auto Repair website

## The business

- **Happy Cars Auto Repair**, 2622 Old Lebanon Rd, Suite B, Nashville, TN 37214 (Donelson)
- Pitch: honest diagnostics, fair prices, no upselling
- Hours (Nashville time): Mon–Fri 8:30am–6pm, Sat 8:30am–5pm, Sun closed. Not yet confirmed with the shop.
- Also offers vehicle parking at the shop (details not yet known)
- Domain registered at Porkbun; DNS points to GitHub Pages

## How the site works

- Plain static HTML/CSS/JS, no build step. Pages: `index.html`, `services.html`, `parking.html`, `404.html`
- All styles in `assets/style.css`; all behaviour in `assets/site.js`
- Settings at the top of `assets/site.js` (the `EDIT ME` block):
  - `PHONE`: shop phone. While it is `""`, every element marked `data-phone` stays hidden, and the
    directions button becomes the primary button. Elements marked `data-phone-text` show the number.
  - `REVIEWS`: Google reviews for the home-page carousel, `{ name, text, source }`. The carousel stays
    hidden while the list is empty. Use the reviewer's **exact** wording from Google, and only with the shop's OK.
    Never invent or paraphrase reviews.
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

- [ ] Shop phone number → `PHONE` in `assets/site.js`
- [ ] Confirm the services list on `services.html` with the shop
- [ ] Add real Google reviews → `REVIEWS` in `assets/site.js` (candidate reviewers are listed in comments there)
- [ ] Parking details (price, vehicle types, security, how to reserve) on `parking.html`
- [ ] Confirm hours
- [ ] Enforce HTTPS on GitHub Pages
- [ ] Keep the Google Business Profile in step with the site (hours, phone, website link)
