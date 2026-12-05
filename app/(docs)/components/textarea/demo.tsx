"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const LIMIT = 140;

export default function TextareaDemo() {
  const [note, setNote] = useState("");

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-xs">
        <Label htmlFor="ta-note">Note to recipient</Label>
        <Textarea
          id="ta-note"
          value={note}
          maxLength={LIMIT}
          onChange={(event) => setNote(event.target.value)}
          placeholder="What is this payment for?"
          aria-describedby="ta-count"
        />
        <p id="ta-count" className="justify-self-end type-caption text-fg-muted tabular-nums">
          {note.length}/{LIMIT}
        </p>
      </div>
    </div>
  );
}
