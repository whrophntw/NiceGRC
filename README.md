# nicegrc-react

React + Tailwind v4 + shadcn/ui rebuild of **www.nicegrc.com** — the NiceGRC research journal
(GRC + Nous Hermes agent architecture). Two-column docs shell modeled on
<https://docs.litellm.ai/release_notes>.

See **[MIGRATION.md](./MIGRATION.md)** for the full "how we got here" playbook.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build && dist/404.html fallback
npm run preview    # serve the production build
npm run content    # re-extract page fragments from ../nicegrc-site/*.html
npm run lint       # oxlint
```

## Structure

```
src/
  main.tsx                  BrowserRouter entry
  App.tsx                   routes (AppShell persists around <Routes/>)
  index.css                 theme tokens (--ink/--paper/--link) + .doc-prose layer
  lib/
    site-map.ts             the IA: 5 nav groups, 21 pages  ← add pages here
    content.ts              import.meta.glob(?raw) content loader
    utils.ts                cn() (re-export from the "cn" package)
  components/
    prose.tsx               renders migrated HTML fragments
    layout/
      app-shell.tsx         2-column shell: sidebar + inset
      doc-sidebar.tsx       left nav tree
      site-header.tsx       sticky top bar
    ui/                     shadcn components
  pages/
    home.tsx                hand-authored JSX landing (the target style)
    doc-page.tsx            generic migrated-content route (/:slug)
    not-found.tsx
  content/*.html            extracted prose (generated — edit the source site instead)
public/
  images/                   copied assets
  _redirects                Cloudflare Pages SPA fallback
scripts/
  extract-content.mjs       static .html -> src/content/*.html
  spa-fallback.mjs          dist/index.html -> dist/404.html (GitHub Pages)
```

## Design constraints (inherited from the original site)

- Palette `#12126d` ink / `#e9ded4` paper / `#044c9f` link.
- Times New Roman serif, 17px, line-height 1.55.
- Near-flat corners — the site is a deliberate protest against AI-slop styling.
- First-person, terse, self-deprecating voice.
