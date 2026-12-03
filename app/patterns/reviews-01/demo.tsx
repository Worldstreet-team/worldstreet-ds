import { Reviews } from "@/components/patterns/reviews-01/reviews";
import { BACKPACK_REVIEWS } from "@/components/patterns/reviews-01/reviews-01-data";

export default function ReviewsDemo() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-card pt-section pb-card">
        <Reviews reviews={BACKPACK_REVIEWS} locale="en-NG" />
      </div>
    </div>
  );
}
