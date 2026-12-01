import type { CartItem } from "@/components/patterns/cart-drawer-01/cart-drawer";

const SITE = "https://worldstreet-ds.vercel.app";

export const SAMPLE_CART: CartItem[] = [
  {
    id: "backpack",
    title: "Waxed Canvas Rucksack with Leather Straps",
    image: { src: `${SITE}/patterns/product-gallery-01/backpack-front.webp`, alt: "Waxed canvas backpack" },
    price: 38500,
    quantity: 1,
    variant: "Olive, 25 L",
    seller: "Kanmi Leather Works",
    maxQuantity: 6,
  },
  {
    id: "sneakers",
    title: "Lightweight Running Sneakers, Knit Upper",
    image: { src: `${SITE}/templates/ecommerce-01/sneakers.webp`, alt: "White knit running sneakers" },
    price: 47000,
    quantity: 1,
    variant: "White, EU 43",
    seller: "Stride Lagos",
  },
  {
    id: "sunglasses",
    title: "Round Metal Sunglasses, Polarised Lenses",
    image: { src: `${SITE}/templates/ecommerce-01/sunglasses.webp`, alt: "Round black sunglasses" },
    price: 9800,
    quantity: 2,
    variant: "Black",
    seller: "Shade House",
  },
];

export const FREE_DELIVERY_AT = 150000;
