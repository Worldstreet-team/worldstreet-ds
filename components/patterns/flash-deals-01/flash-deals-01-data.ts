import type { FlashDeal } from "@/components/patterns/flash-deals-01/flash-deals";

const IMAGES = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";

const option = (name: string, ...values: string[]) => ({ name, values: values.map((value) => ({ value })) });

const deal = (id: string, title: string, alt: string, price: number, originalPrice: number, claimed: number, stock: number, extra: Partial<FlashDeal> = {}): FlashDeal => ({
  id,
  title,
  href: "#",
  image: { src: `${IMAGES}/${id}.webp`, alt },
  price,
  originalPrice,
  claimed,
  stock,
  ...extra,
});

export const FLASH_DEALS: FlashDeal[] = [
  deal("headphones", "Wireless Noise Cancelling Headphones", "Black over-ear headphones", 159000, 249000, 41, 60, { rating: 4.6, reviewCount: 623, distance: "12 km away", options: [option("Colour", "Black", "Silver")] }),
  deal("speaker", "Portable Bluetooth Speaker", "Small black Bluetooth speaker", 18900, 32000, 88, 100, { rating: 4.3, reviewCount: 214, distance: "18 km away" }),
  deal("sneakers", "Lightweight Running Sneakers", "White knit running sneakers", 35000, 62000, 27, 40, { rating: 4.7, reviewCount: 389, distance: "3 km away", options: [option("Size", "EU 41", "EU 42", "EU 43")] }),
  deal("perfume", "Floral Eau de Parfum 50 ml", "Pink glass perfume bottle", 21500, 36000, 46, 50, { rating: 4.7, reviewCount: 311, distance: "7 km away" }),
  deal("wristwatch", "Chronograph Wristwatch", "Black chronograph wristwatch", 42000, 70000, 12, 30, { rating: 4.4, reviewCount: 129, distance: "5 km away" }),
  deal("handbag", "Quilted Leather Handbag", "Black quilted leather handbag", 29900, 55000, 33, 45, { rating: 4.5, reviewCount: 97, distance: "9 km away", options: [option("Size", "Small", "Medium")] }),
  deal("sports-watch", "GPS Sports Watch", "Black GPS sports watch", 139000, 199000, 9, 25, { rating: 4.6, reviewCount: 158, distance: "21 km away" }),
];
