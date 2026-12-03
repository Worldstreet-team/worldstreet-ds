import * as React from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CategoryCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title: string;
  image: { src: string; alt: string };
  href: string;
  eyebrow?: string;
  description?: string;
  price?: number;
  action?: string;
  currency?: string;
  locale?: string;
};

function CategoryCard({
  title,
  image,
  href,
  eyebrow,
  description,
  price,
  action = "Shop now",
  currency = "USD",
  locale = "en-US",
  className,
  ...props
}: CategoryCardProps) {
  const money = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }),
    [locale, currency],
  );

  return (
    // text sits on a photo, so the card keeps the dark tokens in either theme
    <article
      data-slot="category-card"
      className={cn(
        "dark group @container relative isolate flex aspect-4/5 flex-col rounded-card text-fg",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-card bg-canvas">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-considered group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/5 backdrop-blur-md mask-t-from-40%"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-canvas/90 via-canvas/40 via-40% to-transparent to-70%"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-stack-lg p-card-sm @xs:p-card">
        {eyebrow ? (
          <div className="flex flex-col items-start gap-stack-sm">
            <span className="type-overline text-fg">{eyebrow}</span>
            <span aria-hidden className="w-6 border-t border-fg" />
          </div>
        ) : (
          <span />
        )}

        <div className="flex flex-col gap-stack-md">
          <div className="flex flex-col gap-2">
            {/* sized by the card, not the viewport: type-heading-* shrinks on small screens even when the card is wide */}
            <h3
              data-surface="marketing"
              className="line-clamp-2 font-display text-24 leading-7 font-semibold tracking-tight text-balance text-fg @2xs:text-32 @2xs:leading-9 @sm:text-40 @sm:leading-11"
            >
              {title}
            </h3>
            {description && (
              <p className="type-body-sm text-fg-secondary @2xs:type-body">{description}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-stack-sm">
            {price !== undefined && (
              <span className="flex flex-col">
                <span className="type-label-sm text-fg-secondary">From</span>
                <span className="text-16 font-semibold text-fg tabular-nums @sm:text-20">
                  {money.format(price)}
                </span>
              </span>
            )}
            <Button
              asChild
              variant="inverse"
              className="@sm:h-control-lg @sm:px-control-x-lg"
            >
              <a href={href} className="after:absolute after:inset-0 after:rounded-card">
                {action}
                <span className="sr-only">, {title}</span>
                <ArrowRightIcon weight="regular" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export { CategoryCard, type CategoryCardProps };
