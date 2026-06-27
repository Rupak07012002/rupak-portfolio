# Rupak Narayana Sohan — Portfolio

A matte-black, editorial tech portfolio built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Framer Motion · Lenis**.

Elegant, performance-minded animations (kinetic type, cursor spotlight, magnetic buttons, scroll reveals, smooth scroll) that fully respect `prefers-reduced-motion` and scale from 375px phones to desktop.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Deploy (easiest path)

1. Push this folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new) → it auto-detects Next.js → Deploy.
3. (Optional) Add a custom domain in the Vercel dashboard.

Also works on Netlify and any Node host. After deploying, set the real URL in
`SITE_URL` inside [`app/layout.tsx`](app/layout.tsx) so social previews use it.

---

## Editing your content

**Everything lives in one file:** [`lib/data.ts`](lib/data.ts).

| What | Where |
|------|-------|
| Name, role, email, LinkedIn, GitHub, status | `CONTACT` |
| Hero stat band | `STATS` |
| About text, education, certifications | `ABOUT` |
| Work history | `EXPERIENCE` |
| Projects (title, blurb, stats, stack, highlights) | `PROJECTS` |
| Skills groups | `SKILLS` |
| Publications | `PUBLICATIONS` |

### Project demos & code links
- **Live demos** are bundled in [`public/demos/`](public/demos) as `<slug>.html`. Each project's `slug` in `lib/data.ts` must match the filename. The card opens that demo in a modal iframe.
- **"Code" / "View repositories"** currently point to your GitHub profile (`CONTACT.github`). To link each card to its own repo, add a `repo: "https://github.com/Rupak07012002/<repo>"` field to that project in `PROJECTS`.

### Résumé
Replace [`public/files/Rupak_Narayana_Sohan_Resume.pdf`](public/files) with an updated PDF (keep the same filename, or update `CONTACT.resume`).

### Optional: add a portrait
The hero is intentionally type-first (no photo required). To add a treated portrait later, drop an image in `public/` and place it in `components/Hero.tsx` — the layout leaves room on the right.

---

## Easter egg
Type the Konami code anywhere — `↑ ↑ ↓ ↓ ← → ← → B A` — for a subtle surprise. (There's also a message in the browser console.)

## Accent color
Defined once as `--cream` in [`app/globals.css`](app/globals.css). Change that one value to re-theme the whole site.
