import type { Metadata } from "next";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/site/SiteHeader";
import NotFoundHero from "@/components/not-found/NotFoundHero";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Browse the components instead.",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main id="content" tabIndex={-1}>
        <NotFoundHero />
      </main>

      <Footer />
    </>
  );
}
