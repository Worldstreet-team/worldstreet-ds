import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function TextFieldDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        <div className="grid gap-stack-xs">
          <Label htmlFor="tf-name">Full name</Label>
          <Input id="tf-name" placeholder="Ada Obi" autoComplete="name" />
        </div>

        <div className="grid gap-stack-xs">
          <Label htmlFor="tf-email">Email</Label>
          <Input
            id="tf-email"
            type="email"
            defaultValue="ada@example"
            aria-invalid
            aria-describedby="tf-email-error"
          />
          <p id="tf-email-error" className="type-caption text-error-text">
            Enter a full email address, like ada@example.com.
          </p>
        </div>

        <div className="grid gap-stack-xs">
          <Label htmlFor="tf-bvn">BVN</Label>
          <Input id="tf-bvn" defaultValue="22•••••••41" disabled />
          <p className="type-caption text-fg-muted">Verified. Contact support to change it.</p>
        </div>
      </div>
    </div>
  );
}
