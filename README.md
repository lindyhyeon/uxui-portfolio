# Lindy — Portfolio

A one-page UX/UI design portfolio built with Vite, React and TypeScript.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

## Edit content

| What | Where |
| --- | --- |
| Projects (category, title, description, image, case-study URL) | `src/content/projects.ts` |
| Hero headline, profile photo | `src/content/site.ts` → `hero` |
| About text and photo strip | `src/content/site.ts` → `about`, `aboutPhotos` |
| Email, LinkedIn, footer text | `src/content/site.ts` → `contact` |
| Colors, fonts, spacing | `src/styles/tokens.css` |

Images go in `public/images/{profile,projects,about}/` and are referenced as
`/images/projects/allwork.jpg`, etc. Any image left as `null` shows a neutral placeholder.

- A project becomes clickable (title, arrow and image) only once `href` is set.
- About photos need `ratio` = width ÷ height so they keep their proportions.
- Email and LinkedIn are hidden until filled in.

## Structure

```
src/
  components/   Header, Hero, CaseStudies, About, Footer, Placeholder (+ CSS each)
  content/      projects.ts, site.ts — all editable content
  styles/       tokens.css (design tokens), global.css
```

## Case study: JOI (`/work/joi/`)

- Page: `work/joi/index.html` → `src/joi.tsx` → `src/pages/JoiCaseStudy.tsx` (+ `.css`)
- All copy and image slots: `src/content/joi.ts`
- Images: put files in `public/images/joi/` and set `src` (and `ratio`) in `joiImages`.
  Until then each slot shows a numbered placeholder ("Image 02", …) at the final size.
- The home page JOI card links here via `href` in `src/content/projects.ts`.

## Deploy

The build is a static multi-page site (`index.html` + `work/*/index.html`) with a relative base,
so `dist/` works on any static host or sub-path.

- **Vercel / Netlify:** import this repository — build command `npm run build`, output directory `dist`.
- **GitHub Pages:** build, then publish the contents of `dist/`.
