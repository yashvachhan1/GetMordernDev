import type { Metadata } from "next";
import SuccessStoriesContent from "@/content/success-stories";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/success-stories/");

export default function SuccessStoriesPage() {
  return (
    <>
      <PageJsonLd path="/success-stories/" />
      <SuccessStoriesContent />
    </>
  );
}
