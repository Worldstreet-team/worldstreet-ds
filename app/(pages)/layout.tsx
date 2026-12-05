import Footer from "@/components/Footer";
import SiteHeader from "@/components/site/SiteHeader";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader className="sticky top-0 bg-canvas/90 backdrop-blur-md" />
      {children}
      <Footer />
    </>
  );
}
