"use client";

import { useState, type CSSProperties } from "react";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { COARSE_TARGET_PX, COARSE_VARS, CONTROLS } from "@/lib/sizing-tokens";
import { cn } from "@/lib/utils";

// the Button size that draws each control height; xl has no Button size, so it reuses lg and takes its height from the row
const BUTTON = { xs: "xs", sm: "sm", md: "default", lg: "lg", xl: "lg" } as const;
const ICON_BUTTON = { xs: "icon-xs", sm: "icon-sm", md: "icon", lg: "icon-lg", xl: "icon-lg" } as const;

// a bracket the height of the control beside it, so the label measures the real element
const Measure = ({ heightClass, label }: { heightClass: string; label: string }) => (
  <span className={cn("flex shrink-0 items-center gap-2", heightClass)}>
    <span aria-hidden className="flex h-full w-2 flex-col justify-between border-l border-fg-muted">
      <span className="h-px w-2 bg-fg-muted" />
      <span className="h-px w-2 bg-fg-muted" />
    </span>
    <span className="type-caption w-8 tabular-nums text-fg-secondary">{label}</span>
  </span>
);

export function SizingControls() {
  const [pointer, setPointer] = useState<"fine" | "coarse">("fine");
  const coarse = pointer === "coarse";

  return (
    <div className="flex flex-col gap-stack-lg">
      <div className="flex flex-wrap items-center justify-between gap-stack-md">
        <SegmentedControl
          label="Pointer"
          value={pointer}
          onValueChange={setPointer}
          options={[
            { value: "fine", label: "Mouse (fine)" },
            { value: "coarse", label: "Touch (coarse)" },
          ]}
        />
        <p className="type-caption max-w-sm text-fg-muted">
          {coarse
            ? `Touch preview: xs, sm and md grow to ${COARSE_TARGET_PX}px. lg and xl are already larger.`
            : "On a phone or tablet this switch happens by itself, through the pointer: coarse media query."}
        </p>
      </div>

      <Card style={(coarse ? COARSE_VARS : {}) as CSSProperties} className="gap-0 overflow-x-auto py-0">
        {CONTROLS.map((c) => {
          const now = coarse && c.coarsePx ? c.coarsePx : c.px;
          const size = c.name as keyof typeof BUTTON;
          return (
            <div key={c.name} className="flex items-center gap-stack-lg border-b border-line-subtle px-card py-stack-md last:border-0">
              <code className="w-20 shrink-0 font-mono text-12 text-fg">{c.name}</code>
              <Measure heightClass={c.height} label={`${now}px`} />
              <div className="flex min-w-0 flex-1 items-center gap-stack-sm">
                <span className={cn(buttonVariants({ size: BUTTON[size] }), c.height, size === "xl" && "px-8")}>
                  <PlusIcon weight="regular" aria-hidden />
                  Add money
                </span>
                <Input aria-label={`Amount, ${c.name}`} placeholder="Amount" className={cn("min-w-0 flex-1", c.height)} />
                <span className={cn(buttonVariants({ variant: "outline", size: ICON_BUTTON[size] }), c.square)}>
                  <PlusIcon weight="regular" aria-hidden />
                </span>
              </div>
              <span className="type-caption hidden w-48 shrink-0 text-fg-muted lg:block">{c.use}</span>
            </div>
          );
        })}
      </Card>
      <p className="type-body-sm text-fg-muted">
        Button, field and icon button share one height per size, so they always line up. The bracket is drawn with the same class as the controls, so it
        measures the real height.
      </p>
    </div>
  );
}
