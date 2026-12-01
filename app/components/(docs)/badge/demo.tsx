import { CheckIcon, ClockIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-lg p-card">
      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Badge>New</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">Savings</Badge>
        <Badge variant="ghost">12 items</Badge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Badge variant="success">
          <CheckIcon weight="bold" className="size-glyph-xs" />
          Paid
        </Badge>
        <Badge variant="warning">
          <ClockIcon weight="bold" className="size-glyph-xs" />
          Pending
        </Badge>
        <Badge variant="info">Processing</Badge>
        <Badge variant="destructive">Failed</Badge>
      </div>
    </div>
  );
}
