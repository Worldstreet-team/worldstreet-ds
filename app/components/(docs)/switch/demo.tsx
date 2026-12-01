import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const SETTINGS = [
  { id: "sw-alerts", label: "Price alerts", on: true },
  { id: "sw-biometric", label: "Sign in with Face ID", on: false },
  { id: "sw-round", label: "Round up to savings", on: true },
];

export default function SwitchDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-xs gap-stack-md">
        {SETTINGS.map((setting) => (
          <div key={setting.id} className="flex items-center justify-between gap-stack-md">
            <Label htmlFor={setting.id}>{setting.label}</Label>
            <Switch id={setting.id} defaultChecked={setting.on} />
          </div>
        ))}
        <div className="flex items-center justify-between gap-stack-md">
          <Label htmlFor="sw-compact" className="text-fg-muted">Compact rows</Label>
          <Switch id="sw-compact" size="sm" />
        </div>
      </div>
    </div>
  );
}
