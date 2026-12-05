import { SellerCard } from "@/components/patterns/seller-card-01/seller-card";

export default function SellerCardDemo() {
  return (
    <div className="flex h-full items-center justify-center overflow-y-auto p-card">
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
        className="w-full max-w-sm"
      />
    </div>
  );
}
