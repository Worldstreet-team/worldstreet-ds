import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Markdown from "@/components/site/Markdown";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What was added, changed or broke in the WorldStreet design system, and what to do about it.",
  alternates: { canonical: "/changelog" },
};

export const dynamic = "force-static";

export default function ChangelogPage() {
  return (
    <main id="content" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-gutter py-section">
      <Markdown source={readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8")} />
    </main>
  );
}
