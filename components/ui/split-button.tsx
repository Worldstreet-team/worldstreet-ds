"use client";

import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SplitButtonVariant = VariantProps<typeof buttonVariants>["variant"];
type SplitButtonSize = "sm" | "default" | "lg";

// the square trigger uses the icon size that matches the action's height
const TRIGGER_SIZE = { sm: "icon-sm", default: "icon", lg: "icon-lg" } as const;

// outer corners are half the height, not rounded-pill: an infinite radius next to a finite one
// makes the browser scale every corner down, which turns the inner corners square
const ACTION_CORNERS = { sm: "rounded-l-lg rounded-r-xs", default: "rounded-l-xl rounded-r-xs", lg: "rounded-l-2xl rounded-r-xs" } as const;
const TRIGGER_CORNERS = { sm: "rounded-r-lg rounded-l-xs", default: "rounded-r-xl rounded-l-xs", lg: "rounded-r-2xl rounded-l-xs" } as const;

const SplitButtonContext = React.createContext<{ variant: SplitButtonVariant; size: SplitButtonSize }>({
  variant: "default",
  size: "default",
});

function SplitButton({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: SplitButtonVariant; size?: SplitButtonSize }) {
  return (
    <SplitButtonContext.Provider value={{ variant, size }}>
      <div
        role="group"
        data-slot="split-button"
        data-variant={variant}
        data-size={size}
        className={cn("inline-flex items-stretch gap-1", className)}
        {...props}
      />
    </SplitButtonContext.Provider>
  );
}

// the direct action: a round outer corner, a 4px inner corner
function SplitButtonAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const { variant, size } = React.useContext(SplitButtonContext);
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="split-button-action"
      className={cn(buttonVariants({ variant, size }), "flex-1", ACTION_CORNERS[size], className)}
      {...props}
    />
  );
}

// opens a menu, popover or dialog: pass it as that component's trigger with asChild
function SplitButtonTrigger({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const { variant, size } = React.useContext(SplitButtonContext);
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="split-button-trigger"
      className={cn(buttonVariants({ variant, size: TRIGGER_SIZE[size] }), TRIGGER_CORNERS[size], className)}
      {...props}
    />
  );
}

export { SplitButton, SplitButtonAction, SplitButtonTrigger };
