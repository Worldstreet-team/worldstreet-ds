import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const METHODS = [
  { value: "bank", label: "Bank transfer", hint: "Free, arrives in minutes" },
  { value: "card", label: "Debit card", hint: "1.5% fee, instant" },
  { value: "ussd", label: "USSD", hint: "Works without data" },
];

export default function RadioGroupDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <RadioGroup defaultValue="bank" aria-label="Payment method" className="gap-stack-md">
        {METHODS.map((method) => (
          <Label key={method.value} className="items-start">
            <RadioGroupItem value={method.value} />
            <span className="grid">
              {method.label}
              <span className="type-caption text-fg-muted">{method.hint}</span>
            </span>
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
}
