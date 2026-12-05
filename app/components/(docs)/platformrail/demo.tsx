"use client";

import { PlatformRail, type PlatformId } from "@/components/ui/platform-rail";

// stand-ins so the demo stays on this page
const HREFS: Record<PlatformId, string> = {
  forex: "#forex",
  crypto: "#crypto",
  vsion: "#vsion",
  worldhealth: "#worldhealth",
  worldwork: "#worldwork",
  worldmeet: "#worldmeet",
  studio: "#studio",
  arcade: "#arcade",
};

const MARKETS = ["EUR / USD", "GBP / USD", "USD / JPY", "AUD / USD", "USD / CHF", "USD / CAD"];

export default function PlatformRailDemo() {
  return (
    <PlatformRail hrefs={HREFS} account={{ name: "Ada Obi", href: "#dashboard" }} current="forex" badges={{ crypto: 3, worldmeet: 12 }} className="h-full">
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
