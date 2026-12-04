"use client";

import { useRef, useState } from "react";
import {
  AlertCircle as AlertCircleIcon,
  Check as CheckIcon,
  Refresh as RefreshIcon,
} from "reicon-react";
import type { Market } from "@/components/patterns/market-list-01/market-list";
import { AmountInput } from "@/components/ui/amount-input";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type Side = "buy" | "sell";

type Order = {
  side: Side;
  symbol: string;
  // value traded, before the fee
  amount: number;
  fee: number;
  // what leaves the wallet on a buy, what arrives in it on a sell
  total: number;
};

const FEE_RATE = 0.001;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const cents = (value: number) => Math.round(value * 100) / 100;

const quote = (side: Side, symbol: string, amount: number): Order => {
  const fee = cents(amount * FEE_RATE);
  return { side, symbol, amount, fee, total: cents(side === "buy" ? amount + fee : amount - fee) };
};

type Status = { name: "editing" } | { name: "pending" } | { name: "done" } | { name: "failed"; reason: string };

function Details({ rows }: { rows: [term: string, detail: string, strong?: boolean][] }) {
  return (
    <dl className="flex flex-col gap-stack-xs type-body-sm tabular-nums">
      {rows.map(([term, detail, strong]) => (
        <div key={term} className={cn("flex justify-between gap-stack-md", strong && "font-semibold")}>
          <dt className="text-fg-muted">{term}</dt>
          <dd className="text-right text-fg">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

// where the money comes from and goes to, in the order it moves
const route = (order: Order): [string, string][] =>
  order.side === "buy"
    ? [["Pay from", "USD wallet"], ["To", `${order.symbol} position`]]
    : [["From", `${order.symbol} position`], ["Receive in", "USD wallet"]];

type TradeSheetProps = {
  market: Market | null;
  balance: number;
  // value held in each market, in US dollars
  holdings: Record<string, number>;
  // resolves when the order is filled, rejects with a reason the user can read
  placeOrder: (order: Order) => Promise<void>;
  onFilled: (order: Order) => void;
  onClose: () => void;
};

function TradeSheet({ market, balance, holdings, placeOrder, onFilled, onClose }: TradeSheetProps) {
  const [side, setSide] = useState<Side>("buy");
  const [amount, setAmount] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>({ name: "editing" });
  // the sheet may be closed while an order is in flight; the result is then announced in a toast
  const watching = useRef(false);

  const symbol = market?.symbol ?? "";
  const held = holdings[symbol] ?? 0;
  const order = quote(side, symbol, amount ?? 0);
  const buying = side === "buy";
  const error = buying
    ? order.total > balance && `With the fee this is more than your balance of ${usd.format(balance)}.`
    : order.amount > held && `You only hold ${usd.format(held)} of ${symbol}.`;
  const ready = order.amount > 0 && !error;
  const verb = buying ? "Buy" : "Sell";

  const reset = () => {
    setSide("buy");
    setAmount(null);
    setStatus({ name: "editing" });
  };

  const close = () => {
    if (status.name === "pending") toast.info("Order still processing", { description: "We'll tell you when it finishes." });
    watching.current = false;
    reset();
    onClose();
  };

  const submit = async () => {
    watching.current = true;
    setStatus({ name: "pending" });
    try {
      await placeOrder(order);
      onFilled(order);
      if (watching.current) setStatus({ name: "done" });
      else toast.success(`${verb} order filled`, { description: `${usd.format(order.amount)} of ${order.symbol}` });
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "Something went wrong.";
      if (watching.current) setStatus({ name: "failed", reason: message });
      else toast.error(`${verb} order not placed`, { description: `${message} No money moved.` });
    }
  };

  return (
    <Sheet open={!!market} onOpenChange={(open) => !open && close()}>
      <SheetContent side="bottom" className="mx-auto max-h-[90svh] max-w-sheet gap-stack-md">
        <SheetHeader>
          <SheetTitle>{symbol}</SheetTitle>
          <SheetDescription>{market?.name}</SheetDescription>
        </SheetHeader>

        <ScrollArea>
        <div className="flex flex-col gap-stack-md">
        {status.name === "editing" && (
          <>
            <form
              id="trade-form"
              className="flex flex-col gap-stack-sm px-card-sm"
              onSubmit={(event) => {
                event.preventDefault();
                if (ready) submit();
              }}
            >
              <div role="group" aria-label="Order type" className="flex gap-stack-xs">
                <Chip selected={buying} onClick={() => setSide("buy")}>Buy</Chip>
                <Chip selected={!buying} onClick={() => setSide("sell")}>Sell</Chip>
              </div>
              <Label htmlFor="trade-amount">Amount in US dollars</Label>
              <AmountInput id="trade-amount" currency="USD" locale="en-US" value={amount} onValueChange={setAmount} aria-invalid={error ? true : undefined} aria-describedby="trade-help" />
              <p id="trade-help" role={error ? "alert" : undefined} className={cn("type-caption", error ? "text-error-text" : "text-fg-muted")}>
                {error || (buying ? `Available: ${usd.format(balance)}` : held ? `You hold ${usd.format(held)}` : `You don't hold any ${symbol}.`)}
              </p>
              <Details
                rows={[
                  ...route(order),
                  ["Price", market?.price.toLocaleString("en-US", { maximumFractionDigits: 4 }) ?? ""],
                  ["Fee (0.1%)", usd.format(order.fee)],
                  [buying ? "You pay" : "You receive", usd.format(order.total), true],
                ]}
              />
            </form>
            <SheetFooter>
              <Button type="submit" form="trade-form" size="lg" disabled={!ready}>
                {ready ? `${verb} ${usd.format(order.amount)} of ${symbol}` : verb}
              </Button>
            </SheetFooter>
          </>
        )}

        {status.name === "pending" && (
          <>
            <div role="status" className="flex flex-col items-center gap-stack-sm px-card-sm py-stack-lg text-center">
              <RefreshIcon aria-hidden className="size-icon-xl animate-spin text-fg-muted" />
              <p className="type-heading-4 text-fg">Placing your order</p>
              <p className="type-body-sm text-fg-muted">
                {verb} {usd.format(order.amount)} of {order.symbol}. You can close this; the order carries on.
              </p>
            </div>
            <SheetFooter>
              <Button variant="secondary" size="lg" onClick={close}>Close</Button>
            </SheetFooter>
          </>
        )}

        {status.name === "done" && (
          <>
            <div className="flex flex-col gap-stack-md px-card-sm">
              <div role="status" className="flex flex-col items-center gap-stack-sm text-center">
                <CheckIcon aria-hidden className="size-icon-xl animate-pop text-success-text" />
                <p className="type-heading-4 text-fg">{verb} order filled</p>
              </div>
              <Details
                rows={[
                  ...route(order),
                  ["Amount", usd.format(order.amount)],
                  ["Fee (0.1%)", usd.format(order.fee)],
                  [buying ? "You paid" : "You received", usd.format(order.total), true],
                ]}
              />
            </div>
            <SheetFooter>
              <Button size="lg" onClick={close}>Done</Button>
            </SheetFooter>
          </>
        )}

        {status.name === "failed" && (
          <>
            <div role="alert" className="flex flex-col items-center gap-stack-sm px-card-sm py-stack-lg text-center">
              <AlertCircleIcon aria-hidden className="size-icon-xl text-error-text" />
              <p className="type-heading-4 text-fg">Order not placed</p>
              <p className="type-body-sm text-fg-muted">{status.reason} No money moved.</p>
            </div>
            <SheetFooter>
              <Button size="lg" onClick={submit}>Try again</Button>
              <Button variant="secondary" size="lg" onClick={() => setStatus({ name: "editing" })}>Change order</Button>
            </SheetFooter>
          </>
        )}
        </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

export { TradeSheet, quote, type Order, type Side };
