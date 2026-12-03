import type { Metadata } from "next";
import { ForexApp } from "@/components/templates/forex-01/forex-app";

export const metadata: Metadata = {
  title: "Forex app preview",
  robots: { index: false, follow: false },
  alternates: { canonical: "/templates/forex-01" },
};

export default function Page() {
  return <ForexApp />;
}
