const IMAGES = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";

export type Listing = {
  id: string;
  title: string;
  image: { src: string; alt: string };
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  condition: "New" | "Like new" | "Used" | "For parts";
  sellerRating: number;
  distanceKm: number;
  protected: boolean;
  listedAt: string;
};

const listing = (id: string, title: string, alt: string, rest: Omit<Listing, "id" | "title" | "image">): Listing => ({
  id,
  title,
  image: { src: `${IMAGES}/${id}.webp`, alt },
  ...rest,
});

export const LISTINGS: Listing[] = [
  listing("headphones", "Wireless Over-Ear Headphones, Noise Cancelling", "Black over-ear headphones", { price: 189000, originalPrice: 249000, rating: 4.6, reviewCount: 623, condition: "New", sellerRating: 4.8, distanceKm: 12, protected: true, listedAt: "2026-11-29" }),
  listing("speaker", "Portable Bluetooth Speaker, Water Resistant", "Small black Bluetooth speaker", { price: 24900, originalPrice: 32000, rating: 4.3, reviewCount: 214, condition: "New", sellerRating: 4.4, distanceKm: 18, protected: true, listedAt: "2026-11-27" }),
  listing("camera", "35mm Film Camera Body, Serviced", "Silver and black 35mm film camera body", { price: 145000, rating: 4.9, reviewCount: 41, condition: "Used", sellerRating: 4.9, distanceKm: 11, protected: true, listedAt: "2026-11-30" }),
  listing("phone", "Smartphone 128 GB, Dual SIM", "Blue smartphone on a wooden table", { price: 312000, originalPrice: 349000, rating: 4.4, reviewCount: 1208, condition: "Like new", sellerRating: 4.2, distanceKm: 6, protected: true, listedAt: "2026-11-25" }),
  listing("tablet", "10-inch Tablet 64 GB, Wi-Fi", "Dark grey tablet on a white sheet", { price: 98000, rating: 4.0, reviewCount: 76, condition: "Used", sellerRating: 3.6, distanceKm: 15, protected: false, listedAt: "2026-11-21" }),
  listing("sports-watch", "GPS Sports Watch, 14-Day Battery", "Black GPS sports watch", { price: 168000, originalPrice: 199000, rating: 4.6, reviewCount: 158, condition: "New", sellerRating: 4.7, distanceKm: 21, protected: true, listedAt: "2026-11-28" }),
  listing("wristwatch", "Chronograph Wristwatch, Leather Strap", "Black chronograph wristwatch", { price: 56000, originalPrice: 70000, rating: 4.4, reviewCount: 129, condition: "Like new", sellerRating: 4.5, distanceKm: 5, protected: true, listedAt: "2026-11-26" }),
  listing("sunglasses", "Round Metal Sunglasses, Polarised", "Round black sunglasses", { price: 9800, rating: 4.1, reviewCount: 66, condition: "New", sellerRating: 3.9, distanceKm: 2, protected: false, listedAt: "2026-11-30" }),
  listing("handbag", "Quilted Leather Top-Handle Handbag", "Black quilted leather handbag", { price: 38500, originalPrice: 55000, rating: 4.5, reviewCount: 97, condition: "For parts", sellerRating: 3.2, distanceKm: 9, protected: false, listedAt: "2026-11-18" }),
];

export const LISTING_SORTS = [
  { value: "relevance", label: "Best match" },
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price, low to high" },
  { value: "price-high", label: "Price, high to low" },
  { value: "nearest", label: "Nearest first" },
];

export const LISTING_OPTIONS = {
  priceRange: [0, 350000] as [number, number],
  priceStep: 5000,
  conditions: ["New", "Like new", "Used", "For parts"],
};

type ListingFilters = {
  price: [number, number];
  conditions: string[];
  minRating: number | null;
  distance: number | null;
  protectedOnly: boolean;
};

export function findListings(listings: Listing[], filters: ListingFilters, sort: string) {
  const [low, high] = filters.price;
  // the top of the price slider means "and above", so it does not cap the price
  const capped = high < LISTING_OPTIONS.priceRange[1];

  return listings
    .filter(
      (item) =>
        item.price >= low &&
        (!capped || item.price <= high) &&
        (filters.conditions.length === 0 || filters.conditions.includes(item.condition)) &&
        (filters.minRating === null || item.sellerRating >= filters.minRating) &&
        (filters.distance === null || item.distanceKm <= filters.distance) &&
        (!filters.protectedOnly || item.protected),
    )
    .sort((a, b) => {
      if (sort === "newest") return b.listedAt.localeCompare(a.listedAt);
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "nearest") return a.distanceKm - b.distanceKm;
      return 0;
    });
}
