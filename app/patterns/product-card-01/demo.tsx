"use client";

import { useEffect, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { ProductCard } from "@/components/patterns/product-card-01/product-card";

const MIN = 160;
const MAX = 720;

// where auto switches layout; the card measures inside its 1px border, so the slider value is 2px wider
const STEPS = [
  { from: 0, name: "Stacked" },
  { from: 512, name: "Compact row" },
  { from: 576, name: "Wide row" },
];

export default function ProductCardDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(MAX);
  const [width, setWidth] = useState(280);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setRoom(Math.floor(entry.contentRect.width / 4) * 4),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const max = Math.max(MIN, Math.min(MAX, room));
  const shown = Math.min(width, max);
  const layout = STEPS.findLast((step) => shown - 2 >= step.from)!.name;

  return (
    <div className="flex h-full flex-col items-center gap-stack-lg overflow-y-auto p-card">
      <div className="grid w-full max-w-md gap-stack-sm">
        <div className="flex items-center justify-between gap-stack-sm">
          <span className="type-label text-fg">Card width</span>
          <span className="type-label-sm text-fg-muted tabular-nums">
            {shown}px, {layout}
          </span>
        </div>
        <Slider
          min={MIN}
          max={max}
          step={4}
          value={[shown]}
          onValueChange={([next]) => setWidth(next)}
          thumbLabel="Card width"
        />
      </div>

      <div ref={stage} className="flex w-full flex-1 items-center justify-center">
        <div style={{ width: shown }} className="max-w-full">
          <ProductCard
            title="Wireless Over-Ear Bluetooth Headphones, Bluetooth 5.3 Stereo Headset, Long Battery Life"
            href="#"
            image={{
              src: "/patterns/product-card-01/headphones.webp",
              alt: "Black over-ear headphones",
            }}
            price={399.99}
            originalPrice={799.99}
            rating={4.6}
            reviewCount={623}
            distance="448km away"
            options={[
              { name: "Colour", values: [{ value: "Black" }, { value: "Silver" }] },
              { name: "Size", values: [{ value: "Standard" }, { value: "Large", disabled: true }] },
            ]}
            onAddToCart={(selection) => setStatus(`Added to cart: ${Object.values(selection).join(", ")}.`)}
            onWishlistChange={(saved) =>
              setStatus(saved ? "Saved to wishlist." : "Removed from wishlist.")
            }
          />
        </div>
      </div>

      <p className="type-caption text-fg-muted" aria-live="polite">
        {status || " "}
      </p>
    </div>
  );
}
