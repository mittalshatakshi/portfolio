# shatakshimittal.com

Portfolio website for **Shatakshi Mittal — Senior DevOps & Site Reliability Engineer**.

Fully static single-page site built with **Next.js (App Router) + TypeScript + Tailwind CSS**, exported as plain static files (`output: 'export'`) and deployed on **Vercel** at [shatakshimittal.com](https://shatakshimittal.com).

## Local development

```bash
npm install       # first time only
npm run dev       # dev server at http://localhost:3000
npm run lint      # ESLint
npm run build     # static export → out/
```

The production build writes plain static files to `out/` — you can preview exactly what gets deployed with:

```bash
npx serve out
```

## Editing content

**All resume content lives in one file: [`src/data/resume.ts`](src/data/resume.ts).**

Summary, experience bullets, skill groups, projects, education, contact links and SEO title/description are all typed fields in that file. Components only render what's in it — edit the file, rebuild, done. No other file needs to change for a content update.

## Replacing the resume PDF

The "Download Resume" button serves [`public/resume.pdf`](public/resume.pdf). To update it, overwrite that file with the new PDF (keep the same filename):

```bash
cp ~/path/to/new-resume.pdf public/resume.pdf
```

## Deploying to Vercel

The site auto-deploys on every push once the repo is connected:

1. Push this repo to GitHub (`mittalshatakshi/portfolio`).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and click **Deploy**.
   Vercel auto-detects Next.js — no build settings or environment variables needed.
3. Every subsequent push to `main` triggers a production deploy; pull requests get preview URLs.

Alternatively, deploy from the terminal with the Vercel CLI (`npm i -g vercel@latest`):

```bash
vercel          # preview deploy
vercel --prod   # production deploy
```

### Custom domain (shatakshimittal.com)

1. In the Vercel dashboard: **Project → Settings → Domains → Add** `shatakshimittal.com` (and `www.shatakshimittal.com`).
2. At your DNS provider, add the records Vercel shows you. Typically:

   | Type  | Name | Value                  |
   | ----- | ---- | ---------------------- |
   | A     | `@`  | `76.76.21.21`          |
   | CNAME | `www`| `cname.vercel-dns.com` |

   Use the exact values shown in the Vercel dashboard if they differ — Vercel verifies and provisions HTTPS automatically.
3. Set `shatakshimittal.com` as the primary domain so `www` redirects to the apex.

## Project structure

```
src/
  data/resume.ts        ← ALL site content (the only file to edit)
  app/
    layout.tsx          ← metadata, Open Graph, JSON-LD Person, fonts, theme init
    page.tsx            ← section composition
    globals.css         ← design tokens (dark/light themes), Tailwind v4 config
    icon.svg            ← favicon (+ favicon.ico / apple-icon.png fallbacks)
  components/           ← Header, Hero, About, Experience, Skills, Projects,
                          Education, Footer + small shared pieces
public/
  resume.pdf            ← served by the "Download Resume" button
  robots.txt
  sitemap.xml
```

## Notes

- Dark theme is the default; the toggle persists the choice in `localStorage`.
- No backend, no forms, no analytics — contact is `mailto:` + LinkedIn/GitHub.
- Because the site uses a custom domain at the root, no `basePath`/`assetPrefix` is set.
