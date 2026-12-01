import { useParams } from "react-router-dom"
import { Prose } from "@/components/prose"
import { Separator } from "@/components/ui/separator"
import { rawContent } from "@/lib/content"
import { bySlug, groupOf } from "@/lib/site-map"
import NotFound from "./not-found"

/**
 * Generic migrated-content route. Matches /:slug, looks the page up in the
 * site-map, and renders the extracted prose through <Prose/>.
 *
 * No page-level footer here: the shell's SiteFooter already carries the
 * "WW · Nice.grc / !DH<3" line, so repeating it per page was a duplicate.

 * site map, and renders the extracted prose through <Prose/>.
 */
export default function DocPage() {
  const { slug = "" } = useParams()
  const key = slug === "" ? "index" : slug
  const item = bySlug.get(key)
  const html = rawContent[key]

  if (!item || html === undefined) return <NotFound />

  return (
    <article>
      <div className="mb-8 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
        <span>{groupOf(key)}</span>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <span aria-hidden="true" className="text-border">/</span>
        <span className="text-foreground/60">{item.title}</span>
      </div>

      <Prose html={html} className="docs-prose" />

      <Separator className="my-10" />
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>WW &middot; Nice.grc</span>
        <span className="font-mono">{item.path}</span>
      </div>
    </article>
  )
}
