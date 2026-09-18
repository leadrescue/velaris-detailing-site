# Velaris Auto & Boat Spa

Static site for Velaris Auto & Boat Spa — mobile boat, jet ski, and car
detailing in Central Florida.

Plain HTML, CSS, and JavaScript. No build step and no framework.

## Preview locally

Open `index.html` in a browser, or serve the folder so form and image
paths behave like production:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Quote form (Formspree)

The quote form posts to Formspree (`https://formspree.io/f/mvkojbnr`).
Leads are emailed through that form — there is no custom backend.

Client-side protections already in the repo:

- Honeypot field named `_gotcha` (empty for real visitors)
- Separate email and phone fields (at least one required)
- Submit button disabled while the request is in flight
- Photo attachments capped at 4 files, 5 MB each, image types only

### Owner: Formspree dashboard steps

Do these in the Formspree project for this form. Do not put API keys
or secrets in this repo.

1. Confirm the form endpoint above matches the form in your Formspree
   dashboard.
2. Open the **project Settings** tab and set **Restrict to Domain** to
   your live hostname only (no `https://`). Example: `velaris.example`.
   A bare domain also allows subdomains. If the site is reachable with
   and without `www`, omit `www`.
3. After you set a domain restriction, submissions sent without a
   `Referer` header (some browsers, or a host that sends
   `Referrer-Policy: no-referrer`) can be marked spam. If you add a
   referrer policy, use something no stricter than
   `strict-origin-when-cross-origin`.
4. File uploads depend on your Formspree plan. If attachments fail in
   production, check the form’s file-upload setting or ask customers
   to email photos.

## Photos

Vessel registration numbers and a readable trailer plate on public
photos were blurred in `assets/` before deploy. Do not re-upload the
unblurred originals to this folder.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel, or a simple
object-storage site). After the live URL is known, consider changing
the Open Graph `og:image` / Twitter image tags in `index.html` from
relative paths to absolute `https://…` URLs so social previews resolve.

## Structure

```
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── logo.png
    ├── favicon.ico
    ├── favicon.png
    ├── favicon-512.png
    └── gallery/logo-header-crop.jpg
```
