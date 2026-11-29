import type { ReactNode } from "react"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DocSidebar } from "./doc-sidebar"
import { SiteHeader } from "./site-header"

function SiteFooter() {
  return (
    <footer className="mt-auto flex items-center justify-between border-t border-border px-6 py-4 text-xs text-muted-foreground md:px-10">
      <span>WW &middot; Nice.grc</span>
      <span>!DH&lt;3</span>
    </footer>
  )
}

/**
 * The two-column shell: DocSidebar (left, fixed) + SidebarInset (right column:
 * sticky header, scrolling content, footer). This is the litellm layout.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider delayDuration={200}>
      <SidebarProvider>
        <DocSidebar />
        <SidebarInset>
          <SiteHeader />
          <div className="mx-auto w-full max-w-[45rem] flex-1 px-6 py-10 md:px-10">{children}</div>
          <SiteFooter />
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
