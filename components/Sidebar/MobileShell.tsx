"use client";

import { usePathname } from "next/navigation";
import { activeComponent } from "@/lib/components";
import { cn } from "@/lib/utils";
import DescriptionContent from "../Description/DescriptionContent";
import SourceSection from "../Description/SourceSection";

const CARD = "rounded-3xl bg-card";

export default function MobileShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const item = activeComponent(pathname);

  if (!item) {
    return (
      <div id="content" tabIndex={-1} className="h-full overflow-hidden rounded-3xl bg-background">
        {children}
      </div>
    );
  }

  return (
    <div className="no-scrollbar h-full overflow-y-auto">
      <div className="flex flex-col gap-2 pb-2">
        <div className="relative h-[88svh] shrink-0 rounded-3xl bg-background p-4">
          <div id="content" tabIndex={-1} className="h-full">
            {children}
          </div>
        </div>

        <div className={cn(CARD, "p-6")}>
          <DescriptionContent item={item} showSourceHint={false} />
        </div>

        {item?.registry && (
          <div className={cn(CARD, "p-6")}>
            <SourceSection key={item.registry} registry={item.registry} />
          </div>
        )}
      </div>
    </div>
  );
}
