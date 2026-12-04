"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Row = { name: string; note: string; classes: string };

// each row moves a dot with the same distance, so only the timing differs
export function MotionPreview({ rows }: { rows: Row[] }) {
  const [moved, setMoved] = useState(false);
  return (
    <div className="flex flex-col gap-stack-md">
      <Button variant="outline" className="w-fit" onClick={() => setMoved((m) => !m)}>
        Play
      </Button>
      <ul className="flex flex-col divide-y divide-line-subtle">
        {rows.map((r) => (
          <li key={r.name} className="grid items-center gap-stack-sm py-stack-sm sm:grid-cols-[14rem_1fr]">
            <span className="flex flex-col">
              <span className="font-mono text-12 text-fg">{r.name}</span>
              <span className="type-caption text-fg-muted">{r.note}</span>
            </span>
            <span aria-hidden className="relative block h-4">
              {/* the track is one dot narrower than the row, so translating by its own width ends flush */}
              <span className={cn("absolute inset-y-0 left-0 right-4 transition-transform", r.classes, moved && "translate-x-full")}>
                <span className="block size-4 rounded-full bg-fg" />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
