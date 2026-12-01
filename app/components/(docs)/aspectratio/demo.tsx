"use client";

import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Chip } from "@/components/ui/chip";

const RATIOS = [
  { label: "1:1", ratio: 1 },
  { label: "4:3", ratio: 4 / 3 },
  { label: "3:2", ratio: 3 / 2 },
  { label: "16:9", ratio: 16 / 9 },
];

export default function AspectRatioDemo() {
  const [index, setIndex] = useState(2);

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-md gap-stack-lg">
        <div className="flex flex-wrap gap-stack-xs">
          {RATIOS.map((option, i) => (
            <Chip key={option.label} selected={i === index} onClick={() => setIndex(i)}>
              {option.label}
            </Chip>
          ))}
        </div>
        <AspectRatio ratio={RATIOS[index].ratio} className="rounded-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/patterns/product-card-01/headphones.webp"
            alt="Black over-ear headphones on a light grey background"
          />
        </AspectRatio>
      </div>
    </div>
  );
}
