"use client";

import * as React from "react";
import { ShieldCheckIcon, ShoppingCartIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NumberField } from "@/components/ui/number-field";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type CartItem = {
  id: string;
  title: string;
  image: { src: string; alt: string };
  price: number;
  quantity: number;
  variant?: string;
  seller?: string;
  maxQuantity?: number;
};

function CartDrawer({
  items,
  onQuantityChange,
  onRemove,
  onCheckout,
  freeDeliveryAt,
  currency = "USD",
  locale = "en-US",
  trigger,
  open,
  onOpenChange,
}: {
  items: CartItem[];
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onCheckout?: () => void;
  freeDeliveryAt?: number;
  currency?: string;
  locale?: string;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const whole = items.every((item) => Number.isInteger(item.price));
  const money = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        ...(whole && { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
      }),
    [locale, currency, whole],
  );
  const units = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remaining = freeDeliveryAt !== undefined ? Math.max(freeDeliveryAt - subtotal, 0) : 0;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button
            variant="ghost"
            size="icon"
            aria-label={units ? `Cart, ${units} items` : "Cart"}
            className="relative rounded-pill"
          >
            <ShoppingCartIcon weight="duotone" />
            {units > 0 && (
              <Badge
                aria-hidden
                className="absolute -top-1 -right-1 h-5 min-w-5 justify-center px-1 tabular-nums"
              >
                {units}
              </Badge>
            )}
          </Button>
        )}
      </SheetTrigger>

      <SheetContent
        side="right"
        className="sm:max-w-md"
        // start on the close button, not inside the first quantity field
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement)
            .querySelector<HTMLElement>('button[aria-label="Close"]')
            ?.focus();
        }}
      >
        <SheetHeader className="border-b border-line-subtle">
          <SheetTitle>
            Cart <span className="text-fg-muted tabular-nums">({units})</span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Items you are about to buy, with their quantities and the total.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-stack-md p-card text-center">
            <span
              aria-hidden
              className="grid size-16 place-items-center rounded-pill bg-surface-hover text-fg-muted [&_svg]:size-icon-md"
            >
              <ShoppingCartIcon weight="duotone" />
            </span>
            <div className="flex flex-col gap-1">
              <p className="type-heading-4 text-fg">Your cart is empty</p>
              <p className="type-body-sm text-fg-muted">Items you add will show up here.</p>
            </div>
            <SheetClose asChild>
              <Button variant="outline">Continue shopping</Button>
            </SheetClose>
          </div>
        ) : (
          <>
            {freeDeliveryAt !== undefined && (
              <div className="flex flex-col gap-2 border-b border-line-subtle px-card-sm py-stack-md">
                <p className="type-body-sm text-fg" aria-live="polite">
                  {remaining > 0 ? (
                    <>
                      Add <span className="type-label tabular-nums">{money.format(remaining)}</span> more for
                      free delivery
                    </>
                  ) : (
                    <span className="text-success-text">You get free delivery</span>
                  )}
                </p>
                <Progress
                  value={Math.min(subtotal, freeDeliveryAt)}
                  max={freeDeliveryAt}
                  tone={remaining > 0 ? "brand" : "success"}
                  aria-label="Progress to free delivery"
                />
              </div>
            )}

            <ul className="flex-1 overflow-y-auto px-card-sm">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-stack-sm border-b border-line-subtle py-stack-md last:border-b-0"
                >
                  <AspectRatio ratio={1} className="w-20 shrink-0 rounded-control">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                  </AspectRatio>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-stack-sm">
                      <div className="flex min-w-0 flex-col gap-1">
                        <p className="line-clamp-2 type-label text-fg">{item.title}</p>
                        {(item.variant || item.seller) && (
                          <p className="truncate type-caption text-fg-muted">
                            {[item.variant, item.seller && `Sold by ${item.seller}`]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 type-label text-fg tabular-nums">
                        {money.format(item.price * item.quantity)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-stack-sm">
                      <NumberField
                        size="sm"
                        min={1}
                        max={item.maxQuantity ?? 99}
                        value={item.quantity}
                        onValueChange={(quantity) => onQuantityChange(item.id, quantity)}
                        label={`Quantity of ${item.title}`}
                      />
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => onRemove(item.id)}
                        className="text-fg-muted hover:text-error-text"
                      >
                        <TrashIcon weight="duotone" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <SheetFooter className="gap-stack-md border-t border-line-subtle">
              <dl className="flex flex-col gap-2">
                <div className="flex justify-between gap-stack-sm">
                  <dt className="type-body-sm text-fg-muted">Subtotal</dt>
                  <dd className="type-label text-fg tabular-nums">{money.format(subtotal)}</dd>
                </div>
                <div className="flex justify-between gap-stack-sm">
                  <dt className="type-body-sm text-fg-muted">Delivery</dt>
                  <dd className={cn("type-body-sm", remaining === 0 && freeDeliveryAt !== undefined ? "text-success-text" : "text-fg-muted")}>
                    {remaining === 0 && freeDeliveryAt !== undefined ? "Free" : "Worked out at checkout"}
                  </dd>
                </div>
              </dl>
              <Button size="lg" onClick={onCheckout}>
                Checkout
                <span className="tabular-nums">{money.format(subtotal)}</span>
              </Button>
              <p className="flex items-start gap-2 type-caption text-fg-muted">
                <ShieldCheckIcon weight="duotone" aria-hidden className="size-icon-sm shrink-0 text-brand-text" />
                Your payment is held until you confirm each order arrived as described.
              </p>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export { CartDrawer, type CartItem };
