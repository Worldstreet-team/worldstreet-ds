import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { FocusPlayground } from "@/components/foundations/FocusPlayground";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CHECKS, FOCUS, FOCUS_CONTRAST, MIN_FOCUS_PX, WIDTHS } from "@/lib/border-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Border width and focus",
  description: "The WorldStreet border widths and focus ring: two widths, one ring drawn for every focusable element, and its contrast in both themes.",
};

const ZOOM = 8;

const Widths = () => (
  <div className="flex flex-col gap-stack-md">
    <div className="grid gap-stack-md md:grid-cols-3">
      {WIDTHS.map((w) => (
        <Card key={w.name} className="gap-stack-md px-card py-card">
          <div className="flex h-24 items-center gap-stack-md">
            {/* magnified: the line drawn at ZOOM times its width on a pixel grid */}
            <div
              aria-hidden
              className="relative h-full flex-1 overflow-hidden rounded-xs"
              style={{ backgroundImage: `repeating-linear-gradient(to bottom, var(--ws-border-subtle) 0 1px, transparent 1px ${ZOOM}px)` }}
            >
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-fg" style={{ height: w.px * ZOOM }} />
              {w.px === 0 && <span className="type-caption absolute inset-0 flex items-center justify-center text-fg-muted">no line</span>}
            </div>
            {/* real size */}
            <div aria-hidden className="flex size-control-lg shrink-0 items-center justify-center rounded-sm bg-surface-hover">
              <span className="w-8 bg-fg" style={{ height: w.px }} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="flex items-baseline justify-between gap-2">
              <code className="font-mono text-12 text-fg">{w.utility}</code>
              <span className="type-label tabular-nums text-fg">{w.px}px</span>
            </span>
            <span className="type-caption text-fg-muted">{w.use}</span>
          </div>
        </Card>
      ))}
    </div>
    <p className="type-caption text-fg-muted">
      Left: drawn at {ZOOM}× on a pixel grid. Right: real size. Applies to <Code>border</Code>, <Code>ring</Code>, <Code>inset-ring</Code>,{" "}
      <Code>outline</Code> and dividers. Icon strokes follow the icon weight instead (see Icons).
    </p>
  </div>
);

const Anatomy = () => (
  <div className="grid items-center gap-stack-lg md:grid-cols-[1fr_16rem]">
    <Card className="items-center justify-center py-12">
      <div className="relative">
        <span
          className={buttonVariants({ size: "lg" })}
          style={{ outline: "var(--ws-focus-width) solid var(--ws-focus-ring)", outlineOffset: "var(--ws-focus-offset)" }}
        >
          Send money
        </span>
        <span className="type-caption absolute top-full left-0 mt-stack-md whitespace-nowrap font-mono text-fg-secondary">
          ↑ {FOCUS.offsetPx}px gap, then {FOCUS.widthPx}px ring
        </span>
      </div>
    </Card>
    <dl className="flex flex-col divide-y divide-line-subtle">
      {[
        ["Width", `${FOCUS.widthPx}px`, `--ws-focus-width → ${FOCUS.widthName}`],
        ["Offset", `${FOCUS.offsetPx}px`, "--ws-focus-offset, outside the element"],
        ["Color", FOCUS.colorToken, "--ws-focus-ring, from the Color tokens"],
      ].map(([k, v, note]) => (
        <div key={k} className="flex flex-col gap-1 py-stack-sm first:pt-0">
          <dt className="type-caption text-fg-muted">{k}</dt>
          <dd className="flex flex-col">
            <span className="type-label tabular-nums text-fg">{v}</span>
            <span className="font-mono text-12 text-fg-muted">{note}</span>
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

const Contrast = () => (
  <div className="grid gap-stack-lg md:grid-cols-2">
    {(["dark", "light"] as const).map((theme) => (
      <div key={theme} className="flex flex-col gap-stack-sm">
        <span className="type-overline text-fg-muted">{theme === "dark" ? "Dark" : "Light"}</span>
        <div className="grid grid-cols-3 gap-stack-sm">
          {FOCUS_CONTRAST.filter((c) => c.theme === theme).map((c) => (
            <figure key={c.surface} className="flex flex-col gap-stack-sm">
              {/* the swatch is the surface being tested, so it keeps that surface color */}
              <div className="flex h-24 items-center justify-center rounded-card inset-ring inset-ring-line-subtle" style={{ background: c.bg }}>
                <span className="h-control-sm w-16 rounded-pill" style={{ outline: `${FOCUS.widthPx}px solid ${c.ring}`, outlineOffset: FOCUS.offsetPx }} />
              </div>
              <figcaption className="flex flex-col">
                <span className={cn("type-label tabular-nums", c.pass ? "text-success-text" : "text-error-text")}>{c.ratio.toFixed(2)}:1</span>
                <span className="font-mono text-12 text-fg-muted">{c.surface}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default function BorderPage() {
  const passes = FOCUS_CONTRAST.filter((c) => c.pass).length;
  return (
    <FoundationPage
      title="Border width and focus"
      intro={
        <>
          Two widths, {WIDTHS.filter((w) => w.px > 0).map((w) => `${w.px}px`).join(" and ")}, and one focus ring that base CSS draws on every element you can
          reach with the keyboard. Every number here is read from <Code>tokens/border.tokens.json</Code> and the Color tokens.
        </>
      }
      stats={[
        { value: `${WIDTHS.length}`, label: "Widths, including 0" },
        { value: `${FOCUS.widthPx}px`, label: "Focus ring" },
        { value: `${FOCUS.offsetPx}px`, label: "Focus offset" },
        { value: `${passes}/${FOCUS_CONTRAST.length}`, label: "Surfaces at 3:1 or more" },
      ]}
      nav={[
        ["widths", "Widths"],
        ["focus", "Focus ring"],
        ["contrast", "Contrast"],
        ["rules", "Do and don't"],
        ["workflow", "Changing widths"],
      ]}
    >
      <FoundationSection id="widths" title="Widths" intro="1px is the default for every border, ring and divider. 2px is emphasis: a selected item, an active tab, focus.">
        <Widths />
      </FoundationSection>

      <FoundationSection id="focus" title="Focus ring" intro={`One ring for everything, at least ${MIN_FOCUS_PX}px wide. Try it with the keyboard, or switch the preview on.`}>
        <Anatomy />
        <FocusPlayground />
      </FoundationSection>

      <FoundationSection id="contrast" title="Contrast" intro="The ring against every surface it can sit on, in both themes. WCAG 2.2 asks for 3:1.">
        <Contrast />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Leave focus to the base rule", text: <>A plain button, link or input already gets the ring. Add nothing.</> },
            { good: false, title: "Don't hide the outline", text: <>outline-none and outline-hidden remove the only focus cue keyboard users have. ESLint flags them.</> },
            { good: true, title: "Use focus-ring-inset when clipped", text: <>Rows in a menu, list or scroll area with <Code>overflow-hidden</Code> need the ring drawn inside.</> },
            { good: false, title: "Don't draw your own ring", text: <>focus-visible:ring-2 in a brand or foreground color, or a focus box-shadow, makes every component look different.</> },
            { good: true, title: "Show selection with 2px", text: <><Code>border-2</Code> or <Code>ring-2</Code> in a color token marks the selected item.</> },
            { good: false, title: "Don't use other widths", text: <>border-4, border-[1.5px] and translucent rings are off the system.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing widths" intro="tokens/border.tokens.json is the only file to edit. The focus color lives in tokens/color.tokens.json.">
        <Workflow
          steps={[
            ["Edit the JSON", "Change the focus width or offset. Widths stay 0, 1 and 2px; the build rejects anything else."],
            ["Run npm run tokens", "Writes app/border.css and the Figma file, then checks the widths, the focus width and the focus contrast in both themes. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
