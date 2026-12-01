import { NavLink, useLocation } from "react-router-dom"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { navGroups } from "@/lib/site-map"
import { cn } from "@/lib/utils"

/**
 * The LEFT column. Fixed full-height panel on desktop with a right border
 * (litellm-style); under `md` shadcn turns the same markup into an off-canvas
 * Sheet driven by <SidebarTrigger/> in the header.
<<<<<<< HEAD
=======
 *
 * No wordmark here on purpose — the header owns the brand, so the sidebar can
 * spend its first pixels on navigation.
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
 */
export function DocSidebar() {
  const { pathname } = useLocation()

  return (
    <Sidebar variant="sidebar" collapsible="offcanvas">
      <SidebarContent className="gap-1 px-2.5 py-4">
        {navGroups.map((group) => (
          <SidebarGroup
            key={group.label}
            className="border-t border-sidebar-border/50 pt-3 first:border-t-0 first:pt-0"
          >
            <SidebarGroupLabel className="h-auto px-3 pb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.path
                  return (
                    <SidebarMenuItem key={item.slug}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        className={cn(
                          "relative h-8 rounded-[3px] px-3 text-[0.9rem] text-sidebar-foreground/75",
                          "transition-colors hover:text-sidebar-foreground",
                          "data-[active=true]:bg-sidebar-accent data-[active=true]:font-semibold data-[active=true]:text-primary",
                        )}
                      >
                        <NavLink to={item.path} end className="no-underline">
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-1 left-0 w-[2px] rounded-full bg-primary"
                            />
                          )}
                          <span className="truncate">{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
