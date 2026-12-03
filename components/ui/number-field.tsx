"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

const numberFieldVariants = cva(
  "inline-flex items-center rounded-control border border-line-control bg-transparent text-fg has-[input:disabled]:bg-surface-hover has-[input:disabled]:text-fg-disabled has-[input[aria-invalid=true]]:border-error-border",
  {
    variants: {
      size: {
        sm: "h-control-sm [&_[data-slot=number-field-button]]:size-control-sm [&_input]:w-8",
        default: "h-control-md [&_[data-slot=number-field-button]]:size-control-md [&_input]:w-10",
        lg: "h-control-lg [&_[data-slot=number-field-button]]:size-control-lg [&_input]:w-12",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function NumberField({
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  size,
  disabled,
  label,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "size" | "type" | "min" | "max" | "step"> &
  VariantProps<typeof numberFieldVariants> & {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    decrementLabel?: string;
    incrementLabel?: string;
  }) {
  const [local, setLocal] = React.useState(defaultValue);
  const current = value ?? local;
  const [draft, setDraft] = React.useState<string | null>(null);

  const commit = (next: number) => {
    const clamped = clamp(Number.isFinite(next) ? next : current, min, max);
    setDraft(null);
    setLocal(clamped);
    if (clamped !== current) onValueChange?.(clamped);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const next = {
      ArrowUp: current + step,
      ArrowDown: current - step,
      PageUp: current + step * 10,
      PageDown: current - step * 10,
      Home: min,
      End: max,
    }[event.key];
    if (next === undefined) {
      if (event.key === "Enter") commit(Number(draft ?? current));
      return;
    }
    if (event.key === "End" && max === Number.MAX_SAFE_INTEGER) return;
    event.preventDefault();
    commit(next);
  };

  return (
    <div
      data-slot="number-field"
      className={cn(numberFieldVariants({ size }), className)}
    >
      {/* the buttons skip the tab order; the field takes arrow keys and typing */}
      <button
        type="button"
        tabIndex={-1}
        data-slot="number-field-button"
        aria-label={decrementLabel}
        disabled={disabled || current <= min}
        onClick={() => commit(current - step)}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:pointer-events-none disabled:opacity-disabled motion-reduce:transition-none"
      >
        <MinusIcon weight="regular" className="size-glyph-sm" />
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        role="spinbutton"
        aria-label={label}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max === Number.MAX_SAFE_INTEGER ? undefined : max}
        disabled={disabled}
        value={draft ?? String(current)}
        onChange={(event) => setDraft(event.target.value.replace(/[^\d-]/g, ""))}
        onBlur={() => draft !== null && commit(Number(draft))}
        onKeyDown={handleKeyDown}
        className="h-full min-w-0 bg-transparent text-center type-label tabular-nums text-fg focus-ring-inset"
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        data-slot="number-field-button"
        aria-label={incrementLabel}
        disabled={disabled || current >= max}
        onClick={() => commit(current + step)}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:pointer-events-none disabled:opacity-disabled motion-reduce:transition-none"
      >
        <PlusIcon weight="regular" className="size-glyph-sm" />
      </button>
    </div>
  );
}

export { NumberField, numberFieldVariants };
