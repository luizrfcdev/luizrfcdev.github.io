import { defineConfig } from 'astro/config';

export default defineConfig({
  // Used in canonical and hreflang links. Change it when moving to a custom domain.
  site: 'https://loulouizz.github.io',
  devToolbar: { enabled: false },
  i18n: { locales: ['en', 'pt', 'ko'], defaultLocale: 'en' },
});
