"use client";

import { useState } from "react";
import { Bell as BellIcon, Home as HomeIcon, Search as SearchIcon, User as UserIcon } from "reicon-react";
import { AppShell } from "@/components/patterns/app-shell-01/app-shell";

const ITEMS = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "search", label: "Search", icon: SearchIcon },
  { id: "alerts", label: "Alerts", icon: BellIcon, badge: 3 },
  { id: "profile", label: "Profile", icon: UserIcon },
];

export default function Page() {
  const [tab, setTab] = useState("home");
  const title = ITEMS.find((item) => item.id === tab)?.label;

  return (
    <AppShell brand="WorldStreet" title={title} items={ITEMS} value={tab} onValueChange={setTab} onBack={tab === "home" ? undefined : () => setTab("home")}>
      <p className="p-card text-center type-body-sm text-fg-muted">The {title} screen.</p>
    </AppShell>
  );
}
