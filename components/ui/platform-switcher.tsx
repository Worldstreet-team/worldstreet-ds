"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { CheckIcon, ChevronRightIcon, MinusIcon, PencilLineIcon, PlusIcon } from "@worldstreet/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DASHBOARD_URL, PLATFORM_URLS } from "@/components/ui/platform-links";
import { PLATFORMS, PlatformLogo, type PlatformId } from "@/components/ui/platform-logos";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

const DEFAULT_FAVORITES = PLATFORMS.map((p) => p.id);
const MAX_BADGE = 99;
const LABEL = "WorldStreet platforms";

// the icon set has no nine-dot grid
function DotsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-icon-md">
      {[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />))}
    </svg>
  );
}

type PlatformSwitcherProps = Omit<React.ComponentProps<typeof Button>, "children" | "asChild"> & {
  hrefs?: Partial<Record<PlatformId, string>>;
  account?: { name: string; href?: string; image?: string };
  current?: PlatformId;
  badges?: Partial<Record<PlatformId, number>>;
  favorites?: PlatformId[];
  defaultFavorites?: PlatformId[];
  onFavoritesChange?: (favorites: PlatformId[]) => void;
  experience?: "app" | "website";
  align?: "start" | "center" | "end";
};

function PlatformSwitcher({
  hrefs,
  account,
  current,
  badges,
  favorites,
  defaultFavorites = DEFAULT_FAVORITES,
  onFavoritesChange,
  experience = "app",
  align = "end",
  className,
  ...props
}: PlatformSwitcherProps) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const [ownFavorites, setOwnFavorites] = React.useState(defaultFavorites);
  const [announcement, setAnnouncement] = React.useState("");
  const moved = React.useRef<PlatformId | null>(null);

  const urls = { ...PLATFORM_URLS, ...hrefs };
  const available = PLATFORMS.filter((p) => urls[p.id]);
  const pinned = (favorites ?? ownFavorites).flatMap((id) => available.find((p) => p.id === id) ?? []);
  const others = available.filter((p) => !pinned.includes(p));

  function changeOpen(next: boolean) {
    setOpen(next);
    if (!next) {
      setEditing(false);
      setAnnouncement("");
    }
  }

  // the back button can restore this page from cache with the panel still open
  React.useEffect(() => {
    const close = (event: PageTransitionEvent) => {
      if (event.persisted) setOpen(false);
    };
    window.addEventListener("pageshow", close);
    return () => window.removeEventListener("pageshow", close);
  }, []);

  function toggle(id: PlatformId, name: string) {
    const ids = pinned.map((p) => p.id);
    const removing = ids.includes(id);
    const next = removing ? ids.filter((other) => other !== id) : [...ids, id];
    moved.current = id;
    setOwnFavorites(next);
    onFavoritesChange?.(next);
    setAnnouncement(`${name} ${removing ? "removed from" : "added to"} favorites`);
  }

  function renderTile({ id, name, color }: (typeof PLATFORMS)[number], favorite: boolean) {
    const count = badges?.[id] ?? 0;
    const selected = id === current;
    const tileClass = cn(
      "press flex w-full cursor-pointer flex-col items-center gap-stack-xs rounded-md py-3 text-center transition-[background-color,scale] select-none",
      selected ? "bg-brand-bg-subtle" : "hover:bg-surface-strong",
    );
    const content = (
      <>
        <span className="relative flex">
          <span className={cn("grid size-14 place-items-center rounded-full border-2 border-white text-white", color)}>
            <PlatformLogo platform={id} className="size-icon-md" />
          </span>
          {editing ? (
            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-inverse-solid text-inverse-on-solid">
              {favorite ? (
                <MinusIcon aria-hidden className="size-glyph-xs" />
              ) : (
                <PlusIcon aria-hidden className="size-glyph-xs" />
              )}
            </span>
          ) : (
            count > 0 && (
              <span
                aria-hidden
                className="absolute -right-1 bottom-0 flex h-5 min-w-5 items-center justify-center rounded-pill bg-error-solid px-1 type-label-sm text-error-on-solid tabular-nums"
              >
                {count > MAX_BADGE ? `${MAX_BADGE}+` : count}
              </span>
            )
          )}
        </span>
        <span className={cn("w-full truncate type-body-sm text-fg", selected && "font-semibold")}>{name}</span>
      </>
    );
    const ref = (node: HTMLElement | null) => {
      // the tile moves to the other group when toggled, so focus has to follow it
      if (node && moved.current === id) {
        moved.current = null;
        node.focus();
      }
    };

    return (
      <li key={id}>
        {editing ? (
          <button
            ref={ref}
            type="button"
            aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
            onClick={() => toggle(id, name)}
            className={tileClass}
          >
            {content}
          </button>
        ) : (
          <a
            href={urls[id]}
            target="_top"
            aria-current={selected ? "page" : undefined}
            onClick={(event) => {
              if (selected) event.preventDefault();
              // closing synchronously would remove the link before the browser follows it
              setTimeout(() => changeOpen(false));
            }}
            className={tileClass}
          >
            {content}
            {count > 0 && <span className="sr-only">, {count} new</span>}
          </a>
        )}
      </li>
    );
  }

  const editButton = (
    <Button
      variant={editing ? "inverse" : "secondary"}
      size="icon-sm"
      aria-label={editing ? "Done editing favorites" : "Edit favorites"}
      onClick={() => {
        setEditing(!editing);
        setAnnouncement("");
      }}
      className="rounded-pill"
    >
      {editing ? <CheckIcon /> : <PencilLineIcon />}
    </Button>
  );

  const active = PLATFORMS.find((p) => p.id === current);

  const initials = account?.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("");

  const accountLink = account && (
    <a
      href={account.href ?? DASHBOARD_URL}
      target="_top"
      onClick={() => setTimeout(() => changeOpen(false))}
      className="press mb-1 flex items-center gap-stack-sm rounded-md p-2 transition-[background-color,scale] hover:bg-surface-strong"
    >
      <Avatar>
        {account.image && <AvatarImage src={account.image} alt="" />}
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate type-label text-fg">{account.name}</span>
        <span className="truncate type-caption text-fg-muted">WorldStreet dashboard</span>
      </span>
      <ChevronRightIcon aria-hidden className="size-glyph-sm text-fg-muted" />
    </a>
  );

  const groups = (
    <nav aria-label={LABEL}>
      {accountLink}
      <div className="rounded-md bg-surface-default p-2">
        <div className="flex items-center justify-between gap-stack-sm py-1 pl-2">
          <h2 className="type-heading-4">Your favorites</h2>
          {editButton}
        </div>
        {pinned.length > 0 ? (
          <ul className="grid grid-cols-3">{pinned.map((p) => renderTile(p, true))}</ul>
        ) : (
          <p className="px-2 py-4 type-body-sm text-fg-muted">
            {editing ? "Select a platform below to add it." : "No favorites yet. Use the pencil to add some."}
          </p>
        )}
      </div>
      {others.length > 0 && (
        <ul aria-label="More platforms" className="grid grid-cols-3 p-2">
          {others.map((p) => renderTile(p, false))}
        </ul>
      )}
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </nav>
  );

  // the current platform shows its own notices, so only the others light the dot
  const unread = available.some((p) => p.id !== current && (badges?.[p.id] ?? 0) > 0);
  const label = active ? `${LABEL}, current: ${active.name}` : LABEL;

  const trigger = (
    <Button
      data-slot="platform-switcher"
      variant={active ? "secondary" : "ghost"}
      size={active ? "default" : "icon"}
      aria-label={unread ? `${label}, new notifications` : label}
      // a round mark sits 4px inside its end of the pill
      className={cn("relative rounded-pill", active && "gap-1 pr-2 pl-1", className)}
      {...props}
    >
      {active && (
        <span className={cn("grid size-control-sm place-items-center rounded-pill text-white", active.color)}>
          <PlatformLogo platform={active.id} className="size-icon-sm" />
        </span>
      )}
      <DotsIcon />
      {unread && (
        // the ring is the page color, so the dot reads as cut out of the button's corner
        <span aria-hidden className="absolute top-0 right-0 size-indicator-sm rounded-pill bg-error-solid ring-2 ring-canvas" />
      )}
    </Button>
  );

  if (isMobile && experience === "app") {
    return (
      <Sheet open={open} onOpenChange={changeOpen}>
        <SheetTrigger asChild>{trigger}</SheetTrigger>
        <SheetContent side="bottom" aria-describedby={undefined} className="max-h-[85svh]">
          <SheetHeader>
            <SheetTitle>Platforms</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto px-2 pb-[env(safe-area-inset-bottom)]">{groups}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={changeOpen}>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="platform-switcher-content"
          aria-label={LABEL}
          align={align}
          sideOffset={8}
          collisionPadding={8}
          className="z-popover max-h-(--radix-popover-content-available-height) w-88 max-w-(--radix-popover-content-available-width) origin-(--radix-popover-content-transform-origin) overflow-y-auto rounded-panel bg-popover p-1 text-fg shadow-overlay transition-[opacity,scale] duration-fast ease-standard starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
        >
          {groups}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export { PlatformSwitcher, type PlatformSwitcherProps, type PlatformId };
