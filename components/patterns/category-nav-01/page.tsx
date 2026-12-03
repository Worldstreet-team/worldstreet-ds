import { CategoryNav } from "@/components/patterns/category-nav-01/category-nav";
import { CATEGORY_NAV } from "@/components/patterns/category-nav-01/category-nav-01-data";

export default function Page() {
  return (
    <div className="min-h-svh">
      <CategoryNav items={CATEGORY_NAV} label="Categories" />
      <main className="mx-auto max-w-page px-gutter py-section">
        <h1 className="type-heading-1 text-fg">Shop</h1>
      </main>
    </div>
  );
}
