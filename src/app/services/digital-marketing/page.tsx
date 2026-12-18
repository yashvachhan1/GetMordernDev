import type { Metadata } from "next";
import DigitalMarketingContent from "@/content/digital-marketing";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services/digital-marketing/");

export default function DigitalMarketingPage() {
  return (
    <>
      <PageJsonLd path="/services/digital-marketing/" />
      <DigitalMarketingContent />
    </>
  );
}
