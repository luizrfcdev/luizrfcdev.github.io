# Portfolio

Static site in Astro, in English (`/`), Portuguese (`/pt/`) and Korean (`/ko/`).

```bash
npm install
npm run dev      # local server
npm run build    # type check + build to dist/
```

## Content

- Text, links and skills: `src/data/site.ts`
- Projects: `src/data/projects.ts`
- Screenshots: `src/assets/prints/`, using the file names listed in `projects.ts`
- Résumé: `public/luiz-figueiredo-en.pdf` (also used by Korean) and `public/luiz-figueiredo-pt.pdf`

Missing screenshots and résumé show as dashed placeholders in development and are left out of the build.

## Deploy

Every push to `main` builds the site and publishes it at https://luizrfcdev.github.io (`.github/workflows/deploy.yml`).
The repository must use GitHub Actions as its Pages source. The address is set in `astro.config.mjs`.
