import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// shared composition for every /foundations page: one header, one section frame,
// and the same blocks for the sections every token has (rules, checks, workflow)

export const InlineCode = ({ children }: { children: ReactNode }) => (
  <code className="rounded-xs bg-surface-hover px-1 font-mono text-12 text-fg-secondary">{children}</code>
);

export type Stat = { value: string; label: string };

export function FoundationPage({
  title,
  intro,
  stats,
  lead,
  nav,
  children,
}: {
  title: string;
  intro: ReactNode;
  stats?: Stat[];
  // page-specific content shown under the intro, before the section links
  lead?: ReactNode;
  nav: [id: string, label: string][];
  children: ReactNode;
}) {
  return (
    <div className="no-scrollbar h-full overflow-y-auto">
      <article className="mx-auto flex max-w-5xl flex-col gap-section px-gutter py-section">
        <header className="flex flex-col gap-stack-lg">
          <div className="flex flex-col gap-stack-sm">
            <span className="type-overline text-brand-text">Foundations</span>
            <h1 className="type-heading-1 text-fg">{title}</h1>
            <p className="type-body max-w-2xl text-fg-secondary">{intro}</p>
          </div>
          {stats && (
            <dl className="grid grid-cols-2 gap-stack-sm sm:grid-cols-4">
              {stats.map((s) => (
                <Card key={s.label} className="gap-stack-xs py-card-sm">
                  <dt className="type-caption order-last px-card-sm text-fg-muted">{s.label}</dt>
                  <dd className="type-heading-2 px-card-sm tabular-nums text-fg">{s.value}</dd>
                </Card>
              ))}
            </dl>
          )}
          {lead}
          <nav aria-label="On this page" className="flex flex-wrap gap-stack-xs">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                {label}
              </a>
            ))}
          </nav>
        </header>
        {children}
      </article>
    </div>
  );
}

export function FoundationSection({
  id,
  title,
  intro,
  aside,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-stack-lg border-t border-line-subtle pt-stack-xl">
      <div className="flex flex-wrap items-end justify-between gap-stack-md">
        <div className="flex max-w-2xl flex-col gap-stack-sm">
          <h2 className="type-heading-2 text-fg">{title}</h2>
          {intro && <p className="type-body-sm text-fg-muted">{intro}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

export type Rule = { good: boolean; title: string; text?: ReactNode; example?: ReactNode };

// outlined cards with a do / don't badge: the badge carries the state, the card stays unfilled
export function DoDont({ rules }: { rules: Rule[] }) {
  return (
    <div className="grid gap-stack-md md:grid-cols-2">
      {rules.map((r) => (
        <Card key={r.title} className="gap-stack-sm py-card-sm">
          <CardHeader className="px-card-sm">
            <Badge variant={r.good ? "success" : "destructive"} className="w-fit">
              {r.good ? "Do" : "Don't"}
            </Badge>
            <CardTitle className="type-label">{r.title}</CardTitle>
          </CardHeader>
          {(r.example || r.text) && (
            <CardContent className="flex flex-col gap-stack-sm px-card-sm">
              {r.example && <div className="flex min-h-24 items-center justify-center rounded-sm bg-surface-hover p-card-sm text-fg">{r.example}</div>}
              {r.text && <CardDescription>{r.text}</CardDescription>}
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
}

export type Check = { rule: string; detail: string; passed: number; total: number };

export function CheckList({ checks, title = "Token checks, computed on this page" }: { checks: Check[]; title?: string }) {
  return (
    <div className="flex flex-col gap-stack-sm">
      <span className="type-overline text-fg-muted">{title}</span>
      <ul className="flex flex-col divide-y divide-line-subtle">
        {checks.map((c) => (
          <li key={c.rule} className="flex items-center justify-between gap-stack-md py-stack-sm">
            <span className="flex flex-col">
              <span className="type-label text-fg">{c.rule}</span>
              <span className="type-caption text-fg-muted">{c.detail}</span>
            </span>
            <Badge variant={c.passed === c.total ? "success" : "destructive"} className="shrink-0 font-mono tabular-nums">
              {c.passed}/{c.total}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Workflow({ steps, note }: { steps: [title: string, text: string][]; note?: ReactNode }) {
  return (
    <div className="flex flex-col gap-stack-md">
      <ol className="flex flex-col divide-y divide-line-subtle">
        {steps.map(([title, text], i) => (
          <li key={title} className="grid grid-cols-[2rem_1fr] gap-stack-md py-stack-md">
            <span className="font-mono text-14 text-brand-text">{i + 1}</span>
            <span className="flex flex-col">
              <span className="type-label text-fg">{title}</span>
              <span className="type-body-sm text-fg-muted">{text}</span>
            </span>
          </li>
        ))}
      </ol>
      {note && <p className={cn("type-body-sm text-fg-muted")}>{note}</p>}
    </div>
  );
}
