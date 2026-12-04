import {
  Box as BoxIcon,
  Gift as GiftIcon,
  Heart as HeartIcon,
  Tag as TagIcon,
  User as UserIcon,
} from "reicon-react";
import type { CategoryNavItem, CategoryNavLink } from "@/components/patterns/category-nav-01/category-nav";

// swap these for your own photos; the demo set is served from worldstreet-ds.vercel.app/templates/ecommerce-01
const IMAGES = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";

const links = (...labels: string[]) => labels.map((label) => ({ label, href: "#" }));

const category = (
  label: string,
  photo: string,
  alt: string,
  groups: [title: string, ...labels: string[]][],
): CategoryNavItem => ({
  label,
  href: "#",
  image: { src: `${IMAGES}/category-${photo}.webp`, alt },
  groups: groups.map(([title, ...labels]) => ({ title, href: "#", links: links(...labels) })),
});

export const CATEGORY_NAV: CategoryNavItem[] = [
  category("Phones & Tablets", "phones", "Hand holding up a smartphone", [
    ["Phones", "Smartphones", "iPhones", "Android phones", "Basic phones", "Refurbished phones", "Rugged phones", "Landline phones"],
    ["Tablets", "iPads", "Android tablets", "Kids' tablets", "E-readers"],
    ["Accessories", "Chargers", "Power banks", "Cases", "Screen protectors", "Earbuds", "Memory cards"],
    ["Top brands", "Samsung", "Apple", "Tecno", "Infinix", "Xiaomi"],
  ]),
  category("Electronics", "electronics", "White earphones on a mint and pink background", [
    ["TV and video", "Smart TVs", "Projectors", "Streaming boxes", "TV mounts"],
    ["Audio", "Headphones", "Speakers", "Soundbars", "Home theatre", "Microphones", "Radios"],
    ["Computers", "Laptops", "Desktops", "Monitors", "Routers", "External drives"],
    ["Gaming", "Consoles", "Games", "Controllers", "Headsets"],
  ]),
  category("Fashion", "fashion", "Man in a denim overshirt and striped tee", [
    ["Men", "Shirts", "T-shirts", "Trousers", "Shoes", "Watches", "Bags", "Underwear"],
    ["Women", "Dresses", "Tops", "Skirts", "Shoes", "Handbags", "Jewellery"],
    ["Traditional", "Ankara", "Agbada", "Kaftans", "Aso oke"],
    ["Accessories", "Sunglasses", "Belts", "Caps"],
  ]),
  category("Health & Beauty", "beauty", "Woman applying a drop of face serum", [
    ["Skin care", "Cleansers", "Moisturisers", "Serums", "Sunscreen"],
    ["Make-up", "Lipstick", "Foundation", "Eyes", "Brushes"],
    ["Hair care", "Shampoo", "Wigs", "Extensions", "Styling tools"],
    ["Fragrance", "For her", "For him", "Body mists", "Gift sets"],
  ]),
  category("Home & Furniture", "home", "Bright living room with a sofa and coffee table", [
    ["Furniture", "Sofas", "Beds", "Dining sets", "Office chairs", "Desks"],
    ["Appliances", "Fridges", "Freezers", "Washing machines", "Cookers", "Blenders", "Air conditioners", "Fans"],
    ["Kitchen", "Cookware", "Dinnerware", "Storage", "Utensils"],
    ["Power", "Generators", "Inverters", "Solar kits", "Stabilisers"],
  ]),
  category("Supermarket", "food", "Heap of onions at a market stall", [
    ["Food cupboard", "Rice", "Pasta", "Oils", "Spices", "Breakfast"],
    ["Drinks", "Water", "Juice", "Soft drinks", "Tea and coffee"],
    ["Household", "Laundry", "Cleaning", "Paper goods"],
  ]),
  category("Baby & Kids", "baby", "Mother holding a baby beside a smiling girl", [
    ["Feeding", "Bottles", "Formula", "High chairs", "Bibs"],
    ["Nappies", "Nappies", "Wipes", "Changing mats"],
    ["Gear", "Strollers", "Car seats", "Carriers", "Cots"],
  ]),
  category("Sports & Outdoors", "sports", "Bicycle handlebars above a dirt road", [
    ["Team sports", "Football", "Basketball", "Jerseys", "Boots"],
    ["Outdoors", "Bicycles", "Camping", "Swimming"],
  ]),
  category("Health & Fitness", "fitness", "Woman stretching her arms overhead in a park", [
    ["Fitness", "Dumbbells", "Treadmills", "Yoga mats", "Resistance bands"],
    ["Wellness", "Supplements", "Massagers", "Scales"],
  ]),
  category("Vehicles", "vehicles", "Classic black motorcycle parked on a road", [
    ["Vehicles", "Cars", "Motorcycles", "Tricycles", "Trucks"],
    ["Parts", "Tyres", "Batteries", "Car audio", "Tools"],
  ]),
  category("Property", "property", "Grey front door framed by potted plants", [
    ["Rent", "Flats", "Houses", "Shops", "Short stays"],
    ["Buy", "Houses for sale", "Land"],
  ]),
  category("Services", "services", "Hammers and a screwdriver on a workbench", [
    ["At home", "Repairs", "Cleaning", "Moving", "Painting"],
    ["Business", "Printing", "Design", "Accounting"],
  ]),
];

export const CATEGORY_MENUS: CategoryNavItem[] = [
  {
    label: "Gifts & ideas",
    href: "#",
    icon: <GiftIcon />,
    groups: [
      { title: "By person", links: links("For her", "For him", "For children", "For parents") },
      { title: "By budget", links: links("Under ₦10,000", "Under ₦25,000", "Under ₦50,000") },
      { title: "By occasion", links: links("Birthdays", "Weddings", "New baby", "Housewarming") },
    ],
  },
  {
    label: "Offers",
    href: "#",
    icon: <TagIcon />,
    groups: [
      { title: "Now", links: links("Flash deals", "Price drops", "Clearance") },
      { title: "Regular", links: links("Deals of the week", "Bundles", "Free delivery") },
    ],
  },
];

export const CATEGORY_LINKS: CategoryNavLink[] = links("Sell", "Gift cards", "Order status", "Customer service");

export const CATEGORY_ACCOUNT_LINKS: CategoryNavLink[] = [
  { label: "My account", href: "#", icon: <UserIcon /> },
  { label: "Orders", href: "#", icon: <BoxIcon /> },
  { label: "Saved", href: "#", icon: <HeartIcon /> },
];
