# Coastal Edge Detailing — starter site

A static, no-build site: boat / jet ski / car detailing business with a
services section, before/after gallery, and a quote request form.

## Open it in Cursor
1. Unzip this folder.
2. In Cursor: **File → Open Folder** → select `detailing-site`.
3. Open `index.html` and use a live preview (Cursor's built-in preview,
   or the "Live Server" extension) to see changes as you edit.

No `npm install` needed — it's plain HTML/CSS/JS, so it's easy to hand
off, easy to host anywhere, and Cursor's inline AI edits work great on
it directly.

## First things to customize
- **Business name / phone / email** — search for `Coastal Edge` and the
  placeholder phone/email in `index.html` and `footer`, replace with
  your friend's real details.
- **Hero photo** — replace the `.hero-visual` placeholder block in
  `index.html` with a real `<img>` of their best boat/car work. Ask
  Claude or Cursor to "replace the hero placeholder with an `<img>`
  tag pointing at assets/hero.jpg and adjust the CSS if needed."
- **Gallery photos** — drop real before/after photos into
  `assets/gallery/`, matching the filenames referenced in `index.html`
  (or update the filenames). Each gallery tile shows the "after" photo
  and flips to "before" on click/tap.
- **Quote form endpoint** — right now the form only shows a placeholder
  confirmation message (see `script.js`). To actually receive quote
  requests, pick one:
  - **Formspree** (easiest, no backend): create a free form at
    formspree.io, then uncomment and point the `fetch()` call in
    `script.js` at your form URL.
  - **Your own backend on Railway**: build a small endpoint that
    emails or Slack-notifies you on submission — ask Claude to help
    scaffold this if you want it.

## Using Viewmax for the gallery
Since this business is visual, consider generating a short before/after
or "process" clip with Viewmax from real footage your friend has shot,
and embedding it near the hero or gallery section for more impact than
static photos alone.

## Deploying
Any static host works:
- **Vercel / Netlify**: drag-and-drop the folder, or connect the GitHub
  repo for auto-deploys.
- **GitHub Pages**: push to a repo, enable Pages on the `main` branch.

## Structure
```
detailing-site/
├── index.html        # all page content/sections
├── styles.css         # design system + layout
├── script.js          # gallery toggle + form handling
└── assets/
    └── gallery/        # drop real before/after photos here
```
