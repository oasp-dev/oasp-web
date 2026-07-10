# oasp-web

The OASP website — [oasp.dev](https://oasp.dev). A static marketing and
standard site for the Open Agent Session Protocol.

Built with [Astro](https://astro.build). The design was handed off from
Claude Design as an HTML/CSS prototype and reimplemented here as reusable
Astro components.

## Pages

- `/` — Home
- `/standard` — The Standard (resource model, interactions, lifecycle states)
- `/identity-audit` — Identity & Audit
- `/conformance` — Conformance (levels, requirement matrix, kit)
- `/implementations` — Implementations (Loom + registry)

## Getting started

```sh
pnpm install
pnpm dev        # local dev server
pnpm build      # static build → dist/
pnpm preview    # preview the production build
pnpm check      # astro type/diagnostics check
```

Requires Node >= 22 and pnpm.

## Structure

```
src/
  layouts/Base.astro          shared <head>, header, footer, theme script
  components/
    Header.astro              sticky nav + theme toggle
    Footer.astro              site footer
    Logo.astro                OASP wordmark glyph
    LifecycleDiagram.astro    fig.1 — the conversation lifecycle diagram
  pages/*.astro               one file per route
  styles/global.css           theme tokens (dark default + light) and base styles
public/
  CNAME                       custom domain for GitHub Pages (oasp.dev)
  favicon.svg
```

## Theme

Dark is the default. The toggle in the header flips to light and persists the
choice in `localStorage` under `oasp-theme`; an inline script in `<head>`
applies the saved theme before first paint to avoid a flash.

## Deployment

`.github/workflows/pages.yml` builds the site and publishes `dist/` to GitHub
Pages on every push to `main`. Live serving at oasp.dev also requires the DNS
record and the repo's Pages custom-domain settings.

## License

Apache-2.0 — see [`LICENSE`](./LICENSE).
