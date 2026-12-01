"use client";

import * as React from "react";
import { ChatCircleIcon, ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Timeline,
  TimelineDate,
  TimelineDescription,
  TimelineItem,
  TimelineTitle,
} from "@/components/ui/timeline";
import { cn } from "@/lib/utils";

type OrderStep = { title: string; description?: string; date?: string };

type OrderItem = {
  title: string;
  image: { src: string; alt: string };
  quantity: number;
  price: number;
  variant?: string;
};

function OrderTracker({
  orderNumber,
  placedAt,
  seller,
  steps,
  current,
  item,
  confirmBy,
  onConfirm,
  onReport,
  onMessageSeller,
  currency = "USD",
  locale = "en-US",
  className,
  ...props
}: React.ComponentProps<"section"> & {
  orderNumber: string;
  placedAt: string;
  seller?: string;
  steps: OrderStep[];
  current: number;
  item: OrderItem;
  confirmBy?: string;
  onConfirm?: () => void;
  onReport?: () => void;
  onMessageSeller?: () => void;
  currency?: string;
  locale?: string;
}) {
  const id = React.useId();
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    ...(Number.isInteger(item.price) && { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
  });
  const day = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const time = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  const status = steps[Math.min(current, steps.length) - 1];
  const done = current > steps.length;

  return (
    <section
      data-slot="order-tracker"
      aria-labelledby={`${id}-title`}
      className={cn("@container rounded-card border border-line-subtle", className)}
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-stack-sm border-b border-line-subtle p-card-sm @lg:p-card">
        <div className="flex flex-col gap-1">
          <h2 id={`${id}-title`} className="type-heading-4 text-fg">
            Order <span className="tabular-nums">{orderNumber}</span>
          </h2>
          <p className="type-body-sm text-fg-muted">
            Placed {day.format(new Date(placedAt))}
            {seller && <> · Sold by {seller}</>}
          </p>
        </div>
        <Badge variant={done ? "success" : "info"}>{done ? "Complete" : status?.title}</Badge>
      </header>

      <div className="grid gap-stack-xl p-card-sm @lg:p-card @3xl:grid-cols-2">
        <Timeline value={current} aria-label="Order progress">
          {steps.map((step, index) => (
            <TimelineItem key={step.title} step={index + 1}>
              <TimelineTitle>{step.title}</TimelineTitle>
              {step.date && (
                <TimelineDate dateTime={step.date}>{time.format(new Date(step.date))}</TimelineDate>
              )}
              {step.description && <TimelineDescription>{step.description}</TimelineDescription>}
            </TimelineItem>
          ))}
        </Timeline>

        <div className="flex flex-col gap-stack-lg">
          <div className="flex gap-stack-sm">
            <AspectRatio ratio={1} className="w-20 shrink-0 rounded-control">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image.src} alt={item.image.alt} loading="lazy" />
            </AspectRatio>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="line-clamp-2 type-label text-fg">{item.title}</p>
              <p className="type-caption text-fg-muted">
                {[item.variant, `Qty ${item.quantity}`].filter(Boolean).join(" · ")}
              </p>
              <p className="type-label text-fg tabular-nums">{money.format(item.price * item.quantity)}</p>
            </div>
          </div>

          {confirmBy && !done && (
            <div className="flex flex-col gap-stack-md rounded-card bg-brand-bg-subtle p-card-sm">
              <div className="flex gap-stack-sm">
                <ShieldCheckIcon weight="duotone" aria-hidden className="size-icon-sm shrink-0 text-brand-text" />
                <div className="flex flex-col gap-1">
                  <p className="type-label text-fg">Check your order by {day.format(new Date(confirmBy))}</p>
                  <p className="type-body-sm text-fg-secondary">
                    Your money is held until you confirm. If you don&apos;t, the seller is paid
                    automatically after that date.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-stack-sm">
                <Button onClick={onConfirm}>Confirm and release payment</Button>
                <Button variant="outline" onClick={onReport}>
                  Report a problem
                </Button>
              </div>
            </div>
          )}

          {onMessageSeller && (
            <Button variant="link" onClick={onMessageSeller} className="self-start">
              <ChatCircleIcon weight="duotone" />
              Message the seller
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export { OrderTracker, type OrderStep, type OrderItem };
