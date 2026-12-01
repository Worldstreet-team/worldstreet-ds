"use client";

import { useState } from "react";
import { CreditCardIcon, PaperPlaneTiltIcon, PiggyBankIcon, ReceiptIcon } from "@phosphor-icons/react/ssr";
import { Label } from "@/components/ui/label";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Switch } from "@/components/ui/switch";

const PAY = [
  { icon: PaperPlaneTiltIcon, title: "Send money", body: "To any bank account in seconds." },
  { icon: ReceiptIcon, title: "Pay bills", body: "Power, TV, data and airtime." },
];

const SAVE = [
  { icon: PiggyBankIcon, title: "Savings goals", body: "Put money aside for something." },
  { icon: CreditCardIcon, title: "Cards", body: "Freeze, unfreeze and set limits." },
];

function Panel({ items }: { items: typeof PAY }) {
  return (
    <ul className="grid w-80 gap-1">
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title}>
          <NavigationMenuLink href="#" className="items-start gap-stack-sm p-stack-sm">
            <Icon weight="duotone" aria-hidden className="text-brand-text" />
            <span className="flex flex-col gap-1">
              <span className="type-label text-fg">{title}</span>
              <span>{body}</span>
            </span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  );
}

export default function NavigationMenuDemo() {
  const [openOnClick, setOpenOnClick] = useState(false);
  const [line, setLine] = useState(false);

  return (
    <div className="flex h-full flex-col items-center gap-stack-lg p-card">
      <div className="flex flex-wrap items-center justify-center gap-stack-lg">
        <div className="flex items-center gap-stack-sm">
          <Switch id="nm-click" checked={openOnClick} onCheckedChange={setOpenOnClick} />
          <Label htmlFor="nm-click">Open on click</Label>
        </div>
        <div className="flex items-center gap-stack-sm">
          <Switch id="nm-line" checked={line} onCheckedChange={setLine} />
          <Label htmlFor="nm-line">Line style</Label>
        </div>
      </div>
      <NavigationMenu
        key={`${openOnClick}-${line}`}
        openOnClick={openOnClick}
        variant={line ? "line" : "default"}
        aria-label="Product"
      >
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Pay</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Panel items={PAY} />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Save</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Panel items={SAVE} />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" variant="trigger">
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
