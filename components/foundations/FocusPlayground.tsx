"use client";

import { useId, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

// the ring the base rule draws, as inline style, so the preview shows it without keyboard focus
const RING: CSSProperties = { outline: "var(--ws-focus-width) solid var(--ws-focus-ring)", outlineOffset: "var(--ws-focus-offset)" };
const RING_INSET: CSSProperties = { outline: "var(--ws-focus-width) solid var(--ws-focus-ring)", outlineOffset: "calc(var(--ws-focus-width) * -1)" };

export function FocusPlayground() {
  const id = useId();
  const switchId = useId();
  const saveId = useId();
  const [preview, setPreview] = useState(false);
  const ring = preview ? RING : undefined;

  return (
    <div className="flex flex-col gap-stack-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-stack-sm">
          <Switch id={switchId} checked={preview} onCheckedChange={setPreview} />
          <Label htmlFor={switchId}>Show the ring without a keyboard</Label>
        </div>
        <p className="type-caption text-fg-muted">Or click into the row below and press Tab.</p>
      </div>

      <Card className="flex-row flex-wrap items-center gap-stack-md px-card py-card">
        <Button style={ring}>Send money</Button>
        <Button variant="outline" style={ring}>
          Cancel
        </Button>
        <Label htmlFor={id} className="sr-only">
          Amount
        </Label>
        <Input id={id} placeholder="Amount" style={ring} className="w-40" />
        <a href="#focus" style={ring} className="type-body-sm rounded-xs text-brand-text underline">
          View fees
        </a>
        <div className="flex items-center gap-icon-gap">
          <Checkbox id={saveId} style={ring} />
          <Label htmlFor={saveId}>Save recipient</Label>
        </div>
      </Card>

      <div className="grid gap-stack-md md:grid-cols-2">
        {[
          { label: "Default ring inside overflow-hidden: clipped", inset: false },
          { label: "focus-ring-inset: drawn inside, fully visible", inset: true },
        ].map((demo) => (
          <figure key={demo.label} className="flex flex-col gap-stack-sm">
            <ul className="flex flex-col overflow-hidden rounded-panel bg-surface-elevated inset-ring inset-ring-line-subtle">
              {["Schedule transfer", "Split with a friend", "Request money"].map((item, i) => (
                <li key={item}>
                  <button
                    type="button"
                    style={preview && i === 0 ? (demo.inset ? RING_INSET : RING) : undefined}
                    className={cn("type-body-sm flex h-control-md w-full items-center px-control-x text-left text-fg hover:bg-brand-bg-subtle", demo.inset && "focus-ring-inset")}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
            <figcaption className={cn("type-caption", demo.inset ? "text-success-text" : "text-error-text")}>{demo.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
