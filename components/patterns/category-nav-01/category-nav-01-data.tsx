import {
  BabyIcon,
  BarbellIcon,
  BasketIcon,
  CookingPotIcon,
  DesktopTowerIcon,
  DeviceMobileIcon,
  GameControllerIcon,
  HouseLineIcon,
  SealCheckIcon,
  SparkleIcon,
  TShirtIcon,
  TelevisionIcon,
} from "@phosphor-icons/react/ssr";
import type { CategoryNavItem } from "@/components/patterns/category-nav-01/category-nav";

const IMAGES = "https://worldstreet-ds.vercel.app/patterns/category-nav-01";

const links = (...labels: string[]) => labels.map((label) => ({ label, href: "#" }));

export const CATEGORY_NAV: CategoryNavItem[] = [
  {
    label: "Official stores",
    href: "#",
    icon: <SealCheckIcon weight="duotone" />,
  },
  {
    label: "Appliances",
    href: "#",
    icon: <CookingPotIcon weight="duotone" />,
    groups: [
      { title: "Small appliances", links: links("Blenders", "Kettles", "Microwaves", "Air fryers", "Irons") },
      { title: "Large appliances", links: links("Fridges", "Freezers", "Washing machines", "Cookers") },
      { title: "Cooling", links: links("Air conditioners", "Standing fans", "Ceiling fans") },
      { title: "Power", links: links("Generators", "Inverters", "Solar kits", "Stabilisers") },
    ],
  },
  {
    label: "Phones & Tablets",
    href: "#",
    icon: <DeviceMobileIcon weight="duotone" />,
    groups: [
      { title: "Phones", links: links("Smartphones", "Basic phones", "Refurbished phones", "Rugged phones") },
      { title: "Tablets", links: links("iPads", "Android tablets", "Kids' tablets", "E-readers") },
      { title: "Accessories", links: links("Chargers", "Power banks", "Cases", "Screen protectors", "Earbuds") },
      { title: "Top brands", links: links("Samsung", "Apple", "Tecno", "Infinix", "Xiaomi") },
    ],
    featured: {
      eyebrow: "Checked for 72 hours",
      title: "Phones you can test first",
      image: { src: `${IMAGES}/phones.webp`, alt: "Hand holding up a smartphone against a sunset sky" },
      href: "#",
    },
  },
  {
    label: "Health & Beauty",
    href: "#",
    icon: <SparkleIcon weight="duotone" />,
    groups: [
      { title: "Skin care", links: links("Cleansers", "Moisturisers", "Serums", "Sunscreen") },
      { title: "Make-up", links: links("Lipstick", "Foundation", "Eyes", "Brushes") },
      { title: "Hair care", links: links("Shampoo", "Wigs", "Extensions", "Styling tools") },
      { title: "Fragrance", links: links("For her", "For him", "Body mists", "Gift sets") },
    ],
    featured: {
      eyebrow: "Sealed and genuine",
      title: "Skin care that works",
      image: { src: `${IMAGES}/beauty.webp`, alt: "Woman applying a drop of face serum" },
      href: "#",
    },
  },
  {
    label: "Home & Office",
    href: "#",
    icon: <HouseLineIcon weight="duotone" />,
    groups: [
      { title: "Furniture", links: links("Sofas", "Beds", "Dining sets", "Office chairs", "Desks") },
      { title: "Kitchen", links: links("Cookware", "Dinnerware", "Storage", "Utensils") },
      { title: "Decor", links: links("Lighting", "Rugs", "Curtains", "Wall art") },
      { title: "Office", links: links("Stationery", "Printers", "Shredders", "Filing") },
    ],
    featured: {
      eyebrow: "New in",
      title: "Make the living room yours",
      image: { src: `${IMAGES}/home.webp`, alt: "Bright living room with a sofa, rug and coffee table" },
      href: "#",
    },
  },
  {
    label: "Electronics",
    href: "#",
    icon: <TelevisionIcon weight="duotone" />,
    groups: [
      { title: "TV and video", links: links("Smart TVs", "Projectors", "Streaming boxes", "TV mounts") },
      { title: "Audio", links: links("Headphones", "Speakers", "Soundbars", "Home theatre") },
      { title: "Cameras", links: links("Digital cameras", "Action cameras", "Lenses", "Security cameras") },
    ],
    featured: {
      eyebrow: "Trending",
      title: "Sound that goes with you",
      image: { src: `${IMAGES}/electronics.webp`, alt: "White earphones on a mint and pink background" },
      href: "#",
    },
  },
  {
    label: "Fashion",
    href: "#",
    icon: <TShirtIcon weight="duotone" />,
    groups: [
      { title: "Men", links: links("Shirts", "T-shirts", "Trousers", "Shoes", "Watches") },
      { title: "Women", links: links("Dresses", "Tops", "Skirts", "Shoes", "Handbags") },
      { title: "Traditional", links: links("Ankara", "Agbada", "Kaftans", "Aso oke") },
      { title: "Accessories", links: links("Sunglasses", "Jewellery", "Belts", "Caps") },
    ],
    featured: {
      eyebrow: "New season",
      title: "Denim for every day",
      image: { src: `${IMAGES}/fashion.webp`, alt: "Man in a denim overshirt and striped tee" },
      href: "#",
    },
  },
  {
    label: "Supermarket",
    href: "#",
    icon: <BasketIcon weight="duotone" />,
    groups: [
      { title: "Food cupboard", links: links("Rice", "Pasta", "Oils", "Spices", "Breakfast") },
      { title: "Drinks", links: links("Water", "Juice", "Soft drinks", "Tea and coffee") },
      { title: "Household", links: links("Laundry", "Cleaning", "Paper goods") },
    ],
    featured: {
      eyebrow: "From local farms",
      title: "Fresh produce, delivered",
      image: { src: `${IMAGES}/food.webp`, alt: "Heap of onions at a market stall" },
      href: "#",
    },
  },
  {
    label: "Baby products",
    href: "#",
    icon: <BabyIcon weight="duotone" />,
    groups: [
      { title: "Feeding", links: links("Bottles", "Formula", "High chairs", "Bibs") },
      { title: "Nappies", links: links("Nappies", "Wipes", "Changing mats") },
      { title: "Gear", links: links("Strollers", "Car seats", "Carriers", "Cots") },
    ],
    featured: {
      eyebrow: "Essentials",
      title: "Everything for the first year",
      image: { src: `${IMAGES}/baby.webp`, alt: "Mother holding a baby beside a smiling girl" },
      href: "#",
    },
  },
  {
    label: "Sporting goods",
    href: "#",
    icon: <BarbellIcon weight="duotone" />,
    groups: [
      { title: "Fitness", links: links("Dumbbells", "Treadmills", "Yoga mats", "Resistance bands") },
      { title: "Team sports", links: links("Football", "Basketball", "Jerseys", "Boots") },
      { title: "Outdoors", links: links("Bicycles", "Camping", "Swimming") },
    ],
    featured: {
      eyebrow: "Get moving",
      title: "Bikes for the weekend",
      image: { src: `${IMAGES}/sports.webp`, alt: "Bicycle handlebars above a dirt road" },
      href: "#",
    },
  },
  {
    label: "Computing",
    href: "#",
    icon: <DesktopTowerIcon weight="duotone" />,
    groups: [
      { title: "Computers", links: links("Laptops", "Desktops", "Monitors", "Refurbished") },
      { title: "Storage", links: links("Flash drives", "External drives", "Memory cards") },
      { title: "Networking", links: links("Routers", "MiFi", "Cables") },
    ],
  },
  {
    label: "Gaming",
    href: "#",
    icon: <GameControllerIcon weight="duotone" />,
    groups: [
      { title: "Consoles", links: links("PlayStation", "Xbox", "Nintendo") },
      { title: "Games", links: links("PlayStation games", "Xbox games", "PC games") },
      { title: "Accessories", links: links("Controllers", "Headsets", "Chairs") },
    ],
  },
];
