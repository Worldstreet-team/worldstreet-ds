"use client";

import * as React from "react";
import { Sliders as SlidersIcon } from "reicon-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type SearchFilterValues = {
  price: [number, number];
  conditions: string[];
  minRating: number | null;
  distance: number | null;
  protectedOnly: boolean;
};

type SearchFilterOptions = {
  priceRange: [number, number];
  priceStep?: number;
  conditions: string[];
  ratings?: number[];
  distances?: number[];
};

const RATINGS = [4, 3];
const DISTANCES = [5, 10, 25, 50];

function emptyFilters(options: SearchFilterOptions): SearchFilterValues {
  return {
    price: options.priceRange,
    conditions: [],
    minRating: null,
    distance: null,
    protectedOnly: false,
  };
}

function FilterFields({
  values,
  options,
  onChange,
  money,
}: {
  values: SearchFilterValues;
  options: SearchFilterOptions;
  onChange: (values: SearchFilterValues) => void;
  money: Intl.NumberFormat;
}) {
  const id = React.useId();
  const set = (patch: Partial<SearchFilterValues>) => onChange({ ...values, ...patch });
  const [low, high] = options.priceRange;

  return (
    <Accordion type="multiple" defaultValue={["price", "condition", "rating", "distance"]}>
      <AccordionItem value="price">
        <AccordionTrigger>Price</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-stack-md pt-1">
          <p className="type-label text-fg tabular-nums">
            {money.format(values.price[0])} to {money.format(values.price[1])}
            {values.price[1] === high && "+"}
          </p>
          <Slider
            min={low}
            max={high}
            step={options.priceStep ?? 1}
            value={values.price}
            onValueChange={(next) => set({ price: [next[0], next[1]] })}
            thumbLabel={["Lowest price", "Highest price"]}
          />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="condition">
        <AccordionTrigger>Condition</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-stack-sm pt-1">
          {options.conditions.map((condition) => (
            <Label key={condition} className="text-fg">
              <Checkbox
                checked={values.conditions.includes(condition)}
                onCheckedChange={(checked) =>
                  set({
                    conditions: checked
                      ? [...values.conditions, condition]
                      : values.conditions.filter((c) => c !== condition),
                  })
                }
              />
              {condition}
            </Label>
          ))}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="rating">
        <AccordionTrigger>Seller rating</AccordionTrigger>
        <AccordionContent className="pt-1">
          <RadioGroup
            value={values.minRating === null ? "any" : String(values.minRating)}
            onValueChange={(value) => set({ minRating: value === "any" ? null : Number(value) })}
            aria-label="Seller rating"
          >
            {(options.ratings ?? RATINGS).map((rating) => (
              <Label key={rating} className="text-fg">
                <RadioGroupItem value={String(rating)} />
                {rating} stars and up
              </Label>
            ))}
            <Label className="text-fg">
              <RadioGroupItem value="any" />
              Any rating
            </Label>
          </RadioGroup>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="distance">
        <AccordionTrigger>Distance</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-stack-md pt-1">
          <ToggleGroup
            type="single"
            value={values.distance === null ? "any" : String(values.distance)}
            onValueChange={(value) =>
              value && set({ distance: value === "any" ? null : Number(value) })
            }
            aria-label="Distance from you"
          >
            <ToggleGroupItem value="any">Any</ToggleGroupItem>
            {(options.distances ?? DISTANCES).map((km) => (
              <ToggleGroupItem key={km} value={String(km)}>
                {km} km
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="flex items-center justify-between gap-stack-md">
            <Label htmlFor={`${id}-protected`} className="text-fg">
              Buyer protection only
            </Label>
            <Switch
              id={`${id}-protected`}
              checked={values.protectedOnly}
              onCheckedChange={(checked) => set({ protectedOnly: checked })}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function SearchFilters({
  query,
  resultCount,
  values,
  options,
  onValuesChange,
  sorts,
  sort,
  onSortChange,
  currency = "USD",
  locale = "en-US",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  query?: string;
  resultCount: number;
  values: SearchFilterValues;
  options: SearchFilterOptions;
  onValuesChange: (values: SearchFilterValues) => void;
  sorts: { value: string; label: string }[];
  sort: string;
  onSortChange: (sort: string) => void;
  currency?: string;
  locale?: string;
  children: React.ReactNode;
}) {
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const money = React.useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }),
    [locale, currency],
  );
  const count = new Intl.NumberFormat(locale);
  const [low, high] = options.priceRange;
  const set = (patch: Partial<SearchFilterValues>) => onValuesChange({ ...values, ...patch });

  const active: { key: string; label: string; clear: () => void }[] = [
    ...(values.price[0] !== low || values.price[1] !== high
      ? [
          {
            key: "price",
            label: `${money.format(values.price[0])} to ${money.format(values.price[1])}`,
            clear: () => set({ price: [low, high] }),
          },
        ]
      : []),
    ...values.conditions.map((condition) => ({
      key: `condition-${condition}`,
      label: condition,
      clear: () => set({ conditions: values.conditions.filter((c) => c !== condition) }),
    })),
    ...(values.minRating !== null
      ? [{ key: "rating", label: `${values.minRating} stars and up`, clear: () => set({ minRating: null }) }]
      : []),
    ...(values.distance !== null
      ? [{ key: "distance", label: `Within ${values.distance} km`, clear: () => set({ distance: null }) }]
      : []),
    ...(values.protectedOnly
      ? [{ key: "protected", label: "Buyer protection", clear: () => set({ protectedOnly: false }) }]
      : []),
  ];

  const fields = (
    <FilterFields values={values} options={options} onChange={onValuesChange} money={money} />
  );

  return (
    <div
      data-slot="search-filters"
      className={cn("flex gap-stack-xl", className)}
      {...props}
    >
      <aside aria-label="Filters" className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-stack-lg flex flex-col gap-stack-sm">
          <h2 className="type-heading-4 text-fg">Filters</h2>
          {fields}
        </div>
      </aside>

      <div className="@container flex min-w-0 flex-1 flex-col gap-stack-lg">
        <div className="flex flex-col gap-stack-md">
          <div className="flex flex-wrap items-center justify-between gap-stack-sm">
            <p aria-live="polite" className="type-body text-fg-muted">
              <span className="type-label text-fg tabular-nums">{count.format(resultCount)}</span>{" "}
              {resultCount === 1 ? "result" : "results"}
              {query && (
                <>
                  {" "}
                  for <span className="text-fg">“{query}”</span>
                </>
              )}
            </p>
            <div className="flex items-center gap-stack-sm">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersIcon />
                    Filters
                    {active.length > 0 && (
                      <Badge className="h-5 min-w-5 justify-center px-1 tabular-nums">{active.length}</Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription className="sr-only">Narrow the results.</SheetDescription>
                  </SheetHeader>
                  <ScrollArea className="flex-1">
                    <div className="px-card-sm">{fields}</div>
                  </ScrollArea>
                  <SheetFooter className="flex-row">
                    <Button
                      variant="outline"
                      onClick={() => onValuesChange(emptyFilters(options))}
                      disabled={active.length === 0}
                      className="flex-1"
                    >
                      Clear all
                    </Button>
                    <Button onClick={() => setSheetOpen(false)} className="flex-1">
                      Show {count.format(resultCount)}
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={onSortChange}>
                <SelectTrigger size="sm" aria-label="Sort results">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  {sorts.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {active.length > 0 && (
            <ul aria-label="Active filters" className="flex flex-wrap items-center gap-stack-xs">
              {active.map((filter) => (
                <li key={filter.key}>
                  <Chip onRemove={filter.clear} removeLabel={`Remove filter: ${filter.label}`}>
                    {filter.label}
                  </Chip>
                </li>
              ))}
              <li>
                <Button variant="link" size="sm" onClick={() => onValuesChange(emptyFilters(options))}>
                  Clear all
                </Button>
              </li>
            </ul>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}

export { SearchFilters, emptyFilters, type SearchFilterValues, type SearchFilterOptions };
