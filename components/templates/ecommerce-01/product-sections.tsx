"use client";

import * as React from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Chip } from "@/components/ui/chip";
import { CategoryCard } from "@/components/patterns/category-card-01/category-card";
import { ProductCard } from "@/components/patterns/product-card-01/product-card";
import {
  CATEGORIES,
  DEPARTMENTS,
  PRODUCTS,
  STORE,
  type Department,
  type Product,
} from "@/components/templates/ecommerce-01/data";

type ProductActions = {
  saved: Set<string>;
  onToggleSave: (product: Product, saved: boolean) => void;
  onAddToCart: (product: Product) => void;
  onChooseOptions: (product: Product) => void;
};

function SectionHeading({
  id,
  title,
  action,
}: {
  id: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-stack-md">
      <h2 id={id} className="type-heading-2 text-fg">
        {title}
      </h2>
      {action && (
        <a
          href="#"
          className="flex shrink-0 items-center gap-1 rounded-xs type-label text-fg-muted hover:text-fg"
        >
          {action}
          <ArrowRightIcon weight="regular" aria-hidden className="size-glyph-sm" />
        </a>
      )}
    </div>
  );
}

function StoreProductCard({
  product,
  layout,
  saved,
  onToggleSave,
  onAddToCart,
  onChooseOptions,
}: ProductActions & {
  product: Product;
  layout?: React.ComponentProps<typeof ProductCard>["layout"];
}) {
  return (
    <ProductCard
      layout={layout}
      title={product.title}
      href="#"
      image={{ src: product.image, alt: product.alt }}
      price={product.price}
      originalPrice={product.originalPrice}
      currency={STORE.currency}
      locale={STORE.locale}
      rating={product.rating}
      reviewCount={product.reviewCount}
      distance={product.distance}
      options={product.options}
      wishlisted={saved.has(product.id)}
      onWishlistChange={(next) => onToggleSave(product, next)}
      onAddToCart={() => onAddToCart(product)}
      onChooseOptions={() => onChooseOptions(product)}
    />
  );
}

function DealsSection(actions: ProductActions) {
  const [department, setDepartment] = React.useState<Department | null>(null);
  const products = PRODUCTS.filter(
    (product) => !department || product.department === department,
  ).slice(0, 8);

  return (
    <section
      aria-labelledby="deals-heading"
      className="mx-auto flex w-full max-w-page flex-col gap-stack-md px-gutter"
    >
      <SectionHeading id="deals-heading" title="Deals near you" action="See all deals" />

      <div className="-mx-gutter flex gap-stack-xs overflow-x-auto px-gutter py-1">
        <Chip
          selected={department === null}
          onClick={() => setDepartment(null)}
          className="shrink-0"
        >
          All
        </Chip>
        {DEPARTMENTS.map((name) => (
          <Chip
            key={name}
            selected={department === name}
            onClick={() => setDepartment(name)}
            className="shrink-0"
          >
            {name}
          </Chip>
        ))}
      </div>

      <div className="@container">
        <div className="grid grid-cols-1 gap-x-stack-grid gap-y-stack-lg @sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <StoreProductCard key={product.id} product={product} {...actions} />
          ))}
        </div>
      </div>
    </section>
  );
}

const listings = new Intl.NumberFormat(STORE.locale);

function CategoryCarousel() {
  return (
    <Carousel
      opts={{ align: "start", slidesToScroll: "auto" }}
      aria-labelledby="categories-heading"
      className="@container mx-auto flex w-full max-w-page flex-col gap-stack-md px-gutter"
    >
      <div className="flex items-end justify-between gap-stack-md">
        <h2 id="categories-heading" className="type-heading-2 text-fg">
          Shop by category
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <CarouselPrevious aria-label="Previous categories" />
          <CarouselNext aria-label="Next categories" />
        </div>
      </div>
      <CarouselContent>
        {CATEGORIES.map((category, index) => (
          <CarouselItem
            key={category.name}
            aria-label={`${index + 1} of ${CATEGORIES.length}`}
            className="basis-4/5 @sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
          >
            <CategoryCard
              href="#"
              eyebrow={`${listings.format(category.count)} listings`}
              title={category.name}
              description={category.description}
              image={{ src: category.image, alt: category.alt }}
              price={category.from}
              currency={STORE.currency}
              locale={STORE.locale}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

const RECENT = ["camera", "wristwatch", "tablet", "sunglasses"];

function RecentlyViewed(actions: ProductActions) {
  const products = PRODUCTS.filter((product) => RECENT.includes(product.id));

  return (
    <section
      aria-labelledby="recent-heading"
      className="mx-auto flex w-full max-w-page flex-col gap-stack-md px-gutter"
    >
      <SectionHeading id="recent-heading" title="Recently viewed" action="View history" />
      <div className="grid gap-x-stack-grid gap-y-stack-lg lg:grid-cols-2">
        {products.map((product) => (
          <StoreProductCard key={product.id} product={product} {...actions} />
        ))}
      </div>
    </section>
  );
}

export { CategoryCarousel, DealsSection, RecentlyViewed, SectionHeading, type ProductActions };
