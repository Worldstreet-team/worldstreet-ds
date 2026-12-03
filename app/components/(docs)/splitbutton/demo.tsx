"use client";

import { useState } from "react";
import { CaretDownIcon, PlusIcon, ShoppingCartIcon } from "@phosphor-icons/react/ssr";
import { DropdownMenu } from "radix-ui";
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from "@/components/ui/split-button";

const SIZES = ["Small", "Medium", "Large"];

// a floating layer: elevated surface, panel radius, menu rows with a fixed height and the brand-tint hover
const MENU = "z-popover min-w-48 rounded-panel bg-popover p-1 text-fg shadow-overlay inset-ring inset-ring-line-subtle";
const ITEM =
  "type-body-sm flex h-control-sm cursor-pointer items-center justify-between gap-stack-sm rounded-md px-control-x-sm focus-ring-inset data-[highlighted]:bg-surface-strong";

export default function SplitButtonDemo() {
  const [size, setSize] = useState("Medium");
  const [added, setAdded] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <div className="flex w-full max-w-xs flex-col gap-stack-sm">
        <SplitButton aria-label="Add to cart" className="w-full">
          <SplitButtonAction onClick={() => setAdded((n) => n + 1)}>
            <ShoppingCartIcon weight="duotone" aria-hidden />
            Add to cart
          </SplitButtonAction>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <SplitButtonTrigger aria-label="Choose size">
                <PlusIcon weight="regular" aria-hidden />
              </SplitButtonTrigger>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" sideOffset={8} className={MENU}>
                <DropdownMenu.Label className="type-overline px-control-x-sm py-2 text-fg-muted">Size</DropdownMenu.Label>
                <DropdownMenu.RadioGroup value={size} onValueChange={setSize}>
                  {SIZES.map((s) => (
                    <DropdownMenu.RadioItem key={s} value={s} className={ITEM}>
                      {s}
                      <DropdownMenu.ItemIndicator className="size-indicator-sm rounded-pill bg-brand-solid" />
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </SplitButton>
        <p aria-live="polite" className="type-caption text-center text-fg-muted">
          {added ? `${added} × ${size} in your cart` : `Size: ${size}`}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-stack-md">
        {(["inverse", "secondary", "outline"] as const).map((variant) => (
          <SplitButton key={variant} variant={variant} aria-label="Withdraw">
            <SplitButtonAction>Withdraw</SplitButtonAction>
            <SplitButtonTrigger aria-label="More withdraw options">
              <CaretDownIcon weight="regular" aria-hidden />
            </SplitButtonTrigger>
          </SplitButton>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-stack-md">
        {(["sm", "default", "lg"] as const).map((s) => (
          <SplitButton key={s} size={s} aria-label="Send">
            <SplitButtonAction>Send</SplitButtonAction>
            <SplitButtonTrigger aria-label="Send options">
              <CaretDownIcon weight="regular" aria-hidden />
            </SplitButtonTrigger>
          </SplitButton>
        ))}
      </div>
    </div>
  );
}
