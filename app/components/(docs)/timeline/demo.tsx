"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Timeline,
  TimelineDate,
  TimelineDescription,
  TimelineItem,
  TimelineTitle,
} from "@/components/ui/timeline";

const STEPS = [
  { title: "Paid", date: "27 Nov, 09:14", body: "Money held by WorldStore." },
  { title: "Shipped", date: "28 Nov, 08:40", body: "With GIG Logistics." },
  { title: "Delivered", date: "30 Nov, 15:25", body: "Left at the gatehouse." },
  { title: "Confirmed", body: "The seller is paid." },
];

export default function TimelineDemo() {
  const [step, setStep] = useState(3);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-lg overflow-y-auto p-card">
      <Timeline value={step} aria-label="Order progress" className="w-full max-w-sm">
        {STEPS.map((item, index) => (
          <TimelineItem key={item.title} step={index + 1}>
            <TimelineTitle>{item.title}</TimelineTitle>
            {item.date && <TimelineDate>{item.date}</TimelineDate>}
            <TimelineDescription>{item.body}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
      <div className="flex gap-stack-sm">
        <Button variant="outline" size="sm" disabled={step <= 1} onClick={() => setStep(step - 1)}>
          Back a step
        </Button>
        <Button variant="outline" size="sm" disabled={step > STEPS.length} onClick={() => setStep(step + 1)}>
          Next step
        </Button>
      </div>
    </div>
  );
}
