"use client";

import * as React from "react";
import { HeartIcon, MapPinIcon, PlusIcon, ShoppingCartIcon } from "@phosphor-icons/react/ssr";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";
import {
  SplitButton,
  SplitButtonAction,
  SplitButtonTrigger,
} from "@/components/ui/split-button";
import { cn } from "@/lib/utils";

type ProductCardLayout =
  | "auto"
  | "small"
  | "medium"
  | "large"
  | "compact-row"
  | "wide-row";

// plain: no box; the image tile gives the card its shape and spacing does the grouping (cardless).
// outline: a subtle border around the whole card. Row layouts always use outline, since a row with no edge reads as loose text.
type ProductCardAppearance = "plain" | "outline";

const ROWS: ProductCardLayout[] = ["compact-row", "wide-row"];

// plain overrides per layout: the tile is rounded on its own and the text sits stack-sm under it with no side padding.
// auto turns into a row from 512px, so there it switches back to the outline treatment with a container query.
const PLAIN: Partial<Record<ProductCardLayout, { root: string; media: string; details: string }>> = {
  auto: {
    root: "@lg:overflow-hidden @lg:rounded-card @lg:border @lg:border-line-subtle",
    media: "rounded-card @lg:rounded-none",
    details: "px-0 pt-stack-sm pb-0 @lg:justify-center @lg:p-card-sm @xl:p-card",
  },
  small: { root: "", media: "rounded-card", details: "px-0 pt-stack-sm pb-0" },
  medium: { root: "", media: "rounded-card", details: "px-0 pt-stack-sm pb-0" },
  large: { root: "", media: "rounded-card", details: "px-0 pt-stack-sm pb-0" },
};

type Slots = {
  root: string;
  body: string;
  ratio: number;
  media: string;
  details: string;
  reviews: string;
  distance: string;
  original: string;
  selection: string;
  meta: string;
  info: string;
  pricing: string;
};

// small and medium stack the rating above the price; from large up they sit side by side
const STACKED = {
  meta: "flex-col",
  info: "flex-wrap items-center gap-x-stack-sm gap-y-1",
  pricing: "flex-wrap items-center gap-x-2 gap-y-1",
};
const SIDE = {
  meta: "flex-row items-center justify-between",
  info: "flex-col items-start gap-1",
  pricing: "shrink-0 flex-col items-end gap-1",
};

// auto picks the layout from the card's own width: small, medium, large, then the two rows from 512px and 576px
const LAYOUTS: Record<ProductCardLayout, Slots> = {
  auto: {
    root: "@container",
    body: "flex-col @lg:flex-row",
    ratio: 3 / 2,
    media: "@2xs:aspect-4/3 @lg:aspect-auto @lg:w-48 @lg:self-stretch @xl:w-64",
    details: "p-card-sm @2xs:p-card @lg:justify-center @lg:p-card-sm @xl:p-card",
    reviews: "hidden @3xs:inline",
    distance: "hidden @2xs:flex",
    original: "hidden @3xs:inline",
    selection: "hidden @3xs:flex @lg:hidden @xl:flex",
    meta: "flex-col @2xs:flex-row @2xs:items-center @2xs:justify-between",
    info: "flex-wrap items-center gap-x-stack-sm gap-y-1 @2xs:flex-col @2xs:flex-nowrap @2xs:items-start @2xs:gap-1",
    pricing: "flex-wrap items-center gap-x-2 gap-y-1 @2xs:shrink-0 @2xs:flex-col @2xs:flex-nowrap @2xs:items-end @2xs:gap-1",
  },
  small: {
    root: "",
    body: "flex-col",
    ratio: 3 / 2,
    media: "",
    details: "p-card-sm",
    reviews: "hidden",
    distance: "hidden",
    original: "hidden",
    selection: "hidden",
    meta: STACKED.meta,
    info: STACKED.info,
    pricing: STACKED.pricing,
  },
  medium: {
    root: "",
    body: "flex-col",
    ratio: 3 / 2,
    media: "",
    details: "p-card-sm",
    reviews: "inline",
    distance: "hidden",
    original: "inline",
    selection: "flex",
    meta: STACKED.meta,
    info: STACKED.info,
    pricing: STACKED.pricing,
  },
  large: {
    root: "",
    body: "flex-col",
    ratio: 4 / 3,
    media: "",
    details: "p-card",
    reviews: "inline",
    distance: "flex",
    original: "inline",
    selection: "flex",
    meta: SIDE.meta,
    info: SIDE.info,
    pricing: SIDE.pricing,
  },
  "compact-row": {
    root: "",
    body: "flex-row",
    ratio: 1,
    media: "aspect-auto w-48 self-stretch",
    details: "justify-center p-card-sm",
    reviews: "inline",
    distance: "flex",
    original: "inline",
    selection: "hidden",
    meta: SIDE.meta,
    info: SIDE.info,
    pricing: SIDE.pricing,
  },
  "wide-row": {
    root: "",
    body: "flex-row",
    ratio: 1,
    media: "aspect-auto w-64 self-stretch",
    details: "justify-center p-card",
    reviews: "inline",
    distance: "flex",
    original: "inline",
    selection: "flex",
    meta: SIDE.meta,
    info: SIDE.info,
    pricing: SIDE.pricing,
  },
};

type ProductCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title: string;
  image: { src: string; alt: string };
  price: number;
  href?: string;
  originalPrice?: number;
  currency?: string;
  locale?: string;
  rating?: number;
  reviewCount?: number;
  distance?: string;
  quantity?: number;
  options?: string[];
  optionsHint?: string;
  layout?: ProductCardLayout;
  appearance?: ProductCardAppearance;
  wishlisted?: boolean;
  defaultWishlisted?: boolean;
  onWishlistChange?: (wishlisted: boolean) => void;
  onAddToCart?: () => void;
  onChooseOptions?: () => void;
};

function ProductCard({
  title,
  image,
  price,
  href,
  originalPrice,
  currency = "USD",
  locale = "en-US",
  rating,
  reviewCount,
  distance,
  quantity = 1,
  options = [],
  optionsHint,
  layout = "auto",
  appearance = "plain",
  wishlisted,
  defaultWishlisted = false,
  onWishlistChange,
  onAddToCart,
  onChooseOptions,
  className,
  ...props
}: ProductCardProps) {
  const slots = LAYOUTS[layout];
  const plain = appearance === "plain" && !ROWS.includes(layout) ? PLAIN[layout] : undefined;
  const [localWishlisted, setLocalWishlisted] = React.useState(defaultWishlisted);
  const saved = wishlisted ?? localWishlisted;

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
  const discount =
    originalPrice && originalPrice > price
      ? Math.round((1 - price / originalPrice) * 100)
      : 0;

  const toggleWishlist = () => {
    setLocalWishlisted(!saved);
    onWishlistChange?.(!saved);
  };

  return (
    <article
      data-slot="product-card"
      data-layout={layout}
      data-appearance={plain ? "plain" : "outline"}
      className={cn(
        "group/product relative",
        plain ? plain.root : "overflow-hidden rounded-card border border-line-subtle",
        slots.root,
        className,
      )}
      {...props}
    >
      <div className={cn("flex size-full", slots.body)}>
        <AspectRatio ratio={slots.ratio} className={cn("shrink-0", slots.media, plain?.media)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="transition-transform duration-considered group-hover/product:scale-105 motion-reduce:transition-none motion-reduce:group-hover/product:scale-100"
          />
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Save to wishlist"
            aria-pressed={saved}
            onClick={toggleWishlist}
            className="absolute top-3 right-3 z-10 rounded-pill bg-canvas/85 text-fg-muted backdrop-blur-sm hover:bg-canvas hover:text-fg aria-pressed:text-error-solid"
          >
            <HeartIcon weight={saved ? "fill" : "duotone"} className="size-icon-sm" />
          </Button>
        </AspectRatio>

        <div className={cn("flex min-w-0 flex-1 flex-col gap-stack-sm", slots.details, plain?.details)}>
          <h3 className="line-clamp-2 type-body text-fg">
            {href ? (
              <a href={href} className="after:absolute after:inset-0">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>

          <div className={cn("flex gap-stack-sm", slots.meta)}>
            {(rating !== undefined || distance) && (
              <div className={cn("flex min-w-0", slots.info)}>
                {rating !== undefined && (
                  <span className="flex shrink-0 items-center gap-2">
                    <Rating rating={rating} />
                    {reviewCount !== undefined && (
                      <span
                        className={cn(
                          "type-body-sm text-fg-muted tabular-nums",
                          slots.reviews,
                        )}
                      >
                        ({reviewCount.toLocaleString(locale)}
                        <span className="sr-only"> reviews</span>)
                      </span>
                    )}
                  </span>
                )}
                {distance && (
                  <span
                    className={cn(
                      "items-center gap-1 type-body-sm text-fg-muted",
                      slots.distance,
                    )}
                  >
                    <MapPinIcon weight="duotone" aria-hidden className="size-icon-sm shrink-0" />
                    {distance}
                  </span>
                )}
              </div>
            )}

            <div className={cn("flex", slots.pricing)}>
              <span className="text-20 font-semibold text-fg tabular-nums">
                {money.format(price)}
              </span>
              {discount > 0 && (
                <span className="flex items-center gap-2">
                  <Badge variant="success">{discount}% off</Badge>
                  <s
                    className={cn(
                      "type-body-sm text-fg-muted tabular-nums",
                      slots.original,
                    )}
                  >
                    <span className="sr-only">Original price </span>
                    {money.format(originalPrice!)}
                  </s>
                </span>
              )}
            </div>
          </div>

          <div className={cn("items-center gap-2", slots.selection)}>
            <div className="flex min-w-0 gap-2 overflow-hidden">
              <Badge variant="secondary" className="text-fg-muted">
                Qty {quantity}
              </Badge>
              {options.map((option) => (
                <Badge key={option} variant="secondary" className="text-fg-muted">
                  {option}
                </Badge>
              ))}
            </div>
            {optionsHint && (
              <span className="ml-auto shrink-0 type-body-sm text-fg-muted">
                {optionsHint}
              </span>
            )}
          </div>

          <SplitButton variant="inverse" className="relative z-10 w-full">
            <SplitButtonAction type="button" onClick={onAddToCart}>
              <ShoppingCartIcon weight="duotone" />
              Add to cart
            </SplitButtonAction>
            <SplitButtonTrigger
              type="button"
              aria-label="Choose options"
              onClick={onChooseOptions}
            >
              <PlusIcon weight="regular" />
            </SplitButtonTrigger>
          </SplitButton>
        </div>
      </div>
    </article>
  );
}

export { ProductCard, type ProductCardAppearance, type ProductCardLayout, type ProductCardProps };
