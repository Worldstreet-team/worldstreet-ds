import type { Metadata } from "next";
import { Storefront } from "@/components/templates/ecommerce-01/storefront";

export const metadata: Metadata = {
  title: "E-commerce storefront preview",
  robots: { index: false, follow: false },
  alternates: { canonical: "/templates/ecommerce-01" },
};

export default function Page() {
  return <Storefront />;
}
