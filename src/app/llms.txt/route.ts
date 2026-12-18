import { SITE, CONTACT, absoluteUrl, addressLine } from "@/lib/site";
import { PAGES, pageByPath } from "@/lib/pages";
import { POSTS, postPath } from "@/lib/posts";

// Built once at build time; the content only changes when the site is rebuilt.
export const dynamic = "force-static";

/** /llms.txt: a plain-text summary of the company with links to the main pages (llmstxt.org). */
export function GET() {
  const link = (path: string) => {
    const p = pageByPath(path);
    return `- [${p.name}](${absoluteUrl(p.path)}): ${p.description}`;
  };
  const group = (parent: string) => PAGES.filter((p) => p.parent === parent).map((p) => link(p.path));
  const contact = [
    CONTACT.phone && `Phone: ${CONTACT.phone}`,
    CONTACT.email && `Email: ${CONTACT.email}`,
    addressLine() ? `Address: ${addressLine()}` : "Registered in Delaware, US",
    `Hours: ${CONTACT.hours}`,
  ].filter(Boolean);

  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "We work with businesses in every US state over video calls, email and shared project boards. You get a fixed price in writing before work starts, and you own the code, design, domain and accounts.",
    "",
    "## AI Solutions",
    link("/ai-solutions/"),
    ...group("/ai-solutions/"),
    link("/ai-demos/"),
    "",
    "## Services",
    link("/services/"),
    ...group("/services/"),
    "",
    "## Company",
    ...["/how-it-works/", "/work/", "/success-stories/", "/about/", "/faq/", "/contact/"].map(link),
    "",
    "## Insights",
    link("/insights/"),
    ...POSTS.map((p) => `- [${p.title}](${absoluteUrl(postPath(p.slug))}): ${p.description}`),
    "",
    "## Contact",
    ...contact.map((c) => `- ${c}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
