import type { Metadata } from "next";
import WorkContent from "@/content/work";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/work/");

export default function WorkPage() {
  return (
    <>
      <PageJsonLd path="/work/" />
      <WorkContent />
    </>
  );
}
