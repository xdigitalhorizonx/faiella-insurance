# Daniel Faiella — Insurance Advisors

A fast, responsive, single-page marketing site for **Daniel Faiella**, an
independent insurance agent in Northern Nevada (Medicare, Life, Long-Term Care,
Income Protection & Annuities).

Built as a **personal brand** — it intentionally uses **no carrier logos or
trademarks**. Carriers are referenced only as generic text ("A+ rated
carriers"), which is the compliant way for an independent agent to advertise.

## Stack
Plain HTML, CSS and a sprinkle of vanilla JS — no build step, no dependencies.
Fonts: Playfair Display + Inter (Google Fonts). The "DF" mark is inline SVG.

```
index.html      # all markup
styles.css      # design system + responsive layout
main.js         # mobile nav + demo form handler
favicon.svg     # DF monogram
assets/         # headshot
```

## Run it
Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Go live

### Fastest: one command
```bash
./deploy.sh        # creates the GitHub repo, pushes, and deploys to Vercel
```
(Needs the `gh` and `vercel` CLIs once — the script prints install hints if missing.)

### Or click-only
1. **GitHub:** create an empty repo at https://github.com/new named `faiella-insurance`, then:
   ```bash
   git remote add origin https://github.com/<you>/faiella-insurance.git
   git push -u origin main
   ```
2. **Vercel:** go to https://vercel.com/new → **Import** the repo → **Deploy**.
   It auto-detects a static site (no build step), reads `vercel.json`, and gives you a live URL.

### Other hosts
- **Netlify:** drag-and-drop this folder onto https://app.netlify.com/drop.
- **GitHub Pages:** make the repo public, then Settings → Pages → deploy from `main` / root.

## Make the lead form real
The form currently runs a front-end demo handler in `main.js`. To capture leads:
1. Sign up for **Formspree** (or use **Netlify Forms**).
2. Set `<form id="leadForm" action="https://formspree.io/f/XXXX" method="POST">`.
3. Delete the `e.preventDefault()` block in `main.js`.

## Things to swap before launch
- [ ] Real headshot with the studio background cleaned up / on-brand
- [ ] Real client testimonials (the current one is a labelled sample)
- [ ] Confirm license number(s) and any required state disclosures
- [ ] Final domain + update the `url` in the JSON-LD schema and OG tags
- [ ] Confirm the Medicare disclaimer wording with compliance

---
Design & build by **Digital Horizon**.
