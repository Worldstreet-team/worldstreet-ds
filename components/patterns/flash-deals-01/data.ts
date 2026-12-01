import type { FlashDeal } from "@/components/patterns/flash-deals-01/flash-deals";

const IMAGES = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";

const deal = (id: string, title: string, alt: string, price: number, originalPrice: number, claimed: number, stock: number): FlashDeal => ({
  id,
  title,
  href: "#",
  image: { src: `${IMAGES}/${id}.webp`, alt },
  price,
  originalPrice,
  claimed,
  stock,
});

export const FLASH_DEALS: FlashDeal[] = [
  deal("headphones", "Wireless Noise Cancelling Headphones", "Black over-ear headphones", 159000, 249000, 41, 60),
  deal("speaker", "Portable Bluetooth Speaker", "Small black Bluetooth speaker", 18900, 32000, 88, 100),
  deal("sneakers", "Lightweight Running Sneakers", "White knit running sneakers", 35000, 62000, 27, 40),
  deal("perfume", "Floral Eau de Parfum 50 ml", "Pink glass perfume bottle", 21500, 36000, 46, 50),
  deal("wristwatch", "Chronograph Wristwatch", "Black chronograph wristwatch", 42000, 70000, 12, 30),
  deal("handbag", "Quilted Leather Handbag", "Black quilted leather handbag", 29900, 55000, 33, 45),
  deal("sports-watch", "GPS Sports Watch", "Black GPS sports watch", 139000, 199000, 9, 25),
];
