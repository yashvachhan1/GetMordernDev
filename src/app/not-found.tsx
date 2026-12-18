// Shown for any address the site does not have, and wherever a page calls notFound().
// Next.js sends it with a 404 status and adds <meta name="robots" content="noindex">.
import type { Metadata } from "next";
import NotFoundContent from "@/content/not-found";

export const metadata: Metadata = {
  title: "Page not found",
  description: "We couldn't find that page. Head back home, or jump to one of the pages people visit most.",
  // Replaces the layout's "index, follow", so the page carries no tag that contradicts the noindex
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent />;
}
