import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { StoreLogo } from "@/components/templates/ecommerce-01/store-header";
import { FOOTER_LINKS, STORE } from "@/components/templates/ecommerce-01/ecommerce-01-data";

function StoreFooter({ failNext, onFailNextChange }: { failNext?: boolean; onFailNextChange?: (on: boolean) => void }) {
  return (
    <footer className="bg-surface-default">
      <div className="mx-auto flex max-w-page flex-col gap-stack-xl px-gutter py-section">
        <div className="grid gap-stack-xl sm:grid-cols-2 lg:grid-cols-6">
          <div className="flex flex-col gap-stack-sm sm:col-span-2">
            <StoreLogo className="self-start" />
            <p className="max-w-xs type-body-sm text-fg-muted">{STORE.tagline}</p>
          </div>
          {FOOTER_LINKS.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="flex flex-col gap-stack-sm">
              <h2 className="type-label text-fg">{column.heading}</h2>
              <ul className="flex flex-col gap-stack-xs">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="rounded-xs type-body-sm text-fg-muted hover:text-fg">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-stack-sm pt-stack-md type-body-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {STORE.name}. Prices in naira (₦).</p>
          {onFailNextChange && (
            <div className="flex items-center gap-stack-sm">
              <Label htmlFor="fail-next">Demo: make the next request fail</Label>
              <Switch id="fail-next" checked={failNext} onCheckedChange={onFailNextChange} />
            </div>
          )}
          <div className="flex gap-stack-md">
            <a href="#" className="rounded-xs hover:text-fg">Privacy</a>
            <a href="#" className="rounded-xs hover:text-fg">Terms</a>
            <a href="#" className="rounded-xs hover:text-fg">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { StoreFooter };
