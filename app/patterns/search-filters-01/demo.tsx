"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/patterns/product-card-01/product-card";
import {
  SearchFilters,
  emptyFilters,
} from "@/components/patterns/search-filters-01/search-filters";
import {
  LISTINGS,
  LISTING_OPTIONS,
  LISTING_SORTS,
  findListings,
} from "@/components/patterns/search-filters-01/search-filters-01-data";
import { localizeAssets } from "@/lib/demo-assets";

const ITEMS = localizeAssets(LISTINGS);

export default function SearchFiltersDemo() {
  const [filters, setFilters] = useState(() => emptyFilters(LISTING_OPTIONS));
  const [sort, setSort] = useState("relevance");
  const results = findListings(ITEMS, filters, sort);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-7xl px-card pt-section pb-card">
        <SearchFilters
          query="gadgets"
          resultCount={results.length}
          values={filters}
          options={LISTING_OPTIONS}
          onValuesChange={setFilters}
          sorts={LISTING_SORTS}
          sort={sort}
          onSortChange={setSort}
          currency="NGN"
          locale="en-NG"
        >
          {results.length === 0 && (
            <div className="flex flex-col items-start gap-stack-md rounded-card bg-surface-default p-card">
              <div className="flex flex-col gap-1">
                <p className="type-heading-4 text-fg">No matches</p>
                <p className="type-body-sm text-fg-muted">
                  Try a wider price range or fewer filters.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setFilters(emptyFilters(LISTING_OPTIONS))}
              >
                Clear all filters
              </Button>
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-stack-grid gap-y-stack-lg @2xl:grid-cols-3 @4xl:grid-cols-4">
            {results.map((item) => (
              <ProductCard
                key={item.id}
                title={item.title}
                href="#"
                image={item.image}
                price={item.price}
                originalPrice={item.originalPrice}
                rating={item.rating}
                reviewCount={item.reviewCount}
                distance={`${item.distanceKm} km away`}
                condition={item.condition}
                currency="NGN"
                locale="en-NG"
              />
            ))}
          </div>
        </SearchFilters>
      </div>
    </div>
  );
}
