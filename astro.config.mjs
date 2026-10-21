// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// GitHub Pages — repository github.com/mateoormenocab/portfolio
// → published at https://mateoormenocab.github.io/portfolio/
// If the repo is ever renamed to "mateoormenocab.github.io", set base to undefined.
const site = 'https://mateoormenocab.github.io';
const base = '/portfolio';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',

  // Fonts are downloaded at build time and self-hosted (no third-party requests).
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      provider: fontProviders.fontsource(),
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
});
