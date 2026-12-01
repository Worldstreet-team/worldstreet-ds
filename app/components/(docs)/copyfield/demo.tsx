import { CopyField } from "@/components/ui/copy-field";
import { Label } from "@/components/ui/label";

export default function CopyFieldDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        <div className="grid gap-stack-xs">
          <Label htmlFor="cf-account">Account number</Label>
          <CopyField id="cf-account" value="0123456789" copyLabel="Copy account number" />
        </div>
        <div className="grid gap-stack-xs">
          <Label htmlFor="cf-ref">Payment reference</Label>
          <CopyField id="cf-ref" value="WS-7F3A-91C2-04BD" copyLabel="Copy payment reference" mono />
        </div>
        <div className="grid gap-stack-xs">
          <Label htmlFor="cf-link">Referral link</Label>
          <CopyField id="cf-link" value="https://worldstreet.app/invite/ada-obi" copyLabel="Copy referral link" />
        </div>
      </div>
    </div>
  );
}
