"use client";

import * as React from "react";
import { ArrowDown as ArrowDownIcon, ArrowUp as ArrowUpIcon } from "reicon-react";
import { Chip } from "@/components/ui/chip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type Market = {
  symbol: string;
  name: string;
  kind: string;
  price: number;
  // percent over the last 24 hours
  change: number;
  decimals?: number;
};

type MarketListProps = Omit<React.ComponentProps<"section">, "onSelect"> & {
  markets: Market[];
  onSelect?: (market: Market) => void;
};

const format = (value: number, decimals = 2) =>
  value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// open rows: aligned columns and space do the work of borders
function MarketList({ markets, onSelect, className, ...props }: MarketListProps) {
  const kinds = ["All", ...new Set(markets.map((m) => m.kind))];
  const [kind, setKind] = React.useState("All");
  const shown = kind === "All" ? markets : markets.filter((m) => m.kind === kind);

  return (
    <section data-slot="market-list" aria-label="Markets" className={cn("flex flex-col gap-stack-sm", className)} {...props}>
      <ScrollArea orientation="horizontal">
        <div className="flex w-max gap-stack-xs px-gutter pt-1 pb-3 md:px-1">
          {kinds.map((k) => (
            <Chip key={k} selected={k === kind} onClick={() => setKind(k)}>
              {k}
            </Chip>
          ))}
        </div>
      </ScrollArea>
      <ul className="flex flex-col">
        {shown.map((market) => {
          const up = market.change >= 0;
          const Direction = up ? ArrowUpIcon : ArrowDownIcon;
          return (
            <li key={market.symbol}>
              <button
                type="button"
                onClick={() => onSelect?.(market)}
                className="press flex w-full cursor-pointer items-center gap-stack-sm px-gutter py-stack-sm text-left transition-[background-color,scale] hover:bg-surface-hover md:rounded-panel md:px-3"
              >
                <span aria-hidden className="grid size-avatar-md shrink-0 place-items-center rounded-pill bg-surface-default type-label text-fg">
                  {market.symbol.charAt(0)}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate type-label text-fg">{market.symbol}</span>
                  <span className="truncate type-caption text-fg-muted">{market.name}</span>
                </span>
                <span className="flex flex-col items-end tabular-nums">
                  <span className="type-label text-fg">{format(market.price, market.decimals)}</span>
                  <span className={cn("flex items-center gap-1 type-caption", up ? "text-gain-text" : "text-loss-text")}>
                    <Direction aria-hidden strokeWidth={2} className="size-glyph-xs" />
                    {up ? "+" : "−"}
                    {format(Math.abs(market.change))}%
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export { MarketList, type Market, type MarketListProps };
