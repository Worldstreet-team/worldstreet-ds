"use client";

import * as React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HOUSE_THEME, PLATFORM_THEMES, PLATFORM_THEME_KEY } from "@/lib/platform-theme";
import { cn } from "@/lib/utils";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-platform"] });
  return () => observer.disconnect();
}

const current = () => document.documentElement.getAttribute("data-platform") ?? HOUSE_THEME;

function choose(id: string) {
  const platform = id === HOUSE_THEME ? null : id;
  if (platform) document.documentElement.setAttribute("data-platform", platform);
  else document.documentElement.removeAttribute("data-platform");
  try {
    if (platform) localStorage.setItem(PLATFORM_THEME_KEY, platform);
    else localStorage.removeItem(PLATFORM_THEME_KEY);
  } catch {}
}

export default function PlatformThemeSelect() {
  const value = React.useSyncExternalStore(subscribe, current, () => HOUSE_THEME);

  return (
    <Select value={value} onValueChange={choose}>
      <SelectTrigger size="sm" aria-label="Preview brand color" className="shrink-0">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {PLATFORM_THEMES.map(({ id, label }) => (
          <SelectItem key={id} value={id}>
            <span className="flex items-center gap-icon-gap">
              {/* each dot scopes its own platform, so the house one needs the raw gold */}
              <span
                aria-hidden
                data-platform={id === HOUSE_THEME ? undefined : id}
                className={cn("size-3 shrink-0 rounded-full", id === HOUSE_THEME ? "bg-gold-500" : "bg-brand-solid")}
              />
              <span className="in-data-[slot=select-trigger]:sr-only sm:in-data-[slot=select-trigger]:not-sr-only">{label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
