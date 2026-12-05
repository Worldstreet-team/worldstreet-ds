"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppWindowIcon,
  BellIcon,
  CompassIcon,
  FlaskIcon,
  GlobeIcon,
  LayoutGridIcon,
  MoreHorizontalIcon,
  MousePointerClickIcon,
  TableIcon,
  TextInputIcon,
  type WorldStreetIcon,
} from "@worldstreet/icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SECTION_GROUPS, sectionFor, thinScrollbar } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, WorldStreetIcon> = {
  Actions: MousePointerClickIcon,
  Forms: TextInputIcon,
  "Data display": TableIcon,
  Layout: LayoutGridIcon,
  Navigation: CompassIcon,
  Overlays: AppWindowIcon,
  Feedback: BellIcon,
  Platform: GlobeIcon,
  Other: MoreHorizontalIcon,
  Labs: FlaskIcon,
};

export const navLinkClass = (current: boolean) =>
  cn(
    "press flex h-control-sm shrink-0 items-center gap-icon-gap rounded-pill px-3 type-body-sm transition-[color,background-color,scale] select-none",
    // the gray fill marks the current row on links with no icon, so it never rests on color alone
    current ? "bg-surface-strong font-semibold text-fg" : "text-fg-muted hover:bg-surface-hover hover:text-fg",
  );

export default function SideNav({ className }: { className?: string }) {
  const section = sectionFor(usePathname());
  if (!section || !SECTION_GROUPS[section.id]) return null;

  return (
    <ScrollArea className={cn("h-full", thinScrollbar, className)} viewportClassName="pr-2">
      <SideNavLinks />
    </ScrollArea>
  );
}

// the links without a scroller, for a parent that already scrolls
export function SideNavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const section = sectionFor(pathname);
  const groups = section && SECTION_GROUPS[section.id];
  const ref = React.useRef<HTMLElement>(null);

  // brings the current row into view when landing straight on a page far down the list
  React.useEffect(() => {
    ref.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  if (!section || !groups) return null;

  return (
    <nav ref={ref} aria-label={section.label} data-slot="side-nav" className="flex flex-col gap-stack-md p-2">
      <Link href={section.href} onClick={onNavigate} aria-current={pathname === section.href ? "page" : undefined} className={navLinkClass(pathname === section.href)}>
        Overview
      </Link>
      {groups.map((group) => {
        const Icon = GROUP_ICONS[group.label];
        return (
          <div key={group.label} className="flex flex-col gap-1">
            {groups.length > 1 && (
              <h2 className="flex items-center gap-icon-gap px-3 type-label-sm text-fg-muted">
                {Icon && <Icon className="size-icon-sm" />}
                {group.label}
              </h2>
            )}
            <ul className="flex flex-col gap-1">
              {group.items.map((item) => (
                <li key={item.href} className="flex flex-col">
                  <Link href={item.href} prefetch={false} onClick={onNavigate} aria-current={pathname === item.href ? "page" : undefined} className={navLinkClass(pathname === item.href)}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
