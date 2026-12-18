import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Search and AI answer crawlers are allowed in by name, as the content plan asks:
 * Googlebot, Bingbot (feeds Copilot and ChatGPT search), OAI-SearchBot (ChatGPT search),
 * PerplexityBot and ClaudeBot. GPTBot and Google-Extended only control AI training;
 * they fall under "*" and are allowed too. Add a Disallow rule for them to opt out.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot"],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
