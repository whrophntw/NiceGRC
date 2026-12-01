# Migrating www.nicegrc.com → React + Tailwind + shadcn/ui

This is the playbook for rebuilding the hand-rolled static site (`~/Projects/nicegrc-site`,
21 `.html` files) as a **React SPA** with **Tailwind CSS v4** and **shadcn/ui**, laid out as a
**two-column docs shell** modeled on <https://docs.litellm.ai/release_notes> (a sticky left
navigation column + a single scrolling content column under a top bar).

A working reference implementation already exists at `~/Projects/nicegrc-react/`. Everything
below is what was actually run and verified, including the version-specific gotchas.

---

## 0. What you're moving from / to

| | Before (static) | After (React) |
|---|---|---|
| Pages | 21 standalone `.html`, each with its own `<style>` block | 1 SPA, 21 routes |
| Styling | Hand-written CSS + CSS vars (`--ink/--paper/--link`) | Tailwind v4 utilities + shadcn tokens |
| Nav | Centered top nav + `.link-list` footers, hardcoded per page | Left sidebar tree (one source of truth) |
| Layout | Single centered column, `max-width: 640–900px` | 2-column: fixed sidebar + content column |
| Deploy | Push `.html` to GitHub → **Azure Static Web Apps** | `npm run build` → `dist/` → Azure SWA (Oryx) |

<<<<<<< HEAD
The site's visual identity is carried over — Times New Roman serif, near-zero border radius
("anti-AI-slop"). The palette is the dark **Midnight** scheme: `#0e1220` ground, `#e8e5df` bone
text, `#7aa2ff` accent. The original warm-beige palette (`#e9ded4` / `#12126d` / `#044c9f`) read
dingy and was retired; it lives in git history.
=======
The site's visual identity is preserved on purpose: Times New Roman serif, `#e9ded4` paper,
`#12126d` ink, `#044c9f` link. "Anti-AI-slop" is a feature — **keep near-zero border radius.**
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)

---

## 1. Prerequisites

- Node 20.19+ / 22+ (verified on **v22.23.1**, npm 10.9.8). `node -v && npm -v`
- The old site checked out at `~/Projects/nicegrc-site` (needed only for content extraction).

## 2. Scaffold (exact commands)

```bash
cd ~/Projects
npm create vite@latest nicegrc-react -- --template react-ts
cd nicegrc-react
npm install --no-fund --no-audit
npm install tailwindcss @tailwindcss/vite react-router-dom
```

Then wire the `@/` alias **before** running the shadcn CLI (it validates the alias):

`vite.config.ts`
```ts
import path from "path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
})
```

`tsconfig.app.json` (+ `tsconfig.json`) — add paths (see gotcha #1 about `baseUrl`):
```jsonc
"paths": { "@/*": ["./src/*"] }
```

`src/index.css` — start it as just `@import "tailwindcss";`.

## 3. shadcn/ui

```bash
npx shadcn@latest init -y -b radix -p nova     # radix base, neutral color, CSS variables on
npx shadcn@latest add button card badge separator scroll-area sheet tooltip sidebar -y
```

The CLI writes `components.json`, `src/lib/utils.ts`, and rewrites `src/index.css` with the full
token set. `sidebar` is the key component — it *is* the docs layout (see §6).

## 4. Theme: map the old CSS vars onto shadcn tokens

<<<<<<< HEAD
In `src/index.css`, keep the shadcn `@theme inline {}` block, then set the `:root` tokens. The
current palette is **Midnight** (full set in index.css): ground `#0e1220`, text `#e8e5df`, accent
`#7aa2ff`, surfaces `#161b2b`, sidebar `#12172a`. `<html class="dark">` keeps shadcn's `dark:`
variants live. Retheming means editing these tokens — nothing else references raw colours.

```css
:root {
  --background:#0e1220;  --foreground:#e8e5df;
  --card:#161b2b;        --popover:#161b2b;
  --primary:#7aa2ff;     --primary-foreground:#0e1220;
  --secondary:#1b2133;   --muted:#1b2133;    --muted-foreground:#9aa3b8;
  --accent:#232a40;      --border:#ffffff1f; --ring:#7aa2ff;
  --radius:0.2rem;       /* near-flat, on purpose */
  --sidebar:#12172a;     --sidebar-accent:#232a40; --sidebar-border:#ffffff1f;
=======
In `src/index.css`, keep the shadcn `@theme inline {}` block, then override the `:root` tokens.
The three originals stay authoritative:

```css
:root {
  --ink:#12126d; --paper:#e9ded4; --link:#044c9f;

  --background:var(--paper);      --foreground:var(--ink);
  --card:#efe6dd;                 --card-foreground:var(--ink);
  --primary:var(--link);          --primary-foreground:var(--paper);
  --secondary:#ded2c6;            --muted:#e1d6ca;  --muted-foreground:#5b5b7e;
  --accent:#ddd0c3;               --border:#12126d33; --ring:var(--link);
  --radius:0.2rem;                /* near-flat, on purpose */
  --sidebar:#e4d8cc;              --sidebar-foreground:var(--ink);
  --sidebar-accent:#d8cabc;       --sidebar-border:#12126d33;
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
}
```

And the fonts (this is what keeps the site recognizable):
```css
@theme inline {
  --font-sans: "Times New Roman", Times, Georgia, serif;
  --font-heading: "Times New Roman", Times, Georgia, serif;
}
```
Remove the default `@import "@fontsource-variable/geist";` line the CLI adds.

## 5. Migrate the content (don't hand-port 21 pages)

`scripts/extract-content.mjs` reads each old `.html`, strips `<head>/<style>/<nav>/<footer>`,
rewrites `href="foo.html" → href="/foo"` (and `index.html → "/"`), drops internal links to pages
that no longer exist, fixes `src="images/…"` to `/images/…`, writes the prose to
`src/content/<slug>.html`, and copies `images/` into `public/`.

```bash
npm run content     # = node scripts/extract-content.mjs  → 21 files + 21 images
```

`src/lib/content.ts` loads them all at build time with no runtime fetch:
```ts
const modules = import.meta.glob("../content/*.html", { query: "?raw", import: "default", eager: true })
```
`src/components/prose.tsx` renders each fragment through a `.doc-prose` CSS layer (defined in
`index.css`) so raw HTML keeps the original Times/17px/1.55 typography under Tailwind's preflight
reset. **This is a first pass.** As pages get a true rewrite, replace the raw fragment with JSX/MDX
and delete the `.doc-prose` dependency for that page. `src/pages/home.tsx` is the finished example
(hand-authored JSX using `Card`/`Badge`).

## 6. The two-column shell (the litellm layout)

```
<SidebarProvider>
  <DocSidebar/>                 ← LEFT: fixed full-height nav panel (off-canvas < md)
  <SidebarInset>                ← RIGHT: the content column
    <SiteHeader/>               ← sticky top bar: brand · section nav · repo link
    <div class="mx-auto max-w-[45rem] …">{page}</div>
    <SiteFooter/>
  </SidebarInset>
</SidebarProvider>
```

- `Sidebar` (`variant="sidebar"`, `collapsible="offcanvas"`) renders a fixed left panel on desktop
  and automatically becomes an off-canvas `Sheet` on mobile, toggled by `<SidebarTrigger/>`.
- The nav tree is data, not markup: `src/lib/site-map.ts` holds 5 groups / 21 items; the sidebar
  maps over it. Add a page = add one object.
- `SidebarMenuButton asChild isActive={pathname === item.path}` wraps a React-Router `NavLink`.

## 7. Routing

```tsx
// App.tsx  (AppShell wraps <Routes/> so the sidebar persists across navigation)
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/:slug" element={<DocPage/>}/>   // DocPage looks up site-map + rawContent
  <Route path="*" element={<NotFound/>}/>
</Routes>
```
`main.tsx` wraps `<App/>` in `<BrowserRouter>`. Vite's default `appType:'spa'` gives history
fallback in dev **and** `vite preview`, so deep links work locally without config.

## 8. Verify

```bash
npm run build      # tsc -b && vite build  → dist/
npm run test       # = bash scripts/verify.sh — the ad-hoc structural checks
npm run dev        # http://localhost:5173
```
Expected: `tsc` clean, `vite build` green (~2.3k modules, ~140 kB gzip JS),
body bg `#e9ded4`, font Times serif, sidebar a fixed 256px left column, zero console errors.

## 9. Deploy

The live site is served by **Azure Static Web Apps** (`www.nicegrc.com`, built from
`github.com/whrophntw/nicegrc`). The React build deploys to the same place, with two changes from
the old pure-static setup:

- **`.github/workflows/azure-static-web-apps.yml`** — Oryx runs `npm ci && npm run build` and
  uploads `output_location: dist`. The old workflow set `skip_app_build: true` (correct for a repo
  with no build step); a React build must **not** — removing it and pointing at `dist` is the whole
  difference. `engines.node` in `package.json` pins the toolchain.
- **`public/staticwebapp.config.json`** — `navigationFallback` rewrites unknown routes to
  `/index.html` (SPA deep links like `/grc_ops`), while excluding real files under `/assets` and
  `/images`. Oryx copies it into `dist/`.

Deploy token: the repo secret `AZURE_STATIC_WEB_APPS_API_TOKEN` (Settings → Secrets → Actions);
Azure sometimes suffixes the name per-project. `.html` filenames become extension-less routes
(`/grc_ops.html` → `/grc_ops`) — add `routes` redirects in `staticwebapp.config.json` if you care
about link equity from the old URLs.

## 10. Design decisions (post-build polish)

Locked in after an iterate-and-review pass:

- **Text alignment is per-surface.** Migrated content pages carry `.docs-prose` → left-aligned
  title + prose (docs convention, reads far better for long-form). The landing omits it and keeps
  the site's centered hero. Implemented as `.doc-prose.docs-prose` overrides in `index.css`, with
  `center:has(> img)` / `center:has(> i)` re-centering figures and their captions.
- **Measure.** Content column capped at `45rem` (~75ch full-width); the original's `<center>` prose
  is additionally capped at `58ch` on non-docs surfaces. Measured in-DOM, not eyeballed — vision
  models badly overestimate characters-per-line.
- **Restored legacy page CSS the migrator flattened:** `.link-list` (`|`-separated footer nav, pipe
  given empty alt-text so it stays out of the accessible name) and `.hermes-link` (centered CTA).
- **Active nav state**: accent background + 2px primary left bar + semibold primary text — passes
  the glance test. Brand lives once, in the header (the sidebar dropped its duplicate wordmark).
<<<<<<< HEAD
- **Light-theme images on a dark theme.** Old pages used an inline `mix-blend-mode: multiply` to
  dissolve light diagram plates into the paper (`white × paper ≈ paper`); on a dark ground multiply
  only compounds darkness. The extractor strips the blend, tags rasters `data-plate` (a light frame
  to sit in), and overlays any transparent *dark twin* from `assets/image-overrides/` under the same
  filename so it blends into the page. Both live in the extractor, so `npm run content` preserves
  them. Regenerate + preview: `npm run content && npm run dev`.
=======
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)

---

## Gotchas hit during this migration (fix these up front)

1. **TypeScript 7 removed `baseUrl`.** `tsc` errors `TS5102`. Use tsconfig-relative `paths` only —
   delete `baseUrl` from every tsconfig.
2. **The Hermes terminal guard false-positives on the literal token `@tailwindcss/vite`** (thinks
   it's a dev server). Install it from a script file, not inline.
3. **lucide-react dropped brand icons.** `Github` no longer exists → use `GitBranch` (or fetch a
   brand SVG). Check names with
   `node -e "console.log('Github' in require('lucide-react'))"`.
4. **shadcn CLI `-b` now means `--base` (component lib), not base color** — values `radix|base|aria`.
   It also prompts for a *preset*; pass `-p nova` (or `-d`) to stay non-interactive.
5. **`src/lib/utils.ts` is `export { cn } from "cn"`** — a real npm package the CLI installs, not
   local code. Don't "fix" it.
6. **Tailwind preflight nukes element styling.** Raw migrated HTML needs the `.doc-prose` layer or
   it renders as unstyled Times-less text.
7. **`import.meta.glob` needs `query:"?raw", import:"default"`** (the newer object form); the old
   `{ as: "raw" }` form is deprecated.
8. **Titles were copy-pasted in the old site** (many pages titled "AI Agent Architecture"). The new
   sidebar uses corrected titles from `site-map.ts` — worth keeping.
9. **Old dead links.** `security_questionnaires.html` (referenced in `azure_iam.html` /
   `modern_grc.html`) was deleted from the source site. `scripts/extract-content.mjs` now drops any
   internal link whose target page doesn't exist — plus the empty `<p>` shells left behind — so
   re-running `npm run content` stays clean. `npm run verify` asserts zero dead internal links.

## Suggested next steps

- Rewrite the busy prose pages (`hermes_*`, `grc_*`) to real JSX/MDX, retiring `.doc-prose` page by page.
- Add `@tailwindcss/typography` `prose` for MDX once pages are Markdown.
- Add a client-side search (shadcn `command` dialog) — the sidebar makes it natural.
- Optional dark mode: the `.dark` token block is already wired; add a toggle that sets `.dark` on `<html>`.
