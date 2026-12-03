import Link from "next/link";
import { cn } from "@/lib/utils";

export default function SidebarHeader({
  onNavigate,
  className,
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center gap-2", className)}
    >
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-2 text-fg-muted transition-colors duration-standard hover:text-foreground"
      >
        <img src="/logos/worldstreet.svg" alt="" className="h-3 w-auto" />
        WorldStreet
      </Link>
      <span aria-hidden className="text-fg-muted">
        /
      </span>
      <Link
        href="/"
        onClick={onNavigate}
        className="text-foreground"
      >
        Components
      </Link>
    </nav>
  );
}
