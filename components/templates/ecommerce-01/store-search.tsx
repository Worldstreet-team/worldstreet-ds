"use client";

import * as React from "react";
import { Popover } from "radix-ui";
import { SearchInput } from "@/components/ui/search-input";
import { findCategories, type CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";
import { cn } from "@/lib/utils";

const LIMIT = 8;

// the one search box of the store: it suggests categories as you type
function StoreSearch({
  label,
  categories = [],
  className,
}: {
  label: string;
  categories?: CategoryNavItem[];
  className?: string;
}) {
  const id = React.useId();
  const form = React.useRef<HTMLFormElement>(null);
  const [query, setQuery] = React.useState("");
  const [shown, setShown] = React.useState(false);
  const [active, setActive] = React.useState(-1);

  const matches = findCategories(categories, query).slice(0, LIMIT);
  const open = shown && categories.length > 0 && query.trim() !== "";
  const option = (index: number) => `${id}-${index}`;

  const move = (step: number) => {
    if (!matches.length) return;
    const next = active < 0 && step < 0 ? matches.length - 1 : (active + step + matches.length) % matches.length;
    setActive(next);
    document.getElementById(option(next))?.scrollIntoView({ block: "nearest" });
  };

  return (
    <Popover.Root open={open} onOpenChange={setShown}>
      <Popover.Anchor asChild>
        <form ref={form} role="search" onSubmit={(event) => event.preventDefault()} className={className}>
          <SearchInput
            size="lg"
            iconSubmit
            submitLabel="Search"
            aria-label={label}
            placeholder="What are you looking for?"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? id : undefined}
            aria-activedescendant={open && active >= 0 ? option(active) : undefined}
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShown(true);
              setActive(-1);
            }}
            onFocus={() => setShown(true)}
            onBlur={() => setShown(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                setShown(true);
                move(event.key === "ArrowDown" ? 1 : -1);
              } else if (event.key === "Enter" && open && active >= 0) {
                event.preventDefault();
                document.getElementById(option(active))?.click();
              }
            }}
          />
          <p role="status" className="sr-only">
            {open ? `${matches.length} ${matches.length === 1 ? "suggestion" : "suggestions"}` : ""}
          </p>
        </form>
      </Popover.Anchor>
      {/* portalled so the gold header's colors don't reach into the list */}
      <Popover.Portal>
        <Popover.Content
          role="presentation"
          align="start"
          sideOffset={8}
          // focus stays in the field the whole time
          onOpenAutoFocus={(event) => event.preventDefault()}
          onMouseDown={(event) => event.preventDefault()}
          onInteractOutside={(event) => {
            if (form.current?.contains(event.target as Node)) event.preventDefault();
          }}
          className="z-popover max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) overflow-y-auto rounded-panel bg-popover p-stack-xs text-fg shadow-overlay"
        >
          <ul id={id} role="listbox" aria-label="Suggested categories">
            {matches.map((match, index) => (
              <li key={`${match.path} / ${match.label}`} role="presentation">
                <a
                  id={option(index)}
                  role="option"
                  aria-selected={index === active}
                  tabIndex={-1}
                  href={match.href}
                  onPointerMove={() => setActive(index)}
                  onClick={() => setShown(false)}
                  className={cn(
                    "flex h-control-lg flex-col justify-center rounded-control px-stack-sm",
                    index === active && "bg-surface-strong",
                  )}
                >
                  <span className="truncate type-body-sm text-fg">{match.label}</span>
                  <span className="truncate type-caption text-fg-muted">{match.path}</span>
                </a>
              </li>
            ))}
          </ul>
          {matches.length === 0 && <p className="px-stack-sm py-stack-sm type-body-sm text-fg-muted">No matching categories.</p>}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export { StoreSearch };
