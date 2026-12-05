import { Progress } from "@/components/ui/progress";

const ROWS = [
  { label: "Free delivery", hint: "₦4,500 to go", value: 70, tone: "brand" as const },
  { label: "Savings goal", hint: "Reached", value: 100, tone: "success" as const },
  { label: "Profile", hint: "2 of 5 steps", value: 40, tone: "neutral" as const },
];

export default function ProgressDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        {ROWS.map((row) => (
          <div key={row.label} className="grid gap-2">
            <div className="flex items-center justify-between gap-stack-sm">
              <span className="type-label text-fg">{row.label}</span>
              <span className="type-body-sm text-fg-muted">{row.hint}</span>
            </div>
            <Progress value={row.value} tone={row.tone} aria-label={row.label} />
          </div>
        ))}
      </div>
    </div>
  );
}
