import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { POSTS, postBySlug } from "@/lib/posts";
import { postMetadata, PostJsonLd } from "@/lib/seo";
import { extractHowTo } from "@/lib/faq-extract";
import AiReceptionistCostContent from "@/content/insights/ai-receptionist-cost";
import AiReceptionistVsAnsweringServiceContent from "@/content/insights/ai-receptionist-vs-answering-service";
import AiPhoneOrdersRestaurantsContent from "@/content/insights/ai-phone-orders-restaurants";
import WillCustomersHangUpOnAiContent from "@/content/insights/will-customers-hang-up-on-ai";
import AfterHoursCallsPlumbersHvacContent from "@/content/insights/after-hours-calls-plumbers-hvac";
import AddAiChatbotToWebsiteContent from "@/content/insights/add-ai-chatbot-to-website";
import WebsiteRedesignSeoChecklistContent from "@/content/insights/website-redesign-seo-checklist";
import FlutterVsReactNativeContent from "@/content/insights/flutter-vs-react-native";
import MobileAppCostContent from "@/content/insights/mobile-app-cost";
import LocalSeoChecklistContent from "@/content/insights/local-seo-checklist";

const CONTENT: Record<string, () => React.JSX.Element> = {
  "ai-receptionist-cost": AiReceptionistCostContent,
  "ai-receptionist-vs-answering-service": AiReceptionistVsAnsweringServiceContent,
  "ai-phone-orders-restaurants": AiPhoneOrdersRestaurantsContent,
  "will-customers-hang-up-on-ai": WillCustomersHangUpOnAiContent,
  "after-hours-calls-plumbers-hvac": AfterHoursCallsPlumbersHvacContent,
  "add-ai-chatbot-to-website": AddAiChatbotToWebsiteContent,
  "website-redesign-seo-checklist": WebsiteRedesignSeoChecklistContent,
  "flutter-vs-react-native": FlutterVsReactNativeContent,
  "mobile-app-cost": MobileAppCostContent,
  "local-seo-checklist": LocalSeoChecklistContent,
};

/** Step-by-step articles: their numbered lists also go out as HowTo structured data. */
const HOW_TO = new Set(["add-ai-chatbot-to-website"]);

// Only the posts listed here exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  return post ? postMetadata(post) : {};
}

export default async function InsightPostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = postBySlug(slug);
  const Content = CONTENT[slug];
  if (!post || !Content) notFound();
  return (
    <>
      <PostJsonLd post={post} howTo={HOW_TO.has(slug) ? extractHowTo(`insights/${slug}`) : undefined} />
      <Content />
    </>
  );
}
