import type { ProductOption } from "@/components/patterns/product-card-01/product-card";
import { CATEGORY_NAV } from "@/components/patterns/category-nav-01/category-nav-01-data";
import type { CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";

// swap these for your own photos; the demo set is served from worldstreet-ds.vercel.app/templates/ecommerce-01
export const IMAGE_BASE = "/templates/ecommerce-01";

export const STORE = {
  name: "WorldStore",
  tagline:
    "Buy and sell near you. Pay through WorldStore and your money is held until you get what you ordered.",
  currency: "NGN",
  locale: "en-NG",
  location: "Lagos",
};

// the strip above the brand bar: the strong part, then the rest of the sentence
export const STORE_BENEFITS: [strong: string, rest: string][] = [
  ["Free", "delivery over ₦150,000"],
  ["Same-day", "delivery in Lagos"],
  ["Money held", "until your order arrives"],
];

export type Department =
  | "Phones & tablets"
  | "Electronics"
  | "Fashion"
  | "Beauty"
  | "Sports";

// one value is no choice; two or more make the shopper pick before it goes in the cart
const option = (name: string, ...values: string[]): ProductOption => ({
  name,
  values: values.map((value) => ({ value })),
});

export type Product = {
  id: string;
  title: string;
  image: string;
  alt: string;
  department: Department;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  distance: string;
  options: ProductOption[];
};

export const PRODUCTS: Product[] = [
  {
    id: "headphones",
    title: "Wireless Over-Ear Headphones, Active Noise Cancelling, 30-Hour Battery",
    image: `${IMAGE_BASE}/headphones.webp`,
    alt: "Black over-ear headphones",
    department: "Electronics",
    price: 189000,
    originalPrice: 249000,
    rating: 4.6,
    reviewCount: 623,
    distance: "12 km away",
    options: [option("Colour", "Black", "Silver")],
  },
  {
    id: "phone",
    title: "Smartphone 128 GB, 6.1-inch Display, Dual SIM, Ocean Blue",
    image: `${IMAGE_BASE}/phone.webp`,
    alt: "Blue smartphone lying on a wooden table",
    department: "Phones & tablets",
    price: 312000,
    originalPrice: 349000,
    rating: 4.4,
    reviewCount: 1208,
    distance: "6 km away",
    options: [option("Colour", "Blue", "Black"), option("Storage", "128 GB")],
  },
  {
    id: "sneakers",
    title: "Lightweight Running Sneakers, Knit Upper, Cushioned Sole",
    image: `${IMAGE_BASE}/sneakers.webp`,
    alt: "White knit running sneakers on a dark rock",
    department: "Fashion",
    price: 47000,
    originalPrice: 62000,
    rating: 4.7,
    reviewCount: 389,
    distance: "3 km away",
    options: [option("Colour", "White"), option("Size", "EU 41", "EU 42", "EU 43", "EU 44")],
  },
  {
    id: "speaker",
    title: "Portable Bluetooth Speaker, Water Resistant, 12-Hour Playtime",
    image: `${IMAGE_BASE}/speaker.webp`,
    alt: "Small black Bluetooth speaker on a white desk",
    department: "Electronics",
    price: 24900,
    originalPrice: 32000,
    rating: 4.3,
    reviewCount: 214,
    distance: "18 km away",
    options: [option("Colour", "Black")],
  },
  {
    id: "handbag",
    title: "Quilted Leather Top-Handle Handbag with Shoulder Strap",
    image: `${IMAGE_BASE}/handbag.webp`,
    alt: "Black quilted leather handbag",
    department: "Fashion",
    price: 38500,
    originalPrice: 55000,
    rating: 4.5,
    reviewCount: 97,
    distance: "9 km away",
    options: [option("Colour", "Black"), option("Size", "Small", "Medium")],
  },
  {
    id: "lipstick",
    title: "Satin Lipstick Set, Four Nude and Red Shades",
    image: `${IMAGE_BASE}/lipstick.webp`,
    alt: "Four lipsticks in nude and red shades",
    department: "Beauty",
    price: 12800,
    rating: 4.8,
    reviewCount: 532,
    distance: "4 km away",
    options: [option("Pack", "Set of 4")],
  },
  {
    id: "sports-watch",
    title: "GPS Sports Watch, Heart Rate, Altimeter, 14-Day Battery",
    image: `${IMAGE_BASE}/sports-watch.webp`,
    alt: "Black GPS sports watch showing a run summary",
    department: "Sports",
    price: 168000,
    originalPrice: 199000,
    rating: 4.6,
    reviewCount: 158,
    distance: "21 km away",
    options: [option("Colour", "Graphite")],
  },
  {
    id: "tablet",
    title: "10-inch Tablet 64 GB, Wi-Fi, Stylus Support",
    image: `${IMAGE_BASE}/tablet.webp`,
    alt: "Dark grey tablet on a white sheet",
    department: "Phones & tablets",
    price: 214000,
    rating: 4.2,
    reviewCount: 76,
    distance: "15 km away",
    options: [option("Colour", "Space grey", "Silver"), option("Storage", "64 GB")],
  },
  {
    id: "perfume",
    title: "Floral Eau de Parfum 50 ml, Rose and Peony",
    image: `${IMAGE_BASE}/perfume.webp`,
    alt: "Pink glass perfume bottle with a ribbon",
    department: "Beauty",
    price: 29500,
    originalPrice: 36000,
    rating: 4.7,
    reviewCount: 311,
    distance: "7 km away",
    options: [option("Size", "50 ml")],
  },
  {
    id: "camera",
    title: "35mm Film Camera Body, Fully Serviced, Light Meter Tested",
    image: `${IMAGE_BASE}/camera.webp`,
    alt: "Silver and black 35mm film camera body",
    department: "Electronics",
    price: 145000,
    rating: 4.9,
    reviewCount: 41,
    distance: "11 km away",
    options: [option("Kit", "Body only")],
  },
  {
    id: "wristwatch",
    title: "Chronograph Wristwatch, Stainless Steel, Leather Strap",
    image: `${IMAGE_BASE}/wristwatch.webp`,
    alt: "Black chronograph wristwatch",
    department: "Fashion",
    price: 56000,
    originalPrice: 70000,
    rating: 4.4,
    reviewCount: 129,
    distance: "5 km away",
    options: [option("Colour", "Black")],
  },
  {
    id: "sunglasses",
    title: "Round Metal Sunglasses, Polarised Lenses",
    image: `${IMAGE_BASE}/sunglasses.webp`,
    alt: "Round black sunglasses on a white surface",
    department: "Fashion",
    price: 9800,
    rating: 4.1,
    reviewCount: 66,
    distance: "2 km away",
    options: [option("Colour", "Black")],
  },
];

export const DEPARTMENTS: Department[] = [
  "Phones & tablets",
  "Electronics",
  "Fashion",
  "Beauty",
  "Sports",
];

export type Slide = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  image: string;
  alt: string;
};

export const SLIDES: Slide[] = [
  {
    eyebrow: "Phones and electronics",
    title: "Check it before the seller is paid",
    body: "Phones and electronics paid for through WorldStore get 72 hours to check before the seller is paid.",
    cta: "Shop phones",
    image: `${IMAGE_BASE}/headphones.webp`,
    alt: "Black over-ear headphones",
  },
  {
    eyebrow: "Fashion",
    title: "New season from sellers near you",
    body: "Collect from a seller within 25 km, or get it delivered the next day anywhere in Lagos.",
    cta: "Shop fashion",
    image: `${IMAGE_BASE}/sneakers.webp`,
    alt: "White knit running sneakers",
  },
  {
    eyebrow: "Beauty",
    title: "Sealed, genuine and checked",
    body: "Beauty sellers on WorldStore ship sealed stock. If the seal is broken, you get your money back.",
    cta: "Shop beauty",
    image: `${IMAGE_BASE}/perfume.webp`,
    alt: "Pink glass perfume bottle",
  },
];

export type Category = {
  name: string;
  count: number;
  description: string;
  from: number;
  image: string;
  alt: string;
};

const photo = (name: string) => `${IMAGE_BASE}/category-${name}.webp`;

export const CATEGORIES: Category[] = [
  { name: "Phones & Tablets", count: 2418, description: "New, open box and fully tested.", from: 38000, image: photo("phones"), alt: "Hand holding up a smartphone against a sunset sky" },
  { name: "Electronics", count: 3902, description: "Sound, screens and smart home.", from: 6500, image: photo("electronics"), alt: "White earphones on a mint and pink background" },
  { name: "Fashion", count: 6175, description: "New season from sellers near you.", from: 4500, image: photo("fashion"), alt: "Man in a denim overshirt and striped tee" },
  { name: "Beauty & Personal Care", count: 1840, description: "Sealed, genuine and checked.", from: 2500, image: photo("beauty"), alt: "Woman applying a drop of face serum" },
  { name: "Home & Furniture", count: 2266, description: "Furnish a room for less.", from: 12000, image: photo("home"), alt: "Bright living room with a sofa, rug and coffee table" },
  { name: "Vehicles", count: 512, description: "Cars and bikes, inspected before sale.", from: 450000, image: photo("vehicles"), alt: "Classic black motorcycle parked on a road" },
  { name: "Property", count: 308, description: "Homes to rent and buy in Lagos.", from: 850000, image: photo("property"), alt: "Grey front door framed by potted plants" },
  { name: "Baby & Kids", count: 964, description: "Clothes, toys and the essentials.", from: 3000, image: photo("baby"), alt: "Mother holding a baby beside a smiling girl" },
  { name: "Food & Agriculture", count: 731, description: "Fresh from farms and markets.", from: 1500, image: photo("food"), alt: "Heap of onions at a market stall" },
  { name: "Health & Fitness", count: 457, description: "Gear for every kind of workout.", from: 5000, image: photo("fitness"), alt: "Woman stretching her arms overhead in a park" },
  { name: "Sports & Outdoors", count: 623, description: "Bikes, balls and camping kit.", from: 7500, image: photo("sports"), alt: "Bicycle handlebars above a dirt road" },
  { name: "Services", count: 1129, description: "Repairs, cleaning and more.", from: 5000, image: photo("services"), alt: "Old hammers and a screwdriver on a worn workbench" },
];

// the pattern's sample data points at the deployed photos; the template serves its own copies
export const STORE_NAV: CategoryNavItem[] = CATEGORY_NAV.map((item) =>
  item.image
    ? { ...item, image: { ...item.image, src: item.image.src.replace("https://worldstreet-ds.vercel.app", "") } }
    : item,
);

export const FOOTER_LINKS = [
  { heading: "Buy", links: ["All categories", "Deals", "Saved", "How escrow works"] },
  { heading: "Sell", links: ["Start selling", "Create a listing", "Seller hub", "Selling fees"] },
  { heading: "Help & safety", links: ["Help centre", "Buyer protection", "Safety tips"] },
  { heading: "About", links: ["About WorldStore", "Top rated sellers", "Prohibited items"] },
];

// the sale ends a few hours after the page opens, so the countdown always has time left
export const FLASH_SALE_HOURS = 5;

export const FLASH_DEAL_IDS = ["headphones", "speaker", "sneakers", "perfume", "wristwatch", "handbag", "sports-watch"];

// stock already claimed in the sale, out of the stock set aside for it
export const FLASH_STOCK: Record<string, [number, number]> = {
  headphones: [41, 60],
  speaker: [88, 100],
  sneakers: [27, 40],
  perfume: [46, 50],
  wristwatch: [12, 30],
  handbag: [33, 45],
  "sports-watch": [9, 25],
};

export const FREE_DELIVERY_AT = 150000;
