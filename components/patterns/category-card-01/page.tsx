import { CategoryCard } from "@/components/patterns/category-card-01/category-card";

const IMAGES = "https://worldstreet-ds.vercel.app/patterns/category-card-01";

const CARDS = [
  {
    eyebrow: "New arrival",
    title: "Washed denim overshirt",
    description: "Soft wash. Wear it open or buttoned.",
    image: { src: `${IMAGES}/denim-shirt.webp`, alt: "Man in a denim overshirt and striped tee" },
    action: "Shop denim",
  },
  {
    eyebrow: "Trending",
    title: "Leather biker jacket",
    description: "Real leather. Broken in from day one.",
    image: { src: `${IMAGES}/leather-jacket.webp`, alt: "Man in a black leather jacket and round sunglasses" },
    price: 256,
    action: "Buy now",
  },
  {
    eyebrow: "Essentials",
    title: "Classic baseball cap",
    description: "Small detail. Big difference.",
    image: { src: `${IMAGES}/cap.webp`, alt: "Man in a red cap worn backwards and a denim jacket" },
    price: 28,
    action: "Buy now",
  },
  {
    eyebrow: "Limited edition",
    title: "Oversized mesh jersey",
    description: "Light, loose and made for the heat.",
    image: { src: `${IMAGES}/jersey.webp`, alt: "Woman in an oversized white mesh jersey" },
    price: 64,
    action: "Buy now",
  },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-card">
      <section className="grid grid-cols-1 gap-stack-grid sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <CategoryCard key={card.title} href="#" {...card} />
        ))}
      </section>
    </main>
  );
}
