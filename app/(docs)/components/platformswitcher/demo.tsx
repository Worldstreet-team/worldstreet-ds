"use client";

import { PlatformSwitcher } from "@/components/ui/platform-switcher";

export default function PlatformSwitcherDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <PlatformSwitcher
        account={{ name: "Ada Obi" }}
        current="forex"
        badges={{ crypto: 3, worldmeet: 12, arcade: 120 }}
        align="center"
      />
    </div>
  );
}
