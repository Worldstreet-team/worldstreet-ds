import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { SECTION_GROUPS, type SectionId, thinScrollbar } from "@/lib/navigation";

export default function SectionOverview({ section, title, intro }: { section: SectionId; title: string; intro: string }) {
  const groups = SECTION_GROUPS[section] ?? [];
  return (
    <ScrollArea className={cn("h-full", thinScrollbar)}>
      <div className="mx-auto flex max-w-5xl flex-col gap-section px-gutter py-section">
        <header className="flex flex-col gap-stack-sm">
          <h1 className="type-heading-1 text-fg">{title}</h1>
          <p className="max-w-2xl type-body text-fg-secondary">{intro}</p>
        </header>
        {groups.map((group) => (
          <section key={group.label} className="flex flex-col gap-stack-md">
            {groups.length > 1 && <h2 className="type-heading-3 text-fg">{group.label}</h2>}
            <ul className="grid gap-stack-sm sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.href} className="flex">
                  <Link href={item.href} prefetch={false} className="flex w-full flex-col gap-stack-xs rounded-card bg-surface-default p-card-sm transition-colors hover:bg-surface-hover">
                    <span className="type-label text-fg">{item.name}</span>
                    {item.description && <span className="type-body-sm text-fg-muted">{item.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ScrollArea>
  );
}
