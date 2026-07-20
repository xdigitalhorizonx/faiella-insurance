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
main.js         # mobile nav + contact form handler
api/contact.js  # Vercel serverless function — sends form emails via Resend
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

## Contact form emails (Resend)
The form posts to `/api/contact`, a Vercel serverless function that uses
[Resend](https://resend.com) to:
1. Email the submission to **daniel@faiellainsurance.com** (reply-to is set to
   the visitor, so replying goes straight back to them).
2. Send the visitor an automated "message received" confirmation from
   **noreply@faiellainsurance.com**.

Setup (one-time):
1. In Resend, add and verify the **faiellainsurance.com** domain
   (Domains → Add Domain → add the DNS records it shows).
2. In Vercel → Project → **Settings → Environment Variables**, add
   `RESEND_API_KEY` with your Resend API key (all environments), then redeploy.

Optional: set `CONTACT_TO_EMAIL` to override the notification recipient.
The API key lives only in Vercel env vars — never commit it to the repo.

## Things to swap before launch
- [ ] Real headshot with the studio background cleaned up / on-brand
- [ ] Real client testimonials (the current one is a labelled sample)
- [ ] Confirm license number(s) and any required state disclosures
- [ ] Final domain + update the `url` in the JSON-LD schema and OG tags
- [ ] Confirm the Medicare disclaimer wording with compliance

---
Design & build by **Digital Horizon**.
