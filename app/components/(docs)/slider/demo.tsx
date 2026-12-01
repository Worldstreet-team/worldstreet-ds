"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export default function SliderDemo() {
  const [savings, setSavings] = useState([20]);
  const [range, setRange] = useState([50000, 250000]);

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-xl">
        <div className="grid gap-stack-md">
          <div className="flex items-center justify-between">
            <Label id="sl-save">Save from each deposit</Label>
            <span className="type-label text-fg tabular-nums">{savings[0]}%</span>
          </div>
          <Slider
            aria-labelledby="sl-save"
            value={savings}
            onValueChange={setSavings}
            max={50}
          />
        </div>

        <div className="grid gap-stack-md">
          <div className="flex items-center justify-between">
            <Label id="sl-range">Price range</Label>
            <span className="type-label text-fg tabular-nums">
              {naira.format(range[0])} to {naira.format(range[1])}
            </span>
          </div>
          <Slider
            aria-labelledby="sl-range"
            value={range}
            onValueChange={setRange}
            min={0}
            max={500000}
            step={5000}
            minStepsBetweenThumbs={1}
          />
        </div>

        <Slider defaultValue={[60]} disabled aria-label="Disabled slider" />
      </div>
    </div>
  );
}
