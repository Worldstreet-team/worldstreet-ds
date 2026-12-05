import { ProductGallery } from "@/components/patterns/product-gallery-01/product-gallery";
import { BACKPACK_PHOTOS } from "@/components/patterns/product-gallery-01/product-gallery-01-data";
import { localizeAssets } from "@/lib/demo-assets";

export default function ProductGalleryDemo() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-card pt-section pb-card">
        <ProductGallery images={localizeAssets(BACKPACK_PHOTOS)} />
      </div>
    </div>
  );
}
