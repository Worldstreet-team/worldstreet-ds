"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { NESTED_MIN_PX, ROLES, nestedRadius } from "@/lib/radius-tokens";
import { cn } from "@/lib/utils";

const OUTERS = ROLES.filter((r) => r.px !== null);
const INSETS = [0, 4, 8, 12, 16, 24];

const Frame = ({ outer, inset, inner, label, tone }: { outer: number; inset: number; inner: number; label: string; tone: "good" | "bad" }) => (
  <figure className="flex flex-col items-center gap-stack-sm">
    <div className="w-full max-w-64 bg-brand-bg-subtle inset-ring inset-ring-brand-border" style={{ borderRadius: `${outer}px`, padding: `${inset}px` }}>
      <div className={cn("h-32 inset-ring", tone === "good" ? "bg-surface-default inset-ring-line-subtle" : "bg-error-bg-subtle inset-ring-error-border")} style={{ borderRadius: `${inner}px` }} />
    </div>
    <figcaption className={cn("type-caption text-center", tone === "good" ? "text-fg-secondary" : "text-error-text")}>{label}</figcaption>
  </figure>
);

export function NestedRadius() {
  const [outerName, setOuterName] = useState("card");
  const [inset, setInset] = useState(8);
  const outer = OUTERS.find((r) => r.name === outerName)!;
  const result = nestedRadius(outer.px!, inset);

  return (
    <Card className="gap-stack-lg px-card py-card">
      <div className="flex flex-wrap items-end gap-stack-lg">
        <div className="flex flex-col gap-stack-xs">
          <span className="type-label text-fg">Outer</span>
          <SegmentedControl
            label="Outer radius"
            value={outerName}
            onValueChange={setOuterName}
            options={OUTERS.map((r) => ({ value: r.name, label: `${r.name} ${r.px}` }))}
          />
        </div>
        <div className="flex w-48 flex-col gap-stack-sm">
          <span className="type-label text-fg">Inset: {inset}px</span>
          <Slider
            thumbLabel="Inset"
            min={0}
            max={INSETS.length - 1}
            step={1}
            value={[INSETS.indexOf(inset)]}
            onValueChange={([v]) => setInset(INSETS[v])}
          />
        </div>
      </div>

      <div className="grid gap-stack-lg sm:grid-cols-2">
        <Frame outer={outer.px!} inset={inset} inner={result.px} tone="good" label={`Inner ${result.px}px (rounded-${result.name}): the corners stay parallel`} />
        <Frame outer={outer.px!} inset={inset} inner={outer.px!} tone="bad" label={`Inner ${outer.px}px, same as the outer: the gap bulges at the corners`} />
      </div>

      <p aria-live="polite" className="type-body-sm text-fg-secondary">
        max({outer.px} − {inset}, {NESTED_MIN_PX}) = {Math.max(result.exact, NESTED_MIN_PX)}px
        {Math.max(result.exact, NESTED_MIN_PX) !== result.px ? `, rounded down to ${result.px}px` : ""}, so the inner corner is{" "}
        <code className="rounded-xs bg-surface-hover px-1 font-mono text-12">rounded-{result.name}</code>.
      </p>
    </Card>
  );
}
