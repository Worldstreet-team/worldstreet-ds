"use client";

import { useState } from "react";
import { FlashDeals } from "@/components/patterns/flash-deals-01/flash-deals";
import { FLASH_DEALS } from "@/components/patterns/flash-deals-01/flash-deals-01-data";

export default function Page() {
  // a sale that ends a few hours after the page opens
  const [endsAt] = useState(() => new Date(Date.now() + 5 * 3600_000 + 23 * 60_000).toISOString());

  return (
    <main className="mx-auto max-w-6xl p-card">
      <FlashDeals deals={FLASH_DEALS} endsAt={endsAt} href="#" currency="NGN" locale="en-NG" />
    </main>
  );
}
