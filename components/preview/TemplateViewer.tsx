"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowSquareOutIcon, DeviceMobileIcon, DeviceTabletIcon, MonitorIcon } from "@phosphor-icons/react/ssr";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import { buttonVariants } from "@/components/ui/button";

type Viewport = "desktop" | "tablet" | "mobile";

const WIDTHS: Record<Viewport, number> = { desktop: 1280, tablet: 768, mobile: 390 };

// the page renders at a real device width and is scaled down to fit, so its breakpoints match that device
export default function TemplateViewer({ src, title }: { src: string; title: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setBox({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const width = WIDTHS[viewport];
  const scale = box.width ? Math.min(1, box.width / width) : 1;

  return (
    <div className="flex h-full flex-col gap-stack-sm p-4">
      <div className="flex flex-wrap items-center gap-stack-sm">
        <SegmentedControl
          label="Preview width"
          value={viewport}
          onValueChange={setViewport}
          options={[
            { value: "desktop", label: <><MonitorIcon weight="duotone" aria-hidden className="size-icon-sm" />Desktop</> },
            { value: "tablet", label: <><DeviceTabletIcon weight="duotone" aria-hidden className="size-icon-sm" />Tablet</> },
            { value: "mobile", label: <><DeviceMobileIcon weight="duotone" aria-hidden className="size-icon-sm" />Mobile</> },
          ]}
        />
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "ghost", size: "sm", className: "rounded-pill" })}
        >
          <ArrowSquareOutIcon weight="regular" />
          Open in new tab
        </a>
      </div>

      <div ref={stage} className="relative min-h-0 flex-1 overflow-hidden">
        {box.width > 0 && (
          <iframe
            src={src}
            title={title}
            style={{
              width,
              height: box.height / scale,
              transform: `translateX(-50%) scale(${scale})`,
            }}
            className="absolute top-0 left-1/2 origin-top rounded-panel border border-line-subtle bg-canvas"
          />
        )}
      </div>
    </div>
  );
}
