"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Swatch as SwatchData } from "@/lib/color-tokens";

export function Swatch({
  swatch,
  anchor = false,
}: {
  swatch: SwatchData;
  anchor?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${swatch.name}-${swatch.step}, ${swatch.hex}`}
      title={`${swatch.oklch}\nvar(${swatch.cssVar})`}
      className="group flex min-w-0 cursor-pointer flex-col gap-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <span
        style={{ background: `var(${swatch.cssVar})` }}
        className={cn(
          "block h-14 w-full rounded-lg inset-ring inset-ring-line-subtle transition-transform duration-150 group-hover:scale-[1.04] motion-reduce:transition-none",
          anchor && "ring-2 ring-fg ring-offset-2 ring-offset-canvas",
        )}
      />
      <span className="flex flex-col">
        <span className="text-12 font-medium text-fg">{swatch.step}</span>
        <span className="font-mono text-[11px] text-fg-muted">
          {copied ? "Copied" : swatch.hex}
        </span>
      </span>
    </button>
  );
}
