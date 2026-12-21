# Adhana Wellness — Next.js (current design, 21 Dec 2026)

Updated port of the live Adhana Wellness site after Ankit's feedback:
more colours + icons (each discipline has its own colour/icon), text
2–3 points smaller, colour photos, clickable Core Training cards with
"how I'll train you" popups (WhatsApp + Instagram CTAs), readable
white-on-black marquee, goal rows that hover/fill in their icon colour,
and the full **ADHANA WELLNESS** name in header, footer and wordmark.
Credentials and testimonials keep the flat green/white treatment;
testimonials are still bracketed placeholders.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build`.

## Copy into your existing adhana-fitness project

Copy these over, replacing what's there:

- `src/pages/` (`_app.jsx`, `_document.jsx`, `index.jsx`)
- `src/components/` (`Testimonials.jsx`, `ContactBar.jsx`, `Icons.jsx`,
  `TrainingPopup.jsx` — the last two are new)
- `src/data/site.js` — all copy, colours, popup text, goals and
  testimonials live here
- `src/styles/globals.css`
- `public/images/` (now colour versions) and `public/fonts/`
- `jsconfig.json` (keeps the `@/` alias working, `baseUrl: "."`)

Delete any TypeScript leftovers: `tsconfig.json`, `next-env.d.ts`, and
`src/pages/api/hello.ts` (rename to `hello.js` or delete the folder).
Restart the dev server after copying (Cmd + Shift + R for a hard refresh
if old CSS/photos seem stuck).

## Editing notes

- Discipline colours/icons and popup copy: `services` in
  `src/data/site.js`. Popup text is written from Ankit's material —
  swap in his exact words when he sends them.
- Testimonials are bracketed placeholders. Replace each quote/name/result
  with a real client story before production, or set
  `showTestimonials: false` in `src/data/site.js` to hide the section.
