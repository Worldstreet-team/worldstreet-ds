import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  DoDont,
  FoundationPage,
  FoundationSection as Section,
  InlineCode as Code,
  Workflow,
  type Rule,
} from "@/components/foundations/FoundationLayout";
import { Swatch } from "@/components/foundations/Swatch";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CONTRAST,
  PLATFORMS,
  SEMANTIC_GROUPS,
  STATUS,
  STATUS_ROLES,
  TOKEN_COUNT,
  hexOf,
  palette,
  primitiveOf,
  utilityName,
} from "@/lib/color-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Color",
  description:
    "The WorldStreet color system: palette, semantic tokens, usage, contrast and rules.",
};

const THEMES = ["dark", "light"] as const;
type Theme = (typeof THEMES)[number];

const passCount = CONTRAST.reduce(
  (n, row) =>
    n + (row.dark >= row.min ? 1 : 0) + (row.light >= row.min ? 1 : 0),
  0,
);
const tightest = CONTRAST.flatMap((row) =>
  THEMES.map((theme) => ({
    theme,
    pair: row.pair,
    ratio: row[theme],
    min: row.min,
  })),
)
  .filter((r) => r.ratio - r.min < 0.1)
  .sort((a, b) => a.ratio - a.min - (b.ratio - b.min));

const ThemePane = ({
  theme,
  className,
  children,
}: {
  theme: Theme;
  className?: string;
  children: ReactNode;
}) => (
  <Card
    className={cn(
      theme,
      "gap-stack-md bg-canvas px-card py-card text-fg",
      className,
    )}
  >
    <span className="type-overline block text-fg-muted">{theme}</span>
    {children}
  </Card>
);

const TokenChip = ({ theme, token }: { theme: Theme; token: string }) => (
  <div className={cn(theme, "flex items-center gap-2")}>
    <span
      style={{ background: `var(--ws-${token})` }}
      className="size-8 shrink-0 rounded-xs inset-ring inset-ring-line"
    />
    <span className="flex min-w-0 flex-col">
      <span className="type-caption truncate text-fg-secondary">
        {primitiveOf(theme, token)}
      </span>
      <span className="font-mono text-12 text-fg-muted">
        {hexOf(theme, token)}
      </span>
    </span>
  </div>
);

const Ratio = ({ value, min }: { value: number; min: number }) => {
  const pass = value >= min;
  return (
    <Badge
      variant={pass ? "success" : "destructive"}
      className="font-mono tabular-nums"
    >
      {value.toFixed(2)}
      <span aria-hidden>{pass ? "✓" : "✕"}</span>
      <span className="sr-only">{pass ? "passes" : "fails"}</span>
    </Badge>
  );
};

const UsageDemo = ({ theme }: { theme: Theme }) => (
  <ThemePane theme={theme} className="flex flex-col gap-5">
    <div className="flex flex-wrap gap-stack-sm">
      <Button>Add money</Button>
      <Button variant="outline">Cancel</Button>
    </div>
    <div className="flex flex-col gap-stack-xs">
      <Label htmlFor={`amount-${theme}`}>Amount</Label>
      <Input id={`amount-${theme}`} defaultValue="25,000" />
      <span className="type-caption text-fg-muted">
        Fees are shown before you confirm.
      </span>
    </div>
    <div className="type-label-sm flex flex-wrap gap-stack-xs">
      {STATUS.slice(0, 5).map((s) => (
        <span
          key={s}
          style={{
            background: `var(--ws-${s}-bg-subtle)`,
            color: `var(--ws-${s}-text)`,
            borderColor: `var(--ws-${s}-border)`,
          }}
          className="rounded-full border px-2 py-1 capitalize"
        >
          {s}
        </span>
      ))}
    </div>
    <div className="flex items-baseline justify-between border-t border-line-subtle pt-stack-md">
      <span className="type-body-sm text-fg-muted">Portfolio today</span>
      <span className="flex gap-3 font-mono text-14">
        <span className="text-gain-text">+2.4%</span>
        <span className="text-loss-text">-₦1,200</span>
      </span>
    </div>
  </ThemePane>
);

const RULES: {
  label: string;
  do: ReactNode;
  dont: ReactNode;
  doNote: string;
  dontNote: string;
}[] = [
  {
    label: "Text on gold",
    do: <span className={buttonVariants()}>Continue</span>,
    dont: <span className={cn(buttonVariants(), "text-white")}>Continue</span>,
    doNote: "Use text-brand-on-solid. Dark text on gold passes at 10:1.",
    dontNote: "White on gold fails contrast.",
  },
  {
    label: "Fields",
    do: <Input aria-label="Email address" placeholder="Email address" />,
    dont: (
      <span className="w-full rounded-sm border border-line-subtle bg-surface-default px-3 py-2 text-14 text-fg-muted">
        Email address
      </span>
    ),
    doNote: "Fields are filled, with no border.",
    dontNote: "An outlined field adds a line the layout does not need.",
  },
  {
    label: "Money changes",
    do: (
      <span className="flex gap-3 font-mono text-14">
        <span className="text-gain-text">+₦4,500</span>
        <span className="text-loss-text">-₦1,200</span>
      </span>
    ),
    dont: (
      <span className="flex gap-3 font-mono text-14">
        <span className="text-success-text">₦4,500</span>
        <span className="text-error-text">₦1,200</span>
      </span>
    ),
    doNote: "Use gain and loss tokens, and always show the sign.",
    dontNote: "Status colors and no sign: color alone carries the meaning.",
  },
  {
    label: "Gold text",
    do: (
      <span className="text-14 font-medium text-brand-text">
        View statement
      </span>
    ),
    dont: (
      <span className="text-14 font-medium text-gold-400">View statement</span>
    ),
    doNote: "text-brand-text steps darker in light mode so it stays readable.",
    dontNote: "A fixed primitive is unreadable on white.",
  },
];

const NAV = [
  ["architecture", "How it is built"],
  ["platforms", "Platforms"],
  ["palette", "Palette"],
  ["semantic","Semantic tokens"],
  ["status", "Status"],
  ["usage", "Usage"],
  ["accessibility", "Accessibility"],
  ["rules", "Do and don't"],
  ["workflow", "Changing colors"],
] as const;

export default function ColorPage() {
  return (
    <FoundationPage
      title="Color"
      intro={
        <>
          One house gold, a brand color for each platform, one cool neutral and
          six status hues, built in OKLCH for Tailwind CSS v4. Light is the
          default theme. Every value on this page
          is read from <Code>tokens/color.tokens.json</Code>, so it always
          matches the code.
        </>
      }
      stats={[
        { value: String(palette.length), label: "Color ramps" },
        { value: String(TOKEN_COUNT.primitives), label: "Primitive tokens" },
        { value: String(TOKEN_COUNT.semantic), label: "Semantic tokens" },
        {
          value: `${passCount}/${CONTRAST.length * 2}`,
          label: "WCAG 2.2 AA pairs",
        },
      ]}
      nav={NAV.map(([id, label]) => [id, label] as [string, string])}
    >
      <Section
        id="architecture"
        title="How it is built"
        intro="Three tiers. Components only touch semantic or component tokens. Themes swap the semantic tier, so a component never needs to know which theme is active."
      >
        <ol className="grid gap-stack-md md:grid-cols-3">
          {[
            [
              "Primitive",
              "gold-500",
              "Raw palette steps. Named by hue and step. Never used directly in components.",
            ],
            [
              "Semantic",
              "brand-solid",
              "Named by role. Points at a primitive, with a value for dark and for light.",
            ],
            [
              "Component",
              "bg-primary, button",
              "Utilities and component tokens built on semantic tokens.",
            ],
          ].map(([tier, example, text], i) => (
            <li key={tier}>
              <Card className="h-full gap-stack-sm px-card py-card">
                <span className="type-caption text-fg-muted">Tier {i + 1}</span>
                <span className="type-heading-4 text-fg">{tier}</span>
                <Code>{example}</Code>
                <p className="type-body-sm text-fg-muted">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="platforms"
        title="Platforms"
        intro={
          <>
            Each platform sets <Code>data-platform</Code> once, on its page root.
            Brand and focus tokens follow, so components need no changes.
            Neutrals, status, money and chart colors stay the same everywhere.
            Without the attribute the brand is WorldStreet gold. Bright brands
            carry dark text, deep brands carry white.
          </>
        }
      >
        <ul className="grid gap-stack-grid sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((p) => (
            <li key={p.id} data-platform={p.id} className="flex flex-col gap-stack-sm">
              <div
                style={{ background: p.hex, color: p.onHex }}
                className="flex flex-col gap-stack-xs rounded-card p-card"
              >
                <span className="type-heading-4">{p.label}</span>
                <span className="font-mono text-12">
                  {p.hex} · {p.ramp}-500 · {p.onRatio.toFixed(2)}:1
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-stack-sm">
                <Button size="sm">Primary</Button>
                <span className="type-label-sm rounded-pill bg-brand-bg-subtle px-2 py-1 text-brand-text">
                  Selected
                </span>
                <Code>{p.id}</Code>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="palette"
        title="Palette"
        intro="Ramps of eleven steps. Step 500 is the anchor; brand gold is the gold 500. Eight ramps serve the house brand, neutrals and status, and thirteen more carry the platforms. Click a swatch to copy its hex."
      >
        <div className="flex flex-col gap-8">
          {palette.map((ramp) => (
            <div key={ramp.name} className="flex flex-col gap-3">
              <div className="flex items-baseline gap-3">
                <h3 className="type-label capitalize text-fg">{ramp.name}</h3>
                <span className="type-caption text-fg-muted">{ramp.role}</span>
              </div>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                {ramp.swatches.map((swatch) => (
                  <Swatch
                    key={swatch.step}
                    swatch={swatch}
                    anchor={swatch.step === "500"}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="semantic"
        title="Semantic tokens"
        intro={
          <>
            What components use. Each token is a CSS variable (
            <Code>--ws-text-muted</Code>) and a Tailwind utility (
            <Code>text-fg-muted</Code>). Every token is defined for both themes.
          </>
        }
      >
        <div className="flex flex-col gap-10">
          {SEMANTIC_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="type-label text-fg">{group.title}</h3>
              <p className="type-body-sm mt-1 text-fg-muted">
                {group.description}
              </p>
              <Table className="mt-stack-sm min-w-160">
                <TableHeader>
                  <TableRow>
                    <TableHead>Token</TableHead>
                    <TableHead>Utility</TableHead>
                    <TableHead>Dark</TableHead>
                    <TableHead>Light</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {group.tokens.map((token) => (
                    <TableRow key={token}>
                      <TableCell className="font-mono text-12">
                        --ws-{token}
                      </TableCell>
                      <TableCell className="font-mono text-12 text-fg-secondary">
                        {utilityName(token)}
                      </TableCell>
                      {THEMES.map((theme) => (
                        <TableCell
                          key={theme}
                          className={cn(theme, "bg-canvas")}
                        >
                          <TokenChip theme={theme} token={token} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="status"
        title="Status"
        intro={
          <>
            Six families share the same seven roles, so any status can swap into
            any pattern. Money uses <Code>gain</Code> and <Code>loss</Code>,
            which alias success and error today but can change on their own.
            Whether dispute stays a general status is still open.
          </>
        }
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {THEMES.map((theme) => (
            <ThemePane key={theme} theme={theme}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-104 text-left text-12">
                  <thead className="text-fg-muted">
                    <tr>
                      <th className="pb-2 font-medium" />
                      {STATUS_ROLES.map((role) => (
                        <th key={role} className="pb-2 text-center font-medium">
                          {role}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {STATUS.map((s) => (
                      <tr key={s}>
                        <td className="py-2 pr-3 capitalize text-fg-secondary">
                          {s}
                        </td>
                        {STATUS_ROLES.map((role) => (
                          <td key={role} className="px-1 py-2">
                            <span
                              title={`--ws-${s}-${role}: ${primitiveOf(theme, `${s}-${role}`)}`}
                              style={{ background: `var(--ws-${s}-${role})` }}
                              className="mx-auto block h-8 rounded-xs inset-ring inset-ring-line-subtle"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ThemePane>
          ))}
        </div>
      </Section>

      <Section
        id="usage"
        title="Usage"
        intro="Reach for a semantic utility first. These examples use only semantic tokens, so the same markup renders correctly in both themes."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {THEMES.map((theme) => (
            <UsageDemo key={theme} theme={theme} />
          ))}
        </div>
        <Table className="min-w-144">
          <TableHeader>
            <TableRow>
              <TableHead>Need</TableHead>
              <TableHead>Classes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Page background", "bg-canvas, bg-canvas-subtle"],
              [
                "Floating layers, state",
                "bg-surface-elevated (popovers, menus), bg-surface-hover (state); cards and fields have no fill",
              ],
              [
                "Text",
                "text-fg, text-fg-secondary, text-fg-muted, text-fg-disabled",
              ],
              ["Dividers", "border-line, border-line-subtle"],
              ["Checkboxes and radios", "border-line-control"],
              ["Focus", "ring-focus, outline-focus"],
              [
                "Primary action",
                "bg-brand-solid hover:bg-brand-solid-hover text-brand-on-solid",
              ],
              [
                "Status",
                "text-success-text, bg-error-bg-subtle, border-warning-border",
              ],
              ["Money", "text-gain-text, text-loss-text"],
              ["Charts", "fill-chart-1 to fill-chart-6"],
            ].map(([need, classes]) => (
              <TableRow key={need}>
                <TableCell>{need}</TableCell>
                <TableCell className="font-mono text-12 text-fg-secondary">
                  {classes}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section
        id="accessibility"
        title="Accessibility"
        intro="Measured against WCAG 2.2 AA: 4.5:1 for text, 3:1 for control boundaries, focus rings, status indicators and chart colors. The same checks run in CI and block a merge if any pair fails."
      >
        {tightest.length > 0 && (
          <div className="type-body-sm rounded-sm border border-warning-border bg-warning-bg-subtle p-card-sm text-warning-text">
            Close to the line, do not lighten:{" "}
            {tightest.map((t, i) => (
              <span key={`${t.theme}-${t.pair}`}>
                {i > 0 && ", "}
                {t.theme} {t.pair} at {t.ratio.toFixed(2)}:1
              </span>
            ))}
            .
          </div>
        )}
        <Table className="min-w-144">
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead>Needs</TableHead>
              <TableHead>Dark</TableHead>
              <TableHead>Light</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CONTRAST.map((row) => (
              <TableRow key={row.pair}>
                <TableCell className="font-mono text-12 text-fg-secondary">
                  {row.pair}
                </TableCell>
                <TableCell className="font-mono text-12 text-fg-muted">
                  {row.min}:1
                </TableCell>
                <TableCell>
                  <Ratio value={row.dark} min={row.min} />
                </TableCell>
                <TableCell>
                  <Ratio value={row.light} min={row.min} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section id="rules" title="Do and don't">
        <DoDont
          rules={[
            ...RULES.flatMap((r): Rule[] => [
              { good: true, title: r.label, text: r.doNote, example: r.do },
              {
                good: false,
                title: r.label,
                text: r.dontNote,
                example: r.dont,
              },
            ]),
            ...[
              "Don't write raw hex, rgb or hsl values, or arbitrary color classes. ESLint flags them.",
              "Don't use primitives like bg-gold-500 in components when a semantic token fits.",
              "Don't use neutral-* or gray-*. They are temporary aliases to zinc.",
              "Don't edit app/tokens.css. It is generated and CI rejects hand edits.",
              "Don't add a semantic token to one theme only.",
              "Don't use Cryonix colors or --cx-* names. Cryonix is a different brand.",
            ].map((title): Rule => ({ good: false, title })),
          ]}
        />
      </Section>

      <Section
        id="workflow"
        title="Changing colors"
        intro="tokens/color.tokens.json is the only file to edit. Everything else, including this page, is generated from it."
      >
        <Workflow
          steps={[
            [
              "Edit the JSON",
              "Point a semantic token at a different step, for example text-muted at zinc-300.",
            ],
            [
              "Run npm run tokens",
              "Writes app/tokens.css and the Figma files, then checks every contrast pair. It also runs before dev and build.",
            ],
            [
              "Commit everything",
              "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request.",
            ],
          ]}
          note={
            <>
              To retune the palette itself, change an anchor or hue drift in the
              JSON and run <Code>npm run tokens:ramps</Code>. Full guide:{" "}
              <Code>tokens/README.md</Code>.
            </>
          }
        />
      </Section>
    </FoundationPage>
  );
}
