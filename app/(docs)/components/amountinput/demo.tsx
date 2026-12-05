"use client";

import { useState } from "react";
import { AmountInput } from "@/components/ui/amount-input";
import { Chip } from "@/components/ui/chip";
import { Label } from "@/components/ui/label";

const CURRENCIES = [
  { currency: "NGN", locale: "en-NG" },
  { currency: "USD", locale: "en-US" },
  { currency: "EUR", locale: "de-DE" },
  { currency: "JPY", locale: "ja-JP" },
];

export default function AmountInputDemo() {
  const [index, setIndex] = useState(0);
  const [amount, setAmount] = useState<number | null>(25000);
  const { currency, locale } = CURRENCIES[index];

  const formatted =
    amount === null
      ? "nothing yet"
      : new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        <div className="flex flex-wrap gap-stack-sm">
          {CURRENCIES.map((option, i) => (
            <Chip key={option.currency} selected={i === index} onClick={() => setIndex(i)}>
              {option.currency}
            </Chip>
          ))}
        </div>

        <div className="grid gap-stack-xs">
          <Label htmlFor="amount">Amount to send</Label>
          <AmountInput
            key={currency}
            id="amount"
            size="xl"
            currency={currency}
            locale={locale}
            value={amount}
            onValueChange={setAmount}
            placeholder="0"
          />
          <p className="type-caption text-fg-muted" aria-live="polite">
            Value: {formatted}
          </p>
        </div>

        <div className="grid gap-stack-xs">
          <Label htmlFor="amount-limit">Daily limit</Label>
          <AmountInput id="amount-limit" defaultValue={500000} />
        </div>
      </div>
    </div>
  );
}
