"use client";

import { useState } from "react";
import { SearchInput } from "@/components/ui/search-input";

export default function SearchFieldDemo() {
  const [query, setQuery] = useState("headphones");

  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-sm gap-stack-lg">
        <SearchInput aria-label="Filter posts" placeholder="Filters as you type" value={query} onChange={(e) => setQuery(e.target.value)} />
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchInput size="lg" submitLabel="Search" aria-label="Search the store" placeholder="With a submit button" />
        </form>
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchInput size="lg" iconSubmit submitLabel="Search" aria-label="Search the catalogue" placeholder="With a magnifier button" />
        </form>
      </div>
    </div>
  );
}
