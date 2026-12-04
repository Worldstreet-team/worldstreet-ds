"use client";

import * as React from "react";
import { ArrowRight as ArrowRightIcon, Flash as FlashIcon } from "reicon-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Progress } from "@/components/ui/progress";
import { ProductCard, type ProductOption, type ProductSelection } from "@/components/patterns/product-card-01/product-card";
import { cn } from "@/lib/utils";

type FlashDeal = {
  id: string;
  title: string;
  href: string;
  image: { src: string; alt: string };
  price: number;
  originalPrice: number;
  claimed: number;
  stock: number;
  rating?: number;
  reviewCount?: number;
  distance?: string;
  options?: ProductOption[];
};

function subscribe(onTick: () => void) {
  const timer = window.setInterval(onTick, 1000);
  return () => window.clearInterval(timer);
}

// whole seconds, so the snapshot stays equal between renders inside the same second
const nowInSeconds = () => Math.floor(Date.now() / 1000);

function useCountdown(endsAt: string) {
  const now = React.useSyncExternalStore(subscribe, nowInSeconds, () => null);
  if (now === null) return null;
  const left = Math.max(Math.floor(new Date(endsAt).getTime() / 1000) - now, 0);
  return { hours: Math.floor(left / 3600), minutes: Math.floor((left % 3600) / 60), seconds: left % 60 };
}

// only changes once, so the cards don't re-render every second with the digits
function useEnded(endsAt: string) {
  return React.useSyncExternalStore(
    subscribe,
    () => Date.now() >= new Date(endsAt).getTime(),
    () => false,
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

function Countdown({ endsAt }: { endsAt: string }) {
  const left = useCountdown(endsAt);
  const parts = left
    ? [
        { value: pad(left.hours), unit: "hours" },
        { value: pad(left.minutes), unit: "minutes" },
        { value: pad(left.seconds), unit: "seconds" },
      ]
    : ["hours", "minutes", "seconds"].map((unit) => ({ value: "--", unit }));

  return (
    <p className="flex items-center gap-2 type-body-sm text-fg-muted">
      <span>Ends in</span>
      {/* the ticking digits are hidden from screen readers; the label holds the time at a glance */}
      <span
        role="timer"
        aria-label={left ? `${left.hours} hours ${left.minutes} minutes left` : "Time left"}
        className="flex items-center gap-1"
      >
        {parts.map((part, index) => (
          <React.Fragment key={part.unit}>
            {index > 0 && <span aria-hidden className="type-label text-fg-muted">:</span>}
            <span
              aria-hidden
              className="grid h-8 min-w-8 place-items-center rounded-sm bg-inverse-solid px-1 type-label text-inverse-on-solid tabular-nums"
            >
              {part.value}
            </span>
          </React.Fragment>
        ))}
      </span>
    </p>
  );
}

type DealActions = {
  saved?: ReadonlySet<string>;
  onWishlistChange?: (deal: FlashDeal, saved: boolean) => void;
  onAddToCart?: (deal: FlashDeal, selection: ProductSelection) => void;
};

function DealCard({
  deal,
  ended,
  currency,
  locale,
  saved,
  onWishlistChange,
  onAddToCart,
}: DealActions & { deal: FlashDeal; ended: boolean; currency: string; locale: string }) {
  const percent = Math.round((deal.claimed / deal.stock) * 100);
  const left = deal.stock - deal.claimed;
  const unavailable = ended ? "Sale ended" : left <= 0 ? "All claimed" : undefined;
  const few = !unavailable && left <= 5;

  return (
    <ProductCard
      layout="medium"
      title={deal.title}
      href={deal.href}
      image={deal.image}
      price={deal.price}
      originalPrice={deal.originalPrice}
      currency={currency}
      locale={locale}
      rating={deal.rating}
      reviewCount={deal.reviewCount}
      distance={deal.distance}
      options={deal.options}
      unavailable={unavailable}
      wishlisted={saved?.has(deal.id)}
      onWishlistChange={(next) => onWishlistChange?.(deal, next)}
      onAddToCart={(selection) => onAddToCart?.(deal, selection)}
    >
      <div className="flex flex-col gap-1 pt-1">
        <Progress value={percent} size="sm" aria-label={`${percent}% claimed`} />
        <p className={cn("type-body-sm", few ? "text-error-text" : "text-fg-muted")}>
          {unavailable ?? (few ? `Only ${left} left · ${percent}% claimed` : `${percent}% claimed · ${left} left`)}
        </p>
      </div>
    </ProductCard>
  );
}

function FlashDeals({
  deals,
  endsAt,
  title = "Flash deals",
  href,
  currency = "USD",
  locale = "en-US",
  saved,
  onWishlistChange,
  onAddToCart,
  className,
  ...props
}: React.ComponentProps<"section"> & DealActions & {
  deals: FlashDeal[];
  endsAt: string;
  title?: string;
  href?: string;
  currency?: string;
  locale?: string;
}) {
  const id = React.useId();
  const ended = useEnded(endsAt);

  return (
    <section data-slot="flash-deals" className={className} {...props}>
      <Carousel opts={{ align: "start", slidesToScroll: "auto" }} aria-labelledby={`${id}-title`} className="@container flex flex-col gap-stack-md">
        <div className="flex flex-wrap items-center justify-between gap-stack-sm">
          <h2 id={`${id}-title`} className="order-1 flex items-center gap-2 type-section text-fg">
            <FlashIcon aria-hidden className="size-icon-md text-brand-text" />
            {title}
          </h2>
          <div className="order-3 @2xl:order-2 @2xl:mr-auto">
            {ended ? <p className="type-body-sm text-fg-muted">Sale ended</p> : <Countdown endsAt={endsAt} />}
          </div>
          {href && (
            <a href={href} className="order-2 ml-auto flex items-center gap-1 rounded-xs type-label text-fg-muted hover:text-fg @2xl:order-3 @2xl:ml-0">
              See all
              <ArrowRightIcon aria-hidden className="size-icon-sm" />
            </a>
          )}
          <div className="order-4 ml-auto flex items-center gap-2 @2xl:ml-0">
            <CarouselPrevious aria-label="Previous deals" />
            <CarouselNext aria-label="Next deals" />
          </div>
        </div>
        <CarouselContent>
          {deals.map((deal, index) => (
            <CarouselItem
              key={deal.id}
              aria-label={`${index + 1} of ${deals.length}`}
              className="basis-3/5 @sm:basis-2/5 @2xl:basis-72"
            >
              <DealCard
                deal={deal}
                ended={ended}
                currency={currency}
                locale={locale}
                saved={saved}
                onWishlistChange={onWishlistChange}
                onAddToCart={onAddToCart}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}

export { FlashDeals, type FlashDeal };
