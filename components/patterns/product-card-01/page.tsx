import { ProductCard } from "@/components/patterns/product-card-01/product-card";

const IMAGE = {
  src: "https://worldstreet-ds.vercel.app/patterns/product-card-01/headphones.webp",
  alt: "Black over-ear headphones",
};

export default function Page() {
  return (
    <main className="mx-auto grid max-w-6xl gap-stack-xl p-card">
      <section className="grid grid-cols-1 gap-x-stack-grid gap-y-stack-lg sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <ProductCard
            key={i}
            title="Wireless Over-Ear Bluetooth Headphones, Bluetooth 5.3 Stereo Headset, Long Battery Life"
            href="#"
            image={IMAGE}
            price={399.99}
            originalPrice={799.99}
            rating={4.6}
            reviewCount={623}
            distance="448km away"
            options={["Black", "Standard"]}
            optionsHint="Default"
          />
        ))}
      </section>

      <section className="grid gap-stack-md">
        <ProductCard
          layout="wide-row"
          title="Wireless Over-Ear Bluetooth Headphones, Bluetooth 5.3 Stereo Headset, Long Battery Life"
          href="#"
          image={IMAGE}
          price={399.99}
          originalPrice={799.99}
          rating={4.6}
          reviewCount={623}
          distance="448km away"
          options={["Black", "Standard"]}
          optionsHint="Default"
        />
      </section>
    </main>
  );
}
