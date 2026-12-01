"use client";

import * as React from "react";
import { AmountInput } from "@/components/ui/amount-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const ACCOUNT_DIGITS = 10;

type Transfer = {
  account: string;
  amount: number;
  note: string;
};

type SendMoneyFormProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  balance: number;
  currency?: string;
  locale?: string;
  quickAmounts?: number[];
  onSend?: (transfer: Transfer) => void;
};

function SendMoneyForm({
  balance,
  currency = "NGN",
  locale = "en-NG",
  quickAmounts = [5000, 10000, 20000, 50000],
  onSend,
  className,
  ...props
}: SendMoneyFormProps) {
  const id = React.useId();
  const [account, setAccount] = React.useState("");
  const [amount, setAmount] = React.useState<number | null>(null);
  const [note, setNote] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const money = React.useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency }),
    [locale, currency],
  );

  const accountError =
    account.length !== ACCOUNT_DIGITS
      ? `Enter the ${ACCOUNT_DIGITS}-digit account number.`
      : null;
  const amountError = !amount
    ? "Enter an amount."
    : amount > balance
      ? `You can send up to ${money.format(balance)}.`
      : null;

  const showAccountError = submitted && accountError;
  const showAmountError = (submitted || (amount ?? 0) > balance) && amountError;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (accountError || amountError || !amount) return;
    onSend?.({ account, amount, note: note.trim() });
  };

  return (
    <form
      data-slot="send-money-form"
      noValidate
      onSubmit={handleSubmit}
      className={cn("w-full max-w-sm", className)}
      {...props}
    >
      <Card>
        <CardHeader>
          <CardTitle>Send money</CardTitle>
          <CardDescription>
            Available balance: {money.format(balance)}
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-stack-lg">
          <div className="grid gap-stack-xs">
            <Label htmlFor={`${id}-account`}>Account number</Label>
            <Input
              id={`${id}-account`}
              inputMode="numeric"
              autoComplete="off"
              placeholder="0123456789"
              value={account}
              onChange={(event) =>
                setAccount(
                  event.target.value.replace(/\D/g, "").slice(0, ACCOUNT_DIGITS),
                )
              }
              aria-invalid={showAccountError ? true : undefined}
              aria-describedby={
                showAccountError ? `${id}-account-error` : undefined
              }
            />
            {showAccountError && (
              <p id={`${id}-account-error`} className="type-caption text-error-text">
                {accountError}
              </p>
            )}
          </div>

          <div className="grid gap-stack-sm">
            <div className="grid gap-stack-xs">
              <Label htmlFor={`${id}-amount`}>Amount</Label>
              <AmountInput
                id={`${id}-amount`}
                size="xl"
                currency={currency}
                locale={locale}
                placeholder="0"
                value={amount}
                onValueChange={setAmount}
                aria-invalid={showAmountError ? true : undefined}
                aria-describedby={
                  showAmountError ? `${id}-amount-error` : undefined
                }
              />
              {showAmountError && (
                <p id={`${id}-amount-error`} className="type-caption text-error-text">
                  {amountError}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-stack-xs">
              {quickAmounts.map((quick) => (
                <Chip
                  key={quick}
                  type="button"
                  selected={amount === quick}
                  onClick={() => setAmount(quick)}
                >
                  {money.format(quick)}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid gap-stack-xs">
            <Label htmlFor={`${id}-note`}>Note (optional)</Label>
            <Input
              id={`${id}-note`}
              placeholder="Rent for March"
              maxLength={60}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" size="lg" className="w-full">
            {amount ? `Send ${money.format(amount)}` : "Send"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

export { SendMoneyForm, type SendMoneyFormProps, type Transfer };
