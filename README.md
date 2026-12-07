<div align="center">

**The WorldStreet design system.**

Designed and built by [Joshua Miller](https://github.com/millercreator).

<img src="https://img.shields.io/badge/Next.js-0a0a0a?logo=nextdotjs&logoColor=FCBE11" alt="Next.js" />
<img src="https://img.shields.io/badge/Tailwind_CSS-0a0a0a?logo=tailwindcss&logoColor=FCBE11" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/TypeScript-0a0a0a?logo=typescript&logoColor=FCBE11" alt="TypeScript" />
<img src="https://img.shields.io/badge/shadcn-registry-FCBE11?labelColor=0a0a0a" alt="shadcn registry" />
<img src="https://img.shields.io/badge/license-MIT%20%2B%20Commons%20Clause%20%2B%20Attribution-0a0a0a?labelColor=0a0a0a&color=FCBE11" alt="MIT + Commons Clause + Attribution" />

[**worldstreet-ds.vercel.app**](https://worldstreet-ds.vercel.app) &nbsp;&middot;&nbsp; [Components](https://worldstreet-ds.vercel.app)

</div>

<br />

WorldStreet's design system, by Joshua Miller, is a shadcn registry built with Next.js, Tailwind CSS, and TypeScript. Every component is animated with Motion, honors `prefers-reduced-motion`, and installs straight into your codebase. You own the code: no package to depend on, restyle anything.

## For agents and new projects: foundation first

```bash
npx shadcn@latest init
npx shadcn@latest add Worldstreet-team/worldstreet-ds/foundation --overwrite
node worldstreet/setup.mjs
```

Then read `worldstreet/DESIGN.md`. The design rules are in [DESIGN.md](DESIGN.md).

## What changed

[CHANGELOG.md](CHANGELOG.md) lists what was added, changed or broke, and how to update a platform. Agents should read it before updating.

## Quick start

Install any component with the shadcn CLI:

```bash
npx shadcn@latest add Worldstreet-team/worldstreet-ds/{component-name}
```

For example:

```bash
npx shadcn@latest add Worldstreet-team/worldstreet-ds/toast
```

Browse every component, with live previews and props, at [worldstreet-ds.vercel.app](https://worldstreet-ds.vercel.app).

## MCP (Claude Code, Cursor, Codex)

In your project, add this to `components.json`:

```json
{
  "registries": {
    "@worldstreet": "https://raw.githubusercontent.com/Worldstreet-team/worldstreet-ds/main/public/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest mcp init --client claude
# or: --client cursor | vscode
```

Ask: `add @worldstreet/toast`

Or just: `Add the toast from WorldStreet`

Not `add toast` on its own. That looks in the default shadcn registry.

Full steps: [worldstreet-ds.vercel.app/mcp](https://worldstreet-ds.vercel.app/mcp).

## Running locally

```bash
git clone https://github.com/Worldstreet-team/worldstreet-ds.git
cd worldstreet-ds
npm install
npm run dev
```

Components live in `components/ui`. After changing a component or `registry.json`, rebuild the registry output with `npm run registry:build`.

Colors come from `tokens/color.tokens.json`. Read [tokens/README.md](tokens/README.md) before adding or changing a color.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the full walkthrough, from creating a component to a working install command.

## License

MIT with the [Commons Clause and an attribution requirement](LICENSE). Use, modify and ship the components in anything you build, personal or commercial, closed source included.

Credit is required. Any project shipping a WorldStreet component must credit WorldStreet with a visible link to [worldstreet-ds.vercel.app](https://worldstreet-ds.vercel.app), in a footer, an about page, a credits screen or a README, and must keep the credit and copyright notice in the source it copied.

You may not sell, sublicense or redistribute the components themselves, alone, in a bundle, or ported to another framework.

The name WorldStreet, the logo and the site design are not covered by the license.

<div align="center">
  <br />
  <img src="public/logos/worldstreet.svg" alt="" width="28" />
</div>
