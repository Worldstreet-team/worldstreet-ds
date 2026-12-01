"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";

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
  return (
    <SegmentedControl
      label="Preview surface"
      value={surface}
      onValueChange={setSurface}
      className={className}
      options={[
        { value: "app", label: <>App <span className="type-caption text-fg-muted">Geist</span></> },
        { value: "marketing", label: <>Marketing <span className="type-caption text-fg-muted">Manrope</span></> },
      ]}
    />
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
