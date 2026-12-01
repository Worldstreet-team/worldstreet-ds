"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { CategoryCard } from "@/components/patterns/category-card-01/category-card";

const MIN = 200;
const MAX = 480;
const IMAGES = "/patterns/category-card-01";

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

export default function CategoryCardDemo() {
  const [width, setWidth] = useState(320);

  return (
    <div className="flex h-full flex-col items-center gap-stack-lg overflow-y-auto p-card">
      <div className="grid w-full max-w-md gap-stack-sm">
        <div className="flex items-center justify-between gap-stack-sm">
          <span className="type-label text-fg">Card width</span>
          <span className="type-label-sm text-fg-muted tabular-nums">{width}px</span>
        </div>
        <Slider
          min={MIN}
          max={MAX}
          step={4}
          value={[width]}
          onValueChange={([next]) => setWidth(next)}
          thumbLabel="Card width"
        />
      </div>

      <div className="flex w-full flex-wrap justify-center gap-stack-md">
        {CARDS.map((card) => (
          <CategoryCard
            key={card.title}
            href="#"
            style={{ width }}
            className="max-w-full"
            {...card}
          />
        ))}
      </div>
    </div>
  );
}
