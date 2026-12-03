"use client";

import { CategoryNav, type CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";
import { CATEGORY_NAV } from "@/components/patterns/category-nav-01/category-nav-01-data";

// the sample data points at the deployed photos; the docs serve the same files locally
const ITEMS: CategoryNavItem[] = CATEGORY_NAV.map((item) =>
  item.featured
    ? {
        ...item,
        featured: {
          ...item.featured,
          image: {
            ...item.featured.image,
            src: item.featured.image.src.replace("https://worldstreet-ds.vercel.app", ""),
          },
        },
      }
    : item,
);

export default function CategoryNavDemo() {
  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <CategoryNav items={ITEMS} label="Categories" />
      <div className="mx-auto flex w-full max-w-page flex-1 flex-col gap-stack-md px-gutter py-section">
        <p className="type-label text-brand-text">Category navigation</p>
        <p className="max-w-md type-body text-fg-muted">
          Point at a category in the strip, or tap it, to open its product types. Move away or
          press Escape to close.
        </p>
      </div>
    </div>
  );
}
