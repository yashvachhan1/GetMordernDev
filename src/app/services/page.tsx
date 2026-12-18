import type { Metadata } from "next";
import ServicesContent from "@/content/services";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services/");

export default function ServicesPage() {
  return (
    <>
      <PageJsonLd path="/services/" />
      <ServicesContent />
    </>
  );
}
