import type { Metadata } from "next";
import LiveDemosContent from "@/content/live-demos";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/ai-demos/");

export default function LiveDemosPage() {
  return (
    <>
      <PageJsonLd path="/ai-demos/" />
      <LiveDemosContent />
    </>
  );
}
