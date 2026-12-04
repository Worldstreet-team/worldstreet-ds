import { Reviews } from "@/components/patterns/reviews-01/reviews";
import { BACKPACK_REVIEWS } from "@/components/patterns/reviews-01/reviews-01-data";

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl p-card">
      <Reviews reviews={BACKPACK_REVIEWS} locale="en-NG" />
    </main>
  );
}
