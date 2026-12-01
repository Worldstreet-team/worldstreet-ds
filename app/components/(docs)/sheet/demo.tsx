"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const SIDES = ["left", "right", "top", "bottom"] as const;

const FILTERS = ["Under ₦50,000", "Within 10 km", "Buyer protection", "Top rated sellers"];

export default function SheetDemo() {
  const [side, setSide] = useState<(typeof SIDES)[number]>("right");

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-lg p-card">
      <div className="flex flex-wrap justify-center gap-stack-xs">
        {SIDES.map((option) => (
          <Chip key={option} selected={option === side} onClick={() => setSide(option)} className="capitalize">
            {option}
          </Chip>
        ))}
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Open filters</Button>
        </SheetTrigger>
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Narrow the results to what you need.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-wrap gap-stack-xs px-card-sm">
            {FILTERS.map((filter) => (
              <Chip key={filter}>{filter}</Chip>
            ))}
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button>Show results</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
