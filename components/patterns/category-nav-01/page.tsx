import { CategoryNav } from "@/components/patterns/category-nav-01/category-nav";
import {
  CATEGORY_ACCOUNT_LINKS,
  CATEGORY_LINKS,
  CATEGORY_MENUS,
  CATEGORY_NAV,
} from "@/components/patterns/category-nav-01/category-nav-01-data";

export default function Page() {
  return (
    <div className="min-h-svh">
      <CategoryNav
        items={CATEGORY_NAV}
        menus={CATEGORY_MENUS}
        links={CATEGORY_LINKS}
        allHref="#"
        accountLinks={CATEGORY_ACCOUNT_LINKS}
        data-tone="band"
      />
      <main className="mx-auto max-w-page px-gutter py-section">
        <h1 className="type-section text-fg">Shop</h1>
      </main>
    </div>
  );
}
