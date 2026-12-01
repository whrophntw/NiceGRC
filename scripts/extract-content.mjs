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

<<<<<<< HEAD
fs.rmSync(OUT, { recursive: true, force: true }) // clean: a retired page must not linger
fs.mkdirSync(OUT, { recursive: true })
fs.rmSync(PUB, { recursive: true, force: true }) // clean: a superseded asset must not linger
fs.mkdirSync(PUB, { recursive: true })

const slugify = (f) => f.replace(/\.html$/, "")
// Pages retired from the site entirely: not emitted, and links to them are treated as dead.
const RETIRED = new Set(["azure_iam", "modern_grc", "MoE", "cicid-pipeline"])
// Images with a transparent dark twin in assets/image-overrides/: source file -> twin filename.
const DARK_TWINS = { "hermesArch.svg": "hermesArch.svg", "arch_diagram.png": "arch_diagram.svg" }
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html") && !RETIRED.has(slugify(f)))
=======
fs.mkdirSync(OUT, { recursive: true })
fs.mkdirSync(PUB, { recursive: true })

const slugify = (f) => f.replace(/\.html$/, "")
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html"))
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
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

<<<<<<< HEAD
  // 4. Point images with a dark twin at the twin, and drop the old light-theme
  //    blend (meaningless on a dark ground). Images that had the blend but no
  //    twin get a `data-plate` marker for a light frame; twins need none.
  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    const file = (tag.match(/src="\/images\/([^"/]+)"/) || [])[1] || ""
    const twin = DARK_TWINS[file]
    const hadBlend = /mix-blend-mode/i.test(tag)
    let out = twin ? tag.replace(/src="\/images\/[^"]+"/, `src="/images/${twin}"`) : tag
    if (hadBlend) out = out.replace(/\s*style="[^"]*mix-blend-mode[^"]*"/i, "")
    if (hadBlend && !twin) out = out.replace(/^<img/i, "<img data-plate")
    return out
  })

=======
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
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
<<<<<<< HEAD
    if (f === ".DS_Store" || DARK_TWINS[f]) continue // superseded by its dark twin
=======
    if (f === ".DS_Store") continue
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
    fs.copyFileSync(path.join(imgSrc, f), path.join(PUB, f))
    imgs++
  }
}
console.log(`copied ${imgs} images -> public/images/`)
<<<<<<< HEAD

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
=======
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
