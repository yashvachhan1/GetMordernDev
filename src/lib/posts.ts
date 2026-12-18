/**
 * Blog posts shown under /insights/<slug>/. The article body lives in src/content/insights/<slug>.tsx.
 * `seoTitle` and `description` are the title tag and meta description from the content plan;
 * `title`, `teaser` and `readingTime` match the article and its card on the Insights page. The Insights page, sitemap and llms.txt list
 * every post here, so add a post only when its article is live.
 */
export type Topic = "ai" | "web" | "app" | "mk";

export type Post = {
  slug: string;
  title: string; // the article's <h1>
  seoTitle: string; // the <title> tag, used as is
  description: string;
  teaser: string;
  keyword: string; // main keyword from the keyword map
  topic: Topic;
  readingTime: number; // minutes
  updated: string; // "Last updated" date, YYYY-MM-DD
};

export const TOPICS: Record<Topic, string> = {
  ai: "AI for business",
  web: "Websites and design",
  app: "Apps",
  mk: "Marketing and SEO",
};

/**
 * "Last updated" date shown on the Insights cards and at the top of each article.
 * When you update one article, give it its own date instead.
 */
const UPDATED = "2026-12-18";

export const POSTS: Post[] = [
  {
    slug: "ai-receptionist-cost",
    title: "How Much Does an AI Receptionist Cost for a Small Business in 2027?",
    seoTitle: "AI Receptionist Cost for Small Business: 2027 Prices",
    description:
      "What AI receptionists cost per month, what 200 calls would cost on each plan, and how that compares with an answering service or a part-time hire.",
    teaser:
      "Setup fees, monthly plans, and the usage charges people forget to ask about, next to the cost of an answering service and a part-time hire.",
    keyword: "AI receptionist cost",
    topic: "ai",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "ai-receptionist-vs-answering-service",
    title: "AI Receptionist vs. Answering Service: Which One Makes Sense?",
    seoTitle: "AI Receptionist vs. Answering Service: How to Choose",
    description:
      "AI receptionist or live answering service? Compare real monthly prices, what each one can book for you, and which fits your kind of calls.",
    teaser:
      "Both pick up when you can't. They differ in price, in what they can book for you, and in how they handle an upset caller. Here's how to choose.",
    keyword: "AI receptionist vs answering service",
    topic: "ai",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "ai-phone-orders-restaurants",
    title: "How Restaurants Take Phone Orders With AI During the Dinner Rush",
    seoTitle: "AI Phone Orders for Restaurants: How It Works",
    description:
      "How AI takes restaurant phone orders: what happens on the call, how the ticket reaches the kitchen, and why it should never guess about allergies.",
    teaser:
      "What happens on the call, how the order reaches the kitchen, and what the AI should never guess about, starting with allergies.",
    keyword: "AI phone ordering for restaurants",
    topic: "ai",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "will-customers-hang-up-on-ai",
    title: "Will Customers Hang Up on an AI Phone Assistant?",
    seoTitle: "Will Customers Hang Up on an AI Phone Assistant?",
    description:
      "Some callers will hang up on AI. See what surveys say, what keeps people on the line, and how to write a greeting that doesn't scare them off.",
    teaser:
      "Some will. What makes people stay on the line, what makes them hang up, and why there should always be a way to reach a person.",
    keyword: "do customers hang up on AI",
    topic: "ai",
    readingTime: 4,
    updated: UPDATED,
  },
  {
    slug: "after-hours-calls-plumbers-hvac",
    title: "What Plumbers and HVAC Companies Should Do With After-Hours Calls",
    seoTitle: "After-Hours Calls for Plumbers and HVAC: What to Do",
    description:
      "Four ways plumbers and HVAC companies can handle a 2 am call, what each one costs, and how to tell an emergency from a job that can wait.",
    teaser:
      "Four ways to handle a 2 am call, what each one costs you, and how to tell an emergency from a job that can wait until morning.",
    keyword: "after hours answering service for plumbers",
    topic: "ai",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "add-ai-chatbot-to-website",
    title: "How to Add an AI Chatbot to a WordPress, Shopify or Wix Site",
    seoTitle: "Add an AI Chatbot to WordPress, Shopify or Wix",
    description:
      "Step-by-step: add an AI chatbot to WordPress, Shopify or Wix, what to write down before you start, and the mistake that makes most chatbots useless.",
    teaser:
      "The steps for each platform, the information to collect first, and the mistake that makes most chatbots useless.",
    keyword: "add AI chatbot to website",
    topic: "ai",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "website-redesign-seo-checklist",
    title: "Website Redesign Checklist: How to Keep Your Google Rankings",
    seoTitle: "Website Redesign SEO Checklist: Keep Your Rankings",
    description:
      "Redesigning your website? Use this checklist to keep your Google rankings: what to save, which pages to redirect, and what to check after launch.",
    teaser:
      "A new design can cost you years of search traffic if the old links break. What to list, redirect and check before and after launch.",
    keyword: "website redesign SEO checklist",
    topic: "web",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "flutter-vs-react-native",
    title: "Flutter vs. React Native in 2027: Which Should You Pick?",
    seoTitle: "Flutter vs. React Native in 2027: Which to Pick",
    description:
      "Flutter or React Native for your business app? A plain-English comparison of cost, hiring, design and upkeep, written for the person paying.",
    teaser:
      "For most business apps, either one works. The few cases where the choice matters, explained for the person paying for the app.",
    keyword: "Flutter vs React Native 2027",
    topic: "app",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "mobile-app-cost",
    title: "How Much Does It Cost to Build a Mobile App in 2027?",
    seoTitle: "How Much Does It Cost to Build an App in 2027?",
    description:
      "Most app projects on Clutch cost $10,000 to $49,999. See what drives the price, what to leave out of version one, and the costs after launch.",
    teaser:
      "What drives the price up, what you can leave out of version one, and the yearly costs that start after launch.",
    keyword: "how much does it cost to build an app",
    topic: "app",
    readingTime: 5,
    updated: UPDATED,
  },
  {
    slug: "local-seo-checklist",
    title: "Local SEO for US Small Businesses: A Practical Checklist",
    seoTitle: "Local SEO Checklist for US Small Businesses (2027)",
    description:
      "A local SEO checklist in the order we'd do it: Google Business Profile, reviews, service pages, listings, and showing up in AI answers.",
    teaser:
      "Your Google Business Profile, reviews, directory listings and service pages, in the order we'd do them.",
    keyword: "local SEO checklist",
    topic: "mk",
    readingTime: 6,
    updated: UPDATED,
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

export const postPath = (slug: string) => `/insights/${slug}/`;

/** "2026-12-15" -> "December 15, 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
