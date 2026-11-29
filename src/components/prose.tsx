import { cn } from "@/lib/utils"

/**
 * Renders prose migrated verbatim from the old static pages.
 * Styling lives in the `.doc-prose` layer in src/index.css.
 *
 * `className="docs-prose"` opts a page into the left-aligned docs treatment
 * (see index.css); the landing omits it and keeps the site's centered hero.
 * Content is first-party (authored by the site owner), so inner HTML is safe.
 */
export function Prose({ html, className }: { html: string; className?: string }) {
  return (
    <div className={cn("doc-prose", className)} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
