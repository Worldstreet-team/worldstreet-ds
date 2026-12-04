"use client";

import { CategoryNav, type CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";
import {
  CATEGORY_ACCOUNT_LINKS,
  CATEGORY_LINKS,
  CATEGORY_MENUS,
  CATEGORY_NAV,
} from "@/components/patterns/category-nav-01/category-nav-01-data";

// the sample data points at the deployed photos; the docs serve the same files locally
const ITEMS: CategoryNavItem[] = CATEGORY_NAV.map((item) =>
  item.image
    ? { ...item, image: { ...item.image, src: item.image.src.replace("https://worldstreet-ds.vercel.app", "") } }
    : item,
);

export default function CategoryNavDemo() {
  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <CategoryNav
        items={ITEMS}
        menus={CATEGORY_MENUS}
        links={CATEGORY_LINKS}
        allHref="#"
        accountLinks={CATEGORY_ACCOUNT_LINKS}
        data-tone="band"
      />
      <div className="mx-auto flex w-full max-w-page flex-1 flex-col gap-stack-md px-gutter py-section">
        <p className="type-label text-brand-text">Category navigation</p>
        <p className="max-w-md type-body text-fg-muted">
          Open Categories, then rest on a category and one of its groups to follow it across, or
          search for what you want. On a narrow screen the same categories open in a side panel.
        </p>
      </div>
    </div>
  );
}
