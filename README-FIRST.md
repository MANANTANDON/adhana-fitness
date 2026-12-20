# Adhana Fitness — matched to the approved live site

This Next.js (JSX, pages router) project is a faithful port of the approved
Adhana Wellness site: same header, hero ("STRONG / IS A / SKILL."), logo
colours, sections, auto-scrolling testimonials carousel, goal selector and
footer. It replaces the earlier zip, which had a different hero and layout.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build`.

## Copy into your existing adhana-fitness project

Copy these over, replacing what's there:

- `src/pages/` (`_app.jsx`, `_document.jsx`, `index.jsx`)
- `src/components/` (`Testimonials.jsx`, `ContactBar.jsx`)
- `src/data/site.js` — all copy, goals and testimonials live here
- `src/styles/globals.css`
- `public/images/` and `public/fonts/`
- `jsconfig.json` (keeps the `@/` alias working, `baseUrl: "."`)

Delete any TypeScript leftovers: `tsconfig.json`, `next-env.d.ts`, and
`src/pages/api/hello.ts` (rename to `hello.js` or delete the folder) —
otherwise TypeScript keeps getting dragged back in. Restart the dev server
after copying so Next picks up the alias and CSS.

## Before Ankit shares the live link

The testimonials are bracketed placeholders. In `src/data/site.js`, replace
each quote/name/result with a real client story, or set
`showTestimonials: false` to hide the section until he sends real ones.
