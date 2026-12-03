import {
  Copy as CopyIcon,
  InfoCircle as InfoCircleIcon,
  Share as ShareIcon,
  Star as StarIcon,
} from "reicon-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ACTIONS = [
  { label: "Copy", icon: CopyIcon, side: "top" },
  { label: "Share", icon: ShareIcon, side: "bottom" },
  { label: "Add to watchlist", icon: StarIcon, side: "right" },
] as const;

export default function TooltipDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <TooltipProvider>
        <div className="flex items-center gap-1 rounded-control bg-surface-default p-1">
          {ACTIONS.map(({ label, icon: Icon, side }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <Button size="icon-sm" variant="ghost" aria-label={label}>
                  <Icon />
                </Button>
              </TooltipTrigger>
              <TooltipContent side={side}>{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>

      <div className="flex items-center gap-2 type-body-sm text-fg">
        Transfer fee: ₦0
        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon-xs" variant="ghost" aria-label="About fees">
              <InfoCircleIcon strokeWidth={2} className="size-glyph-xs" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>No fees on transfers under ₦10,000</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
