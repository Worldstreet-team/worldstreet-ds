"use client";

import { useState } from "react";
import { Rating } from "@/components/ui/rating";

const LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

export default function RatingDemo() {
  const [score, setScore] = useState(0);

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-xl">
        <div className="grid gap-stack-sm">
          <span className="type-label text-fg">Seller rating</span>
          <Rating rating={4.6} size="sm" showValue />
          <Rating rating={4.6} showValue />
          <Rating rating={4.6} size="lg" showValue />
        </div>

        <div className="grid gap-stack-sm">
          <span className="type-label text-fg">
            How was your delivery?
          </span>
          <div className="flex items-center gap-stack-sm">
            <Rating
              rating={score}
              size="lg"
              editable
              onRatingChange={setScore}
              label="How was your delivery?"
            />
            <span className="type-body-sm text-fg-muted" aria-live="polite">
              {score ? LABELS[score] : "Tap a star"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
