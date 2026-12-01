import { Label } from "@/components/ui/label";
import { NumberField } from "@/components/ui/number-field";

export default function NumberFieldDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid gap-stack-lg">
        {(["sm", "default", "lg"] as const).map((size) => (
          <div key={size} className="flex items-center justify-between gap-stack-lg">
            <Label htmlFor={`nf-${size}`} className="type-label">
              {{ sm: "Small", default: "Default", lg: "Large" }[size]}
            </Label>
            <NumberField id={`nf-${size}`} size={size} min={1} max={10} defaultValue={2} />
          </div>
        ))}
      </div>
    </div>
  );
}
