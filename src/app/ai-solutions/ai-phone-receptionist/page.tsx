import type { Metadata } from "next";
import AiPhoneReceptionistContent from "@/content/ai-phone-receptionist";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/ai-solutions/ai-phone-receptionist/");

export default function AiPhoneReceptionistPage() {
  return (
    <>
      <PageJsonLd path="/ai-solutions/ai-phone-receptionist/" />
      <AiPhoneReceptionistContent />
    </>
  );
}
