/**
 * Loads every migrated page fragment as a raw string at build time.
 * Vite turns `import.meta.glob(..., { query: "?raw" })` into inlined strings,
 * so there is no runtime fetch and no server for content.
 */
const modules = import.meta.glob("../content/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

export const rawContent: Record<string, string> = {}
for (const [path, text] of Object.entries(modules)) {
  const slug = path.split("/").pop()!.replace(/\.html$/, "")
  rawContent[slug] = text
}
