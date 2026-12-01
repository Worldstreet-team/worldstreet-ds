"use client";

import * as React from "react";
import { BellIcon, CaretDownIcon, HeartIcon, MagnifyingGlassIcon, MapPinIcon, ShoppingCartIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { STORE } from "@/components/templates/ecommerce-01/data";
import { cn } from "@/lib/utils";

function StoreLogo({ className }: { className?: string }) {
  return (
    <a href="#" className={cn("flex shrink-0 items-center gap-2 rounded-sm", className)}>
      <span
        aria-hidden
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
              aria-hidden
              className="absolute -top-1 -right-1 h-5 min-w-5 justify-center px-1 tabular-nums"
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
}: {
  cartCount: number;
  savedCount: number;
  // replaces the plain cart button, for example with a cart drawer
  cart?: React.ReactNode;
}) {
  return (
    <header data-slot="store-header" className="border-b border-line-subtle">
      <div className="hidden border-b border-line-subtle md:block">
        <nav
          aria-label="Account"
          className="mx-auto flex h-control-md max-w-page items-center gap-stack-md px-gutter type-body-sm text-fg-muted"
        >
          <span className="text-fg">Hi there!</span>
          <a href="#" className="hover:text-fg">Deals</a>
          <a href="#" className="hover:text-fg">Help & contact</a>
          <span className="flex-1" />
          <a href="#" className="hover:text-fg">Sell</a>
          <a href="#" className="hover:text-fg">Saved</a>
          <a href="#" className="flex items-center gap-1 hover:text-fg">
            My {STORE.name}
            <CaretDownIcon weight="regular" aria-hidden className="size-glyph-sm" />
          </a>
          <Button variant="ghost" size="icon-sm" aria-label="Notifications" className="rounded-pill">
            <BellIcon weight="duotone" />
          </Button>
        </nav>
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-stack-md gap-y-stack-sm px-gutter py-stack-md">
        <StoreLogo />

        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="relative order-last basis-full md:order-none md:flex-1 md:basis-auto"
        >
          <MagnifyingGlassIcon weight="duotone"
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-icon-sm -translate-y-1/2 text-fg-muted"
          />
          <Input
            type="search"
            aria-label={`Search ${STORE.name}`}
            placeholder="Search for anything"
            className="h-control-lg pr-28 pl-10"
          />
          <Button
            type="submit"
            size="sm"
            className="absolute inset-y-1 right-1 h-auto rounded-sm"
          >
            Search
          </Button>
        </form>

        <span className="flex-1 md:hidden" />

        <Button variant="ghost" className="hidden rounded-pill xl:inline-flex">
          <MapPinIcon weight="duotone" />
          {STORE.location}, {STORE.radius}
        </Button>

        <div className="flex items-center gap-1">
          <CountButton label="Saved" count={savedCount}>
            <HeartIcon weight="duotone" />
          </CountButton>
          {cart ?? (
            <CountButton label="Cart" count={cartCount}>
              <ShoppingCartIcon weight="duotone" />
            </CountButton>
          )}
        </div>
      </div>
    </header>
  );
}

export { StoreHeader, StoreLogo };
