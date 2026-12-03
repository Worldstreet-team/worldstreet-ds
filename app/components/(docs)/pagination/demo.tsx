"use client";

import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const TOTAL = 12;

function pages(current: number) {
  const set = new Set([1, TOTAL, current - 1, current, current + 1]);
  return [...set].filter((page) => page >= 1 && page <= TOTAL).sort((a, b) => a - b);
}

export default function PaginationDemo() {
  const [page, setPage] = useState(4);

  const go = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    setPage(Math.min(Math.max(next, 1), TOTAL));
  };

  const visible = pages(page);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={go(page - 1)}
              aria-disabled={page === 1}
              className="aria-disabled:pointer-events-none aria-disabled:opacity-disabled"
            />
          </PaginationItem>
          {visible.map((number, index) => (
            <PaginationItem key={number} className="flex items-center gap-1">
              {index > 0 && number - visible[index - 1] > 1 && <PaginationEllipsis />}
              <PaginationLink href="#" isActive={number === page} onClick={go(number)}>
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={go(page + 1)}
              aria-disabled={page === TOTAL}
              className="aria-disabled:pointer-events-none aria-disabled:opacity-disabled"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p className="type-caption text-fg-muted tabular-nums">
        Page {page} of {TOTAL}
      </p>
    </div>
  );
}
