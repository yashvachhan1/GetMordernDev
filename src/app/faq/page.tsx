import type { Metadata } from "next";
import FaqContent from "@/content/faq";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/faq/");

export default function FaqPage() {
  return (
    <>
      <PageJsonLd path="/faq/" />
      <FaqContent />
    </>
  );
}
