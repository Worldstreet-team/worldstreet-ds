import type { Metadata } from "next";
import SectionOverview from "@/components/site/SectionOverview";

export const metadata: Metadata = {
  title: "Foundations",
  description: "The values everything is built from: color, type, space, shape, motion and icons.",
  alternates: { canonical: "/foundations" },
};

export default function Page() {
  return <SectionOverview section="foundations" title="Foundations" intro="The values everything is built from: color, type, space, shape, motion and icons." />;
}
