import { Chip } from "@/components/ui/chip";
import { ScrollArea } from "@/components/ui/scroll-area";

const STATES = ["Lagos", "Abuja", "Kano", "Rivers", "Oyo", "Enugu", "Kaduna", "Delta", "Ogun", "Anambra", "Edo", "Plateau", "Kwara", "Osun", "Ondo", "Benue"];

export default function ScrollAreaDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        <ScrollArea className="h-64 rounded-card bg-surface-default">
          <ul className="p-card-sm">
            {STATES.map((state) => (
              <li key={state} className="flex h-control-md items-center type-body-sm text-fg">
                {state}
              </li>
            ))}
          </ul>
        </ScrollArea>

        <ScrollArea orientation="horizontal">
          <div className="flex w-max gap-stack-xs pt-1 pb-3">
            {STATES.map((state) => (
              <Chip key={state}>{state}</Chip>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
