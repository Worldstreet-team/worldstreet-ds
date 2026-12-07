import type { LogoName } from "@/components/logos";

export const MCP_REGISTRY_URL =
  "https://raw.githubusercontent.com/Worldstreet-team/worldstreet-ds/main/public/r/{name}.json";

export const MCP_COMPONENTS_JSON = `{
  "registries": {
    "@worldstreet": "${MCP_REGISTRY_URL}"
  }
}`;

// install first: tokens, base styles, fonts, the cn helper, the design rules and an agent skill
export const FOUNDATION_INSTALL = `npx shadcn@latest add @worldstreet/foundation --overwrite
node worldstreet/setup.mjs`;

export const MCP_AGENT_PROMPT =
  "Add the WorldStreet foundation, run node worldstreet/setup.mjs, read worldstreet/DESIGN.md, then redesign this app with it.";

export const MCP_CODEX = `[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]`;

export type McpClient = {
  id: string;
  label: string;
  logo: LogoName;
  color?: string;
  hint: string;
  command?: string;
  config?: string;
};

export const MCP_CLIENTS: McpClient[] = [
  {
    id: "claude",
    logo: "claude",
    color: "#D97757",
    label: "Claude Code",
    hint: "Run this in your project, then restart Claude Code. `/mcp` should list shadcn as connected.",
    command: "npx shadcn@latest mcp init --client claude",
  },
  {
    id: "cursor",
    logo: "cursor",
    label: "Cursor",
    hint: "Run this in your project, then enable shadcn in Cursor's MCP settings.",
    command: "npx shadcn@latest mcp init --client cursor",
  },
  {
    id: "vscode",
    logo: "vscode",
    color: "#007ACC",
    label: "VS Code",
    hint: "Run this in your project, then open `.vscode/mcp.json` and click Start next to shadcn.",
    command: "npx shadcn@latest mcp init --client vscode",
  },
  {
    id: "codex",
    logo: "openai",
    label: "Codex",
    hint: "Codex can't write its own config. Add this to `~/.codex/config.toml`, then restart Codex.",
    config: MCP_CODEX,
  },
];

export const MCP_PROMPT_DIRECT = "add toast";

export const MCP_PROMPT = "add @worldstreet/toast";

export const MCP_ASK = "Add the toast from WorldStreet";

export const MCP_CLI =
  "npx shadcn@latest add Worldstreet-team/worldstreet-ds/toast";
