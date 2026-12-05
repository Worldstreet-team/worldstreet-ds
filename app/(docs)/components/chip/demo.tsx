"use client";

import { useState } from "react";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";

const FILTERS = ["Paid", "Pending", "Failed", "Refunded"];
const CITIES = ["Lagos", "Abuja", "Accra", "Nairobi"];

export default function ChipDemo() {
  const [filters, setFilters] = useState<string[]>(["Paid"]);
  const [cities, setCities] = useState(CITIES);

  const toggle = (filter: string) =>
    setFilters((current) =>
      current.includes(filter)
        ? current.filter((item) => item !== filter)
        : [...current, filter],
    );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <div className="flex flex-col items-center gap-stack-sm">
        <p className="type-label-sm text-fg-muted">Filter by status</p>
        <div className="flex flex-wrap justify-center gap-stack-sm">
          {FILTERS.map((filter) => (
            <Chip
              key={filter}
              selected={filters.includes(filter)}
              onClick={() => toggle(filter)}
            >
              {filter}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-stack-sm">
        <p className="type-label-sm text-fg-muted">Delivery cities</p>
        <div className="flex min-h-control-sm flex-wrap justify-center gap-stack-sm">
          {cities.map((city) => (
            <Chip
              key={city}
              removeLabel={`Remove ${city}`}
              onRemove={() =>
                setCities((current) => current.filter((item) => item !== city))
              }
            >
              {city}
            </Chip>
          ))}
          {cities.length < CITIES.length && (
            <Button size="sm" variant="ghost" onClick={() => setCities(CITIES)}>
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
