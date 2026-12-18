import type { Metadata } from "next";
import AiSolutionsContent from "@/content/ai-solutions";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/ai-solutions/");

export default function AiSolutionsPage() {
  return (
    <>
      <PageJsonLd path="/ai-solutions/" />
      <AiSolutionsContent />
    </>
  );
}
