import { Link } from "react-router-dom"
import { GitBranch } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"

/**
 * The one horizontal bar above the two columns: sidebar toggle · brand · repo
 * link. No section links here — the left nav already owns navigation, so a
 * second copy in the header was pure duplication.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-4 border-b border-border bg-background/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <SidebarTrigger className="-ml-1.5 -mr-0.5" />
      <Link
        to="/"
        className="font-heading text-lg font-bold leading-none tracking-tight no-underline"
      >
        WW<span className="text-primary">_</span>Nice.grc
      </Link>
      <a
        href="https://github.com/whrophntw/nicegrc"
        className="ml-auto grid size-8 place-items-center rounded-[3px] text-foreground/60 no-underline transition-colors hover:bg-accent hover:text-primary"
        aria-label="GitHub repository"
        target="_blank"
        rel="noreferrer"
      >
        <GitBranch className="size-4" />
      </a>
    </header>
  )
}
