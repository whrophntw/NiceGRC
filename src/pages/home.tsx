import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const SECTIONS = [
  {
    to: "/agent_architecture",
    title: "Agent Architecture",
    body: "What components make up the Nous Hermes agent, and how they integrate with LLMs.",
  },
  {
    to: "/grc_ops",
    title: "GRC Operations",
    body: "Automated workflows for Governance, Risk and Compliance in enterprise environments.",
  },
  {
    to: "/security",
    title: "Security",
    body: "CI/CD as security: keeping deterministic control of increasingly agentic pipelines.",
  },
]

/**
 * Hand-authored React landing page (the "true JSX" end-state the migrated pages
 * will reach over time). Prose is lifted verbatim from the original index.html.
 */
export default function Home() {
  return (
    <div className="doc-prose">
      <h1>WW_Nice.grc</h1>

      <div className="mx-auto max-w-[54ch] text-center">
        <p>
          This site was initially started to offer automated workflows for Governance, Risk, and
          Compliance tasks in enterprise environments. As I began explaining the technical setups,
          it grew into a research journal for the Hermes AI Agent and agent architecture.
        </p>
        <p className="mt-8">
          <code>if:</code> you are already well versed in agent configuration, model context
          protocol, etc. — navigate to <Link to="/grc_ops">GRC Operations</Link> or{" "}
          <Link to="/security">Security</Link>.
        </p>
        <p>
          <code>else:</code> browse <Link to="/agent_architecture">Agent Architecture</Link> for
          brief but insightful information on what components make up the Nous Hermes agent, and
          how those components integrate together alongside LLMs to accomplish tasks.
        </p>
      </div>

      <div className="my-12 grid gap-4 sm:grid-cols-3">
        {SECTIONS.map((s) => (
          <Link key={s.to} to={s.to} className="no-underline">
            <Card className="h-full gap-3 border-border py-5 transition-colors hover:border-primary/40 hover:bg-accent">
              <CardHeader className="gap-2">
                <Badge
                  variant="secondary"
                  className="rounded-[3px] px-1.5 py-0 text-[0.62rem] font-bold uppercase tracking-[0.12em]"
                >
                  Section
                </Badge>
                <CardTitle className="font-heading text-base text-foreground">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <blockquote>
        I am aware I could have vibe-coded a more striking website. This is my humble protest
        against information overload, and (ironically) system complexity.
      </blockquote>
    </div>
  )
}
