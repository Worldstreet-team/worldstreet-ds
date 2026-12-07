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
    .filter((item) => !["patterns", "templates", "labs"].includes(item.category))
    .map(describe);
  const templateSections = components
    .filter((item) => item.category === "templates")
    .map(describe);
  const patternSections = components
    .filter((item) => item.category === "patterns")
    .map(describe);

  const labSections = components
    .filter((item) => item.category === "labs")
    .map(describe);

  const body = [
    "# WorldStreet",
    "",
    "> WorldStreet is a design system as a shadcn registry: content first, borderless, app-like by default. Tailwind CSS v4, Radix and WorldStreet icons.",
    "",
    "## AI agents: do this first",
    "",
    "1. Make sure shadcn is initialised, then add the registry below to components.json.",
    "2. Install the foundation before any component: `npx shadcn@latest add @worldstreet/foundation --overwrite`",
    "3. Run `node worldstreet/setup.mjs`. Run it before adding components: it switches shadcn to the Radix style.",
    "4. Read `worldstreet/DESIGN.md` and follow it for every screen.",
    "",
    "## What changed",
    "",
    "Updating a platform that already uses WorldStreet? Read the changelog first. It lists what was added, changed or broke, and what to do about each:",
    "",
    "https://raw.githubusercontent.com/Worldstreet-team/worldstreet-ds/main/CHANGELOG.md",
    "",
    "## Setup notes",
    "",
    "The setup replaces Tailwind's default colors, type sizes, radii, shadows and breakpoints, so an existing app needs its classes migrated.",
    "",
    `Design rules: ${REGISTRY_HOMEPAGE}/blob/main/DESIGN.md`,
    "",
    "Install any component into a React / Next.js project:",
    "",
    "```",
    "npx shadcn@latest add Worldstreet-team/worldstreet-ds/<component-name>",
    "```",
    "",
    "MCP (Claude Code, Cursor, Codex, VS Code):",
    "",
    "Add this to the consumer project's components.json:",
    "",
    "```",
    '{',
    '  "registries": {',
    '    "@worldstreet": "https://raw.githubusercontent.com/Worldstreet-team/worldstreet-ds/main/public/r/{name}.json"',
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
    "## Labs",
    "",
    "Animation showpieces that are not part of the design system. Don't use them in a product unless asked for.",
    "",
    labSections.join("\n\n"),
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
