import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { POSTS, postPath } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

// <lastmod> only where there is a real date: each article's "Last updated" (`updated` in posts.ts),
// and for the Insights page, whose cards show those dates, the newest of them.
const NEWEST_POST = POSTS.map((p) => p.updated).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({
      url: absoluteUrl(p.path),
      ...(p.path === "/insights/" && NEWEST_POST ? { lastModified: NEWEST_POST } : {}),
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...POSTS.map((p) => ({
      url: absoluteUrl(postPath(p.slug)),
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
