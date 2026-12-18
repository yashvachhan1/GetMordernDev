import type { Metadata } from "next";
import WebDevelopmentContent from "@/content/web-development";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services/web-development/");

export default function WebDevelopmentPage() {
  return (
    <>
      <PageJsonLd path="/services/web-development/" />
      <WebDevelopmentContent />
    </>
  );
}
