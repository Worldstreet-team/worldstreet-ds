"use client";

import * as React from "react";
import { HeartIcon, ShoppingCartIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NumberField } from "@/components/ui/number-field";
import { Rating } from "@/components/ui/rating";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type BuyBoxOption = {
  name: string;
  values: { value: string; label?: string; disabled?: boolean }[];
};

type BuyBoxPerk = { icon: React.ReactNode; title: string; detail: string };

type BuyBoxSelection = { options: Record<string, string>; quantity: number };

const LOW_STOCK = 10;

function BuyBox({
  title,
  price,
  originalPrice,
  currency = "USD",
  locale = "en-US",
  rating,
  reviewCount,
  reviewsHref = "#reviews",
  soldCount,
  options = [],
  stock,
  perks = [],
  onAddToCart,
  onBuyNow,
  onSave,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  locale?: string;
  rating?: number;
  reviewCount?: number;
  reviewsHref?: string;
  soldCount?: number;
  options?: BuyBoxOption[];
  stock?: number;
  perks?: BuyBoxPerk[];
  onAddToCart?: (selection: BuyBoxSelection) => void;
  onBuyNow?: (selection: BuyBoxSelection) => void;
  onSave?: (saved: boolean) => void;
}) {
  const id = React.useId();
  const [selected, setSelected] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(
      options.map((option) => [option.name, option.values.find((v) => !v.disabled)?.value ?? ""]),
    ),
  );
  const [quantity, setQuantity] = React.useState(1);
  const [saved, setSaved] = React.useState(false);

  // whole prices drop the decimals, so ₦38,500 never reads as ₦38,500.00
  const whole = Number.isInteger(price) && (originalPrice === undefined || Number.isInteger(originalPrice));
  const money = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        ...(whole && { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
      }),
    [locale, currency, whole],
  );
  const count = React.useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const discount =
    originalPrice && originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;
  const soldOut = stock === 0;
  const selection = { options: selected, quantity };

  return (
    <section
      data-slot="buy-box"
      aria-labelledby={`${id}-title`}
      className={cn("flex flex-col gap-stack-lg", className)}
      {...props}
    >
      <div className="flex flex-col gap-stack-sm">
        <h1 id={`${id}-title`} className="text-balance type-heading-2 text-fg">
          {title}
        </h1>
        {(rating !== undefined || soldCount !== undefined) && (
          <div className="flex flex-wrap items-center gap-x-stack-sm gap-y-1 type-body-sm text-fg-muted">
            {rating !== undefined && (
              <span className="flex items-center gap-2">
                <Rating rating={rating} showValue size="sm" />
                {reviewCount !== undefined && (
                  <a href={reviewsHref} className="rounded-xs text-fg underline-offset-4 hover:underline">
                    {count.format(reviewCount)} reviews
                  </a>
                )}
              </span>
            )}
            {soldCount !== undefined && <span>{count.format(soldCount)} sold</span>}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-stack-sm gap-y-2">
        <span className="type-heading-1 text-fg tabular-nums">{money.format(price)}</span>
        {discount > 0 && (
          <>
            <s className="type-body text-fg-muted tabular-nums">
              <span className="sr-only">Was </span>
              {money.format(originalPrice!)}
            </s>
            <Badge variant="success">{discount}% off</Badge>
          </>
        )}
      </div>

      {options.length > 0 && (
        <div className="flex flex-col gap-stack-md border-t border-line-subtle pt-stack-lg">
          {options.map((option) => {
            const current = option.values.find((v) => v.value === selected[option.name]);
            return (
              <div key={option.name} className="flex flex-col gap-stack-sm">
                <p id={`${id}-${option.name}`} className="type-label text-fg">
                  {option.name}
                  <span className="text-fg-muted">: {current?.label ?? current?.value}</span>
                </p>
                <ToggleGroup
                  type="single"
                  size="lg"
                  value={selected[option.name]}
                  onValueChange={(value) =>
                    value && setSelected((prev) => ({ ...prev, [option.name]: value }))
                  }
                  aria-labelledby={`${id}-${option.name}`}
                >
                  {option.values.map((value) => (
                    <ToggleGroupItem
                      key={value.value}
                      value={value.value}
                      disabled={value.disabled}
                      className="disabled:line-through"
                    >
                      {value.label ?? value.value}
                      {value.disabled && <span className="sr-only">, sold out</span>}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-col gap-stack-md border-t border-line-subtle pt-stack-lg">
        <div className="flex flex-wrap items-center gap-x-stack-md gap-y-2">
          <label htmlFor={`${id}-quantity`} className="type-label text-fg">
            Quantity
          </label>
          <NumberField
            id={`${id}-quantity`}
            size="lg"
            min={1}
            max={stock ?? 99}
            value={quantity}
            onValueChange={setQuantity}
            disabled={soldOut}
            decrementLabel="Remove one"
            incrementLabel="Add one"
          />
          {stock !== undefined && (
            <span
              className={cn(
                "type-body-sm",
                soldOut ? "text-error-text" : stock <= LOW_STOCK ? "text-warning-text" : "text-fg-muted",
              )}
            >
              {soldOut ? "Sold out" : stock <= LOW_STOCK ? `Only ${stock} left` : "In stock"}
            </span>
          )}
        </div>

        <div className="flex gap-stack-sm">
          <Button
            size="lg"
            disabled={soldOut}
            onClick={() => onAddToCart?.(selection)}
            className="flex-1"
          >
            <ShoppingCartIcon weight="duotone" />
            Add to cart
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Save for later"
            aria-pressed={saved}
            onClick={() => {
              setSaved(!saved);
              onSave?.(!saved);
            }}
            className="aria-pressed:text-error-solid"
          >
            <HeartIcon weight={saved ? "fill" : "duotone"} />
          </Button>
        </div>
        <Button
          variant="outline"
          size="lg"
          disabled={soldOut}
          onClick={() => onBuyNow?.(selection)}
        >
          Buy now
        </Button>
      </div>

      {perks.length > 0 && (
        <ul className="flex flex-col gap-stack-md border-t border-line-subtle pt-stack-lg">
          {perks.map((perk) => (
            <li key={perk.title} className="flex gap-stack-sm">
              <span
                aria-hidden
                className="grid size-control-md shrink-0 place-items-center rounded-control bg-surface-hover text-brand-text [&_svg]:size-icon-sm"
              >
                {perk.icon}
              </span>
              <span className="flex flex-col gap-1">
                <span className="type-label text-fg">{perk.title}</span>
                <span className="type-body-sm text-fg-muted">{perk.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export { BuyBox, type BuyBoxOption, type BuyBoxPerk, type BuyBoxSelection };
