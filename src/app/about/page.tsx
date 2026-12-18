import type { Metadata } from "next";
import AboutContent from "@/content/about";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/about/");

export default function AboutPage() {
  return (
    <>
      <PageJsonLd path="/about/" />
      <AboutContent />
    </>
  );
}
