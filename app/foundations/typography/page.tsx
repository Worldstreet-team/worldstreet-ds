import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { SurfaceProvider, SurfaceToggle, Specimen } from "@/components/foundations/SurfaceSwitch";
import {
  ACCESS_RULES,
  EXCEPTIONS,
  FAMILIES,
  MAX_WEIGHT,
  MOBILE_BELOW_PX,
  SCALE,
  SIZES,
  STYLES,
  TRACKING,
  WEIGHTS,
  fmtStyle,
  type ResolvedStyle,
} from "@/lib/typography-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Typography",
  description:
    "The WorldStreet type system: fonts, surfaces, type styles, scale, the 4px grid, usage, accessibility and rules.",
};

const SAMPLE: Record<string, string> = {
  display: "Money that moves",
  "display-number": "₦2,480,150.00",
  "heading-1": "Portfolio overview",
  "heading-2": "Recent activity",
  "heading-3": "Savings goal",
  "heading-4": "Transfer details",
  lead: "Send, save and invest from one account, with every fee shown before you confirm.",
  body: "Transfers to other WorldStreet accounts arrive instantly. Bank transfers usually land within a few minutes, and you get a receipt for every one.",
  "body-sm": "Last updated 2 minutes ago. Rates refresh every 30 seconds while this page is open.",
  label: "Add money",
  "label-sm": "Verified",
  caption: "Fees are shown before you confirm.",
  overline: "Account summary",
  code: "0x8f3a91c2d4e5b6a7f8091a2b3c4d5e6f7a8bc21e",
};

const GROUPS: [string, string[]][] = [
  ["Display", ["display", "display-number"]],
  ["Headings", ["heading-1", "heading-2", "heading-3", "heading-4"]],
  ["Reading", ["lead", "body", "body-sm"]],
  ["Interface", ["label", "label-sm", "caption", "overline"]],
  ["Code", ["code"]],
];

const FAMILY_ROLE: Record<string, string> = { ui: "App surface", brand: "Marketing surface", mono: "Code, both surfaces" };

const spec = (s: ResolvedStyle) =>
  [
    s.familyName,
    `${fmtStyle(s)}px`,
    `weight ${s.weight}`,
    `tracking ${s.tracking}`,
    s.numeric && "tabular",
    s.uppercase && "uppercase",
  ]
    .filter(Boolean)
    .join(" · ");

// 4px baseline lines, drawn with the subtle border token
const GRID: CSSProperties = {
  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 calc(${SCALE.grid}px - 1px), var(--ws-border-subtle) calc(${SCALE.grid}px - 1px) ${SCALE.grid}px)`,
};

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
  <section id={id} className="scroll-mt-20 border-t border-line-subtle pt-12">
    <h2 className="type-heading-2 text-fg">{title}</h2>
    {intro && <p className="type-body-sm mt-2 max-w-2xl text-fg-muted">{intro}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface-hover px-1.5 py-0.5 font-mono text-12 text-fg-secondary">{children}</code>
);

// left label column + full-width specimen, stacked on small screens
const Row = ({ label, meta, children }: { label: ReactNode; meta?: ReactNode; children: ReactNode }) => (
  <div className="grid gap-x-8 gap-y-3 border-b border-line-subtle py-6 last:border-0 md:grid-cols-[11rem_1fr]">
    <div className="flex flex-col gap-1">
      {label}
      {meta && <span className="type-caption text-fg-muted">{meta}</span>}
    </div>
    <div className="min-w-0">{children}</div>
  </div>
);

const Check = ({ pass, children }: { pass: boolean; children: ReactNode }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-12",
      pass ? "bg-success-bg-subtle text-success-text" : "bg-error-bg-subtle text-error-text",
    )}
  >
    {children}
    <span aria-hidden>{pass ? "✓" : "✕"}</span>
    <span className="sr-only">{pass ? "passes" : "fails"}</span>
  </span>
);

const AppDemo = () => (
  <div data-surface="app" className="rounded-2xl bg-canvas p-6 text-fg inset-ring inset-ring-line-subtle">
    <span className="type-overline text-fg-muted">App surface · Geist</span>
    <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="type-heading-3 text-fg">Main account</h3>
          <p className="type-caption mt-1 text-fg-muted">Total balance</p>
          <p className="type-display-number mt-1 text-fg">₦2,480,150.00</p>
          <p className="type-label-sm mt-1 text-gain-text">+2.4% today</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="type-label rounded-lg bg-brand-solid px-4 py-2 text-brand-on-solid hover:bg-brand-solid-hover">
            Add money
          </button>
          <button
            type="button"
            className="type-label rounded-lg border border-line-control bg-surface-default px-4 py-2 text-fg hover:bg-surface-hover"
          >
            Send
          </button>
        </div>
        <p className="type-body-sm text-fg-muted">Transfers to other WorldStreet accounts arrive instantly.</p>
      </div>
      <div className="rounded-xl bg-surface-default inset-ring inset-ring-line-subtle">
        <div className="type-overline flex justify-between border-b border-line-subtle px-4 py-2 text-fg-muted">
          <span>Activity</span>
          <span>Amount</span>
        </div>
        {[
          ["Salary, Acme Ltd", "Today, 09:12", "+₦850,000.00", "text-gain-text"],
          ["Rent, Lekki Gardens", "Yesterday", "-₦400,000.00", "text-loss-text"],
          ["Airtime", "28 Nov", "-₦1,000.00", "text-loss-text"],
          ["Interest", "27 Nov", "+₦11,240.50", "text-gain-text"],
        ].map(([title, when, amount, tone]) => (
          <div key={title} className="flex items-center justify-between gap-4 border-b border-line-subtle px-4 py-3 last:border-0">
            <span className="flex flex-col">
              <span className="type-label text-fg">{title}</span>
              <span className="type-caption text-fg-muted">{when}</span>
            </span>
            <span className={cn("type-body-sm tabular-nums", tone)}>{amount}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MarketingDemo = () => (
  <div data-surface="marketing" className="rounded-2xl bg-canvas p-6 text-fg inset-ring inset-ring-line-subtle sm:p-10">
    <span className="type-overline text-brand-text">Marketing surface · Manrope</span>
    <h3 className="type-display mt-6 max-w-3xl text-fg">Money that moves</h3>
    <p className="type-lead mt-4 max-w-xl text-fg-secondary">
      Send, save and invest from one account, with every fee shown before you confirm.
    </p>
    <div className="mt-6 flex flex-wrap gap-2">
      <span className="type-label rounded-lg bg-brand-solid px-4 py-2 text-brand-on-solid">Open an account</span>
      <span className="type-label rounded-lg border border-line-control px-4 py-2 text-fg">See pricing</span>
    </div>
    <div className="mt-10 grid gap-6 border-t border-line-subtle pt-8 sm:grid-cols-3">
      {[
        ["Instant transfers", "To any WorldStreet account, any time of day."],
        ["No hidden fees", "Every charge is shown before you pay."],
        ["Interest daily", "Savings earn from the day you deposit."],
      ].map(([title, text]) => (
        <div key={title}>
          <p className="type-heading-4 text-fg">{title}</p>
          <p className="type-body mt-1 text-fg-muted">{text}</p>
        </div>
      ))}
    </div>
  </div>
);

const RULES: { label: string; do: ReactNode; dont: ReactNode; doNote: string; dontNote: string }[] = [
  {
    label: "Use a type style",
    do: <span className="type-label rounded-lg bg-brand-solid px-4 py-2 text-brand-on-solid">Continue</span>,
    dont: (
      <span style={{ fontSize: "13px", fontWeight: 700 }} className="rounded-lg bg-brand-solid px-4 py-2 text-brand-on-solid">
        Continue
      </span>
    ),
    doNote: "type-label sets size, weight, line height and tracking together.",
    dontNote: "13px is off the scale, and 700 is above the semibold limit.",
  },
  {
    label: "Numbers in columns",
    do: (
      <span className="type-body flex flex-col items-end tabular-nums">
        <span>₦1,111.11</span>
        <span>₦8,888.88</span>
      </span>
    ),
    dont: (
      <span className="type-body flex flex-col items-end" style={{ fontVariantNumeric: "proportional-nums" }}>
        <span>₦1,111.11</span>
        <span>₦8,888.88</span>
      </span>
    ),
    doNote: "Tabular figures line up, so amounts are easy to compare.",
    dontNote: "Proportional figures shift with each digit.",
  },
  {
    label: "One surface per screen",
    do: (
      <span data-surface="app" className="flex flex-col">
        <span className="type-heading-3 text-fg">Savings goal</span>
        <span className="type-body-sm text-fg-muted">₦120,000 of ₦500,000</span>
      </span>
    ),
    dont: (
      <span data-surface="app" className="flex flex-col">
        <span className="type-heading-3 text-fg" style={{ fontFamily: "var(--ws-font-family-brand)" }}>
          Savings goal
        </span>
        <span className="type-body-sm text-fg-muted">₦120,000 of ₦500,000</span>
      </span>
    ),
    doNote: "The surface picks one font for the whole page.",
    dontNote: "Manrope headings over Geist text: two sans-serifs on one screen.",
  },
  {
    label: "Stay on the grid",
    do: (
      <p style={GRID} className="type-body max-w-xs text-fg-secondary">
        Transfers to other WorldStreet accounts arrive instantly.
      </p>
    ),
    dont: (
      <p style={{ ...GRID, fontSize: "15px", lineHeight: 1.7 }} className="max-w-xs text-fg-secondary">
        Transfers to other WorldStreet accounts arrive instantly.
      </p>
    ),
    doNote: "type-body is 16/24: every line sits on the 4px grid.",
    dontNote: "15px at 1.7 makes 25.5px lines that drift off the grid.",
  },
];

// tracking samples at the size each value is meant for
const TRACKING_SAMPLE: Record<string, { size: string; text: string; upper?: boolean }> = {
  tighter: { size: "--text-60", text: "Money that moves" },
  tight: { size: "--text-32", text: "Portfolio overview" },
  snug: { size: "--text-20", text: "Send, save and invest" },
  normal: { size: "--text-16", text: "Transfers arrive instantly." },
  wide: { size: "--text-12", text: "Updated 2 minutes ago" },
  wider: { size: "--text-12", text: "Account summary", upper: true },
};

const NAV = [
  ["fonts", "Fonts"],
  ["styles", "Type styles"],
  ["scale", "Scale"],
  ["grid", "4px grid"],
  ["tracking", "Tracking"],
  ["in-context", "In context"],
  ["choosing", "Choosing a style"],
  ["accessibility", "Accessibility"],
  ["rules", "Do and don't"],
  ["workflow", "Changing type"],
] as const;

export default function TypographyPage() {
  return (
    <SurfaceProvider>
      <div className="no-scrollbar h-full overflow-y-auto">
        <article className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-14 sm:px-8">
          <header className="flex flex-col gap-6">
            <span className="type-overline text-brand-text">Foundations</span>
            <h1 className="type-heading-1 text-fg">Typography</h1>
            <p className="type-body max-w-2xl text-fg-secondary">
              Two surfaces, one set of styles, all on the {SCALE.grid}px grid. The product uses Geist, marketing pages
              use Manrope, and code uses Geist Mono. Components only name a <Code>type-*</Code> style; the surface
              picks the font and sizes. Every value here is read from <Code>tokens/typography.tokens.json</Code>.
            </p>

            <div className="grid overflow-hidden rounded-2xl inset-ring inset-ring-line-subtle md:grid-cols-2">
              {(
                [
                  ["app", "Geist", "Dashboards, portals, product UI. The default.", "Narrow, so tables and panels fit more per line."],
                  ["marketing", "Manrope", "Landing and brand pages.", "Set data-surface=\"marketing\" on the page root."],
                ] as const
              ).map(([surface, name, use, note]) => (
                <div
                  key={surface}
                  data-surface={surface}
                  className="flex flex-col gap-4 bg-canvas p-6 not-last:border-b not-last:border-line-subtle md:not-last:border-r md:not-last:border-b-0"
                >
                  <span className="type-overline text-fg-muted">{surface === "app" ? "App" : "Marketing"}</span>
                  <span className="font-sans text-76 leading-none font-medium tracking-tight text-fg">Aa</span>
                  <div>
                    <p className="type-heading-3 text-fg">{name}</p>
                    <p className="type-body-sm text-fg-secondary">{use}</p>
                    <p className="type-caption mt-1 text-fg-muted">{note}</p>
                  </div>
                </div>
              ))}
            </div>

            <nav aria-label="On this page" className="type-body-sm flex flex-wrap gap-x-4 gap-y-2">
              {NAV.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="text-fg-muted hover:text-fg">
                  {label}
                </a>
              ))}
            </nav>
          </header>

          <Section
            id="fonts"
            title="Fonts"
            intro={`Three variable fonts, used from 300 to ${MAX_WEIGHT}. Nothing goes above semibold. Light (300) is for marketing display figures only. Each stack ends in system fonts, so text stays readable if a web font fails to load.`}
          >
            <div className="flex flex-col">
              {FAMILIES.map((f) => (
                <div
                  key={f.name}
                  style={{ fontFamily: `var(${f.cssVar})` }}
                  className="grid gap-8 border-b border-line-subtle py-8 first:pt-0 last:border-0 md:grid-cols-[11rem_1fr]"
                >
                  <div className="flex flex-col gap-3">
                    <span className="text-76 leading-none text-fg">Aa</span>
                    <div className="font-sans">
                      <p className="type-heading-4 text-fg">{f.primary}</p>
                      <p className="type-caption text-fg-muted">{FAMILY_ROLE[f.name]}</p>
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-6">
                    <ul className="flex flex-col gap-1">
                      {WEIGHTS.filter((w) => f.name === "brand" || w.name !== "light").map((w) => (
                        <li key={w.name} className="flex items-baseline gap-4">
                          <span className="type-caption w-24 shrink-0 font-sans tabular-nums text-fg-muted">
                            {w.value} {w.name}
                          </span>
                          <span style={{ fontWeight: w.value }} className="truncate text-24 text-fg">
                            {f.name === "mono" ? "const balance = 2480150;" : "Send, save and invest"}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-16 break-all text-fg-secondary">
                      ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz
                      <br />
                      <span className="tabular-nums">0123456789 ₦ $ € £ % + − × ÷ = @ # &amp;</span>
                    </p>
                    <p className="type-caption font-sans text-fg-muted">
                      <code className="font-mono">{f.cssVar}</code> · falls back to {f.stack.slice(1).join(", ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 bg-canvas/90 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
            <SurfaceToggle />
            <span className="type-caption text-fg-muted">Switches the type styles below.</span>
          </div>

          <Section
            id="styles"
            title="Type styles"
            intro={
              <>
                What components use. Each style sets family, size, weight, line height and tracking together. Shown at
                real size; values are size/line height in px at default zoom, stored in rem. Mobile sizes apply below{" "}
                {MOBILE_BELOW_PX}px.
              </>
            }
          >
            <Specimen className="flex flex-col gap-12">
              {GROUPS.map(([group, names]) => (
                <div key={group}>
                  <h3 className="type-overline border-b border-line pb-2 text-fg-muted">{group}</h3>
                  {names.map((name) => {
                    const style = STYLES.find((s) => s.name === name)!;
                    return (
                      <Row
                        key={name}
                        label={<code className="font-mono text-16 text-fg">{style.utility}</code>}
                        meta={style.use}
                      >
                        <p className={cn(style.utility, "break-words text-fg")}>{SAMPLE[name]}</p>
                        <p className="type-caption mt-3 tabular-nums text-fg-muted in-data-[surface=marketing]:hidden">
                          {spec(style.app)}
                        </p>
                        <p className="type-caption mt-3 hidden tabular-nums text-fg-muted in-data-[surface=marketing]:block">
                          {spec(style.marketing)}
                        </p>
                      </Row>
                    );
                  })}
                </div>
              ))}
            </Specimen>
          </Section>

          <Section
            id="scale"
            title="Scale"
            intro={
              <>
                One rule: start at {SCALE.base}px, multiply by {SCALE.ratio} (a major third) for each step, and round to
                the nearest {SCALE.grid}px. A major third keeps every step clearly different after rounding. One size is
                added by hand: {EXCEPTIONS.map((px) => `${px}px`).join(", ")}, for labels, inputs and table cells where
                16px is too big. The Tailwind default sizes are turned off, so only these {SIZES.length} exist.
              </>
            }
          >
            <div className="mb-6 rounded-xl bg-surface-default p-4 font-mono text-12 text-fg-secondary inset-ring inset-ring-line-subtle">
              size = round({SCALE.base} × {SCALE.ratio}<sup>n</sup> ÷ {SCALE.grid}) × {SCALE.grid}
            </div>
            {SIZES.map((s) => (
              <div
                key={s.name}
                className={cn(
                  "grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-line-subtle py-4 last:border-0 sm:grid-cols-[11rem_1fr]",
                  s.exception && "-mx-4 bg-surface-default px-4",
                )}
              >
                <span className="flex flex-col">
                  <code className="font-mono text-16 text-fg">{s.utility}</code>
                  <span className="type-caption tabular-nums text-fg-muted">
                    {s.exception ? "exception" : `n=${s.step} · ${s.exact}`} → {s.px}/{s.linePx}
                  </span>
                </span>
                <span
                  style={{ fontSize: `var(--text-${s.name})`, lineHeight: `var(--text-${s.name}--line-height)` }}
                  className="min-w-0 font-sans break-words text-fg"
                >
                  Money that moves
                </span>
              </div>
            ))}
          </Section>

          <Section
            id="grid"
            title="4px grid"
            intro={`Every line height is a multiple of ${SCALE.grid}px, so text lines up with the ${SCALE.grid * 2}px layout and spacing grid. Sizes are too, except ${EXCEPTIONS.join(", ")}px, which still sits on a ${SIZES.find((s) => s.exception)?.linePx}px line. Line heights are stored as exact ratios (24 / 16), so they stay on the grid at any zoom.`}
          >
            <Specimen className="grid gap-4 md:grid-cols-2">
              <div style={GRID} className="rounded-xl p-6 inset-ring inset-ring-line-subtle">
                <p className="type-overline text-fg-muted">Savings</p>
                <p className="type-heading-2 mt-2 text-fg">Recent activity</p>
                <p className="type-body mt-2 text-fg-secondary">{SAMPLE.body}</p>
                <p className="type-caption mt-2 text-fg-muted">{SAMPLE.caption}</p>
              </div>
              <ul className="flex flex-col">
                {SIZES.map((s) => (
                  <li key={s.name} className="flex items-baseline justify-between border-b border-line-subtle py-2 last:border-0">
                    <span className="type-body-sm text-fg-secondary">{s.px}px text</span>
                    <span className="type-body-sm font-mono tabular-nums text-fg-muted">
                      {s.linePx}px line = {s.linePx / SCALE.grid} × {SCALE.grid}
                    </span>
                  </li>
                ))}
              </ul>
            </Specimen>
          </Section>

          <Section
            id="tracking"
            title="Tracking"
            intro="Tracking is in em, so it scales with the text. Large text is pulled in, small uppercase labels are opened up."
          >
            <Specimen>
              {TRACKING.map((t) => {
                const sample = TRACKING_SAMPLE[t.name];
                return (
                  <Row key={t.name} label={<code className="font-mono text-16 text-fg">{t.utility}</code>} meta={t.value}>
                    <p
                      style={{ fontSize: `var(${sample.size})`, letterSpacing: t.value, lineHeight: 1.2 }}
                      className={cn("font-sans break-words text-fg", sample.upper && "font-semibold uppercase")}
                    >
                      {sample.text}
                    </p>
                  </Row>
                );
              })}
            </Specimen>
          </Section>

          <Section id="in-context" title="In context" intro="The same type-* classes on both. Only the data-surface attribute differs.">
            <div className="flex flex-col gap-6">
              <AppDemo />
              <MarketingDemo />
            </div>
          </Section>

          <Section id="choosing" title="Choosing a style">
            <div className="overflow-x-auto rounded-xl inset-ring inset-ring-line-subtle">
              <table className="type-body-sm w-full min-w-[560px] text-left">
                <thead className="type-caption text-fg-muted">
                  <tr className="border-b border-line-subtle">
                    <th className="px-4 py-2 font-medium">Need</th>
                    <th className="px-4 py-2 font-medium">Classes</th>
                  </tr>
                </thead>
                <tbody className="text-fg-secondary">
                  {[
                    ["Hero headline, one per page", "type-display"],
                    ["Balances and hero figures", "type-display-number"],
                    ["Page title", "type-heading-1"],
                    ["Section and card titles", "type-heading-2, type-heading-3, type-heading-4"],
                    ["Paragraphs", "type-body, type-lead"],
                    ["Table cells, dense UI text", "type-body-sm"],
                    ["Buttons, inputs, tabs, nav", "type-label (inputs show 16px on touch screens)"],
                    ["Badges, compact controls", "type-label-sm"],
                    ["Timestamps, helper text", "type-caption"],
                    ["Eyebrows, column headers", "type-overline"],
                    ["Amounts in tables", "type-body-sm tabular-nums"],
                    ["Code, hashes, addresses", "type-code, font-mono"],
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
            intro="Sizes are in rem and line heights are ratios, so text follows browser zoom and the user's font size setting (WCAG 2.2, 1.4.4 and 1.4.12). These rules are checked on both surfaces, including mobile sizes, and the same checks run in CI."
          >
            <ul className="flex flex-col">
              {ACCESS_RULES.map((r) => (
                <li
                  key={r.rule}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle py-4 last:border-0"
                >
                  <span className="flex flex-col">
                    <span className="type-label text-fg">{r.rule}</span>
                    <span className="type-caption text-fg-muted">{r.detail}</span>
                  </span>
                  <Check pass={r.passed === r.total}>
                    {r.passed}/{r.total}
                  </Check>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="rules" title="Do and don't">
            <div className="flex flex-col gap-6">
              {RULES.map((rule) => (
                <div key={rule.label}>
                  <h3 className="type-heading-4 mb-3 text-fg">{rule.label}</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["Do", rule.do, rule.doNote, "border-success-border", "text-success-text"],
                      ["Don't", rule.dont, rule.dontNote, "border-error-border", "text-error-text"],
                    ].map(([kind, example, note, border, tone]) => (
                      <figure
                        key={kind as string}
                        className={cn("flex flex-col overflow-hidden rounded-xl border-t-2 bg-surface-default", border as string)}
                      >
                        <div className="flex min-h-24 items-center justify-center p-6 text-fg">{example}</div>
                        <figcaption className="type-body-sm border-t border-line-subtle px-4 py-3">
                          <span className={cn("font-semibold", tone as string)}>{kind}</span>
                          <span className="text-fg-muted"> {note}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
              <ul className="type-body-sm grid gap-2 text-fg-secondary sm:grid-cols-2">
                {[
                  "Don't use arbitrary sizes, weights or spacing in brackets. ESLint flags them.",
                  `Don't use a line height that isn't a multiple of ${SCALE.grid}px, or a size off the scale.`,
                  "Don't use bold (700) or heavier. Semibold is the maximum.",
                  "Don't name a font in a component. Use font-sans, font-display or font-mono.",
                  "Don't edit app/typography.css. It is generated and CI rejects hand edits.",
                  "Don't add a style to one surface only.",
                ].map((text) => (
                  <li key={text} className="flex gap-2">
                    <span aria-hidden className="text-error-text">
                      ✕
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section
            id="workflow"
            title="Changing type"
            intro="tokens/typography.tokens.json is the only file to edit. Everything else, including this page, is generated from it."
          >
            <ol className="flex flex-col">
              {[
                ["Edit the JSON", "Point a style at a different size and give it a line height that is a multiple of 4px. Add new styles to both surfaces."],
                ["Run npm run tokens", "Writes app/typography.css and the Figma files, then checks the scale rule, the 4px grid, weights and reading sizes. It also runs before dev and build."],
                ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4 border-b border-line-subtle py-4 last:border-0">
                  <span className="type-label-sm flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-solid text-brand-on-solid">
                    {i + 1}
                  </span>
                  <span className="flex flex-col">
                    <span className="type-label text-fg">{title}</span>
                    <span className="type-body-sm text-fg-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="type-body-sm mt-6 text-fg-muted">
              Full guide: <Code>tokens/README.md</Code>.
            </p>
          </Section>
        </article>
      </div>
    </SurfaceProvider>
  );
}
