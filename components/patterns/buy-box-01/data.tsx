import { ArrowCounterClockwiseIcon, ShieldCheckIcon, StorefrontIcon, TruckIcon } from "@phosphor-icons/react/ssr";
import type { BuyBoxOption, BuyBoxPerk } from "@/components/patterns/buy-box-01/buy-box";

export const BACKPACK = {
  title: "Waxed Canvas Rucksack with Leather Straps",
  price: 38500,
  originalPrice: 52000,
  currency: "NGN",
  locale: "en-NG",
  rating: 4.7,
  reviewCount: 128,
  soldCount: 412,
  stock: 6,
};

export const BACKPACK_OPTIONS: BuyBoxOption[] = [
  { name: "Colour", values: [{ value: "Olive" }, { value: "Charcoal" }, { value: "Tan" }] },
  {
    name: "Size",
    values: [{ value: "20 L" }, { value: "25 L" }, { value: "30 L", disabled: true }],
  },
];

export const BACKPACK_PERKS: BuyBoxPerk[] = [
  { icon: <TruckIcon weight="duotone" />, title: "Delivery to Lekki by Thu 4 Dec", detail: "₦2,500, or free on orders over ₦50,000" },
  { icon: <StorefrontIcon weight="duotone" />, title: "Pick up in Yaba today", detail: "Free, from the seller's shop" },
  { icon: <ShieldCheckIcon weight="duotone" />, title: "Buyer protection", detail: "The seller is paid only after you confirm it arrived as described" },
  { icon: <ArrowCounterClockwiseIcon weight="duotone" />, title: "7-day returns", detail: "If the item is not as described" },
];
