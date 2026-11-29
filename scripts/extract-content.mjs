#!/usr/bin/env node
/**
 * NiceGRC migrator: static .html  ->  React content fragments.
 *
 * For every source page it:
 *   1. drops <head>/<style>/<nav>/<footer> boilerplate,
 *   2. strips leftover structural tags (body/main/html/script...),
 *   3. removes internal links whose target page doesn't exist (dead links)
 *      and the empty <p> shells they leave behind,
 *   4. rewrites  href="foo.html"  ->  href="/foo"   (index.html -> "/"),
 *   5. rewrites  src="images/.."  ->  src="/images/..",
 *   6. writes the remaining prose to src/content/<slug>.html
 * and copies the image dir into public/images so Vite serves it.
 *
 * Re-runnable: safe to delete src/content and run again.
 */
import fs from "node:fs"
import path from "node:path"
import os from "node:os"

const SRC = path.join(os.homedir(), "Projects", "nicegrc-site")
const DST = path.join(os.homedir(), "Projects", "nicegrc-react")
const OUT = path.join(DST, "src", "content")
const PUB = path.join(DST, "public", "images")

fs.rmSync(OUT, { recursive: true, force: true }) // clean: a retired page must not linger
fs.mkdirSync(OUT, { recursive: true })
fs.mkdirSync(PUB, { recursive: true })

const slugify = (f) => f.replace(/\.html$/, "")
// Pages retired from the site entirely: not emitted, and links to them are treated as dead.
const RETIRED = new Set(["azure_iam", "modern_grc", "MoE", "cicid-pipeline"])
// Images that have a transparent dark twin in assets/image-overrides/ (same filename).
const DARK_ASSETS = new Set(["hermesArch.svg"])
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html") && !RETIRED.has(slugify(f)))
const slugs = new Set(files.map(slugify)) // every page that actually exists

function extract(file) {
  let s = fs.readFileSync(path.join(SRC, file), "utf8")

  // everything after </head>
  const h = s.indexOf("</head>")
  if (h !== -1) s = s.slice(h + "</head>".length)

  // cut the footer and everything past it
  const fi = s.search(/<footer/i)
  if (fi !== -1) s = s.slice(0, fi)

  // drop nav blocks + leftover structural tags
  s = s.replace(/<nav[\s\S]*?<\/nav>/gi, "")
  s = s.replace(/<\/?(?:body|main|html|head|title|style|script|meta|link)\b[^>]*>/gi, "")

  // 1. drop internal links to pages that don't exist (dead links)
  s = s.replace(
    /<a\b[^>]*href="([^"#]+?)\.html"[^>]*>[\s\S]*?<\/a>/gi,
    (m, target) => (slugs.has(target) ? m : ""),
  )
  // 2. clean up empty shells the removals leave behind
  s = s.replace(/<p[^>]*>\s*<\/p>/gi, "")

  // 3. rewrite survivors (order matters: index first)
  s = s.replace(/href="index\.html"/gi, 'href="/"')
  s = s.replace(/href="([^"]+?)\.html"/gi, (_, p) => `href="/${p}"`)
  s = s.replace(/src="images\//gi, 'src="/images/')
  s = s.replace(/src="(?!https?:|\/|data:)([^"]+\.(?:png|jpe?g|webp|svg|gif))"/gi, 'src="/images/$1"')

  // 4. the old light-theme blend is meaningless on the dark theme: strip it.
  //    Images with no dark twin get a `data-plate` marker (light frame); dark
  //    twins render transparent and need no marker.
  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    if (!/mix-blend-mode/i.test(tag)) return tag
    const file = (tag.match(/src="[^"]*\/([^"/]+)"/) || [])[1] || ""
    const out = tag.replace(/\s*style="[^"]*mix-blend-mode[^"]*"/i, "")
    return DARK_ASSETS.has(file) ? out : out.replace(/^<img/i, "<img data-plate")
  })

  return s.replace(/\n{3,}/g, "\n\n").trim() + "\n"
}

let n = 0
for (const f of files) {
  fs.writeFileSync(path.join(OUT, `${slugify(f)}.html`), extract(f))
  n++
}
console.log(`extracted ${n} pages -> src/content/`)

let imgs = 0
const imgSrc = path.join(SRC, "images")
if (fs.existsSync(imgSrc)) {
  for (const f of fs.readdirSync(imgSrc)) {
    if (f === ".DS_Store") continue
    fs.copyFileSync(path.join(imgSrc, f), path.join(PUB, f))
    imgs++
  }
}
console.log(`copied ${imgs} images -> public/images/`)

// dark twins override their light originals under the same filename
const OVR = path.join(DST, "assets", "image-overrides")
if (fs.existsSync(OVR)) {
  let ov = 0
  for (const f of fs.readdirSync(OVR)) {
    if (f === ".DS_Store") continue
    fs.copyFileSync(path.join(OVR, f), path.join(PUB, f))
    ov++
  }
  console.log(`overlaid ${ov} dark asset(s) -> public/images/`)
}
