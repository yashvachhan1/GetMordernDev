import type { Metadata } from "next";
import HowItWorksContent from "@/content/how-it-works";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/how-it-works/");

export default function HowItWorksPage() {
  return (
    <>
      <PageJsonLd path="/how-it-works/" />
      <HowItWorksContent />
    </>
  );
}
