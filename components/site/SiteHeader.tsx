"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ComponentsIcon,
  HistoryIcon,
  LayersIcon,
  LayoutDashboardIcon,
  MenuIcon,
  PaletteIcon,
  RocketIcon,
  SearchIcon,
  type WorldStreetIcon,
} from "@worldstreet/icons";
import { openCommandMenu, preloadCommandMenu } from "@/components/CommandMenuTrigger";
import PlatformThemeSelect from "@/components/site/PlatformThemeSelect";
import { navLinkClass, SideNavLinks } from "@/components/site/SideNav";
import { SkipLink } from "@/components/SkipLink";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { activeComponent } from "@/lib/components";
import { foundations } from "@/lib/foundations";
import { SECTIONS, sectionFor, thinScrollbar, type SectionId } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const SECTION_ICONS: Record<SectionId, WorldStreetIcon> = {
  start: RocketIcon,
  foundations: PaletteIcon,
  components: ComponentsIcon,
  patterns: LayersIcon,
  templates: LayoutDashboardIcon,
  changelog: HistoryIcon,
};

export default function SiteHeader({ className }: { className?: string }) {
  const pathname = usePathname();
  const section = sectionFor(pathname);
  const [open, setOpen] = React.useState(false);
  const page = activeComponent(pathname)?.name ?? foundations.find((f) => f.href === pathname)?.name ?? section?.label;

  const sections = (iconClass: string, onNavigate?: () => void) =>
    SECTIONS.map((s) => {
      const current = s.id === section?.id;
      const Icon = SECTION_ICONS[s.id];
      return (
        <li key={s.id} className="flex flex-col">
          <Link href={s.href} onClick={onNavigate} aria-current={current ? "true" : undefined} className={navLinkClass(current)}>
            <Icon data-filled={current || undefined} className={cn("size-icon-sm", iconClass)} />
            {s.label}
          </Link>
        </li>
      );
    });

  return (
    <>
      <SkipLink />
      <header data-chrome className={cn("z-header flex h-header shrink-0 items-center gap-stack-sm px-gutter", className)}>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-2 lg:hidden">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" aria-describedby={undefined}>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <ScrollArea className={cn("flex-1", thinScrollbar)} viewportClassName="px-2 pb-stack-md">
              <nav aria-label="Sections">
                <ul className="flex flex-col gap-1 p-2">{sections("", () => setOpen(false))}</ul>
              </nav>
              <SideNavLinks onNavigate={() => setOpen(false)} />
            </ScrollArea>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex shrink-0 items-center gap-stack-xs type-label text-fg">
          <img src="/logos/worldstreet.svg" alt="" className="h-4 w-auto" />
          <span className="sr-only sm:not-sr-only">WorldStreet</span>
        </Link>

        <span className="min-w-0 flex-1 truncate type-label text-fg-muted lg:hidden">{page}</span>

        <nav aria-label="Main" className="ml-stack-md hidden flex-1 lg:block">
          <ul className="flex gap-1">{sections("hidden xl:block")}</ul>
        </nav>

        <PlatformThemeSelect />
        <Button
          variant="secondary"
          size="sm"
          aria-label="Search"
          aria-keyshortcuts="Meta+K Control+K"
          onPointerEnter={preloadCommandMenu}
          onFocus={preloadCommandMenu}
          onClick={openCommandMenu}
        >
          <SearchIcon />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden type-caption text-fg-muted md:inline">⌘K</kbd>
        </Button>
        <ThemeToggle className="grid size-control-sm shrink-0 place-items-center rounded-control bg-transparent hover:bg-surface-strong" />
      </header>
    </>
  );
}
