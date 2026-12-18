import type { Metadata } from "next";
import UiUxDesignContent from "@/content/ui-ux-design";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services/ui-ux-design/");

export default function UiUxDesignPage() {
  return (
    <>
      <PageJsonLd path="/services/ui-ux-design/" />
      <UiUxDesignContent />
    </>
  );
}
