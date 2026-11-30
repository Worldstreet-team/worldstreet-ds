import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Swatch } from "@/components/foundations/Swatch";
import {
  CONTRAST,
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
  (n, row) => n + (row.dark >= row.min ? 1 : 0) + (row.light >= row.min ? 1 : 0),
  0,
);
const tightest = CONTRAST.flatMap((row) =>
  THEMES.map((theme) => ({ theme, pair: row.pair, ratio: row[theme], min: row.min })),
)
  .filter((r) => r.ratio - r.min < 0.1)
  .sort((a, b) => a.ratio - a.min - (b.ratio - b.min));

const Section = ({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-8 border-t border-line-subtle pt-12">
    <h2 className="text-24 font-semibold tracking-tight text-fg">{title}</h2>
    {intro && <p className="mt-2 max-w-2xl text-14 text-fg-muted">{intro}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface-hover px-1.5 py-0.5 font-mono text-[12px] text-fg-secondary">
    {children}
  </code>
);

const ThemePane = ({
  theme,
  className,
  children,
}: {
  theme: Theme;
  className?: string;
  children: ReactNode;
}) => (
  <div className={cn(theme, "rounded-2xl bg-canvas p-5 text-fg inset-ring inset-ring-line-subtle", className)}>
    <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
      {theme}
    </span>
    {children}
  </div>
);

const TokenChip = ({ theme, token }: { theme: Theme; token: string }) => (
  <div className={cn(theme, "flex items-center gap-2.5")}>
    <span
      style={{ background: `var(--ws-${token})` }}
      className="size-8 shrink-0 rounded-md inset-ring inset-ring-line"
    />
    <span className="flex min-w-0 flex-col">
      <span className="truncate text-12 text-fg-secondary">{primitiveOf(theme, token)}</span>
      <span className="font-mono text-[11px] text-fg-muted">{hexOf(theme, token)}</span>
    </span>
  </div>
);

const Ratio = ({ value, min }: { value: number; min: number }) => {
  const pass = value >= min;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-12",
        pass ? "bg-success-bg-subtle text-success-text" : "bg-error-bg-subtle text-error-text",
      )}
    >
      {value.toFixed(2)}
      <span aria-hidden>{pass ? "✓" : "✕"}</span>
      <span className="sr-only">{pass ? "passes" : "fails"}</span>
    </span>
  );
};

const UsageDemo = ({ theme }: { theme: Theme }) => (
  <ThemePane theme={theme} className="flex flex-col gap-5">
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className="rounded-lg bg-brand-solid px-4 py-2 text-14 font-medium text-brand-on-solid hover:bg-brand-solid-hover"
      >
        Add money
      </button>
      <button
        type="button"
        className="rounded-lg border border-line-control bg-surface-default px-4 py-2 text-14 font-medium text-fg hover:bg-surface-hover"
      >
        Cancel
      </button>
    </div>
    <label className="flex flex-col gap-1.5 text-14">
      <span className="text-fg-secondary">Amount</span>
      <input
        readOnly
        value="25,000"
        className="rounded-lg border border-line-control bg-surface-default px-3 py-2 text-fg outline-none focus-visible:ring-2 focus-visible:ring-focus"
      />
      <span className="text-12 text-fg-muted">Fees are shown before you confirm.</span>
    </label>
    <div className="flex flex-wrap gap-2 text-12 font-medium">
      {STATUS.slice(0, 5).map((s) => (
        <span
          key={s}
          style={{
            background: `var(--ws-${s}-bg-subtle)`,
            color: `var(--ws-${s}-text)`,
            borderColor: `var(--ws-${s}-border)`,
          }}
          className="rounded-full border px-2.5 py-1 capitalize"
        >
          {s}
        </span>
      ))}
    </div>
    <div className="flex items-baseline justify-between rounded-xl bg-surface-default p-4 inset-ring inset-ring-line-subtle">
      <span className="text-14 text-fg-muted">Portfolio today</span>
      <span className="flex gap-3 font-mono text-14">
        <span className="text-gain-text">+2.4%</span>
        <span className="text-loss-text">-₦1,200</span>
      </span>
    </div>
  </ThemePane>
);

const RULES: { label: string; do: ReactNode; dont: ReactNode; doNote: string; dontNote: string }[] = [
  {
    label: "Text on gold",
    do: (
      <span className="rounded-lg bg-brand-solid px-4 py-2 text-14 font-medium text-brand-on-solid">
        Continue
      </span>
    ),
    dont: (
      <span className="rounded-lg bg-brand-solid px-4 py-2 text-14 font-medium text-white">Continue</span>
    ),
    doNote: "Use text-brand-on-solid. Dark text on gold passes at 10:1.",
    dontNote: "White on gold fails contrast.",
  },
  {
    label: "Control borders",
    do: (
      <span className="w-full rounded-lg border border-line-control bg-surface-default px-3 py-2 text-14 text-fg-muted">
        Email address
      </span>
    ),
    dont: (
      <span className="w-full rounded-lg border border-line-subtle bg-surface-default px-3 py-2 text-14 text-fg-muted">
        Email address
      </span>
    ),
    doNote: "Inputs use border-line-control, at least 3:1 against the page.",
    dontNote: "A decorative border makes the field hard to find.",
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
    do: <span className="text-14 font-medium text-brand-text">View statement</span>,
    dont: <span className="text-14 font-medium text-gold-400">View statement</span>,
    doNote: "text-brand-text steps darker in light mode so it stays readable.",
    dontNote: "A fixed primitive is unreadable on white.",
  },
];

const NAV = [
  ["overview", "Overview"],
  ["palette", "Palette"],
  ["semantic", "Semantic tokens"],
  ["status", "Status"],
  ["usage", "Usage"],
  ["accessibility", "Accessibility"],
  ["rules", "Do and don't"],
  ["workflow", "Changing colors"],
] as const;

export default function ColorPage() {
  return (
    <div className="no-scrollbar h-full overflow-y-auto">
      <article className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-14 sm:px-8">
        <header id="overview" className="flex flex-col gap-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-text">
            Foundations
          </span>
          <h1 className="text-40 font-semibold tracking-tight text-fg sm:text-48">Color</h1>
          <p className="max-w-2xl text-16 text-fg-secondary">
            One gold, one cool neutral and six status hues, built in OKLCH for Tailwind CSS v4. Dark is
            the default theme. Every value on this page is read from <Code>tokens/color.tokens.json</Code>,
            so it always matches the code.
          </p>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [palette.length, "Color ramps"],
              [TOKEN_COUNT.primitives, "Primitive tokens"],
              [TOKEN_COUNT.semantic, "Semantic tokens"],
              [`${passCount}/${CONTRAST.length * 2}`, "WCAG 2.2 AA pairs"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl bg-surface-default p-4 inset-ring inset-ring-line-subtle">
                <dt className="text-12 text-fg-muted">{label}</dt>
                <dd className="mt-1 text-24 font-semibold text-fg">{value}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-2 text-14">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-fg-muted hover:text-fg">
                {label}
              </a>
            ))}
          </nav>
        </header>

        <Section
          id="architecture"
          title="How it is built"
          intro="Three tiers. Components only touch semantic or component tokens. Themes swap the semantic tier, so a component never needs to know which theme is active."
        >
          <ol className="grid gap-3 md:grid-cols-3">
            {[
              ["Primitive", "gold-500", "Raw palette steps. Named by hue and step. Never used directly in components."],
              ["Semantic", "brand-solid", "Named by role. Points at a primitive, with a value for dark and for light."],
              ["Component", "bg-primary, button", "Utilities and component tokens built on semantic tokens."],
            ].map(([tier, example, text], i) => (
              <li key={tier} className="flex flex-col gap-2 rounded-xl bg-surface-default p-5 inset-ring inset-ring-line-subtle">
                <span className="text-12 text-fg-muted">Tier {i + 1}</span>
                <span className="text-20 font-semibold text-fg">{tier}</span>
                <Code>{example}</Code>
                <p className="text-14 text-fg-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="palette"
          title="Palette"
          intro="Eight ramps of eleven steps. Step 500 is the anchor and keeps its exact value; brand gold is the gold 500. Gold, amber and orange warm toward bronze as they darken. Zinc stays cool so gold stands apart. Click a swatch to copy its hex."
        >
          <div className="flex flex-col gap-8">
            {palette.map((ramp) => (
              <div key={ramp.name} className="flex flex-col gap-3">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-14 font-semibold capitalize text-fg">{ramp.name}</h3>
                  <span className="text-12 text-fg-muted">{ramp.role}</span>
                </div>
                <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                  {ramp.swatches.map((swatch) => (
                    <Swatch key={swatch.step} swatch={swatch} anchor={swatch.step === "500"} />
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
              What components use. Each token is a CSS variable (<Code>--ws-text-muted</Code>) and a
              Tailwind utility (<Code>text-fg-muted</Code>). Every token is defined for both themes.
            </>
          }
        >
          <div className="flex flex-col gap-10">
            {SEMANTIC_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-14 font-semibold text-fg">{group.title}</h3>
                <p className="mt-1 text-14 text-fg-muted">{group.description}</p>
                <div className="mt-4 overflow-x-auto rounded-xl inset-ring inset-ring-line-subtle">
                  <table className="w-full min-w-[640px] text-left text-14">
                    <thead className="text-12 text-fg-muted">
                      <tr className="border-b border-line-subtle">
                        <th className="px-4 py-2.5 font-medium">Token</th>
                        <th className="px-4 py-2.5 font-medium">Utility</th>
                        <th className="px-4 py-2.5 font-medium">Dark</th>
                        <th className="px-4 py-2.5 font-medium">Light</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.tokens.map((token) => (
                        <tr key={token} className="border-b border-line-subtle last:border-0">
                          <td className="px-4 py-3 font-mono text-12 text-fg">--ws-{token}</td>
                          <td className="px-4 py-3 font-mono text-12 text-fg-secondary">{utilityName(token)}</td>
                          {THEMES.map((theme) => (
                            <td key={theme} className={cn(theme, "bg-canvas px-4 py-3")}>
                              <TokenChip theme={theme} token={token} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="status"
          title="Status"
          intro={
            <>
              Six families share the same seven roles, so any status can swap into any pattern. Money uses{" "}
              <Code>gain</Code> and <Code>loss</Code>, which alias success and error today but can change on
              their own. Whether dispute stays a general status is still open.
            </>
          }
        >
          <div className="grid gap-4 lg:grid-cols-2">
            {THEMES.map((theme) => (
              <ThemePane key={theme} theme={theme}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-12">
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
                          <td className="py-1.5 pr-3 capitalize text-fg-secondary">{s}</td>
                          {STATUS_ROLES.map((role) => (
                            <td key={role} className="px-1 py-1.5">
                              <span
                                title={`--ws-${s}-${role}: ${primitiveOf(theme, `${s}-${role}`)}`}
                                style={{ background: `var(--ws-${s}-${role})` }}
                                className="mx-auto block h-7 rounded-md inset-ring inset-ring-line-subtle"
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
          <div className="mt-6 overflow-x-auto rounded-xl inset-ring inset-ring-line-subtle">
            <table className="w-full min-w-[560px] text-left text-14">
              <thead className="text-12 text-fg-muted">
                <tr className="border-b border-line-subtle">
                  <th className="px-4 py-2.5 font-medium">Need</th>
                  <th className="px-4 py-2.5 font-medium">Classes</th>
                </tr>
              </thead>
              <tbody className="text-fg-secondary">
                {[
                  ["Page background", "bg-canvas, bg-canvas-subtle"],
                  ["Cards, inputs, panels", "bg-surface-default, bg-surface-hover, bg-surface-elevated"],
                  ["Text", "text-fg, text-fg-secondary, text-fg-muted, text-fg-disabled"],
                  ["Dividers", "border-line, border-line-subtle"],
                  ["Inputs and controls", "border-line-control"],
                  ["Focus", "ring-focus, outline-focus"],
                  ["Primary action", "bg-brand-solid hover:bg-brand-solid-hover text-brand-on-solid"],
                  ["Status", "text-success-text, bg-error-bg-subtle, border-warning-border"],
                  ["Money", "text-gain-text, text-loss-text"],
                  ["Charts", "fill-chart-1 to fill-chart-6"],
                ].map(([need, classes]) => (
                  <tr key={need} className="border-b border-line-subtle last:border-0">
                    <td className="px-4 py-3 text-fg">{need}</td>
                    <td className="px-4 py-3 font-mono text-12">{classes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="accessibility"
          title="Accessibility"
          intro="Measured against WCAG 2.2 AA: 4.5:1 for text, 3:1 for control boundaries, focus rings, status indicators and chart colors. The same checks run in CI and block a merge if any pair fails."
        >
          {tightest.length > 0 && (
            <div className="mb-6 rounded-xl border border-warning-border bg-warning-bg-subtle p-4 text-14 text-warning-text">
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
          <div className="overflow-x-auto rounded-xl inset-ring inset-ring-line-subtle">
            <table className="w-full min-w-[560px] text-left text-14">
              <thead className="text-12 text-fg-muted">
                <tr className="border-b border-line-subtle">
                  <th className="px-4 py-2.5 font-medium">Pair</th>
                  <th className="px-4 py-2.5 font-medium">Needs</th>
                  <th className="px-4 py-2.5 font-medium">Dark</th>
                  <th className="px-4 py-2.5 font-medium">Light</th>
                </tr>
              </thead>
              <tbody>
                {CONTRAST.map((row) => (
                  <tr key={row.pair} className="border-b border-line-subtle last:border-0">
                    <td className="px-4 py-2.5 font-mono text-12 text-fg-secondary">{row.pair}</td>
                    <td className="px-4 py-2.5 font-mono text-12 text-fg-muted">{row.min}:1</td>
                    <td className="px-4 py-2.5">
                      <Ratio value={row.dark} min={row.min} />
                    </td>
                    <td className="px-4 py-2.5">
                      <Ratio value={row.light} min={row.min} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="rules" title="Do and don't">
          <div className="flex flex-col gap-6">
            {RULES.map((rule) => (
              <div key={rule.label}>
                <h3 className="mb-3 text-14 font-semibold text-fg">{rule.label}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Do", rule.do, rule.doNote, "border-success-border", "text-success-text"],
                    ["Don't", rule.dont, rule.dontNote, "border-error-border", "text-error-text"],
                  ].map(([kind, example, note, border, tone]) => (
                    <figure
                      key={kind as string}
                      className={cn("flex flex-col overflow-hidden rounded-xl border-t-2 bg-surface-default", border as string)}
                    >
                      <div className="flex min-h-24 items-center justify-center p-6">{example}</div>
                      <figcaption className="border-t border-line-subtle px-4 py-3 text-14">
                        <span className={cn("font-semibold", tone as string)}>{kind}</span>
                        <span className="text-fg-muted"> {note}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
            <ul className="grid gap-2 rounded-xl bg-surface-default p-5 text-14 text-fg-secondary inset-ring inset-ring-line-subtle sm:grid-cols-2">
              {[
                "Don't write raw hex, rgb or hsl values, or arbitrary color classes. ESLint flags them.",
                "Don't use primitives like bg-gold-500 in components when a semantic token fits.",
                "Don't use neutral-* or gray-*. They are temporary aliases to zinc.",
                "Don't edit app/tokens.css. It is generated and CI rejects hand edits.",
                "Don't add a semantic token to one theme only.",
                "Don't use Cryonix colors or --cx-* names. Cryonix is a different brand.",
              ].map((text) => (
                <li key={text} className="flex gap-2">
                  <span aria-hidden className="text-error-text">✕</span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="workflow"
          title="Changing colors"
          intro="tokens/color.tokens.json is the only file to edit. Everything else, including this page, is generated from it."
        >
          <ol className="grid gap-3 md:grid-cols-3">
            {[
              ["Edit the JSON", "Point a semantic token at a different step, for example text-muted at zinc-300."],
              ["Run npm run tokens", "Writes app/tokens.css and the Figma files, then checks every contrast pair. It also runs before dev and build."],
              ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
            ].map(([title, text], i) => (
              <li key={title} className="flex flex-col gap-2 rounded-xl bg-surface-default p-5 inset-ring inset-ring-line-subtle">
                <span className="flex size-6 items-center justify-center rounded-full bg-brand-solid text-12 font-semibold text-brand-on-solid">
                  {i + 1}
                </span>
                <span className="font-semibold text-fg">{title}</span>
                <p className="text-14 text-fg-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-14 text-fg-muted">
            To retune the palette itself, change an anchor or hue drift in the JSON and run{" "}
            <Code>npm run tokens:ramps</Code>. Full guide: <Code>tokens/README.md</Code>.
          </p>
        </Section>
      </article>
    </div>
  );
}
