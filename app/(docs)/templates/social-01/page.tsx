import JsonLd from "@/components/JsonLd";
import TemplateViewer from "@/components/preview/TemplateViewer";
import { componentJsonLd, componentPageMetadata } from "@/lib/seo";

const HREF = "/templates/social-01";

export const metadata = componentPageMetadata(HREF);

export default function Page() {
  return (
    <>
      <JsonLd data={componentJsonLd(HREF)} />
      <TemplateViewer src={`${HREF}/preview`} title="Social app template" />
    </>
  );
}
