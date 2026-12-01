import { ArrowUpRightIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-lg p-card">
      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Button>
          <PlusIcon weight="regular" />
          Add money
        </Button>
        <Button variant="inverse">Withdraw</Button>
        <Button variant="secondary">Transfer</Button>
        <Button variant="outline">Statements</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">
          <TrashIcon weight="duotone" />
          Close account
        </Button>
        <Button variant="link">
          View rates
          <ArrowUpRightIcon weight="regular" />
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-stack-sm">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <PlusIcon weight="regular" />
        </Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
