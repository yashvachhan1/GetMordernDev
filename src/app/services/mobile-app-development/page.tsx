import type { Metadata } from "next";
import AppDevelopmentContent from "@/content/app-development";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services/mobile-app-development/");

export default function AppDevelopmentPage() {
  return (
    <>
      <PageJsonLd path="/services/mobile-app-development/" />
      <AppDevelopmentContent />
    </>
  );
}
