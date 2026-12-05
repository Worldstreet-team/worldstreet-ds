"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { CheckIcon, ChevronRightIcon, PlusIcon } from "@worldstreet/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DASHBOARD_URL, PLATFORM_URLS } from "@/components/ui/platform-links";
import {
  PLATFORMS,
  PlatformLogo,
  type PlatformId,
} from "@/components/ui/platform-logos";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const DEFAULT_FAVORITES = PLATFORMS.map((p) => p.id);
const MAX_BADGE = 99;
const LABEL = "WorldStreet platforms";

type PlatformRailProps = React.ComponentProps<"div"> & {
  hrefs?: Partial<Record<PlatformId, string>>;
  account: { name: string; href?: string; image?: string };
  current?: PlatformId;
  badges?: Partial<Record<PlatformId, number>>;
  favorites?: PlatformId[];
  defaultFavorites?: PlatformId[];
  onFavoritesChange?: (favorites: PlatformId[]) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

function PlatformRail({
  hrefs,
  account,
  current,
  badges,
  favorites,
  defaultFavorites = DEFAULT_FAVORITES,
  onFavoritesChange,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  className,
  children,
  ...props
}: PlatformRailProps) {
  const [ownFavorites, setOwnFavorites] = React.useState(defaultFavorites);
  const [ownCollapsed, setOwnCollapsed] = React.useState(defaultCollapsed);
  const isCollapsed = collapsed ?? ownCollapsed;
  const urls = { ...PLATFORM_URLS, ...hrefs };
  const available = PLATFORMS.filter((p) => urls[p.id]);
  const pinned = (favorites ?? ownFavorites).flatMap(
    (id) => available.find((p) => p.id === id) ?? [],
  );

  // closing is quicker than opening
  const motion = isCollapsed
    ? "duration-standard ease-exit"
    : "duration-slow ease-standard";
  const initials = account.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("");

  function toggleFavorite(id: PlatformId) {
    const ids = pinned.map((p) => p.id);
    const next = ids.includes(id)
      ? ids.filter((other) => other !== id)
      : [...ids, id];
    setOwnFavorites(next);
    onFavoritesChange?.(next);
  }

  function toggleCollapsed() {
    setOwnCollapsed(!isCollapsed);
    onCollapsedChange?.(!isCollapsed);
  }

  return (
    <div
      data-slot="platform-rail"
      className={cn(
        "relative flex h-svh w-full bg-canvas text-fg transition-[padding] md:bg-surface-hover md:py-2 md:pl-2",
        motion,
        isCollapsed ? "md:pr-2" : "md:pr-0",
        className,
      )}
      {...props}
    >
      {/* a size container, so a shell inside can be exactly as tall as the panel with cqh */}
      <ScrollArea
        data-slot="platform-rail-page"
        className="flex-1 overflow-hidden bg-canvas [container-type:size] md:rounded-card"
      >
        {children}
      </ScrollArea>

      <nav
        aria-label={LABEL}
        className={cn(
          "hidden shrink-0 flex-col overflow-hidden transition-[width] md:flex",
          motion,
          isCollapsed ? "w-0" : "w-14",
        )}
      >
        {/* keeps its width while the nav shrinks, so the icons slide out instead of squashing */}
        <div
          className={cn(
            "flex min-h-0 w-14 flex-1 flex-col items-center gap-stack-sm pt-2 pb-16 transition-[opacity,visibility]",
            motion,
            isCollapsed && "invisible opacity-0",
          )}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href={account.href ?? DASHBOARD_URL}
                target="_top"
                aria-label={`${account.name}, WorldStreet dashboard`}
                className="press grid size-control-md shrink-0 place-items-center rounded-pill transition-[background-color,scale] hover:bg-surface-strong"
              >
                <Avatar size="sm">
                  {account.image && <AvatarImage src={account.image} alt="" />}
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </a>
            </TooltipTrigger>
            <TooltipContent side="left">Dashboard</TooltipContent>
          </Tooltip>

          <ScrollArea className="w-full shrink">
            <ul className="flex flex-col items-center gap-stack-sm py-1">
              {pinned.map(({ id, name, color }) => {
                const count = badges?.[id] ?? 0;
                const selected = id === current;
                return (
                  <li key={id}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={urls[id]}
                          target="_top"
                          aria-label={
                            count > 0 ? `${name}, ${count} new` : name
                          }
                          aria-current={selected ? "page" : undefined}
                          onClick={(event) => {
                            if (selected) event.preventDefault();
                          }}
                          className="press relative grid size-control-md place-items-center rounded-control transition-[background-color,scale] hover:bg-surface-strong"
                        >
                          <span
                            className={cn(
                              "grid size-control-sm place-items-center rounded-sm text-white",
                              color,
                              selected &&
                                "ring-2 ring-fg ring-offset-2 ring-offset-surface-hover",
                            )}
                          >
                            <PlatformLogo
                              platform={id}
                              className="size-icon-sm"
                            />
                          </span>
                          {count > 0 && (
                            <span
                              aria-hidden
                              className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-pill bg-error-solid px-1 type-label-sm text-error-on-solid tabular-nums"
                            >
                              {count > MAX_BADGE ? `${MAX_BADGE}+` : count}
                            </span>
                          )}
                        </a>
                      </TooltipTrigger>
                      <TooltipContent side="left">{name}</TooltipContent>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          </ScrollArea>

          <span aria-hidden className="h-px w-6 shrink-0 bg-surface-strong" />
          <PopoverPrimitive.Root>
            <PopoverPrimitive.Trigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Edit favorites"
                className="hover:bg-surface-strong"
              >
                <PlusIcon />
              </Button>
            </PopoverPrimitive.Trigger>
            <PopoverPrimitive.Portal>
              <PopoverPrimitive.Content
                aria-label="Edit favorites"
                side="left"
                align="start"
                sideOffset={8}
                collisionPadding={8}
                className="z-popover max-h-(--radix-popover-content-available-height) w-56 origin-(--radix-popover-content-transform-origin) overflow-y-auto rounded-panel bg-popover p-1 text-fg shadow-overlay transition-[opacity,scale] duration-fast ease-standard starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
              >
                <ul>
                  {available.map(({ id, name, color }) => {
                    const favorite = pinned.some((p) => p.id === id);
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          aria-pressed={favorite}
                          onClick={() => toggleFavorite(id)}
                          className="flex h-control-md w-full cursor-pointer items-center gap-icon-gap rounded-md px-3 type-body-sm hover:bg-surface-strong"
                        >
                          <span
                            className={cn(
                              "grid size-6 shrink-0 place-items-center rounded-sm text-white",
                              color,
                            )}
                          >
                            <PlatformLogo
                              platform={id}
                              className="size-glyph-sm"
                            />
                          </span>
                          <span className="flex-1 truncate text-left">
                            {name}
                          </span>
                          {favorite && (
                            <CheckIcon aria-hidden className="size-glyph-sm" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </PopoverPrimitive.Content>
            </PopoverPrimitive.Portal>
          </PopoverPrimitive.Root>
        </div>

        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={isCollapsed ? "Show platforms" : "Hide platforms"}
          aria-expanded={!isCollapsed}
          onClick={toggleCollapsed}
          className={cn(
            "absolute right-0 bottom-6 z-1 transition-[translate,border-radius,color,background-color,scale] hover:bg-surface-strong",
            motion,
            isCollapsed ? "rounded-r-none bg-surface-hover" : "-translate-x-3",
          )}
        >
          <ChevronRightIcon
            className={cn(
              "transition-transform",
              motion,
              isCollapsed && "rotate-180",
            )}
          />
        </Button>
      </nav>
    </div>
  );
}

export { PlatformRail, type PlatformRailProps, type PlatformId };
