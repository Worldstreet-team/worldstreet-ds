import type { Metadata } from "next";
import SectionOverview from "@/components/site/SectionOverview";

export const metadata: Metadata = {
  title: "Patterns",
  description: "Multi-part blocks for real journeys, composed from the components.",
  alternates: { canonical: "/patterns" },
};

export default function Page() {
  return <SectionOverview section="patterns" title="Patterns" intro="Multi-part blocks for real journeys, composed from the components." />;
}
