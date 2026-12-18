import type { Metadata } from "next";
import { SITE, CONTACT, absoluteUrl, addressLine } from "./site";
import { PAGES, pageByPath, type PageSeo } from "./pages";
import { POSTS, TOPICS, postPath, type Post } from "./posts";
import { extractFaqs, type Faq } from "./faq-extract";

type Crumb = { name: string; path: string };

const ORG_ID = `${SITE.url}/#organization`;

function crumbsFor(page: PageSeo): Crumb[] {
  const trail: Crumb[] = [];
  for (let p: PageSeo | undefined = page; p; p = p.parent ? pageByPath(p.parent) : undefined) {
    trail.unshift({ name: p.name, path: p.path });
  }
  if (page.path !== "/") trail.unshift({ name: "Home", path: "/" });
  return trail;
}

function social(title: string, description: string, path: string, type: "website" | "article") {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: [{ url: SITE.logo, alt: SITE.name }],
    },
    twitter: { card: "summary" as const, title, description, images: [SITE.logo] },
  };
}

export function pageMetadata(path: string): Metadata {
  const page = pageByPath(path);
  const fullTitle = page.absoluteTitle ? page.title : `${page.title} | ${SITE.name}`;
  return {
    title: page.absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: path },
    ...social(fullTitle, page.description, path, "website"),
  };
}

export function postMetadata(post: Post): Metadata {
  const path = postPath(post.slug);
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: path },
    ...social(post.seoTitle, post.description, path, "article"),
  };
}

/** Renders schema.org structured data as recommended by the Next.js JSON-LD guide. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const breadcrumbLd = (trail: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

/** Contact fields that are filled in. Placeholders never go into structured data. */
function napFields() {
  const street = addressLine();
  return {
    ...(CONTACT.phone ? { telephone: CONTACT.phone } : {}),
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(street
        ? { streetAddress: CONTACT.streetAddress, addressLocality: CONTACT.city, postalCode: CONTACT.postalCode }
        : {}),
      addressRegion: CONTACT.region,
      addressCountry: CONTACT.country,
    },
    ...(CONTACT.sameAs.length ? { sameAs: CONTACT.sameAs } : {}),
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl(SITE.logo),
  description: SITE.description,
  areaServed: { "@type": "Country", name: "United States" },
  ...napFields(),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  url: absoluteUrl("/"),
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
};

const professionalServiceLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  url: absoluteUrl("/"),
  image: absoluteUrl(SITE.logo),
  description: SITE.description,
  parentOrganization: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United States" },
  openingHours: CONTACT.openingHours,
  ...napFields(),
});

const serviceLd = (page: PageSeo) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: page.name,
  serviceType: page.serviceType ?? page.name,
  description: page.description,
  url: absoluteUrl(page.path),
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United States" },
});

export function faqLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

function schemaFor(page: PageSeo): object[] {
  const url = absoluteUrl(page.path);
  const out: object[] = [];
  for (const kind of page.schema ?? []) {
    switch (kind) {
      case "professionalService":
        out.push(professionalServiceLd());
        break;
      case "service":
        out.push(serviceLd(page));
        break;
      case "services":
        // One Service per service the Services page describes.
        for (const p of PAGES.filter((x) => x.serviceType && x.parent !== "/ai-solutions/")) out.push(serviceLd(p));
        break;
      case "faq": {
        const items = page.content ? extractFaqs(page.content) : [];
        if (items.length) out.push(faqLd(items));
        break;
      }
      case "collection":
        out.push({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: page.title,
          description: page.description,
          url,
          isPartOf: { "@id": `${SITE.url}/#website` },
        });
        break;
      case "blog":
        out.push({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${SITE.name} Insights`,
          description: page.description,
          url,
          publisher: { "@id": ORG_ID },
          blogPost: POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            dateModified: p.updated,
            url: absoluteUrl(postPath(p.slug)),
          })),
        });
        break;
      case "contact":
        out.push({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: page.title,
          description: page.description,
          url,
          about: { "@id": ORG_ID },
        });
        break;
      case "about":
        // Add a Person for each team member here once the real names and bios are on the page.
        out.push({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: page.title,
          description: page.description,
          url,
          about: { "@id": ORG_ID },
        });
        break;
    }
  }
  return out;
}

/** Breadcrumbs plus the structured data listed for the page in src/lib/pages.ts. */
export function PageJsonLd({ path }: { path: string }) {
  const page = pageByPath(path);
  const items = [...(page.path === "/" ? [] : [breadcrumbLd(crumbsFor(page))]), ...schemaFor(page)];
  return items.length ? <JsonLd data={items} /> : null;
}

/** A how-to article's steps, for HowTo structured data. Each section is one platform or stage. */
export type HowToSection = { name: string; steps: string[] };

export function PostJsonLd({ post, howTo }: { post: Post; howTo?: HowToSection[] }) {
  const path = postPath(post.slug);
  const faqs = extractFaqs(`insights/${post.slug}`);
  return (
    <JsonLd
      data={[
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights/" },
          { name: post.title, path },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          articleSection: TOPICS[post.topic],
          keywords: post.keyword,
          datePublished: post.updated,
          dateModified: post.updated,
          timeRequired: `PT${post.readingTime}M`,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl(SITE.logo),
          inLanguage: "en-US",
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
        },
        ...(howTo
          ? [
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: post.title,
                description: post.description,
                step: howTo.map((s) => ({
                  "@type": "HowToSection",
                  name: s.name,
                  itemListElement: s.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
                })),
              },
            ]
          : []),
        ...(faqs.length ? [faqLd(faqs)] : []),
      ]}
    />
  );
}
