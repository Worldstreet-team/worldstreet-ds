"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const ALERTS = ["Deposits", "Withdrawals", "Price moves"];

export default function CheckboxDemo() {
  const [picked, setPicked] = useState<string[]>(["Deposits"]);

  const all =
    picked.length === ALERTS.length ? true : picked.length ? "indeterminate" : false;

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid gap-stack-md">
        <Label>
          <Checkbox
            checked={all}
            onCheckedChange={(checked) => setPicked(checked === true ? ALERTS : [])}
          />
          All alerts
        </Label>
        <div className="grid gap-stack-md pl-8">
          {ALERTS.map((alert) => (
            <Label key={alert}>
              <Checkbox
                checked={picked.includes(alert)}
                onCheckedChange={(checked) =>
                  setPicked((current) =>
                    checked === true
                      ? [...current, alert]
                      : current.filter((item) => item !== alert),
                  )
                }
              />
              {alert}
            </Label>
          ))}
        </div>
        <Label>
          <Checkbox disabled defaultChecked />
          Security alerts are always on
        </Label>
      </div>
    </div>
  );
}
