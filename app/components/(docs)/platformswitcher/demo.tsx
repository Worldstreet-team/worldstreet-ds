"use client";

import { PlatformSwitcher, type PlatformId } from "@/components/ui/platform-switcher";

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

export default function PlatformSwitcherDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <PlatformSwitcher
        hrefs={HREFS}
        account={{ name: "Ada Obi", href: "#dashboard" }}
        current="forex"
        badges={{ crypto: 3, worldmeet: 12, arcade: 120 }}
        align="center"
      />
    </div>
  );
}
