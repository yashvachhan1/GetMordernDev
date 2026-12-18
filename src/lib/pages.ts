/**
 * SEO copy for every page, taken from "GetModernDev website content.pdf":
 * URL, <title>, meta description, breadcrumb trail and the structured data each page carries.
 * Titles get " | GetModernDev" added by the root layout unless `absoluteTitle` is set.
 * Paths end in "/" to match the URLs in the content plan (trailingSlash is on in next.config.ts).
 */
export type PageSchema = "professionalService" | "service" | "services" | "faq" | "collection" | "blog" | "contact" | "about";

export type PageSeo = {
  path: string;
  name: string; // short name used in breadcrumbs and llms.txt
  title: string;
  absoluteTitle?: boolean;
  description: string;
  keyword: string; // main keyword from the keyword map (for reference; not output as a meta tag)
  parent?: string; // path of the parent page in the breadcrumb trail
  priority: number; // sitemap priority
  /** File in src/content/ whose "Quick answers" become FAQPage structured data. */
  content?: string;
  schema?: PageSchema[];
  /** For Service structured data on service pages. */
  serviceType?: string;
};

export const PAGES: PageSeo[] = [
  {
    path: "/",
    name: "Home",
    title: "Web, App & AI Development Company in the US | GetModernDev",
    absoluteTitle: true,
    description:
      "Websites, mobile apps, design, marketing, and AI that answers your calls 24/7. One US-based team for small and mid-sized businesses. Book a free call.",
    keyword: "web and app development company USA",
    priority: 1,
    content: "home",
    schema: ["professionalService", "faq"],
  },
  {
    path: "/services/",
    name: "Services",
    title: "Web, App, Design, Marketing & AI Services",
    description:
      "Websites, mobile apps, UI/UX design, digital marketing, and AI assistants from one US-based team. Find the service that fits your problem and what it costs.",
    keyword: "software development services for small business",
    priority: 0.9,
    content: "services",
    schema: ["services", "faq"],
  },
  {
    path: "/ai-solutions/",
    name: "AI Solutions",
    title: "AI Solutions for Small Businesses",
    description:
      "AI phone receptionists, chatbots, and automation for small businesses. Answer every call, take orders, and book appointments around the clock.",
    keyword: "AI solutions for small business",
    priority: 0.9,
    content: "ai-solutions",
    schema: ["service", "faq"],
    serviceType: "AI automation services",
  },
  {
    path: "/ai-solutions/ai-phone-receptionist/",
    name: "AI Phone Receptionist",
    parent: "/ai-solutions/",
    title: "AI Phone Receptionist for Small Business",
    description:
      "An AI receptionist that answers your business calls 24/7, takes orders, books appointments, and texts confirmations. Call our demo line to hear it.",
    keyword: "AI phone receptionist",
    priority: 0.9,
    content: "ai-phone-receptionist",
    schema: ["service", "faq"],
    serviceType: "AI phone receptionist",
  },
  {
    path: "/ai-solutions/ai-chatbot/",
    name: "AI Chatbot",
    parent: "/ai-solutions/",
    title: "AI Chatbot Development for Business Websites",
    description:
      "Custom AI chatbots for your website, Instagram, Facebook, and WhatsApp. They answer questions, capture leads, and book appointments using your own info.",
    keyword: "AI chatbot for business",
    priority: 0.9,
    content: "ai-chatbot",
    schema: ["service", "faq"],
    serviceType: "AI chatbot development",
  },
  {
    path: "/ai-demos/",
    name: "Live Demos",
    title: "Try Our AI Receptionist & Chatbot Demos",
    description:
      "Call or chat with four live AI demos: a tailor shop, a restaurant, a salon, and a home services company. See how AI takes orders and books appointments.",
    keyword: "AI receptionist demo",
    priority: 0.8,
  },
  {
    path: "/services/web-development/",
    name: "Web Development",
    parent: "/services/",
    title: "Web Development Company in the US",
    description:
      "Custom websites built to load fast, rank on Google, and turn visitors into calls and bookings. WordPress, Shopify, Webflow, and custom builds.",
    keyword: "web development company USA",
    priority: 0.9,
    content: "web-development",
    schema: ["service", "faq"],
    serviceType: "Web development",
  },
  {
    path: "/services/mobile-app-development/",
    name: "App Development",
    parent: "/services/",
    title: "iOS & Android App Development Company",
    description:
      "We design and build iOS and Android apps for startups and growing businesses, from first prototype to App Store launch and the updates after.",
    keyword: "mobile app development company",
    priority: 0.9,
    content: "app-development",
    schema: ["service", "faq"],
    serviceType: "Mobile app development",
  },
  {
    path: "/services/ui-ux-design/",
    name: "UI/UX Design",
    parent: "/services/",
    title: "UI/UX Design Services for Web & Mobile Apps",
    description:
      "UI/UX design for websites, web apps, and mobile apps. Research, wireframes, clickable prototypes, and design systems that make your product easy to use.",
    keyword: "UI UX design services",
    priority: 0.8,
    content: "ui-ux-design",
    schema: ["service", "faq"],
    serviceType: "UI/UX design",
  },
  {
    path: "/services/digital-marketing/",
    name: "Digital Marketing",
    parent: "/services/",
    title: "SEO & Digital Marketing Services",
    description:
      "SEO, local SEO, AI search, Google Ads, and social media marketing for small businesses. We report on calls, bookings, and sales, not just clicks.",
    keyword: "SEO and digital marketing services",
    priority: 0.8,
    content: "digital-marketing",
    schema: ["service", "faq"],
    serviceType: "SEO and digital marketing",
  },
  {
    path: "/how-it-works/",
    name: "How It Works",
    title: "How It Works: Our Process, Step by Step",
    description:
      "What happens after you contact us: a free 30-minute call, a fixed price in writing, progress you can see, and support after launch.",
    keyword: "web and app development process",
    priority: 0.7,
    content: "how-it-works",
    schema: ["faq"],
  },
  {
    path: "/work/",
    name: "Our Work",
    title: "Our Work: Websites, Apps & AI Projects",
    description:
      "See websites, apps, and AI assistants built by GetModernDev. Open the sites, call the AI demos, and read what each project set out to fix.",
    keyword: "web and app development portfolio",
    priority: 0.8,
    content: "work",
    schema: ["collection", "faq"],
  },
  {
    path: "/success-stories/",
    name: "Success Stories",
    title: "Client Success Stories & Reviews",
    description:
      "What changed for the businesses we work with: the problem, what we built, and the numbers before and after, in the client's own words.",
    keyword: "GetModernDev reviews (brand)",
    priority: 0.7,
    content: "success-stories",
    schema: ["faq"],
  },
  {
    path: "/insights/",
    name: "Insights",
    title: "Insights: Web, App, Marketing & AI Guides",
    description:
      "Plain-English guides for small business owners: what websites, apps, and AI assistants cost, how to choose, and what to skip.",
    keyword: "small business technology guides",
    priority: 0.8,
    content: "insights",
    schema: ["blog", "faq"],
  },
  {
    path: "/about/",
    name: "About",
    title: "About Us: A US Web, App & AI Studio",
    description:
      "We're a US-based team of developers, designers, and marketers helping small businesses use websites, apps, and AI to win more customers.",
    keyword: "GetModernDev (brand)",
    priority: 0.6,
    schema: ["about"],
  },
  {
    path: "/contact/",
    name: "Contact",
    title: "Contact Us: Book a Free Consultation",
    description:
      "Tell us about your website, app, or AI project. We reply within one business day. Or call our AI demo line and hear what it can do for your business.",
    keyword: "contact GetModernDev (brand)",
    priority: 0.7,
    schema: ["contact"],
  },
  {
    path: "/faq/",
    name: "FAQ",
    title: "FAQ: Pricing, Process & AI Questions",
    description:
      "Answers to common questions about working with GetModernDev: pricing, timelines, ownership, support, and how our AI phone and chat assistants work.",
    keyword: "GetModernDev FAQ (brand)",
    priority: 0.6,
    content: "faq",
    schema: ["faq"],
  },
];

export const pageByPath = (path: string) => {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`No SEO entry for ${path}`);
  return p;
};

