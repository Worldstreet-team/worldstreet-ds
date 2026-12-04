import type { Metadata } from "next";
import { SocialApp } from "@/components/templates/social-01/social-app";

export const metadata: Metadata = {
  title: "Social app preview",
  robots: { index: false, follow: false },
  alternates: { canonical: "/templates/social-01" },
};

export default function Page() {
  return <SocialApp />;
}
