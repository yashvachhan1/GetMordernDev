/** Site-wide settings. Set NEXT_PUBLIC_SITE_URL to the live domain before deploying. */
export const SITE = {
  name: "GetModernDev",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://getmoderndev.com").replace(/\/$/, ""),
  /** The fixed sentence from the content plan. Use it word for word on Home, About and in the footer. */
  description:
    "GetModernDev is a US-based software company that builds websites, mobile apps, and AI phone and chat assistants for small and mid-sized businesses across the US.",
  logo: "/assets/2092d903fa07069f5d5e154fec902044.png",
  locale: "en_US",
};

/**
 * Name, address and phone (NAP). Keep these identical on the site, Google Business Profile,
 * LinkedIn, Clutch and Yelp. Empty values show the placeholder on the page and are left out
 * of the structured data, so fill them in before launch.
 */
export const CONTACT = {
  phone: "", // company line, e.g. "+1 302 555 0100"
  demoPhone: "", // AI demo line used by the "Call our AI" buttons
  email: "",
  streetAddress: "", // e.g. "8 The Green, Suite A"
  city: "", // e.g. "Dover"
  postalCode: "", // e.g. "19901"
  region: "DE",
  country: "US",
  hours: "Monday to Friday, 9 am to 6 pm ET",
  openingHours: "Mo-Fr 09:00-18:00",
  /** Profiles of the same business on other sites (LinkedIn, Clutch, Yelp, Google). */
  sameAs: [] as string[],
};

export const PLACEHOLDER = {
  phone: "[Company Phone]",
  demoPhone: "[Demo Phone Number]",
  email: "[Email]",
  address: "[Street Address, City, DE ZIP]",
};

export const addressLine = () =>
  CONTACT.streetAddress && CONTACT.city && CONTACT.postalCode
    ? `${CONTACT.streetAddress}, ${CONTACT.city}, ${CONTACT.region} ${CONTACT.postalCode}`
    : "";

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Where the "Call our AI" buttons go: the demo line once it is set, the demos page until then. */
export const callAiHref = () => (CONTACT.demoPhone ? telHref(CONTACT.demoPhone) : "/ai-demos/");

/** Absolute URL for a site path. Paths end in "/" (trailingSlash is on in next.config.ts). */
export const absoluteUrl = (path: string) => `${SITE.url}${path}`;
