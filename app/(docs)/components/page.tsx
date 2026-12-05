import type { Metadata } from "next";
import SectionOverview from "@/components/site/SectionOverview";

export const metadata: Metadata = {
  title: "Components",
  description: "The building blocks, grouped by the job they do.",
  alternates: { canonical: "/components" },
};

export default function Page() {
  return <SectionOverview section="components" title="Components" intro="The building blocks, grouped by the job they do." />;
}
