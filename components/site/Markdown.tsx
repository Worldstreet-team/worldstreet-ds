import type { ReactNode } from "react";

// only what CHANGELOG.md uses: headings, paragraphs, nested lists, code and links
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\)|https?:\/\/\S+)/).map((part, i) => {
    if (part.startsWith("`")) return <code key={i} className="rounded-sm bg-surface-hover px-1 font-mono">{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const href = link?.[2] ?? (part.startsWith("http") ? part : undefined);
    if (!href) return part;
    return <a key={i} href={href} className="break-all text-brand-text underline underline-offset-4">{link?.[1] ?? part}</a>;
  });
}

const HEADINGS = [
  ["h1", "type-heading-1"],
  ["h2", "mt-stack-xl type-heading-2"],
  ["h3", "mt-stack-md type-heading-4"],
] as const;

export default function Markdown({ source }: { source: string }) {
  return (
    <div className="flex flex-col gap-stack-sm type-body-sm text-fg-secondary">
      {source.split("\n").map((line, i) => {
        if (!line.trim()) return null;
        const heading = line.match(/^(#{1,3}) (.*)/);
        if (heading) {
          const [Tag, style] = HEADINGS[heading[1].length - 1];
          return <Tag key={i} className={`${style} text-fg`}>{inline(heading[2])}</Tag>;
        }
        const item = line.match(/^(\s*)(-|\d+\.) (.*)/);
        if (item) {
          return (
            <p key={i} className={item[1] ? "flex gap-stack-xs pl-8" : "flex gap-stack-xs"}>
              <span aria-hidden className="shrink-0 text-fg-muted">{item[2] === "-" ? "•" : item[2]}</span>
              <span className="min-w-0">{inline(item[3])}</span>
            </p>
          );
        }
        return <p key={i} className={line.startsWith(" ") ? "pl-8" : undefined}>{inline(line.trim())}</p>;
      })}
    </div>
  );
}
