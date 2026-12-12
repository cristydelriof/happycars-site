# Happy Cars Auto Repair website

Static site for Happy Cars Auto Repair, 2622 Old Lebanon Pike, Suite B, Nashville, TN 37214.
It's served by GitHub Pages at https://happycarsnashville.com. Every push to `main` deploys automatically.

## Structure

- `index.html`: home (hero, review carousel, about, services preview, hours & map)
- `services.html`: full services list, hours and map
- `parking.html`: "coming soon" page (not linked, noindex)
- `assets/style.css`: all styles
- `assets/site.js`: reviews carousel, "Open now" badge, mobile menu
- `sitemap.xml` / `robots.txt`: for Google Search Console
- `CNAME`: custom domain for GitHub Pages (don't delete it)

See `CLAUDE.md` for business details and editing notes.

## Local preview

    python3 -m http.server 8000
