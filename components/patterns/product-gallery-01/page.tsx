import { ProductGallery } from "@/components/patterns/product-gallery-01/product-gallery";
import { BACKPACK_PHOTOS } from "@/components/patterns/product-gallery-01/product-gallery-01-data";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-card">
      <ProductGallery images={BACKPACK_PHOTOS} />
    </main>
  );
}
