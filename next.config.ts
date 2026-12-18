import type { NextConfig } from "next";

/** Addresses from the first build that moved to the URL structure in the content plan. */
const MOVED: [from: string, to: string][] = [
  ["/services/ai-solutions", "/ai-solutions/"],
  ["/services/ai-phone-receptionist", "/ai-solutions/ai-phone-receptionist/"],
  ["/services/ai-chatbot", "/ai-solutions/ai-chatbot/"],
  ["/live-demos", "/ai-demos/"],
  ["/services/app-development", "/services/mobile-app-development/"],
];

const nextConfig: NextConfig = {
  // The content plan's URLs end in a slash (/services/, /ai-solutions/ai-chatbot/).
  // Addresses without one get a permanent redirect to it.
  trailingSlash: true,
  // The ported design scripts work on the whole document, so a page must fully
  // unmount when you navigate away (cacheComponents would keep it hidden in the DOM).
  cacheComponents: false,
  // The design scripts are written to run once per page load; Strict Mode's
  // dev-only double effect run would start every animation twice.
  reactStrictMode: false,
  async redirects() {
    // trailingSlash adds the slash first (/live-demos -> /live-demos/), so match the slashed form.
    return MOVED.map(([from, to]) => ({ source: `${from}/`, destination: to, permanent: true }));
  },
};

export default nextConfig;
