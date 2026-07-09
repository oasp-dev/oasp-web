// @ts-check
import { defineConfig } from 'astro/config';

// The site is served at its custom domain root (oasp.dev via GitHub Pages),
// so no `base` path is needed. `site` is used for canonical/absolute URLs.
export default defineConfig({
  site: 'https://oasp.dev',
  trailingSlash: 'ignore',
});
