/**
 * The NiceGRC information architecture, hand-mapped from the old static site.
<<<<<<< HEAD
 * Every entry is a page that was migrated and is still published. Pages removed
 * from the site live in `RETIRED` in scripts/extract-content.mjs — retire a page
 * there and delete it here; there is no "hide" state.
=======
 * Every entry here is a real page that was extracted from ~/Projects/nicegrc-site.
 * The left sidebar renders these groups verbatim.
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
 */
export type NavItem = { slug: string; path: string; title: string; blurb?: string }
export type NavGroup = { label: string; items: NavItem[] }

export const toPath = (slug: string) => (slug === "index" ? "/" : `/${slug}`)

export const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [{ slug: "index", path: "/", title: "Home", blurb: "Research journal landing" }],
  },
  {
    label: "Agent Architecture",
    items: [
      { slug: "agent_architecture", path: "/agent_architecture", title: "AI Agent Architecture" },
      { slug: "hermes_architecture", path: "/hermes_architecture", title: "Hermes Architecture" },
      { slug: "soul", path: "/soul", title: "Soul.md" },
      { slug: "nous_config-yaml", path: "/nous_config-yaml", title: "Config.yaml" },
      { slug: "hermes_tools", path: "/hermes_tools", title: "Tools" },
      { slug: "hermes_memories", path: "/hermes_memories", title: "Memories" },
      { slug: "hermes_skills", path: "/hermes_skills", title: "Skills" },
      { slug: "hermes_mcp", path: "/hermes_mcp", title: "MCP" },
      { slug: "hermes_hitl", path: "/hermes_hitl", title: "Human-in-the-Loop" },
    ],
  },
  {
    label: "GRC Operations",
    items: [
      { slug: "grc_ops", path: "/grc_ops", title: "GRC Operations" },
      { slug: "modern_gov", path: "/modern_gov", title: "Modern Governance Thought" },
      { slug: "checkbox_risk", path: "/checkbox_risk", title: "checkBox = reduceRisk" },
      { slug: "acceptVdenyN", path: "/acceptVdenyN", title: "Accept Voodoo Deny Negligence" },
      { slug: "businessRisk", path: "/businessRisk", title: "businessRisk" },
      { slug: "comply_dotpie", path: "/comply_dotpie", title: "comply_dotpie.py" },
<<<<<<< HEAD
=======
      { slug: "azure_iam", path: "/azure_iam", title: "Azure IAM" },
      { slug: "modern_grc", path: "/modern_grc", title: "Modern GRC" },
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
    ],
  },
  {
    label: "Security",
    items: [{ slug: "security", path: "/security", title: "CI/CD as Security" }],
  },
<<<<<<< HEAD
=======
  {
    label: "Research Notes",
    items: [
      { slug: "MoE", path: "/MoE", title: "Mixture-of-Experts" },
      { slug: "cicid-pipeline", path: "/cicid-pipeline", title: "CI/CD Pipeline" },
    ],
  },
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
]

export const allItems = navGroups.flatMap((g) => g.items)
export const bySlug = new Map(allItems.map((i) => [i.slug, i]))

export function groupOf(slug: string): string | undefined {
  return navGroups.find((g) => g.items.some((i) => i.slug === slug))?.label
}
