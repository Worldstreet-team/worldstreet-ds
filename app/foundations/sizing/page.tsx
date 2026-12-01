import type { Metadata } from "next";
import { BellIcon, MagnifyingGlassIcon, PlusIcon, StarIcon } from "@phosphor-icons/react/ssr";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { SizingControls } from "@/components/foundations/SizingControls";
import { Avatar, AvatarFallback, type AvatarSize } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  AVATARS,
  CHECKS,
  COARSE_TARGET_PX,
  CONTROLS,
  EXCEPTIONS,
  GLYPHS,
  ICONS,
  INDICATORS,
  MIN_ICON_PX,
  MIN_TARGET_PX,
  MOBILE_BELOW_PX,
  RULE,
  SHELL,
} from "@/lib/sizing-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sizing",
  description: "The WorldStreet sizing system: control heights, icons paired with type, avatars, target sizes, the app shell and the scale rule.",
};

// the values a section covers, shown beside its title
const Meta = ({ children }: { children: string }) => <span className="font-mono text-12 text-fg-muted">{children}</span>;

const ICON_GLYPH = { sm: StarIcon, md: MagnifyingGlassIcon, lg: BellIcon, xl: BellIcon, "2xl": BellIcon } as const;
// icons are 20px and up, so every specimen is Duotone
const SAMPLE: Record<string, string> = {
  caption: "Updated 2 minutes ago",
  label: "Add money",
  body: "Search transactions",
  "heading-3": "Notifications",
};

const Icons = () => (
  <Card className="gap-0 py-0">
    {ICONS.map((i) => {
      const Glyph = ICON_GLYPH[i.name as keyof typeof ICON_GLYPH];
      return (
        <div key={i.name} className="grid items-center gap-stack-md border-b border-line-subtle px-card py-stack-md last:border-0 md:grid-cols-[8rem_1fr_14rem]">
          <code className="font-mono text-12 text-fg">{i.utility}</code>
          {i.style ? (
            <span className={cn("flex items-center gap-icon-gap text-fg", `type-${i.style}`)}>
              <Glyph weight="duotone" aria-hidden className={cn("shrink-0", i.utility)} />
              {SAMPLE[i.style]}
            </span>
          ) : (
            <span className="flex size-avatar-2xl items-center justify-center rounded-sm bg-surface-hover text-fg-secondary">
              <Glyph weight="duotone" aria-hidden className={i.utility} />
            </span>
          )}
          <span className="type-caption text-fg-muted">
            {i.style ? (
              <>
                <Code>type-{i.style}</Code> {i.lineHeightPx}px line = <span className="text-fg">{i.px}px</span>
              </>
            ) : (
              <>
                {i.px}px. {i.use}
              </>
            )}
          </span>
        </div>
      );
    })}
  </Card>
);

const Avatars = () => (
  <Card className="gap-stack-lg px-card py-card">
    <div className="flex flex-wrap items-end gap-stack-lg">
      {AVATARS.map((a) => (
        <figure key={a.name} className="flex flex-col items-center gap-stack-sm">
          <Avatar size={a.name as AvatarSize}>
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <figcaption className="flex flex-col items-center">
            <code className="font-mono text-12 text-fg">{a.name}</code>
            <span className="type-caption tabular-nums text-fg-muted">{a.px}px</span>
          </figcaption>
        </figure>
      ))}
    </div>
    <div className="flex flex-col gap-stack-sm border-t border-line-subtle pt-stack-md">
      <p className="type-caption text-fg-muted">An md avatar in a row of md controls: same height, so everything centres on one line.</p>
      <div className="flex items-center gap-stack-sm">
        <Avatar size="md">
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <Input aria-label="Comment" placeholder="Write a comment" className="flex-1" />
        <Button>Post</Button>
      </div>
    </div>
  </Card>
);

const Indicators = () => (
  <div className="grid gap-stack-md sm:grid-cols-2">
    {INDICATORS.map((d) => (
      <Card key={d.name} className="gap-stack-md px-card py-card">
        <div className="flex h-control-md items-center gap-stack-md">
          <span className="type-label flex items-center gap-icon-gap text-fg">
            <span aria-hidden className={cn("shrink-0 rounded-full bg-success-solid", d.utility)} />
            Online
          </span>
          <span aria-hidden className={cn("rounded-full bg-brand-solid", d.utility)} />
          <span aria-hidden className={cn("rounded-full bg-fg-muted", d.utility)} />
          <span aria-hidden className={cn("rounded-full bg-fg-muted", d.utility)} />
        </div>
        <span className="flex flex-col">
          <span className="flex items-baseline justify-between gap-2">
            <code className="font-mono text-12 text-fg">{d.utility}</code>
            <span className="type-label tabular-nums text-fg">{d.px}px</span>
          </span>
          <span className="type-caption text-fg-muted">{d.use}</span>
        </span>
      </Card>
    ))}
  </div>
);

// the button sizes that draw the first three square controls
const ICON_BUTTON = { xs: "icon-xs", sm: "icon-sm", md: "icon" } as const;

const Targets = () => (
  <div className="grid gap-stack-md md:grid-cols-3">
    <Card className="gap-stack-md px-card py-card">
      <div className="flex h-24 items-center justify-center">
        <span className="relative flex min-h-target min-w-target items-center justify-center rounded-xs bg-info-bg-subtle inset-ring inset-ring-info-border">
          <PlusIcon weight="regular" aria-hidden className="size-icon-sm text-fg" />
        </span>
      </div>
      <p className="type-caption text-fg-muted">
        A {ICONS.find((i) => i.name === "sm")!.px}px icon inside <Code>min-h-target min-w-target</Code>: the shaded box is the {MIN_TARGET_PX}px target (
        {COARSE_TARGET_PX}px on touch).
      </p>
    </Card>
    <Card className="gap-stack-md px-card py-card">
      <div className="flex h-24 items-center justify-center gap-stack-sm">
        {CONTROLS.slice(0, 3).map((c) => (
          <span key={c.name} className={buttonVariants({ variant: "outline", size: ICON_BUTTON[c.name as keyof typeof ICON_BUTTON] })}>
            <PlusIcon weight="regular" aria-hidden />
          </span>
        ))}
      </div>
      <p className="type-caption text-fg-muted">
        Icon buttons {CONTROLS.slice(0, 3).map((c) => c.px).join(", ")}px. On touch, each grows to {COARSE_TARGET_PX}px.
      </p>
    </Card>
    <Card className="gap-stack-md px-card py-card">
      <div className="flex h-24 items-center">
        <p className="type-body-sm text-fg-secondary">
          Rates come from{" "}
          <a href="#targets" className="text-brand-text underline">
            the central bank
          </a>{" "}
          and refresh hourly.
        </p>
      </div>
      <p className="type-caption text-fg-muted">A link inside a sentence is exempt from the {MIN_TARGET_PX}px minimum (WCAG 2.5.8, inline exception).</p>
    </Card>
  </div>
);

// the app shell drawn at a fixed scale against a 1440px viewport
const VIEW = 1440;
const VIEW_H = (VIEW * 9) / 16;
const pct = (v: number) => `${(v / VIEW) * 100}%`;
const pctH = (v: number) => `${(v / VIEW_H) * 100}%`;

const Shell = () => (
  <div className="flex flex-col gap-stack-md">
    <Card className="gap-0 overflow-hidden py-0">
      <div className="aspect-[16/9] min-h-72 w-full">
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-center justify-between border-b border-line-subtle bg-surface-hover px-stack-md" style={{ height: pctH(SHELL.header.app) }}>
            <span className="type-caption text-fg-secondary">h-header · {SHELL.header.app}px</span>
          </div>
          <div className="flex min-h-0 flex-1">
            <div className="flex shrink-0 items-start border-r border-line-subtle bg-surface-hover p-stack-sm" style={{ width: pct(SHELL.sidebar) }}>
              <span className="type-caption text-fg-secondary">w-sidebar · {SHELL.sidebar}px</span>
            </div>
            <div className="flex flex-1 items-start p-stack-sm">
              <span className="type-caption text-fg-muted">content</span>
            </div>
            <div className="flex shrink-0 items-start border-l border-line-subtle bg-surface-hover p-stack-sm" style={{ width: pct(SHELL.rail) }}>
              <span className="type-caption text-fg-secondary">w-rail · {SHELL.rail}px</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
    <p className="type-caption text-fg-muted">
      Drawn to scale against a {VIEW} × {VIEW_H}px viewport.
    </p>
    <div className="grid gap-stack-sm sm:grid-cols-2 lg:grid-cols-4">
      {[
        ["h-header", `${SHELL.header.app}px app`, `${SHELL.header.marketing}px marketing, ${SHELL.header.mobile}px below ${MOBILE_BELOW_PX}px`, "Header = control height + padding: md 40 + 2 × 8, lg 48 + 2 × 12."],
        ["w-sidebar", `${SHELL.sidebar}px`, "Both surfaces", SHELL.use.sidebar],
        ["w-rail", `${SHELL.rail}px`, "Both surfaces", SHELL.use.rail],
        ["max-w-sheet", `${SHELL.sheet}px`, "Both surfaces", SHELL.use.sheet],
      ].map(([cls, value, where, note]) => (
        <Card key={cls} className="gap-stack-xs px-card py-card">
          <code className="font-mono text-12 text-fg">{cls}</code>
          <span className="type-heading-4 tabular-nums text-fg">{value}</span>
          <span className="type-caption text-fg-muted">{where}</span>
          <span className="type-caption text-fg-secondary">{note}</span>
        </Card>
      ))}
    </div>
  </div>
);

const BAND = RULE.map((r, i) => ({
  range: `${i ? RULE[i - 1].maxPx! + 1 : 1}${r.maxPx ? ` to ${r.maxPx}px` : "px and up"}`,
  multiple: r.multiplePx,
}));

const Rule = () => (
  <div className="flex flex-col gap-stack-md">
    <div className="grid gap-stack-md md:grid-cols-3">
      {BAND.map((b) => (
        <Card key={b.range} className="gap-stack-xs px-card py-card">
          <span className="type-caption text-fg-muted">{b.range}</span>
          <span className="type-heading-3 text-fg">every {b.multiple}px</span>
        </Card>
      ))}
    </div>
    <p className="type-body-sm text-fg-muted">
      Exceptions for strokes only:{" "}
      {EXCEPTIONS.map((e, i) => (
        <span key={e.step}>
          {i ? "; " : ""}
          <Code>{e.step}</Code> {e.px}px, {e.reason.toLowerCase().replace(/\.$/, "")}
        </span>
      ))}
      . Tailwind&rsquo;s named widths (<Code>max-w-sm</Code> to <Code>max-w-7xl</Code>) are multiples of 32px and stay valid.
    </p>
  </div>
);

export default function SizingPage() {
  return (
    <FoundationPage
      title="Sizing"
      intro={
        <>
          Controls, icons, avatars and the app shell share the 8px grid with spacing and type. A component picks a size by name, the same on both surfaces;
          only touch screens change it. Every number here is read from <Code>tokens/sizing.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${CONTROLS.length}`, label: "Control heights" },
        { value: `${ICONS.length}`, label: "Icon sizes" },
        { value: `${MIN_TARGET_PX}px`, label: "Smallest target" },
        { value: `${COARSE_TARGET_PX}px`, label: "On touch" },
      ]}
      nav={[
        ["controls", "Controls"],
        ["icons", "Icons"],
        ["avatars", "Avatars"],
        ["indicators", "Indicators"],
        ["targets", "Targets"],
        ["shell", "App shell"],
        ["rule", "Scale rule"],
        ["rules", "Do and don't"],
        ["workflow", "Changing sizes"],
      ]}
    >
      <FoundationSection id="controls" title="Controls" aside={<Meta>{CONTROLS.map((c) => c.px).join(" / ") + "px"}</Meta>} intro="One height per size for buttons, inputs, selects and icon buttons. md is the default.">
        <SizingControls />
      </FoundationSection>

      <FoundationSection
        id="icons"
        title="Icons"
        aside={<Meta>{ICONS.map((i) => i.px).join(" / ") + "px"}</Meta>}
        intro={`An icon is the line height of its text, measured on the app surface, and never under ${MIN_ICON_PX}px. Marks inside controls (carets, ×, checks) use the ${GLYPHS.map((g) => g.px).join(" and ")}px glyph sizes instead; see Icons. Icon sizes don't change on marketing.`}
      >
        <Icons />
      </FoundationSection>

      <FoundationSection id="avatars" title="Avatars" aside={<Meta>{AVATARS.map((a) => a.px).join(" / ") + "px"}</Meta>} intro="The first four match control heights, so an avatar sits in a row of controls.">
        <Avatars />
      </FoundationSection>

      <FoundationSection
        id="indicators"
        title="Indicators"
        aside={<Meta>{INDICATORS.map((d) => d.px).join(" / ") + "px"}</Meta>}
        intro="Dots and marks smaller than any icon: status lights, unread marks, bullets. They show state, so pair them with text or an accessible label; they are never a target on their own."
      >
        <Indicators />
      </FoundationSection>

      <FoundationSection
        id="targets"
        title="Targets"
        aside={<Meta>{`${MIN_TARGET_PX}px · ${COARSE_TARGET_PX}px touch`}</Meta>}
        intro="Everything you can click or tap is at least 24 × 24px (WCAG 2.2 SC 2.5.8), and small controls grow to 44px on touch screens."
      >
        <Targets />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="shell" title="App shell" aside={<Meta>h-header · w-sidebar · w-rail · max-w-sheet</Meta>} intro="Fixed regions of the app layout. Page containers (max-w-shell, max-w-page, max-w-reading) are on the Spacing page.">
        <Shell />
      </FoundationSection>

      <FoundationSection id="rule" title="Scale rule" aside={<Meta>{`${RULE.length} bands`}</Meta>} intro="Any fixed size, named or not, is a multiple of 4px, getting coarser as sizes grow.">
        <Rule />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md. ESLint warns on off-grid sizes.">
        <DoDont
          rules={[
            { good: true, title: "Give controls a named height", text: <>Buttons, inputs and selects use <Code>h-control-md</Code>; square icon buttons <Code>size-control-md</Code>.</> },
            { good: false, title: "Don't size an input apart from its button", text: <>A 44px field next to a 40px button never lines up. Both use the same <Code>control-*</Code>.</> },
            { good: true, title: "Size icons by their text", text: <>Next to <Code>type-label</Code> (20px line), the icon is <Code>size-icon-sm</Code>, 20px.</> },
            { good: false, title: "Don't use 14px or 18px icons", text: <>size-3.5 and arbitrary sizes like h-[54px] are off the grid. ESLint flags them.</> },
            { good: true, title: "Reach 24px on anything clickable", text: <>Use <Code>min-h-target min-w-target</Code> or padding. Only links inside a sentence are exempt.</> },
            { good: false, title: "Don't size with spacing tokens", text: <>w-card or size-stack-md would resize when spacing changes. Sizes have their own names.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing sizes" intro="tokens/sizing.tokens.json is the only file to edit; everything else, including this page, comes from it.">
        <Workflow
          steps={[
            ["Edit the JSON", "Change a value, or add a touch value under ws.coarse. Keep controls ascending and avatars matching controls."],
            ["Run npm run tokens", "Writes app/sizing.css and the Figma files, then checks the scale rule, targets, icon pairing and header math. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
