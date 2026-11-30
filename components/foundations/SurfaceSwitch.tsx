"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Surface = "app" | "marketing";

const SurfaceContext = createContext<{ surface: Surface; setSurface: (s: Surface) => void }>({
  surface: "app",
  setSurface: () => {},
});

export function SurfaceProvider({ children }: { children: ReactNode }) {
  const [surface, setSurface] = useState<Surface>("app");
  return <SurfaceContext.Provider value={{ surface, setSurface }}>{children}</SurfaceContext.Provider>;
}

export function SurfaceToggle({ className }: { className?: string }) {
  const { surface, setSurface } = useContext(SurfaceContext);
  const options: [Surface, string, string][] = [
    ["app", "App", "Geist"],
    ["marketing", "Marketing", "Manrope"],
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Preview surface"
      className={cn("inline-flex rounded-lg bg-surface-default p-1 inset-ring inset-ring-line-subtle", className)}
    >
      {options.map(([value, label, font]) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={surface === value}
          onClick={() => setSurface(value)}
          className={cn(
            "type-label flex items-baseline gap-1.5 rounded-md px-3 py-1.5 text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none",
            surface === value && "bg-surface-hover text-fg",
          )}
        >
          {label}
          <span className="type-caption text-fg-muted">{font}</span>
        </button>
      ))}
    </div>
  );
}

// renders children in the surface picked by the toggle
export function Specimen({ className, children }: { className?: string; children: ReactNode }) {
  const { surface } = useContext(SurfaceContext);
  return (
    <div data-surface={surface} className={className}>
      {children}
    </div>
  );
}
