import type { Metadata } from "next";
import AiChatbotContent from "@/content/ai-chatbot";
import { pageMetadata, PageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/ai-solutions/ai-chatbot/");

export default function AiChatbotPage() {
  return (
    <>
      <PageJsonLd path="/ai-solutions/ai-chatbot/" />
      <AiChatbotContent />
    </>
  );
}
