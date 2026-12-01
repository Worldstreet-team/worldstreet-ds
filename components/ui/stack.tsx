import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

// Stack lays out related items with a gap from the proximity ladder
// (tokens/spacing.tokens.json, $extensions ws.space.proximity). Each level of
// grouping is at least 1.5x the level inside it:
//   xs 4 (label to helper) < sm 12 (inside an item) < grid 16 (item to item)
//   < md 24 (a collection's heading to its items) < section 64 / 96 (section to section)
// Nest stacks from the inside out with growing gaps; never give a child a gap
// as big as its parent's.
const stackVariants = cva("flex", {
  variants: {
    gap: {
      none: "gap-0",
      xs: "gap-stack-xs",
      sm: "gap-stack-sm",
      grid: "gap-stack-grid",
      md: "gap-stack-md",
      lg: "gap-stack-lg",
      xl: "gap-stack-xl",
      section: "gap-section",
    },
    direction: {
      column: "flex-col",
      row: "flex-row",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      baseline: "items-baseline",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    },
    wrap: {
      true: "flex-wrap",
      false: "flex-nowrap",
    },
  },
  defaultVariants: {
    gap: "sm",
    direction: "column",
  },
});

type StackProps = React.ComponentProps<"div"> &
  VariantProps<typeof stackVariants> & {
    asChild?: boolean;
  };

function Stack({ className, gap, direction, align, justify, wrap, asChild = false, ...props }: StackProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="stack"
      data-gap={gap ?? "sm"}
      className={cn(stackVariants({ gap, direction, align, justify, wrap }), className)}
      {...props}
    />
  );
}

export { Stack, stackVariants };
export type { StackProps };
