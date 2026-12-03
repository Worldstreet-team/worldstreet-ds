import { ArrowUpRight as ArrowUpRightIcon, Plus as PlusIcon, Trash2 as Trash2Icon } from "reicon-react";
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-lg p-card">
      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Button>
          <PlusIcon />
          Add money
        </Button>
        <Button variant="inverse">Withdraw</Button>
        <Button variant="secondary">Transfer</Button>
        <Button variant="outline">Statements</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">
          <Trash2Icon />
          Close account
        </Button>
        <Button variant="link">
          View rates
          <ArrowUpRightIcon />
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <PlusIcon />
        </Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
