import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-control border border-line-control bg-transparent px-control-x py-2 type-body text-fg transition-colors placeholder:text-fg-muted read-only:bg-surface-hover disabled:cursor-not-allowed disabled:bg-surface-hover disabled:text-fg-disabled aria-invalid:border-error-border motion-reduce:transition-none md:type-body-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
