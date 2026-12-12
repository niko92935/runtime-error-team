# Runtime_Error — Our Team

A corporate-style team page: dark nebula hero, purple doodle wall with white
profile cards, a "Book a meeting" form, client quotes, and a black footer.
Plain HTML/CSS/JS — no build step. Deploys to GitHub Pages (default) or Netlify.

Design reference: Behance "Team page" by Hasanul Banna
(<https://www.behance.net/gallery/145280543/Team-page>), rebuilt from scratch
with the real team and no template dependencies.

## Files

```
.
├── index.html              # the page
├── style.css               # all styles, layout, responsive rules
├── script.js               # mobile nav, scroll reveal, local form handling
├── 404.html                # on-brand not-found page (served automatically)
├── netlify.toml            # Netlify-only: publish dir, headers, caching
├── _headers                # header rules for Netlify manual/zip deploys
├── .nojekyll               # makes GitHub Pages skip Jekyll processing
├── robots.txt
├── package.json            # dev / deploy scripts
├── scripts/dev-server.js   # zero-dependency local server (mimics Netlify routing)
└── assets/
    ├── abdullah-kafi.jpeg  # MD. Abdullah - Al - Kafi
    ├── mehedi-hasan.jpeg   # Mehedi Hasan
    ├── nazmul-hossain.jpeg # Nazmul Hossain
    ├── nebula.jpg          # hero background
    └── doodles.svg         # background line-art pattern (used in 2 sections)
```

## Local development

```bash
npm run dev          # http://localhost:5500
# or
node scripts/dev-server.js
```

`PORT=8080 npm run dev` changes the port.

## Deploy to GitHub Pages

The repo is set up for **Deploy from a branch**: branch `main`, folder `/ (root)`,
with an empty `.nojekyll` file so GitHub serves every file as-is.

1. Push to GitHub (already done for `niko92935/runtime-error-team`).
2. Repo → **Settings → Pages** → *Build and deployment*: **Deploy from a branch**,
   branch `main`, folder `/ (root)` → Save.
3. Live at `https://niko92935.github.io/runtime-error-team/` after ~1 minute.
4. Optional custom domain: same Pages screen → *Custom domain*.

Locally the same content is served by `npm run dev`.

### Contact form → Formspree

GitHub Pages cannot process form posts, so the form uses
[Formspree](https://formspree.io) (free tier):

1. Sign up at <https://formspree.io>, create a form, copy its endpoint
   (`https://formspree.io/f/xxxxxxx`).
2. In `index.html` replace `https://formspree.io/f/your-form-id` with your endpoint.
3. Commit + push. Submissions then arrive by email.

Until the endpoint is replaced, submitting the form shows a friendly
"email us at hello@runtime-error.dev" message instead of failing.

### Notes for GitHub Pages

- `netlify.toml` / `_headers` are ignored by Pages (kept so the same files can still
  be deployed to Netlify later). GitHub Pages does not support custom headers.
- `404.html` is used automatically for unknown paths.
- Everything is public because the repo is public.

## Deploy to Netlify (optional)

Static site, no build step. Either drag the project folder onto
<https://app.netlify.com/drop>, or:

```bash
npm run deploy        # npx netlify-cli deploy --prod --dir .
```

`netlify.toml` sets `publish = "."`, security headers and caching; `_headers`
covers manual/zip deploys. The form would work with Netlify Forms only if you
switch the `<form>` back to `data-netlify="true"`.

## Before going live

- Replace `hello@runtime-error.dev` everywhere (team cards + footer) with the real address.
- Replace the `href="#"` social buttons on both cards (LinkedIn / GitHub / Dribbble).
- The four client quotes are **sample content** — swap in real ones, or delete
  `.quotes-section` entirely if there are none yet.
- `Our Work` and `News` in the nav are placeholders (`href="#"`) until those pages exist.
- Add a custom domain in Netlify, then update `robots.txt` / add `sitemap.xml`.
- Optional: add `assets/og-cover.jpg` (1200×630) plus an `og:image` meta tag for
  rich link previews.

## Editing content

- **Cards** — each `<article class="team-card">`: photo `src`, name, role, socials.
- **Photo crop** — `object-position` inline style; the Kafi portrait also uses the
  `crop` class to zoom past the second person at the edge of the photo.
- **Colors** — `--magenta`, `--purple`, `--panel` in `:root` (`style.css`).
- **Hero background** — swap `assets/nebula.jpg`, keep a dark gradient overlay so
  the white "OUR TEAM" stays readable.
- **Pattern** — `assets/doodles.svg` tiles every 360px; adjust `background-size`
  in `.team-section` / `.quotes-section`.

## Adding a fourth member

Copy a `<article class="team-card">` block and update photo/name/role/links.
Then in `style.css` change `.team-grid` to
`grid-template-columns: repeat(4, minmax(0, 1fr))` (keep `max-width: 1010px`)
and drop the tablet centering rule for the odd last card.
On mobile it already stacks to one column.

## Credits

- Hero nebula: NASA/JPL-Caltech, *Comets Kick up Dust in Helix Nebula*
  (public domain, via Wikimedia Commons). It is dimmed and tinted with CSS.
- Fonts: Poppins (Google Fonts, OFL).
- Everything else (layout, doodle pattern, icons) is custom.
