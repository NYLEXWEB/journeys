/**
 * Structured Data (JSON-LD) Generators for Journeys by Jibu Thomas
 * Verified against Google Search & Schema.org standards
 */

import { SITE_URL, getCanonicalUrl } from "./seo";

function clampDesc(text?: string, maxLen = 158): string {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean || clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const idx = sliced.lastIndexOf(" ");
  return `${(idx > 80 ? sliced.slice(0, idx) : sliced).replace(/[,:;.\-]+$/, "")}…`;
}

function toAbsoluteUrl(img?: string): string {
  if (!img) return `${SITE_URL}/images/generated/hero-kerala.webp`;
  return img.startsWith("http") ? img : `${SITE_URL}${img.startsWith("/") ? img : `/${img}`}`;
}

/**
 * FAQPage Schema
 */
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * TouristDestination Collection Schema for /destinations
 */
export function generateDestinationsSchema(
  destinations: Array<{
    id: string;
    name: string;
    region: string;
    state: string;
    shortVibe: string;
    overview: string;
    image: string;
  }>
) {
  const list = Array.isArray(destinations) ? destinations : [];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/destinations#collection`,
    name: "Kerala, Malabar & South India Destinations Directory",
    description: `Curated directory of ${list.length || "handpicked"} highland, backwater, coastal, and heritage destinations across Kerala, Malabar, Tamil Nadu, and Karnataka.`,
    url: `${SITE_URL}/destinations`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: list.map((d) => ({
      "@type": "TouristDestination",
      "@id": `${SITE_URL}/destinations/${d.id}#destination`,
      name: d.name,
      url: getCanonicalUrl(`/destinations/${d.id}`),
      description: d.overview || d.shortVibe,
      image: toAbsoluteUrl(d.image),
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: d.state,
      },
      touristType: [
        "Cultural Tourism",
        "Ecotourism",
        "Heritage Travel",
        "Private Chauffeur Travel",
      ],
    })),
  };
}

/**
 * Individual Destination Schema for /destinations/[id]
 */
export function generateDestinationDetailSchema(dest: {
  id: string;
  name: string;
  region?: string;
  state: string;
  shortVibe?: string;
  overview?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "@id": `${SITE_URL}/destinations/${dest.id}#destination`,
    name: `${dest.name}, ${dest.state}`,
    url: getCanonicalUrl(`/destinations/${dest.id}`),
    description:
      dest.overview || dest.shortVibe || `Private guided travel to ${dest.name} in ${dest.state}.`,
    image: toAbsoluteUrl(dest.image),
    containedInPlace: [
      ...(dest.region ? [{ "@type": "Place", name: dest.region }] : []),
      { "@type": "AdministrativeArea", name: dest.state },
      { "@type": "Country", name: "India" },
    ],
    touristType: ["Private Chauffeur Travel", "Cultural Tourism", "Heritage & Nature Travel"],
  };
}

/**
 * Individual Experience Schema for /experiences/[id]
 */
export function generateExperienceDetailSchema(exp: {
  id: string;
  title: string;
  description?: string;
  locations?: string;
  location?: string;
  image?: string;
}) {
  const area = exp.locations || exp.location || "Kerala & South India";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/experiences/${exp.id}#experience`,
    name: exp.title,
    url: getCanonicalUrl(`/experiences/${exp.id}`),
    description: exp.description || `${exp.title} across ${area}.`,
    image: toAbsoluteUrl(exp.image),
    serviceType: "Private Cultural & Nature Experience",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: area,
  };
}

/**
 * TouristTrip Collection Schema for /journeys
 */
export function generateJourneysSchema(
  journeys: Array<{
    id: string;
    title: string;
    duration: string;
    route: string | string[];
    overview: string;
    shortVibe: string;
    image: string;
  }>
) {
  const list = Array.isArray(journeys) ? journeys : [];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/journeys#collection`,
    name: "Tailor-Made Kerala & South India Private Chauffeur Journeys",
    description:
      "Private multi-day itineraries personally designed by Jibu Thomas from Calicut (Kozhikode) with unhurried pacing, vetted chauffeurs, and handpicked stays.",
    url: `${SITE_URL}/journeys`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    hasPart: list.map((j) => {
      const routeText = Array.isArray(j.route) ? j.route.join(" → ") : String(j.route || "");
      return {
        "@type": "TouristTrip",
        "@id": `${SITE_URL}/journeys/${j.id}#trip`,
        name: j.title,
        url: getCanonicalUrl(`/journeys/${j.id}`),
        description: j.overview || j.shortVibe,
        touristType: ["Private Chauffeur Tour", "Tailor-Made Holiday", "Cultural & Nature Travel"],
        provider: { "@id": `${SITE_URL}/#organization` },
        itinerary: {
          "@type": "ItemList",
          name: routeText,
          description: `Private South India route (${j.duration}): ${routeText}`,
        },
      };
    }),
  };
}

/**
 * Individual Journey Detail Schema for /journeys/[id]
 */
export function generateJourneyDetailSchema(journey: {
  id: string;
  title: string;
  duration?: string;
  route?: string | string[];
  overview?: string;
  shortVibe?: string;
  image?: string;
}) {
  const routeText = Array.isArray(journey.route)
    ? journey.route.join(" → ")
    : String(journey.route || "Kerala & South India");

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${SITE_URL}/journeys/${journey.id}#trip`,
    name: `${journey.title}${journey.duration ? ` (${journey.duration})` : ""}`,
    url: getCanonicalUrl(`/journeys/${journey.id}`),
    description: journey.overview || journey.shortVibe || routeText,
    image: toAbsoluteUrl(journey.image),
    touristType: ["Private Chauffeur Travel", "Bespoke Kerala Tour", "Slow Travel"],
    provider: { "@id": `${SITE_URL}/#organization` },
    itinerary: {
      "@type": "ItemList",
      name: routeText,
      description: `Private journey route: ${routeText}`,
    },
  };
}

/**
 * Article Schema for /blog/[id]
 */
export function generateArticleSchema(article: {
  id: string;
  title: string;
  summary: string;
  image: string;
  date?: string;
  publishedDate?: string;
  updatedAt?: string;
  fullContent?: string[];
}) {
  const publishedTime = article.publishedDate || "2026-01-15T08:00:00+05:30";
  const modifiedTime = article.updatedAt || publishedTime;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${article.id}#article`,
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "Kerala & Malabar Travel Journal",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    headline: article.title,
    description: article.summary,
    image: toAbsoluteUrl(article.image),
    datePublished: publishedTime,
    dateModified: modifiedTime,
    inLanguage: "en",
    about: {
      "@type": "Place",
      name: "Kerala & South India",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${article.id}`,
    },
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Jibu Thomas",
      jobTitle: "Founder & Travel Curator",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    articleBody: Array.isArray(article.fullContent)
      ? article.fullContent.join(" ")
      : article.summary,
  };
}

/**
 * Curated Experiences Collection Schema for /experiences
 */
export function generateExperiencesSchema(
  experiences: Array<{
    id: string;
    title: string;
    description?: string;
    locations?: string;
    location?: string;
    image?: string;
  }>
) {
  const list = Array.isArray(experiences) ? experiences : [];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/experiences#collection`,
    name: "Curated Kerala, Wayanad & South India Private Experiences",
    description: clampDesc(
      "Authentic cultural, culinary, backwater, wildlife, highland, and Ayurveda experiences curated by Jibu Thomas across Kerala and South India."
    ),
    url: `${SITE_URL}/experiences`,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: list.map((exp) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/experiences/${exp.id}#experience`,
      name: exp.title,
      url: getCanonicalUrl(`/experiences/${exp.id}`),
      description: clampDesc(exp.description || exp.title),
      areaServed: exp.locations || exp.location || "Kerala & South India",
      provider: { "@id": `${SITE_URL}/#organization` },
    })),
  };
}

/**
 * Travel Guide Collection + AEO FAQPage Schema for /journal
 */
export function generateJournalGuideSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  const list = Array.isArray(faqs) ? faqs.slice(0, 8) : [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/journal#collection`,
        name: "Kerala, Wayanad & South India Travel Planning Guide",
        description:
          "Practical guidance on travel seasons, road times, houseboats, Wayanad & Munnar planning, and FAQs by Jibu Thomas.",
        url: `${SITE_URL}/journal`,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      ...(list.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/journal#faq`,
              mainEntity: list.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}

/**
 * Verified Guest Reviews Page Schema for /reviews (no fabricated aggregate rating)
 */
export function generateReviewsPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/reviews#webpage`,
    url: `${SITE_URL}/reviews`,
    name: "Guest Reviews — Journeys by Jibu Thomas",
    description:
      "Genuine traveller reflections and verified Google review links for private chauffeur holidays across Kerala, Wayanad, and South India.",
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}
