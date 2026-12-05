import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SECTION_GROUPS, type NavItem } from "@/lib/navigation";
import { SITE_KEYWORDS, componentsJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  description:
    "The WorldStreet design system: foundations, components, patterns and templates you can install with the shadcn CLI.",
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
};

const componentGroups = (SECTION_GROUPS.components ?? []).filter((g) => g.label !== "Labs");
const labs = SECTION_GROUPS.components?.find((g) => g.label === "Labs")?.items ?? [];
const foundations = SECTION_GROUPS.foundations?.flatMap((g) => g.items) ?? [];
const patterns = SECTION_GROUPS.patterns?.flatMap((g) => g.items) ?? [];
const templates = SECTION_GROUPS.templates?.flatMap((g) => g.items) ?? [];

const doors = [
  { label: "Foundations", href: "/foundations", count: foundations.length, text: "Color, type, space and the other values everything is built from." },
  { label: "Components", href: "/components", count: componentGroups.reduce((n, g) => n + g.items.length, 0), text: "The building blocks, grouped by the job each one does." },
  { label: "Patterns", href: "/patterns", count: patterns.length, text: "Components combined for one step of a real flow." },
  { label: "Templates", href: "/templates", count: templates.length, text: "Whole screens to start a platform from." },
];

function IndexLink({ item }: { item: NavItem }) {
  return (
    <li>
      <Link
        href={item.href}
        prefetch={false}
        className="-mx-2 flex h-control-sm items-center rounded-control px-2 type-body-sm text-fg-secondary transition-colors hover:bg-surface-hover hover:text-fg"
      >
        <span className="truncate">{item.name}</span>
      </Link>
    </li>
  );
}

function DescribedList({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <section className="flex flex-col gap-stack-md">
      <h2 className="type-section text-fg">{title}</h2>
      <ul className="grid gap-x-gutter gap-y-stack-md sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              className="-mx-2 flex h-full flex-col gap-stack-xs rounded-control p-2 transition-colors hover:bg-surface-hover"
            >
              <span className="type-label text-fg">{item.name}</span>
              {item.description && <span className="type-body-sm text-fg-muted">{item.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(componentsJsonLd()) }}
      />
      <main id="content" tabIndex={-1} className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-section px-gutter py-section">
        <header className="flex flex-col items-start gap-stack-md">
          <div className="flex flex-col gap-stack-sm">
            <h1 className="type-hero text-balance text-fg">WorldStreet design system</h1>
            <p className="max-w-2xl type-body text-fg-secondary">
              One set of foundations, components, patterns and templates for every WorldStreet platform. Install any of
              them with the shadcn CLI or from MCP.
            </p>
          </div>
          <div className="flex flex-wrap gap-stack-sm">
            <Button asChild>
              <Link href="/mcp">Get started</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/changelog">See what changed</Link>
            </Button>
          </div>
        </header>

        <ul className="grid gap-stack-grid sm:grid-cols-2 lg:grid-cols-4">
          {doors.map((door) => (
            <li key={door.href} className="flex">
              <Link
                href={door.href}
                className="flex w-full flex-col gap-stack-xs rounded-card bg-surface-default p-card-sm transition-colors hover:bg-surface-hover"
              >
                <span className="flex items-baseline justify-between gap-stack-sm">
                  <span className="type-heading-4 text-fg">{door.label}</span>
                  <span className="type-body-sm text-fg-muted tabular-nums">{door.count}</span>
                </span>
                <span className="type-body-sm text-fg-muted">{door.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="flex flex-col gap-stack-md">
          <h2 className="type-section text-fg">Components</h2>
          <div className="columns-2 gap-gutter md:columns-3 lg:columns-4">
            {componentGroups.map((group) => (
              <div key={group.label} className="break-inside-avoid pb-stack-md">
                <h3 className="pb-stack-xs type-label text-fg">{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <IndexLink key={item.href} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <DescribedList title="Patterns" items={patterns} />
        <DescribedList title="Templates" items={templates} />

        {labs.length > 0 && (
          <section className="flex flex-col gap-stack-md">
            <div className="flex flex-col gap-stack-xs">
              <h2 className="type-section text-fg">Labs</h2>
              <p className="type-body-sm text-fg-muted">
                Animation experiments. They are not part of the design system.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-x-gutter md:grid-cols-3 lg:grid-cols-4">
              {labs.map((item) => (
                <IndexLink key={item.href} item={item} />
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
