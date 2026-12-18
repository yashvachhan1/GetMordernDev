import type { Metadata } from "next";
import HomeContent from "@/content/home";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <PageJsonLd path="/" />
      <HomeContent />
    </>
  );
}
