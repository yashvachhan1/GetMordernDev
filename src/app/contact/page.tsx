import type { Metadata } from "next";
import ContactContent from "@/content/contact";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/contact/");

export default function ContactPage() {
  return (
    <>
      <PageJsonLd path="/contact/" />
      <ContactContent />
    </>
  );
}
