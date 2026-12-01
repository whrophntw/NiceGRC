<<<<<<< HEAD
import { Link } from "react-router-dom"
import { GitBranch } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"

/**
 * The one horizontal bar above the two columns: sidebar toggle · brand · repo
 * link. No section links here — the left nav already owns navigation, so a
 * second copy in the header was pure duplication.
=======
import { Link, NavLink } from "react-router-dom"
import { GitBranch } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const TOP = [
  { to: "/agent_architecture", label: "Agent Architecture" },
  { to: "/grc_ops", label: "GRC Operations" },
  { to: "/security", label: "Security" },
]

/**
 * The one horizontal bar above the two columns: brand (left) · section nav ·
 * repo link (right). Sticky so it never scrolls away.
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-4 border-b border-border bg-background/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <SidebarTrigger className="-ml-1.5 -mr-0.5" />
<<<<<<< HEAD
      <Link
        to="/"
        className="font-heading text-lg font-bold leading-none tracking-tight no-underline"
      >
        WW<span className="text-primary">_</span>Nice.grc
      </Link>
=======
      <Link to="/" className="font-heading text-lg font-bold leading-none tracking-tight no-underline">
        WW<span className="text-primary">_</span>Nice.grc
      </Link>
      <nav className="ml-3 hidden items-center gap-6 text-sm md:flex" aria-label="Sections">
        {TOP.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            className={({ isActive }) =>
              cn(
                "no-underline transition-colors hover:text-primary",
                isActive
                  ? "font-bold text-primary underline decoration-primary/40 decoration-2 underline-offset-[6px]"
                  : "text-foreground/70",
              )
            }
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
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
