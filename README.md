# Ganga Gopi — Portfolio

Personal developer portfolio built with React, Vite, TypeScript (`strict`), CSS Modules, `motion/react`, `react-icons`, self-hosted variable fonts (`Schibsted Grotesk` & `Source Sans 3`), and build-time static HTML prerendering.

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks & Production Build

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run preview
```

`npm run build` compiles the client bundle, builds the SSR entrypoint (`src/entry-server.tsx`), prerenders static HTML into `dist/index.html`, generates `favicon-32x32.png`, `apple-touch-icon.png`, and `og-image.png`, and writes `dist/robots.txt` and `dist/sitemap.xml`.

## Updating Content (`src/content/`)

`docs/resume.pdf` is the single source of truth for personal facts, roles, dates, skills, and education. All structured content lives under `src/content/`:

- `src/content/profile.ts`: Name, hero summary, narrative paragraphs, key facts, capability titles, contact links, and SEO copy.
- `src/content/skills.ts`: Hero marquee items, categorized skill rows, and engineering practice tags.
- `src/content/projects.ts`: Selected work entries, tech stack pills, highlights, and optional live/repo links.
- `src/content/experience.ts`: Chronological professional experience entries.
- `src/content/education.ts`: Degrees, schooling, and training/certifications.

## Adding a Portrait Photo Later

1. Place your portrait image under `src/assets/` (for example, `src/assets/portrait.webp`). If starting from a high-resolution PNG, convert and resize it to a ~768px transparent WebP for fast Largest Contentful Paint (LCP).
2. Import the image in `src/content/profile.ts` and assign it to `portraitSrc`:
   ```ts
   import portraitImg from '../assets/portrait.webp';
   // inside PROFILE:
   portraitSrc: portraitImg,
   portraitAlt: 'Portrait of Ganga Gopi',
   ```

## Switching to an External Resume URL

By default, resume download buttons link to `public/resume.pdf` (copied from `docs/resume.pdf`). To switch to a Google Drive or external resume link later, set `externalResumeUrl` in `src/content/profile.ts`:

```ts
externalResumeUrl: 'https://drive.google.com/file/d/...',
```

## GitHub Pages Deployment

Set `VITE_SITE_URL` and `VITE_BASE_PATH` at build time so canonical tags, Open Graph URLs, `robots.txt`, and `sitemap.xml` match your deployment target:

```bash
VITE_SITE_URL=https://<username>.github.io VITE_BASE_PATH=/<repo-name>/ npm run build
```

For a user/organization root site (`https://<username>.github.io/`), set `VITE_BASE_PATH=/` and deploy the `dist/` folder via GitHub Actions or `gh-pages`.

## Search Console & Webmaster Verification

After deploying the `dist/` output to your canonical URL:

1. **Google Search Console:** Add your site property (URL prefix or Domain), verify ownership via the DNS TXT record or HTML tag/file method, and submit `<your-site-url>/sitemap.xml` under **Sitemaps**.
2. **Bing Webmaster Tools:** Import your verified Google Search Console property directly or verify via DNS/meta tag, then submit `<your-site-url>/sitemap.xml`.
