"use client";

import { useState } from "react";
import { FlashDeals } from "@/components/patterns/flash-deals-01/flash-deals";
import { FLASH_DEALS } from "@/components/patterns/flash-deals-01/flash-deals-01-data";
import { localizeAssets } from "@/lib/demo-assets";

const DEALS = localizeAssets(FLASH_DEALS);

export default function FlashDealsDemo() {
  const [endsAt] = useState(() => new Date(Date.now() + 5 * 3600_000 + 23 * 60_000).toISOString());

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-card pt-section pb-card">
        <FlashDeals deals={DEALS} endsAt={endsAt} href="#" currency="NGN" locale="en-NG" />
      </div>
    </div>
  );
}
