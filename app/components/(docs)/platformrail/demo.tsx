"use client";

import { PlatformRail } from "@/components/ui/platform-rail";

const MARKETS = ["EUR / USD", "GBP / USD", "USD / JPY", "AUD / USD", "USD / CHF", "USD / CAD"];

export default function PlatformRailDemo() {
  return (
    <PlatformRail account={{ name: "Ada Obi" }} current="forex" badges={{ crypto: 3, worldmeet: 12 }} className="h-full">
      <div className="p-card">
        <h2 className="type-heading-3">Markets</h2>
        <ul className="mt-stack-md">
          {MARKETS.map((market) => (
            <li key={market} className="flex h-control-xl items-center type-body">
              {market}
            </li>
          ))}
        </ul>
      </div>
    </PlatformRail>
  );
}
