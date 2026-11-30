import { Fragment } from "react";

const LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "robots.txt", href: "/robots.txt" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-foreground/10">
      <nav
        aria-label="Legal"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-5 py-5 text-12 text-muted-foreground sm:px-6"
      >
        {LINKS.map((link, index) => (
          <Fragment key={link.href}>
            {index > 0 && (
              <span aria-hidden="true" className="text-foreground/25">
                &middot;
              </span>
            )}
            <a
              href={link.href}
              className="transition-colors duration-150 ease-out hover:text-foreground"
            >
              {link.label}
            </a>
          </Fragment>
        ))}
      </nav>
    </footer>
  );
}
