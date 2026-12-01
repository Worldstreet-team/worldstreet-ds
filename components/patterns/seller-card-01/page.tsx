import { SellerCard } from "@/components/patterns/seller-card-01/seller-card";

export default function Page() {
  return (
    <main className="mx-auto max-w-sm p-card">
      <SellerCard
        name="Kanmi Leather Works"
        href="#"
        verified
        location="Yaba, Lagos"
        memberSince="2021"
        stats={[
          { label: "Rating", value: "4.8" },
          { label: "Positive", value: "98%" },
          { label: "Reply time", value: "1 hr" },
        ]}
      />
    </main>
  );
}
