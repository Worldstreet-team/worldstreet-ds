"use client";

import * as React from "react";
import {
  Heart as HeartIcon,
  ShoppingCart as ShoppingCartIcon,
  User as UserIcon,
} from "reicon-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";
import { StoreSearch } from "@/components/templates/ecommerce-01/store-search";
import { STORE, STORE_BENEFITS } from "@/components/templates/ecommerce-01/ecommerce-01-data";
import { cn } from "@/lib/utils";

function StoreLogo({ className }: { className?: string }) {
  return (
    <a href="#" className={cn("flex shrink-0 items-center gap-2 rounded-sm", className)}>
      <span
        aria-hidden
        data-slot="brand-mark"
        className="grid size-control-sm place-items-center rounded-sm bg-brand-solid type-label text-brand-on-solid"
      >
        W
      </span>
      <span className="type-heading-4 text-fg">{STORE.name}</span>
    </a>
  );
}

function CountButton({
  label,
  count,
  children,
}: {
  label: string;
  count: number;
  children: React.ReactNode;
}) {
  const [loadedWith] = React.useState(count);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={count ? `${label}, ${count} items` : label}
          className="relative rounded-pill"
        >
          {children}
          {count > 0 && (
            <Badge
              key={count}
              data-changed={count !== loadedWith || undefined}
              aria-hidden
              className="data-changed:animate-pop absolute -top-1 -right-1 h-5 min-w-5 justify-center px-1 tabular-nums"
            >
              {count}
            </Badge>
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function StoreHeader({
  cartCount,
  savedCount,
  cart,
  menu,
  categories,
}: {
  cartCount: number;
  savedCount: number;
  // replaces the plain cart button, for example with a cart drawer
  cart?: React.ReactNode;
  // the phone menu button, before the logo
  menu?: React.ReactNode;
  // suggested under the search box as you type
  categories?: CategoryNavItem[];
}) {
  return (
    <header data-slot="store-header">
      {/* what a buyer gets, said once above the brand bar */}
      <div className="hidden md:block">
        <div className="mx-auto flex h-control-md max-w-page items-center gap-stack-lg px-gutter type-body-sm text-fg">
          <ul className="flex min-w-0 items-center gap-stack-lg overflow-hidden whitespace-nowrap">
            {STORE_BENEFITS.map(([strong, rest]) => (
              <li key={strong}>
                <span className="font-semibold">{strong}</span> {rest}
              </li>
            ))}
          </ul>
          <span className="flex-1" />
          <a href="#" className="hidden shrink-0 items-center gap-stack-xs rounded-pill lg:flex">
            <Badge variant="default">Sell</Badge>
            Start selling on {STORE.name}
          </a>
        </div>
      </div>

      <div data-tone="brand">
        <div className="@container mx-auto flex max-w-page flex-wrap items-center gap-x-stack-xs gap-y-stack-sm px-gutter py-stack-sm md:gap-x-stack-md md:py-stack-md">
          <div className="flex items-center gap-1">
            {menu && <div className="-ml-2 md:hidden">{menu}</div>}
            <StoreLogo />
          </div>

          <StoreSearch
            label={`Search ${STORE.name}`}
            categories={categories}
            className="order-last basis-full md:order-none md:ml-stack-lg md:min-w-0 md:flex-1 md:basis-0"
          />

          <span className="flex-1 md:hidden" />

          <div className="flex items-center gap-1 md:ml-stack-lg">
            {/* dropped on the narrowest phones, where My account in the menu covers it */}
            <Button
              variant="ghost"
              aria-label="Log in"
              className="hidden size-control-md rounded-pill px-0 @xs:inline-flex md:w-auto md:px-control-x"
            >
              <UserIcon className="md:hidden" />
              <span className="hidden md:inline">Log in</span>
            </Button>
            <CountButton label="Saved" count={savedCount}>
              <HeartIcon />
            </CountButton>
            {cart ?? (
              <CountButton label="Cart" count={cartCount}>
                <ShoppingCartIcon />
              </CountButton>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export { StoreHeader, StoreLogo };
