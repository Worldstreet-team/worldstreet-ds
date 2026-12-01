"use client";

import * as React from "react";
import { ArrowRightIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { AllCategories } from "@/components/patterns/category-nav-01/all-categories";
import { CategoryCard } from "@/components/patterns/category-card-01/category-card";
import { cn } from "@/lib/utils";

type CategoryNavLink = { label: string; href: string };

type CategoryNavGroup = { title: string; links: CategoryNavLink[] };

type CategoryNavItem = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  groups?: CategoryNavGroup[];
  featured?: {
    title: string;
    href: string;
    image: { src: string; alt: string };
    eyebrow?: string;
    action?: string;
  };
};

// the list scrolls sideways, which clips anything drawn outside it, so the ring sits inside
const STRIP_ITEM = "h-control-lg text-fg focus-ring-inset";

function CategoryPanel({ item }: { item: CategoryNavItem }) {
  const id = React.useId();

  return (
    <div className="mx-auto flex max-w-page gap-stack-lg px-gutter py-card-sm md:py-card">
      <div className="flex min-w-0 flex-1 flex-col gap-stack-md">
        <NavigationMenuLink href={item.href} className="self-start text-brand-text">
          All {item.label}
          <ArrowRightIcon weight="regular" aria-hidden />
        </NavigationMenuLink>
        <div className="grid grid-cols-2 gap-x-stack-md gap-y-stack-lg sm:grid-cols-3 lg:grid-cols-4">
          {item.groups?.map((group, index) => (
            <div key={group.title} className="flex flex-col gap-stack-xs">
              <h3 id={`${id}-${index}`} className="px-2 type-label text-fg">
                {group.title}
              </h3>
              <ul aria-labelledby={`${id}-${index}`} className="flex flex-col">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <NavigationMenuLink href={link.href} className="text-fg">
                      {link.label}
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {item.featured && (
        <CategoryCard
          href={item.featured.href}
          eyebrow={item.featured.eyebrow}
          title={item.featured.title}
          image={item.featured.image}
          action={item.featured.action}
          className="hidden w-64 shrink-0 self-start lg:flex"
        />
      )}
    </div>
  );
}

function CategoryNav({
  items,
  label = "Categories",
  allCategories = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  items: CategoryNavItem[];
  label?: string;
  allCategories?: boolean;
}) {
  const [openPanel, setOpenPanel] = React.useState("");
  const list = React.useRef<HTMLUListElement>(null);
  const [scroll, setScroll] = React.useState({ overflows: false, atEnd: false });

  React.useEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const overflows = el.scrollWidth > el.clientWidth + 1;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setScroll((prev) =>
        prev.overflows === overflows && prev.atEnd === atEnd ? prev : { overflows, atEnd },
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  // at the end the same button pages back, so there is always a way to the hidden items
  const page = () => {
    const el = list.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: (scroll.atEnd ? -1 : 1) * el.clientWidth * 0.75,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div data-slot="category-nav" className={className} {...props}>
      {/* the root spans the window so the panel under it can too */}
      <NavigationMenu
        variant="line"
        value={openPanel}
        onValueChange={setOpenPanel}
        aria-label={label}
        className="block w-full max-w-none border-b border-line-subtle"
        viewportClassName="mt-0 w-full rounded-none border-0 border-b bg-canvas starting:scale-100 md:w-full"
      >
        {/* radix wraps the list in a div, which has to shrink for the list to scroll */}
        <div className="mx-auto flex max-w-page items-center gap-4 px-gutter [&>div]:min-w-0 [&>div]:flex-1">
          {allCategories && (
            <>
              <AllCategories
                items={items}
                onOpenChange={(open) => open && setOpenPanel("")}
                className={cn(STRIP_ITEM, "shrink-0")}
              />
              <span aria-hidden className="h-6 shrink-0 border-l border-line-subtle" />
            </>
          )}
          <NavigationMenuList
            ref={list}
            className={cn(
              "no-scrollbar justify-start overflow-x-auto",
              !allCategories && "-ml-gutter pl-gutter",
              scroll.overflows && !scroll.atEnd && "mask-r-from-85%",
            )}
          >
            {items.map((item) => (
              <NavigationMenuItem key={item.label} value={item.label}>
                {item.groups?.length ? (
                  <>
                    <NavigationMenuTrigger className={STRIP_ITEM}>
                      {item.icon}
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="md:static md:w-full">
                      <CategoryPanel item={item} />
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink href={item.href} variant="trigger" className={STRIP_ITEM}>
                    {item.icon}
                    {item.label}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
          {scroll.overflows && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={scroll.atEnd ? "Scroll categories back" : "Scroll to more categories"}
              onClick={page}
              className="shrink-0"
            >
              {scroll.atEnd ? <CaretLeftIcon weight="regular" /> : <CaretRightIcon weight="regular" />}
            </Button>
          )}
        </div>
      </NavigationMenu>
    </div>
  );
}

export {
  CategoryNav,
  type CategoryNavItem,
  type CategoryNavGroup,
  type CategoryNavLink,
};
