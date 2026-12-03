"use client";

import { useId, useState, type CSSProperties } from "react";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  BASE_PX,
  MAX_PX,
  role,
  roundToStep,
  type Surface,
} from "@/lib/spacing-tokens";
import { cn } from "@/lib/utils";

// 8px lines with fainter 4px half-steps, drawn with border tokens
const GRID: CSSProperties = {
  backgroundImage: [
    "repeating-linear-gradient(to right, var(--ws-border-default) 0 1px, transparent 1px 8px)",
    "repeating-linear-gradient(to bottom, var(--ws-border-default) 0 1px, transparent 1px 8px)",
    "repeating-linear-gradient(to right, var(--ws-border-subtle) 0 1px, transparent 1px 4px)",
    "repeating-linear-gradient(to bottom, var(--ws-border-subtle) 0 1px, transparent 1px 4px)",
  ].join(", "),
};

// an on/off preview option: the library switch with a visible label
const Toggle = ({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) => {
  const id = useId();
  return (
    <div className="flex items-center gap-stack-sm">
      <Switch id={id} checked={on} onCheckedChange={onChange} />
      <Label htmlFor={id}>{label}</Label>
    </div>
  );
};

// the annotated measurements, in reading order
const MARKS: {
  n: number;
  name: string;
  util: string;
  kind: "pad" | "gap";
  where: string;
}[] = [
  {
    n: 1,
    name: "card",
    util: "p-card",
    kind: "pad",
    where: "Card edge to content",
  },
  {
    n: 2,
    name: "stack-xs",
    util: "gap-stack-xs",
    kind: "gap",
    where: "Title to caption",
  },
  {
    n: 3,
    name: "stack-md",
    util: "gap-stack-md",
    kind: "gap",
    where: "Between groups",
  },
  {
    n: 4,
    name: "stack-sm",
    util: "gap-stack-sm",
    kind: "gap",
    where: "Button to button",
  },
  {
    n: 5,
    name: "control-x",
    util: "px-control-x",
    kind: "pad",
    where: "Button sides",
  },
  {
    n: 6,
    name: "icon-gap",
    util: "gap-icon-gap",
    kind: "gap",
    where: "Icon to label",
  },
];

const Dot = ({
  n,
  kind,
  className,
}: {
  n: number;
  kind: "pad" | "gap";
  className?: string;
}) => (
  <span
    aria-hidden
    className={cn(
      "inline-flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-12 leading-none",
      kind === "pad"
        ? "bg-info-solid text-info-on-solid"
        : "bg-warning-solid text-warning-on-solid",
      className,
    )}
  >
    {n}
  </span>
);

export function SpacingInspector() {
  const [surface, setSurface] = useState<Surface>("app");
  const [annotate, setAnnotate] = useState(true);
  const [grid, setGrid] = useState(false);
  // when annotating, the card is tinted as padding and its children are solid so the gaps between them show
  const pad = annotate ? "bg-info-bg-subtle" : "";
  const gapTint = annotate ? "bg-warning-bg-subtle" : "";
  const solid = annotate ? "bg-canvas" : "";

  return (
    <div className="flex flex-col gap-stack-lg">
      <div className="flex flex-wrap items-center gap-stack-lg">
        <SegmentedControl
          label="Preview surface"
          value={surface}
          onValueChange={setSurface}
          options={[
            { value: "app", label: "App" },
            { value: "marketing", label: "Marketing" },
          ]}
        />
        <Toggle on={annotate} onChange={setAnnotate} label="Show spacing" />
        <Toggle on={grid} onChange={setGrid} label="8px grid" />
      </div>

      <div className="grid gap-stack-lg xl:grid-cols-[1fr_15rem]">
        <Card
          data-surface={surface}
          className="items-center justify-center px-4 py-12 sm:px-12"
        >
          <div
            className={cn(
              "relative w-full max-w-sm rounded-sm p-card inset-ring inset-ring-line-subtle",
              pad,
            )}
          >
            {grid && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-20 rounded-sm opacity-dim"
                style={GRID}
              />
            )}
            {annotate && (
              <Dot n={1} kind="pad" className="absolute top-1 left-1" />
            )}

            <div className={cn("flex flex-col gap-stack-md", gapTint)}>
              <div
                className={cn("relative flex flex-col gap-stack-xs", gapTint)}
              >
                <span className={cn("type-heading-3 text-fg", solid)}>
                  Main account
                </span>
                <span className={cn("type-caption text-fg-muted", solid)}>
                  Total balance, updated just now
                </span>
                {annotate && (
                  <Dot
                    n={2}
                    kind="gap"
                    className="absolute top-1/2 -right-6 -translate-y-1/2"
                  />
                )}
              </div>
              <div className={cn("relative", solid)}>
                <span className="type-display-number block text-fg">
                  ₦2,480,150.00
                </span>
                {annotate && (
                  <Dot
                    n={3}
                    kind="gap"
                    className="absolute -top-3 -right-6 -translate-y-1/2"
                  />
                )}
              </div>

              <div className={cn("relative flex w-fit gap-stack-sm", gapTint)}>
                <span className={cn(buttonVariants(), "relative")}>
                  <span
                    className={cn(
                      "flex items-center gap-icon-gap",
                      annotate &&
                        "outline-1 outline-dashed outline-brand-on-solid/70",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-4 items-center justify-center rounded-xs",
                        annotate && "bg-warning-solid text-warning-on-solid",
                      )}
                    >
                      +
                    </span>
                    Add money
                  </span>
                </span>
                <span className={buttonVariants({ variant: "outline" })}>
                  Send
                </span>
                {annotate && (
                  <span className="absolute -bottom-6 left-0 flex gap-1">
                    <Dot n={5} kind="pad" />
                    <Dot n={6} kind="gap" />
                  </span>
                )}
                {annotate && (
                  <Dot
                    n={4}
                    kind="gap"
                    className="absolute -right-6 top-1/2 -translate-y-1/2"
                  />
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card className="gap-0 self-start px-card-sm py-card-sm">
          <ol className="flex flex-col">
            {MARKS.map((m) => (
              <li
                key={m.n}
                className="flex items-start gap-3 border-b border-line-subtle py-3 first:pt-0 last:border-0 last:pb-0"
              >
                <Dot n={m.n} kind={m.kind} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-baseline justify-between gap-2">
                    <code className="font-mono text-12 text-fg">{m.util}</code>
                    <span className="type-label tabular-nums text-fg">
                      {role(m.name)[surface].base}px
                    </span>
                  </span>
                  <span className="type-caption text-fg-muted">{m.where}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <p className="type-body-sm text-fg-muted">
        Blue is padding, amber is a gap, the dashed box is the button&rsquo;s
        content. Switch to marketing: the card padding grows from{" "}
        {role("card").app.base} to {role("card").marketing.base}px, while the
        button and the gaps inside it stay the same, so the target does not
        change.
      </p>
    </div>
  );
}

export function RoundingTool() {
  const id = useId();
  const [raw, setRaw] = useState("13");
  const n = Number(raw);
  const ok = raw.trim() !== "" && Number.isFinite(n) && Math.abs(n) <= MAX_PX;
  const r = ok ? roundToStep(n) : null;
  const sign = n < 0 ? "-" : "";

  return (
    <Card className="grid gap-stack-lg px-card py-card md:grid-cols-2">
      <div className="flex flex-col gap-stack-sm">
        <Label htmlFor={id}>Value from a design or old code (px)</Label>
        <Input
          id={id}
          inputMode="decimal"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
        />
        <span className="type-caption text-fg-muted">
          From 0 to {MAX_PX}px. Negative values keep their sign.
        </span>
      </div>
      <div
        aria-live="polite"
        className="flex flex-col justify-center gap-stack-xs rounded-sm bg-surface-hover p-card-sm"
      >
        {r ? (
          <>
            <span className="type-caption text-fg-muted">Use</span>
            <span className="type-heading-2 font-mono text-fg">
              {sign}p-{r.step}
            </span>
            <span className="type-body-sm text-fg-secondary">
              {r.step === "px"
                ? "1px, the border-offset exception."
                : `${sign}${r.px}px, step ${r.step} × ${BASE_PX}px.${Math.abs(n) === r.px ? " Already on the grid." : ""}`}
            </span>
          </>
        ) : (
          <span className="type-body-sm text-fg-muted">
            Enter a number from 0 to {MAX_PX}.
          </span>
        )}
      </div>
    </Card>
  );
}
