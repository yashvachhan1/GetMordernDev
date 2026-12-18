import type { Metadata } from "next";
import InsightsContent from "@/content/insights";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/insights/");

export default function InsightsPage() {
  return (
    <>
      <PageJsonLd path="/insights/" />
      <InsightsContent />
    </>
  );
}
