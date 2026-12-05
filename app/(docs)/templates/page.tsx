import type { Metadata } from "next";
import SectionOverview from "@/components/site/SectionOverview";

export const metadata: Metadata = {
  title: "Templates",
  description: "Whole screens built from the components and patterns.",
  alternates: { canonical: "/templates" },
};

export default function Page() {
  return <SectionOverview section="templates" title="Templates" intro="Whole screens built from the components and patterns." />;
}
