# paimochongwu.xyz — PAIMO static website

Static marketing site for PAIMO (pet retail supply chain, store software and training).
Plain HTML/CSS/JS — no build step, no framework, no server-side code.

## Pages
- `index.html` — homepage (hero, capabilities, platforms, stats, services, coverage, insights, CTA)
- `platforms.html` — PAIMO Mall / Chestnut OS / PetPro Academy detail
- `services.html` — six store services + written service standards
- `about.html` — company story, principles, growth timeline
- `insights.html` — field notes index
- `contact.html` — contact details + demo form (animation only, nothing is sent)
- `404.html` — not-found page

## Assets
- `assets/css/style.css` — all layout and design tokens (`:root` block at the top)
- `assets/css/fonts.css` — @font-face declarations for the self-hosted fonts
- `assets/fonts/*.woff2` — Bricolage Grotesque (600–800) + Inter (400–700), latin + latin-ext subsets
- `assets/js/main.js` — mobile nav, scroll reveal, stat counters, contact form (fake send animation)
- `assets/img/*.jpg` — 8 AI-generated photos (hero, mall, store-os, academy, delivery, team, cat, dog), 100–200 KB each
- `assets/favicon.svg` — paw mark
- `robots.txt`, `sitemap.xml`

Fonts are self-hosted on purpose: no request ever leaves for fonts.googleapis.com
(which is blocked on many visitor networks), and there is no third-party tracking.

## Local preview
```bash
cd paimochongwu
python -m http.server 8123
# open http://localhost:8123/
```
Add `?nomotion=1` to any URL to disable scroll animations (useful for screenshots).

## Deploy

### Option A — S3 + CloudFront (matches the other owned sites)
```bash
aws s3 sync . s3://<bucket> --delete \
  --exclude "*.md" --exclude "deploy.sh" --exclude ".DS_Store"
aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"
```
- Upload `index.html`, the five other pages, `404.html`, `assets/`, `robots.txt`, `sitemap.xml`.
- Set the CloudFront default root object to `index.html` and a custom error response
  `403/404 → /404.html` (response code 404).
- Cache-Control: `public, max-age=300` for HTML, `public, max-age=31536000, immutable` for `assets/`.

### Option B — any static host (Netlify / Vercel / GitHub Pages / nginx)
Upload the folder as-is. Nothing needs rewriting for subdirectory hosting
apart from the absolute paths in `sitemap.xml` / canonical URLs, which assume the apex domain.

## Before going live
- Point `paimochongwu.xyz` DNS at the host and enable TLS.
- Contact address used everywhere: `contact@paimochongwu.xyz` — create the mailbox first.
- Copyright line in the footer is intentionally `© 2026 petzm.com` as specified by the client.
- Placeholder business figures (200+ brands, 6,000+ SKUs, 48-hour delivery, 10 regions,
  30,000+ stores, 600+ courses) mirror the reference business model — replace with the
  client's real numbers before launch if they differ.
- The contact form is a demo: it plays a sending animation and shows a success message, but sends nothing.
  To collect submissions, point the form at a form endpoint and replace the submit handler in `assets/js/main.js`.
