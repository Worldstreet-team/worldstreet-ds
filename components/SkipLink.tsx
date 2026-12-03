import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// first thing a keyboard reaches; kept above the screen until focused (wcag 2.4.1)
export function SkipLink() {
  return (
    <a href="#content" className={cn(buttonVariants({ variant: "inverse" }), "fixed top-4 left-4 z-skip -translate-y-24 focus:translate-y-0")}>
      Skip to content
    </a>
  );
}
