"use client";

import { useState } from "react";
import { HeadphonesIcon, WatchIcon, CameraIcon, DeviceTabletIcon } from "@phosphor-icons/react/ssr";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import { Card } from "@/components/ui/card";
import { Stack } from "@/components/ui/stack";
import spacing from "@/tokens/spacing.tokens.json";
import { cn } from "@/lib/utils";

// the proximity ladder, read from the tokens so the numbers match the build
const prox = spacing.$extensions["ws.space"].proximity;
const app = spacing.surface.app as Record<string, { $value: string }>;
const pxOf = (role: string) => Number(app[role].$value.match(/\.(\d+)\}$/)![1]) * 4;
const LADDER = prox.ladder.map((role, i) => ({
  role,
  px: pxOf(role),
  ratio: i ? pxOf(role) / pxOf(prox.ladder[i - 1]) : null,
}));
const JOB: Record<string, string> = {
  "stack-xs": "Label to helper text",
  "stack-sm": "Inside an item: image, title, price",
  "stack-grid": "Item to item in a collection",
  "stack-md": "A collection's heading to its items",
  section: "Section to section",
};

const ITEMS = [
  { name: "Over-ear headphones", price: "₦89,000", Icon: HeadphonesIcon },
  { name: "Steel wristwatch", price: "₦56,500", Icon: WatchIcon },
  { name: "Mirrorless camera", price: "₦412,000", Icon: CameraIcon },
  { name: "10-inch tablet", price: "₦198,000", Icon: DeviceTabletIcon },
];

export default function StackDemo() {
  const [mode, setMode] = useState("ladder");
  const even = mode === "even";

  return (
    <Stack gap="xl" className="h-full w-full justify-center p-card">
      <Stack direction="row" gap="sm" align="center" justify="between" wrap>
        <span className="type-label text-fg">Proximity</span>
        <SegmentedControl
          label="Spacing"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "ladder", label: "Ladder (16 / 24)" },
            { value: "even", label: "Even (24 / 24)" },
          ]}
        />
      </Stack>

      {/* section: heading (md) -> collection (grid) -> item (sm) -> text (xs) */}
      <Stack gap="md" asChild>
        <section aria-labelledby="stack-demo-heading">
          <h3 id="stack-demo-heading" className="type-heading-4 text-fg">
            Deals near you
          </h3>
          <Stack gap={even ? "md" : "grid"} className="grid grid-cols-2 lg:grid-cols-4">
            {ITEMS.map(({ name, price, Icon }) => (
              <Card key={name} className="gap-0 py-0">
                <Stack gap="sm" className="p-card-sm">
                  <div className="flex aspect-square items-center justify-center rounded-md bg-surface-hover text-fg-muted">
                    <Icon weight="duotone" aria-hidden className="size-icon-xl" />
                  </div>
                  <Stack gap="xs">
                    <span className="type-label text-fg">{name}</span>
                    <span className="type-body-sm text-fg-muted">{price}</span>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Stack>
        </section>
      </Stack>

      <Stack gap="xs" asChild>
        <ol aria-label="Proximity ladder">
          {LADDER.map((l) => (
            <li key={l.role} className="grid grid-cols-[7rem_3rem_1fr_3.5rem] items-center gap-stack-sm">
              <code className="font-mono text-12 text-fg">{l.role}</code>
              <span className="type-label tabular-nums text-fg">{l.px}px</span>
              <span className="flex min-w-0 items-center gap-stack-sm">
                <span aria-hidden className={cn("h-2 shrink-0 rounded-xs bg-brand-solid")} style={{ width: l.px }} />
                <span className="type-caption truncate text-fg-muted">{JOB[l.role]}</span>
              </span>
              <span className="type-caption text-right tabular-nums text-fg-muted">{l.ratio ? `${l.ratio.toFixed(2)}×` : ""}</span>
            </li>
          ))}
        </ol>
      </Stack>
      <p className="type-caption text-fg-muted">
        Each level is at least {prox.minRatio}× the one inside it. The one exception is stack-grid: 16px is the nearest step on the grid above 12px.
      </p>
    </Stack>
  );
}
