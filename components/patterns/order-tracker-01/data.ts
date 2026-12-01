import type { OrderItem, OrderStep } from "@/components/patterns/order-tracker-01/order-tracker";

export const ORDER_STEPS: OrderStep[] = [
  { title: "Paid", description: "Your payment is held by WorldStore, not the seller.", date: "2026-11-27T09:14:00Z" },
  { title: "Seller confirmed", description: "Kanmi Leather Works accepted the order.", date: "2026-11-27T11:02:00Z" },
  { title: "Shipped", description: "With GIG Logistics, tracking GIG-2207-4419.", date: "2026-11-28T08:40:00Z" },
  { title: "Delivered", description: "Left with the gatehouse at your address.", date: "2026-11-30T15:25:00Z" },
  { title: "Confirmed", description: "You confirm, and the seller is paid." },
];

export const ORDER_ITEM: OrderItem = {
  title: "Waxed Canvas Rucksack with Leather Straps",
  image: {
    src: "https://worldstreet-ds.vercel.app/patterns/product-gallery-01/backpack-front.webp",
    alt: "Waxed canvas backpack",
  },
  quantity: 1,
  price: 38500,
  variant: "Olive, 25 L",
};
