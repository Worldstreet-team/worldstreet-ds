"use client";

import type { ReactNode } from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

// one exclusive choice that switches a preview: radio semantics with arrow keys,
// drawn like the default tabs (a pill track with pill segments)
export function SegmentedControl<T extends string>({
  label,
  value,
  onValueChange,
  options,
  size = "sm",
  className,
}: {
  label: string;
  value: T;
  onValueChange: (value: T) => void;
  options: { value: T; label: ReactNode }[];
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <RadioGroupPrimitive.Root
      aria-label={label}
      value={value}
      onValueChange={(v) => onValueChange(v as T)}
      orientation="horizontal"
      className={cn("inline-flex w-fit gap-1 rounded-pill bg-surface-hover p-1", className)}
    >
      {options.map((o) => (
        <RadioGroupPrimitive.Item
          key={o.value}
          value={o.value}
          className={cn(
            "type-label inline-flex cursor-pointer items-center gap-icon-gap whitespace-nowrap rounded-pill text-fg-muted transition-colors hover:text-fg data-[state=checked]:bg-canvas data-[state=checked]:text-fg data-[state=checked]:shadow-raised motion-reduce:transition-none",
            size === "sm" ? "h-control-sm px-control-x-sm" : "h-control-md px-control-x",
          )}
        >
          {o.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
