import {
  components,
  installCommand,
  REGISTRY_HOMEPAGE,
} from "@/lib/components";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const describe = (item: (typeof components)[number]) => {
    const lines = [
      `### ${item.name}`,
      "",
      `- Page: ${SITE_URL}${item.href}`,
    ];
    if (item.description) lines.push(`- Description: ${item.description}`);
    const install = installCommand(item);
    if (install) lines.push(`- Install: \`${install}\``);
    if (item.source) lines.push(`- Source: ${item.source}`);
    if (item.dependencies?.length) {
      lines.push(
        `- Dependencies: ${item.dependencies.map((d) => d.name).join(", ")}`,
      );
    }
    return lines.join("\n");
  };

  const componentSections = components
    .filter((item) => item.category !== "patterns" && item.category !== "templates")
    .map(describe);
  const templateSections = components
    .filter((item) => item.category === "templates")
    .map(describe);
  const patternSections = components
    .filter((item) => item.category === "patterns")
    .map(describe);

  const body = [
    "# WorldStreet",
    "",
    "> A shadcn registry of animated React components — frosted-glass, springy, Apple-flavored UI built with Tailwind CSS and Motion (Framer Motion). Every component is free to use and installable with one command via the shadcn CLI.",
    "",
    "Install any component into a React / Next.js project:",
    "",
    "```",
    "npx shadcn@latest add millercreator/worldstreet-ds/<component-name>",
    "```",
    "",
    "MCP (Claude Code, Cursor, Codex, VS Code):",
    "",
    "Add this to the consumer project's components.json:",
    "",
    "```",
    '{',
    '  "registries": {',
    '    "@worldstreet": "https://raw.githubusercontent.com/millercreator/worldstreet-ds/main/public/r/{name}.json"',
    "  }",
    "}",
    "```",
    "",
    "```",
    "npx shadcn@latest mcp init --client claude",
    "```",
    "",
    "Then ask either:",
    "",
    "add @worldstreet/<component-name>",
    "",
    "or a plain sentence, for example: Add the toast from WorldStreet",
    "",
    "Do not ask only: add toast. That looks in the default shadcn registry.",
    "",
    `Setup page: ${SITE_URL}/mcp`,
    "",
    `Source code for all components: ${REGISTRY_HOMEPAGE}`,
    "",
    "## Components",
    "",
    componentSections.join("\n\n"),
    "",
    "## Patterns",
    "",
    "Patterns are multi-file blocks composed from the components above. Installing one also installs the components it uses.",
    "",
    patternSections.join("\n\n"),
    "",
    "## Templates",
    "",
    "Templates are whole pages built from the components and patterns above. Installing one adds its sections, its sample data and a page route.",
    "",
    templateSections.join("\n\n"),
    "",
    "## Notes",
    "",
    "- Components are TypeScript + Tailwind CSS, following shadcn/ui conventions (cn + className merging, prop spreading, data-slot attributes).",
    "- Free for personal and commercial use. Attribution appreciated; please don't resell as your own kit.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
