import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import GooeyNavbar from "@/components/GooeyNavbar";
import McpAsk from "@/components/mcp/McpAsk";
import McpClients from "@/components/mcp/McpClients";
import McpCode from "@/components/mcp/McpCode";
import McpText from "@/components/mcp/McpText";
import CodeBlock from "@/components/ui/code-block";
import { FOUNDATION_INSTALL, MCP_AGENT_PROMPT, MCP_CLI, MCP_COMPONENTS_JSON } from "@/lib/mcp";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION =
  "Add the WorldStreet design system from Claude Code, Cursor, Codex, or VS Code: one registry, the foundation first, then any component, pattern or template.";

export const metadata: Metadata = {
  title: "MCP",
  description: DESCRIPTION,
  alternates: {
    canonical: "/mcp",
  },
  openGraph: {
    title: `MCP | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/mcp",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
};

const STEPS: { heading: string; content: ReactNode }[] = [
  {
    heading: "Add the registry",
    content: (
      <>
        <McpText>
          {
            "Your project needs shadcn set up first: `components.json`, Tailwind, and the `cn` helper. Add this to `components.json` and keep `{name}` as written."
          }
        </McpText>
        <CodeBlock
          code={MCP_COMPONENTS_JSON}
          language="json"
          showFrame={false}
          showLineNumbers={false}
          className="rounded-sm bg-muted p-3"
        />
      </>
    ),
  },
  {
    heading: "Connect your editor",
    content: <McpClients />,
  },
  {
    heading: "Install the foundation first",
    content: (
      <>
        <McpText>
          {
            "Tokens, base styles, fonts, the `cn` helper, the design rules and an agent skill. The setup script wires the styles in, switches shadcn to its Radix style and adds a note to `AGENTS.md`. It replaces Tailwind's default colors and type sizes, so existing classes need migrating."
          }
        </McpText>
        <CodeBlock code={FOUNDATION_INSTALL} language="bash" showFrame={false} showLineNumbers={false} className="rounded-sm bg-muted p-3" />
        <McpText>{"Or tell your agent:"}</McpText>
        <McpCode value={MCP_AGENT_PROMPT} />
      </>
    ),
  },
  {
    heading: "Ask for a component",
    content: (
      <>
        <McpText>
          {
            "Prefix the name with `@worldstreet`, or ask in plain words. The file lands in `components/ui`, and it's yours from there."
          }
        </McpText>
        <McpAsk />
      </>
    ),
  },
];

export default function McpPage() {
  return (
    <>
      <GooeyNavbar />

      <main id="content" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-5 pb-24 pt-32 sm:px-6 md:pt-40">
        <header className="flex flex-col gap-3">
          <h1 className="font-sans text-32 font-semibold tracking-tight sm:text-40">
            MCP
          </h1>
          <p className="font-medium text-muted-foreground">{DESCRIPTION}</p>
        </header>

        <ol className="mt-12 flex flex-col">
          {STEPS.map((step, index) => (
            <li
              key={step.heading}
              className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 pb-12 last:pb-0"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-brand/15 font-mono text-12 font-medium text-brand-text">
                {index + 1}
              </span>
              <section className="flex flex-col gap-3">
                <h2 className="font-sans text-20 font-semibold leading-6 tracking-tight">
                  {step.heading}
                </h2>
                {step.content}
              </section>
            </li>
          ))}
        </ol>

        <section className="mt-16 flex flex-col gap-3 pt-10">
          <h2 className="font-sans text-20 font-semibold tracking-tight">
            Without MCP
          </h2>
          <p className="text-[15px] text-muted-foreground">
            The shadcn CLI installs the same files. Browse everything on the{" "}
            <Link
              href="/"
              className="text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors duration-fast ease-standard hover:decoration-foreground"
            >
              components
            </Link>{" "}
            page.
          </p>
          <McpCode value={MCP_CLI} />
        </section>
      </main>

      <Footer />
    </>
  );
}
