import JsonLd from "@/components/JsonLd";
import { componentJsonLd, componentPageMetadata } from "@/lib/seo";
import Demo from "@/components/patterns/app-shell-01/page";

const HREF = "/patterns/app-shell-01";

export const metadata = componentPageMetadata(HREF);

export default function Page() {
  return (
    <>
      <JsonLd data={componentJsonLd(HREF)} />
      <div className="h-full overflow-y-auto">
        <Demo />
      </div>
    </>
  );
}
