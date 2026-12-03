"use client";

import * as React from "react";
import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon, ListIcon } from "@phosphor-icons/react/ssr";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";
import { cn } from "@/lib/utils";

const HOVER_DELAY = 300;

const ROW =
  "flex h-control-lg w-full items-center gap-stack-sm rounded-control px-stack-sm text-left type-label text-fg transition-colors hover:bg-surface-strong focus-ring-inset motion-reduce:transition-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-sm";

function AllCategories({
  items,
  label = "All categories",
  onOpenChange,
  className,
}: {
  items: CategoryNavItem[];
  label?: string;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<CategoryNavItem | null>(null);
  const timer = React.useRef<number | undefined>(undefined);
  const backButton = React.useRef<HTMLButtonElement>(null);
  const rows = React.useRef(new Map<string, HTMLButtonElement>());
  const returnTo = React.useRef<string | null>(null);

  const cancelHover = () => window.clearTimeout(timer.current);

  const show = (next: boolean) => {
    cancelHover();
    if (next) setActive(null);
    setOpen(next);
    onOpenChange?.(next);
  };

  React.useEffect(() => cancelHover, []);

  // moving between the menu and a category hands focus to the control that undoes it
  React.useEffect(() => {
    if (active) backButton.current?.focus();
    else if (returnTo.current) rows.current.get(returnTo.current)?.focus();
  }, [active]);

  const openCategory = (item: CategoryNavItem) => {
    returnTo.current = item.label;
    setActive(item);
  };

  return (
    <Sheet open={open} onOpenChange={show}>
      <SheetTrigger asChild>
        <button
          type="button"
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            cancelHover();
            timer.current = window.setTimeout(() => show(true), HOVER_DELAY);
          }}
          onPointerLeave={cancelHover}
          className={cn(navigationMenuTriggerStyle({ variant: "line" }), className)}
        >
          <ListIcon weight="regular" aria-hidden />
          {label}
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        aria-describedby={undefined}
        className="rounded-none bg-canvas"
      >
        <SheetHeader className="border-b border-line-subtle">
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          {active ? (
            <div
              key={active.label}
              className="flex flex-col gap-stack-sm p-card-sm transition-[opacity,translate] duration-standard ease-standard starting:translate-x-4 starting:opacity-0 motion-reduce:transition-none"
            >
              <button
                ref={backButton}
                type="button"
                onClick={() => setActive(null)}
                className="flex h-control-md cursor-pointer items-center gap-icon-gap self-start rounded-sm type-label text-fg-muted transition-colors hover:text-fg motion-reduce:transition-none"
              >
                <ArrowLeftIcon weight="regular" aria-hidden className="size-icon-sm" />
                Main menu
              </button>

              <h3 className="flex items-center gap-icon-gap type-heading-4 text-fg [&_svg]:size-icon-sm">
                {active.icon}
                {active.label}
              </h3>

              <a
                href={active.href}
                className="flex h-control-md items-center gap-icon-gap self-start rounded-sm type-label text-brand-text"
              >
                All {active.label}
                <ArrowRightIcon weight="regular" aria-hidden className="size-icon-sm" />
              </a>

              <Accordion
                type="multiple"
                defaultValue={active.groups?.[0] ? [active.groups[0].title] : []}
              >
                {active.groups?.map((group) => (
                  <AccordionItem key={group.title} value={group.title}>
                    <AccordionTrigger>{group.title}</AccordionTrigger>
                    <AccordionContent>
                      <ul className="flex flex-col">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="flex h-control-sm items-center rounded-sm type-body-sm text-fg transition-colors hover:text-fg motion-reduce:transition-none"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <ul className="flex flex-col p-stack-xs transition-[opacity,translate] duration-standard ease-standard starting:-translate-x-4 starting:opacity-0 motion-reduce:transition-none">
              {items.map((item) => (
                <li key={item.label}>
                  {item.groups?.length ? (
                    <button
                      ref={(el) => {
                        if (el) rows.current.set(item.label, el);
                        else rows.current.delete(item.label);
                      }}
                      type="button"
                      onClick={() => openCategory(item)}
                      className={cn(ROW, "cursor-pointer")}
                    >
                      {item.icon}
                      <span className="flex-1">{item.label}</span>
                      <CaretRightIcon weight="regular" aria-hidden className="size-glyph-sm text-fg-muted" />
                    </button>
                  ) : (
                    <a href={item.href} className={ROW}>
                      {item.icon}
                      <span className="flex-1">{item.label}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { AllCategories };
