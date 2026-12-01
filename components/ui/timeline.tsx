"use client";

import * as React from "react";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

type TimelineOrientation = "vertical" | "horizontal";

const TimelineContext = React.createContext<{ value: number; orientation: TimelineOrientation }>({
  value: 0,
  orientation: "vertical",
});

function Timeline({
  value = 0,
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<"ol"> & { value?: number; orientation?: TimelineOrientation }) {
  return (
    <TimelineContext.Provider value={{ value, orientation }}>
      <ol
        data-slot="timeline"
        data-orientation={orientation}
        className={cn("group/timeline flex", orientation === "vertical" ? "flex-col" : "flex-row", className)}
        {...props}
      />
    </TimelineContext.Provider>
  );
}

function TimelineItem({
  step,
  indicator,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { step: number; indicator?: React.ReactNode }) {
  const { value, orientation } = React.useContext(TimelineContext);
  const state = step < value ? "complete" : step === value ? "current" : "upcoming";
  const vertical = orientation === "vertical";

  return (
    <li
      data-slot="timeline-item"
      data-state={state}
      aria-current={state === "current" ? "step" : undefined}
      className={cn(
        "group/timeline-item flex gap-stack-sm",
        vertical ? "flex-row" : "min-w-0 flex-1 flex-col",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        data-slot="timeline-track"
        className={cn("flex shrink-0 items-center", vertical ? "flex-col" : "flex-row")}
      >
        <span
          data-slot="timeline-indicator"
          className={cn(
            "grid size-control-sm shrink-0 place-items-center rounded-pill border [&_svg]:size-glyph-sm",
            state === "complete" && "border-brand-solid bg-brand-solid text-brand-on-solid",
            state === "current" && "border-2 border-brand-border bg-brand-bg-subtle text-brand-text",
            state === "upcoming" && "border-line bg-canvas text-fg-muted",
          )}
        >
          {state === "complete" ? <CheckIcon weight="regular" /> : (indicator ?? <span className="type-label-sm tabular-nums">{step}</span>)}
        </span>
        <span
          data-slot="timeline-separator"
          className={cn(
            "flex-1 rounded-pill group-last/timeline-item:hidden",
            vertical ? "my-2 min-h-stack-md w-0.5" : "mx-2 h-0.5 min-w-stack-md",
            state === "complete" ? "bg-brand-solid" : "bg-line",
          )}
        />
      </div>
      <div
        data-slot="timeline-content"
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-1",
          vertical ? "pt-1 pb-stack-lg group-last/timeline-item:pb-0" : "pr-stack-sm",
        )}
      >
        {children}
      </div>
    </li>
  );
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="timeline-title"
      className={cn(
        "type-label text-fg group-data-[state=upcoming]/timeline-item:text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

function TimelineDate({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="timeline-date"
      className={cn("type-caption text-fg-muted tabular-nums", className)}
      {...props}
    />
  );
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-description"
      className={cn("type-body-sm text-fg-muted", className)}
      {...props}
    />
  );
}

export { Timeline, TimelineItem, TimelineTitle, TimelineDate, TimelineDescription };
