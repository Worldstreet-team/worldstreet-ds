import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-control-md w-full min-w-0 rounded-control border border-line-control bg-transparent px-control-x type-body text-fg transition-colors placeholder:text-fg-muted read-only:bg-surface-hover disabled:cursor-not-allowed disabled:bg-surface-hover disabled:text-fg-disabled aria-invalid:border-error-border motion-reduce:transition-none md:type-body-sm",
        "file:mr-3 file:inline-flex file:h-full file:border-0 file:bg-transparent file:type-label file:text-fg",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
