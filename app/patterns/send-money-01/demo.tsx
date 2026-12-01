"use client";

import { useState } from "react";
import {
  SendMoneyForm,
  type Transfer,
} from "@/components/patterns/send-money-01/send-money-form";

const BALANCE = 250000;

export default function SendMoneyDemo() {
  const [last, setLast] = useState<Transfer | null>(null);
  const money = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md overflow-y-auto p-card">
      <SendMoneyForm balance={BALANCE} onSend={setLast} />
      <p className="type-caption text-fg-muted" aria-live="polite">
        {last ? `Sent ${money.format(last.amount)} to ${last.account}.` : " "}
      </p>
    </div>
  );
}
