import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ComponentCard from "@/components/gallery/ComponentCard";
import GooeyNavbar from "@/components/GooeyNavbar";
import { components, gallerySections } from "@/lib/components";
import { SITE_KEYWORDS, componentsJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  description:
    "Browse every WorldStreet component in action — animated React components built with Tailwind CSS and Motion. Install any of them with the shadcn CLI.",
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(componentsJsonLd()) }}
      />
      <GooeyNavbar />

      <main id="content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-32 sm:px-6 md:pt-40">
        <header className="flex flex-col items-center gap-3 text-center">
          <h1 className="max-w-2xl text-balance font-sans text-24 font-semibold tracking-tight sm:text-32 md:text-40">
            WorldStreet components
          </h1>
          <p className="max-w-lg text-balance text-14 font-medium text-muted-foreground sm:text-16">
            Add any of them with the shadcn CLI, or from{" "}
            <a
              href="/mcp"
              className="text-foreground underline decoration-foreground/25 underline-offset-4"
            >
              MCP
            </a>
            .{" "}
            <span className="hidden [@media(hover:hover)]:inline">
              <span className="text-brand-text">[</span>
              Hover to play video
              <span className="text-brand-text">]</span>
            </span>
          </p>
        </header>

        {gallerySections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="mt-14 scroll-mt-28 first:mt-10"
          >
            <h2 className="font-sans text-20 font-semibold tracking-tight sm:text-20">
              {section.label}{" "}
              <span className="text-muted-foreground">
                <span className="text-brand-text">[</span>
                {section.items.length}
                <span className="text-brand-text">]</span>
              </span>
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) => (
                <ComponentCard key={item.href} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}
