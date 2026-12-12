# Happy Cars Auto Repair website

Static site for Happy Cars Auto Repair, 2622 Old Lebanon Rd, Suite B, Nashville, TN 37214.
It's served by GitHub Pages at https://happycarsnashville.com. Every push to `main` deploys automatically.

## Structure

- `index.html`: home page
- `services.html`: services, hours, contact and map
- `parking.html`: parking pitch (still a template)
- `assets/style.css`: all styles
- `assets/site.js`: mobile menu and the "Open now" badge
- `sitemap.xml` / `robots.txt`: for Google Search Console
- `CNAME`: custom domain for GitHub Pages (don't delete it)

## Before launch (search for `TODO`)

- [ ] Add the shop phone in `assets/site.js` (`const PHONE = ""`). Until then, every phone link and call button stays hidden automatically
- [ ] Confirm the services list on `services.html`
- [ ] Optionally add 3 real Google reviews on `index.html` (there's a commented template under the reviews band)
- [ ] Add parking details (price, vehicle types, security) on `parking.html`
- [ ] Confirm hours. If they change, update the pages AND `HOURS` in `assets/site.js`

## Local preview

    python3 -m http.server 8000
