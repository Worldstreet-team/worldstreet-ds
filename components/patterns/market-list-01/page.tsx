import { MarketList } from "@/components/patterns/market-list-01/market-list";

const MARKETS = [
  { symbol: "EUR/USD", name: "Euro, US dollar", kind: "Forex", price: 1.0842, change: 0.21, decimals: 4 },
  { symbol: "XAU/USD", name: "Gold", kind: "Metals", price: 2365.4, change: 0.82 },
  { symbol: "BTC/USD", name: "Bitcoin", kind: "Crypto", price: 68240.1, change: -1.93 },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-reading py-stack-lg md:px-gutter">
      <MarketList markets={MARKETS} />
    </main>
  );
}
