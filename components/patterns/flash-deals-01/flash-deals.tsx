"use client";

import * as React from "react";
import { ArrowRightIcon, LightningIcon } from "@phosphor-icons/react/ssr";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Progress } from "@/components/ui/progress";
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
              className="grid h-control-sm min-w-8 place-items-center rounded-sm bg-inverse-solid px-1 type-label text-inverse-on-solid tabular-nums"
            >
              {part.value}
            </span>
          </React.Fragment>
        ))}
      </span>
    </p>
  );
}

function DealCard({ deal, money }: { deal: FlashDeal; money: Intl.NumberFormat }) {
  const discount = Math.round((1 - deal.price / deal.originalPrice) * 100);
  const percent = Math.round((deal.claimed / deal.stock) * 100);
  const left = deal.stock - deal.claimed;

  return (
    <article className="group relative flex flex-col gap-stack-sm">
      <AspectRatio ratio={1} className="rounded-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={deal.image.src}
          alt={deal.image.alt}
          loading="lazy"
          className="transition-transform duration-considered group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <Badge variant="success" className="absolute top-3 left-3">
          {discount}% off
        </Badge>
      </AspectRatio>
      <div className="flex flex-col gap-1">
        <h3 className="line-clamp-1 type-body-sm text-fg">
          <a href={deal.href} className="after:absolute after:inset-0 after:rounded-card">
            {deal.title}
          </a>
        </h3>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="type-heading-4 text-fg tabular-nums">{money.format(deal.price)}</span>
          <s className="type-caption text-fg-muted tabular-nums">
            <span className="sr-only">Was </span>
            {money.format(deal.originalPrice)}
          </s>
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <Progress value={percent} size="sm" aria-label={`${percent}% claimed`} />
        <p className={cn("type-caption", left <= 5 ? "text-error-text" : "text-fg-muted")}>
          {left > 0 ? `${percent}% claimed · ${left} left` : "All claimed"}
        </p>
      </div>
    </article>
  );
}

function FlashDeals({
  deals,
  endsAt,
  title = "Flash deals",
  href,
  currency = "USD",
  locale = "en-US",
  className,
  ...props
}: React.ComponentProps<"section"> & {
  deals: FlashDeal[];
  endsAt: string;
  title?: string;
  href?: string;
  currency?: string;
  locale?: string;
}) {
  const id = React.useId();
  const money = React.useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }),
    [locale, currency],
  );

  return (
    <section data-slot="flash-deals" className={className} {...props}>
      <Carousel opts={{ align: "start", slidesToScroll: "auto" }} aria-labelledby={`${id}-title`} className="flex flex-col gap-stack-md">
        <div className="flex flex-wrap items-center justify-between gap-stack-sm">
          <div className="flex flex-wrap items-center gap-x-stack-md gap-y-2">
            <h2 id={`${id}-title`} className="flex items-center gap-2 type-heading-3 text-fg">
              <LightningIcon weight="duotone" aria-hidden className="size-icon-md text-brand-text" />
              {title}
            </h2>
            <Countdown endsAt={endsAt} />
          </div>
          <div className="flex items-center gap-2">
            {href && (
              <a href={href} className="mr-2 flex items-center gap-1 rounded-xs type-label text-fg-muted hover:text-fg">
                See all
                <ArrowRightIcon weight="regular" aria-hidden className="size-icon-sm" />
              </a>
            )}
            <CarouselPrevious aria-label="Previous deals" />
            <CarouselNext aria-label="Next deals" />
          </div>
        </div>
        <CarouselContent>
          {deals.map((deal, index) => (
            <CarouselItem
              key={deal.id}
              aria-label={`${index + 1} of ${deals.length}`}
              className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              <DealCard deal={deal} money={money} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}

export { FlashDeals, type FlashDeal };
