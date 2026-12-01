import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { RoundingTool, SpacingInspector } from "@/components/foundations/SpacingInspector";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BASE_PX,
  BREAKPOINTS,
  CHECKS,
  CONTAINERS,
  COARSE_TARGET_PX,
  EXCEPTIONS,
  MAX_PX,
  MIN_TARGET_PX,
  PROXIMITY,
  PROXIMITY_MIN_RATIO,
  ROLES,
  RULE,
  SCALE,
  SURFACES,
  fmtRole,
  role,
  valueAt,
} from "@/lib/spacing-tokens";
import { cn } from "@/lib/utils";

const PROXIMITY_JOB: Record<string, string> = {
  "stack-xs": "Label to helper text",
  "stack-sm": "Inside an item: image, title, price",
  "stack-grid": "Item to item in a collection",
  "stack-md": "A collection's heading to its items",
  section: "Section to section",
};

const Proximity = () => (
  <div className="flex flex-col gap-stack-md">
    <ol className="flex flex-col divide-y divide-line-subtle">
      {PROXIMITY.filter((p) => p.surface === "app").map((p) => (
        <li key={p.name} className="grid items-center gap-x-stack-md gap-y-1 py-stack-sm md:grid-cols-[8rem_4rem_1fr_5rem]">
          <code className="font-mono text-12 text-fg">{p.name}</code>
          <span className="type-label tabular-nums text-fg">{p.px}px</span>
          <span className="flex min-w-0 items-center gap-stack-sm">
            <span aria-hidden className="h-2 shrink-0 rounded-xs bg-brand-solid" style={{ width: p.px }} />
            <span className="type-caption text-fg-muted">{PROXIMITY_JOB[p.name] ?? ""}</span>
          </span>
          <span className="type-caption tabular-nums text-fg-muted md:text-right">
            {p.ratio ? `${p.ratio.toFixed(2)}×${p.exception ? " (exception)" : ""}` : ""}
          </span>
        </li>
      ))}
    </ol>
    <p className="type-caption text-fg-muted">
      App values; marketing uses the same ladder. stack-grid is the one exception: 16px is the nearest grid step above 12px. With outline-only cards the eye
      measures content to content (padding + gap + padding), so a 24px gap between cards read as far apart as two sections.
    </p>
  </div>
);

export const metadata: Metadata = {
  title: "Spacing",
  description: "The WorldStreet spacing system: the 8px grid, the scale rule, roles for each surface, page layout, target sizes and rules.",
};

// vertical 8px ticks with 4px half ticks, so bar lengths can be read against the grid
const RULER: CSSProperties = {
  backgroundImage: [
    "repeating-linear-gradient(to right, var(--ws-border-default) 0 1px, transparent 1px 8px)",
    "repeating-linear-gradient(to right, var(--ws-border-subtle) 0 1px, transparent 1px 4px)",
  ].join(", "),
};
const HATCH: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(135deg, var(--ws-brand-solid) 0 2px, transparent 2px 5px)",
};

const BAND_LABEL = RULE.map((r, i) => `${i ? RULE[i - 1].maxPx + 1 : 0} to ${r.maxPx}px, every ${r.multiplePx}px`);

const Scale = () => (
  <div className="flex flex-col gap-stack-xl">
    {RULE.map((r, band) => (
      <div key={r.maxPx} className="flex flex-col gap-stack-sm">
        <p className="type-overline text-fg-muted">{BAND_LABEL[band]}</p>
        <ul className="flex flex-col gap-2">
          {SCALE.filter((s) => s.band === band || (band === 0 && s.px === 0)).map((s) => (
            <li key={s.step} className="grid grid-cols-[4rem_3.5rem_1fr] items-center gap-4">
              <code className="font-mono text-12 text-fg">p-{s.step}</code>
              <span className="type-caption text-right tabular-nums text-fg-muted">{s.px}px</span>
              <span className="relative h-6 overflow-hidden rounded-xs" style={RULER}>
                <span
                  className={cn("absolute inset-y-1 left-0 rounded-xs", s.halfStep ? "bg-brand-bg-subtle inset-ring inset-ring-brand-border" : "bg-brand-solid")}
                  style={{ width: `${(s.px / MAX_PX) * 100}%`, ...(s.halfStep ? HATCH : {}) }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line-subtle pt-stack-md">
      <span className="type-caption flex items-center gap-2 text-fg-muted">
        <span aria-hidden className="h-3 w-6 rounded-xs bg-brand-solid" /> on the 8px grid
      </span>
      <span className="type-caption flex items-center gap-2 text-fg-muted">
        <span aria-hidden className="h-3 w-6 rounded-xs inset-ring inset-ring-brand-border" style={HATCH} /> 4px half-step
      </span>
      {EXCEPTIONS.map((e) => (
        <span key={e.step} className="type-caption text-fg-muted">
          <Code>{e.step}</Code> {e.px}px: {e.reason}
        </span>
      ))}
    </div>
  </div>
);

const ROLE_MAX = Math.max(...ROLES.flatMap((r) => SURFACES.map((s) => r[s].base)));

const Roles = () => (
  <div className="flex flex-col gap-stack-md">
    <div className="flex flex-col divide-y divide-line-subtle">
      {ROLES.map((r) => (
        <div key={r.name} className="grid gap-x-6 gap-y-2 py-stack-md md:grid-cols-[12rem_1fr]">
          <div className="flex flex-col gap-1">
            <code className="font-mono text-14 text-fg">{r.name}</code>
            <span className="type-caption text-fg-muted">{r.use}</span>
          </div>
          <div className="flex flex-col gap-1">
            {SURFACES.map((s) => (
              <div key={s} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3">
                <span className="type-caption text-fg-muted">{s === "app" ? "App" : "Marketing"}</span>
                <span className="h-2 rounded-full bg-surface-hover">
                  <span className={cn("block h-2 rounded-full", s === "app" ? "bg-fg-secondary" : "bg-brand-solid")} style={{ width: `${(r[s].base / ROLE_MAX) * 100}%` }} />
                </span>
                <span className="type-caption tabular-nums text-fg-secondary">{fmtRole(r[s])}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <p className="type-caption text-fg-muted">
      Values in px. &ldquo;from&rdquo; is the viewport width where the value changes. Prefix a role with any spacing utility: <Code>p-card</Code>,{" "}
      <Code>gap-stack-md</Code>, <Code>py-section</Code>.
    </p>
  </div>
);

const VIEWPORTS = [375, ...BREAKPOINTS.map((b) => b.px)];
const WIDEST = VIEWPORTS[VIEWPORTS.length - 1];

const Layout = () => (
  <div className="flex flex-col gap-stack-xl">
    {SURFACES.map((s) => (
      <div key={s} className="flex flex-col gap-stack-sm">
        <p className="type-overline text-fg-muted">{s === "app" ? "App" : "Marketing"}</p>
        <div className="flex flex-col gap-2">
          {VIEWPORTS.map((w) => {
            const g = valueAt(role("gutter")[s], w);
            const sec = valueAt(role("section")[s], w);
            return (
              <div key={w} className="grid grid-cols-[4rem_1fr] items-center gap-4 sm:grid-cols-[4rem_1fr_10rem]">
                <span className="type-caption tabular-nums text-fg-muted">{w}px</span>
                {/* a viewport drawn to scale; its gutters are shaded */}
                <div className="flex h-8 overflow-hidden rounded-xs bg-surface-hover inset-ring inset-ring-line-subtle" style={{ width: `${(w / WIDEST) * 100}%` }}>
                  <span className="h-full shrink-0 bg-info-solid/40" style={{ width: `${(g / w) * 100}%` }} />
                  <span className="flex-1" />
                  <span className="h-full shrink-0 bg-info-solid/40" style={{ width: `${(g / w) * 100}%` }} />
                </div>
                <span className="type-caption col-start-2 tabular-nums text-fg-secondary sm:col-start-auto">
                  gutter {g} · section {sec}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    ))}
    <div className="grid gap-stack-md sm:grid-cols-3">
      {CONTAINERS.map((c) => (
        <Card key={c.name} className="gap-stack-xs px-card py-card">
          <code className="font-mono text-14 text-fg">{c.utility}</code>
          <p className="type-heading-4 tabular-nums text-fg">{c.px}px</p>
          <p className="type-caption text-fg-muted">{c.use}</p>
        </Card>
      ))}
    </div>
  </div>
);

const ICON = 16;
const HIT_PAD = (MIN_TARGET_PX - ICON) / 2;

const Targets = () => (
  <div className="flex flex-col gap-stack-xl">
    <div className="grid gap-stack-md sm:grid-cols-3">
      <Card className="items-center gap-stack-sm px-card py-card">
        <span className="relative flex items-center justify-center rounded-xs bg-info-bg-subtle inset-ring inset-ring-info-border" style={{ width: MIN_TARGET_PX, height: MIN_TARGET_PX }}>
          <span className="rounded-xs bg-fg" style={{ width: ICON, height: ICON }} />
        </span>
        <p className="type-caption text-center text-fg-muted">
          {ICON}px icon + <Code>p-{HIT_PAD / BASE_PX}</Code> = {MIN_TARGET_PX}px target
        </p>
      </Card>
      <Card className="items-center gap-stack-sm px-card py-card">
        <span className={buttonVariants()}>Send</span>
        <p className="type-caption text-center text-fg-muted">
          Default control: height from Sizing, sides from <Code>px-control-x</Code> ({role("control-x").app.base}px)
        </p>
      </Card>
      <Card className="items-center gap-stack-sm px-card py-card">
        <span className={buttonVariants({ variant: "outline" })} style={{ height: COARSE_TARGET_PX }}>
          Confirm
        </span>
        <p className="type-caption text-center text-fg-muted">On touch screens, primary controls are at least {COARSE_TARGET_PX}px tall</p>
      </Card>
    </div>
    <ul className="flex flex-col divide-y divide-line-subtle">
      {[
        [`Every pointer target is at least ${MIN_TARGET_PX} × ${MIN_TARGET_PX}px`, "WCAG 2.2 SC 2.5.8, level AA"],
        [`Primary controls are at least ${COARSE_TARGET_PX}px on pointer: coarse`, "WCAG 2.2 SC 2.5.5, level AAA, adopted for touch"],
        ["Control internals are the same on both surfaces", "So switching surface never shrinks a target"],
      ].map(([rule, detail]) => (
        <li key={rule} className="flex flex-col py-stack-sm">
          <span className="type-label text-fg">{rule}</span>
          <span className="type-caption text-fg-muted">{detail}</span>
        </li>
      ))}
    </ul>
    <CheckList checks={CHECKS} />
  </div>
);

export default function SpacingPage() {
  return (
    <FoundationPage
      title="Spacing"
      intro={
        <>
          Every gap, padding and offset sits on an 8px grid, with 4px half-steps for small values. Components name a role, such as <Code>p-card</Code>, and the
          surface picks the value. Every number here is read from <Code>tokens/spacing.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${BASE_PX}px`, label: "One Tailwind step" },
        { value: String(SCALE.length), label: "Allowed values" },
        { value: String(ROLES.length), label: "Roles per surface" },
        { value: `${MIN_TARGET_PX}px`, label: "Smallest target" },
      ]}
      nav={[
        ["inspect", "Inspect"],
        ["scale", "Scale"],
        ["roles", "Roles"],
        ["proximity", "Proximity"],
        ["layout", "Page layout"],
        ["targets", "Targets"],
        ["round", "Rounding"],
        ["rules", "Do and don't"],
        ["workflow", "Changing spacing"],
      ]}
    >
      <FoundationSection id="inspect" title="Inspect" intro="A real card with its spacing shaded. Padding is blue, gaps are amber. Turn on the grid to see every edge land on it.">
        <SpacingInspector />
      </FoundationSection>

      <FoundationSection
        id="scale"
        title="Scale"
        intro={`Step n is n × ${BASE_PX}px. The gap between steps doubles in each band, so large values stay visibly different. Bars are drawn to scale, up to ${MAX_PX}px.`}
      >
        <Scale />
      </FoundationSection>

      <FoundationSection id="roles" title="Roles" intro="Controls and component internals are the same on both surfaces. Space between blocks grows on marketing, in step with its larger display type.">
        <Roles />
      </FoundationSection>

      <FoundationSection
        id="proximity"
        title="Proximity"
        intro={`Related things sit closer than unrelated things. Each level of grouping is at least ${PROXIMITY_MIN_RATIO}× the level inside it, so space does the grouping, not boxes. The Stack component applies these gaps.`}
      >
        <Proximity />
      </FoundationSection>

      <FoundationSection id="layout" title="Page layout" intro="Gutter and section spacing change with the viewport. Each strip is a viewport drawn to scale, with its gutters shaded.">
        <Layout />
      </FoundationSection>

      <FoundationSection id="targets" title="Targets" intro="Spacing is how a small icon becomes a target you can hit.">
        <Targets />
      </FoundationSection>

      <FoundationSection id="round" title="Rounding" intro="Off-grid values from old code or a design go to the nearest step. On a tie, the multiple of 8 wins; if both are, the larger. Nothing non-zero becomes 0.">
        <RoundingTool />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Use a role for a job", text: <><Code>p-card</Code> on a panel, <Code>px-control-x</Code> on a button, <Code>py-section</Code> between page sections. The surface picks the value.</> },
            { good: false, title: "Don't use fractional steps", text: <>p-1.5 and gap-2.5 are 6px and 10px, off the grid. Round them: gap-2.5 becomes <Code>gap-2</Code>.</> },
            { good: true, title: "Use a step for everything else", text: <><Code>gap-2</Code>, <Code>mt-4</Code>, <Code>pt-40</Code>. ESLint knows the {SCALE.length} allowed steps.</> },
            { good: false, title: "Don't use arbitrary lengths", text: <>p-[13px] and mt-[21px] skip the grid. Relative values that scale with a frame, like <Code>pt-[5cqw]</Code>, are fine.</> },
            { good: true, title: "Size controls with height", text: <>Set the height (Sizing), then pad only the sides. Vertical padding on a control changes its target size.</> },
            { good: false, title: "Don't change --spacing", text: <>It stays {BASE_PX}px. Typography line heights like <Code>leading-6</Code> are spacing steps and would break.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing spacing" intro="tokens/spacing.tokens.json is the only file to edit.">
        <Workflow
          steps={[
            ["Edit the JSON", "Point a role at a different primitive, or add a breakpoint value. Add new roles to both surfaces."],
            ["Run npm run tokens", "Writes app/spacing.css and the Figma files, then checks the scale rule, the surfaces and the breakpoints. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
