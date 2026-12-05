"use client";

import { useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BellIcon,
  ChartLineIcon,
  EyeIcon,
  EyeOffIcon,
  HomeIcon,
  RepeatIcon,
  SendIcon,
  UserIcon,
  WalletIcon,
} from "@worldstreet/icons";
import { AppShell, type AppNavItem } from "@/components/patterns/app-shell-01/app-shell";
import { MarketList, type Market } from "@/components/patterns/market-list-01/market-list";
import { TradeSheet, type Order } from "@/components/templates/forex-01/trade-sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlatformRail, type PlatformId } from "@/components/ui/platform-rail";
import { PlatformSwitcher } from "@/components/ui/platform-switcher";
import { Switch } from "@/components/ui/switch";
import { Toaster, toast } from "@/components/ui/toast";

const MARKETS: Market[] = [
  { symbol: "EUR/USD", name: "Euro, US dollar", kind: "Forex", price: 1.0842, change: 0.21, decimals: 4 },
  { symbol: "GBP/USD", name: "Pound, US dollar", kind: "Forex", price: 1.2671, change: -0.14, decimals: 4 },
  { symbol: "USD/NGN", name: "US dollar, naira", kind: "Forex", price: 1542.5, change: 0.05 },
  { symbol: "XAU/USD", name: "Gold", kind: "Metals", price: 2365.4, change: 0.82 },
  { symbol: "BTC/USD", name: "Bitcoin", kind: "Crypto", price: 68240.1, change: -1.93 },
  { symbol: "ETH/USD", name: "Ethereum", kind: "Crypto", price: 3512.65, change: 1.12 },
];

const ACTIONS = [
  { label: "Deposit", icon: ArrowDownIcon },
  { label: "Withdraw", icon: ArrowUpIcon },
  { label: "Convert", icon: RepeatIcon },
  { label: "Send", icon: SendIcon },
];

const BALANCE = 12480.55;
const HOLDINGS: Record<string, number> = { "EUR/USD": 2500, "XAU/USD": 1200, "BTC/USD": 800 };
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function Balance({ balance }: { balance: number }) {
  const [hidden, setHidden] = useState(false);
  return (
    <section aria-label="Balance" className="flex flex-col gap-stack-sm px-gutter py-stack-md md:px-0">
      <div className="flex items-center gap-stack-xs">
        <span className="type-body-sm text-fg-muted">Total balance</span>
        <Button variant="ghost" size="icon-sm" aria-label={hidden ? "Show balance" : "Hide balance"} aria-pressed={hidden} onClick={() => setHidden((v) => !v)} className="rounded-pill">
          {hidden ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>
      <p key={String(hidden)} className="type-display-number transition-[opacity,translate] starting:translate-y-2 starting:opacity-0">
        {hidden ? "••••••" : usd.format(balance)}
      </p>
      <p className="flex items-center gap-1 type-body-sm text-gain-text">
        <ArrowUpIcon aria-hidden className="size-glyph-sm" />
        {hidden ? "Up today" : `+${usd.format(142.3)} (1.15%) today`}
      </p>
    </section>
  );
}

function QuickActions() {
  return (
    <ul className="grid grid-cols-4 gap-stack-sm px-gutter pb-stack-lg md:px-0">
      {ACTIONS.map(({ label, icon: Icon }) => (
        <li key={label}>
          <button
            type="button"
            onClick={() => toast.info(label, { description: `The ${label.toLowerCase()} flow would start here.` })}
            className="press group flex w-full cursor-pointer flex-col items-center gap-stack-xs rounded-card transition-[scale]"
          >
            <span className="grid size-control-xl place-items-center rounded-pill bg-surface-default transition-colors group-hover:bg-surface-hover">
              <Icon aria-hidden className="size-icon-md" />
            </span>
            <span className="type-caption text-fg">{label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

// replace with the real address of each platform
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

// replace with the signed-in person and the dashboard address
const ACCOUNT = { name: "Ada Obi", href: "#dashboard" };

const TITLES: Record<string, string> = { home: "Home", markets: "Markets", wallet: "Wallet", profile: "Profile" };

function ForexApp() {
  const [tab, setTab] = useState("home");
  const [market, setMarket] = useState<Market | null>(null);
  const [balance, setBalance] = useState(BALANCE);
  const [holdings, setHoldings] = useState(HOLDINGS);
  const [failNext, setFailNext] = useState(false);

  // stands in for your order service: slow enough to see, and it fails when offline or when asked to
  const placeOrder = () =>
    new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (!navigator.onLine) return reject(new Error("You're offline."));
        if (failNext) {
          setFailNext(false);
          return reject(new Error("The price moved before the order reached the market."));
        }
        resolve();
      }, 1500);
    });

  const onFilled = (order: Order) => {
    const sign = order.side === "buy" ? 1 : -1;
    setBalance((b) => b - sign * order.total);
    setHoldings((h) => ({ ...h, [order.symbol]: (h[order.symbol] ?? 0) + sign * order.amount }));
  };

  const items: AppNavItem[] = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "markets", label: "Markets", icon: ChartLineIcon },
    { id: "wallet", label: "Wallet", icon: WalletIcon },
    { id: "profile", label: "Profile", icon: UserIcon },
  ];

  return (
    <>
      <PlatformRail hrefs={HREFS} account={ACCOUNT} current="forex">
        <AppShell
          brand="WorldTrade"
          title={TITLES[tab]}
          items={items}
          value={tab}
          onValueChange={setTab}
          onBack={tab === "home" ? undefined : () => setTab("home")}
          actions={
            <>
              <Button variant="ghost" size="icon" aria-label="Notifications" className="rounded-pill">
                <BellIcon />
              </Button>
              <PlatformSwitcher hrefs={HREFS} account={ACCOUNT} current="forex" className="md:hidden" />
            </>
          }
        >
          {(tab === "home" || tab === "wallet") && (
            <>
              <Balance balance={balance} />
              <QuickActions />
            </>
          )}
          {(tab === "home" || tab === "markets") && <MarketList markets={MARKETS} onSelect={setMarket} />}
          {tab === "profile" && (
            <div className="flex flex-col gap-stack-md px-gutter py-stack-md md:px-0">
              <p className="type-body-sm text-fg-muted">Your account details will show up here.</p>
              <div className="flex items-center justify-between gap-stack-md">
                <Label htmlFor="fail-next">Demo: make the next order fail</Label>
                <Switch id="fail-next" checked={failNext} onCheckedChange={setFailNext} />
              </div>
            </div>
          )}
        </AppShell>
      </PlatformRail>
      <TradeSheet
        market={market}
        balance={balance}
        holdings={holdings}
        placeOrder={placeOrder}
        onFilled={onFilled}
        onClose={() => setMarket(null)}
      />
      <Toaster />
    </>
  );
}

export { ForexApp };
