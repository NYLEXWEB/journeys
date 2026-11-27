/**
 * Enterprise JSON-LD Schema.org Generators
 * Verified against Google Search Guidelines & Schema.org standards
 */

import { SITE_URL, BRAND_NAME, BUSINESS_INFO } from "./seo";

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
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/destinations#collection`,
    name: "South India & Kerala Destinations Directory",
    description:
      "Curated directory of 16 pristine highland, backwater, coastal, and heritage destinations across Kerala, Tamil Nadu, and Karnataka.",
    url: `${SITE_URL}/destinations`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: Array.isArray(destinations)
      ? destinations.map((d) => ({
          "@type": "TouristDestination",
          "@id": `${SITE_URL}/destinations#${d.id}`,
          name: d.name,
          description: d.overview || d.shortVibe,
          image: d.image?.startsWith("http") ? d.image : `${SITE_URL}${d.image || ""}`,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: d.state,
          },
          touristType: [
            "Cultural Tourism",
            "Ecotourism",
            "Luxury Travel",
            "Wildlife Tourism",
          ],
        }))
      : [],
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
    route: string;
    overview: string;
    shortVibe: string;
    image: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/journeys#collection`,
    name: "Bespoke Kerala & South India Private Journeys",
    description:
      "Signature itineraries privately designed by founder Jibu Thomas. Handcrafted routes with breathing room, vetted private chauffeurs, and handpicked boutique retreats.",
    url: `${SITE_URL}/journeys`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    hasPart: Array.isArray(journeys)
      ? journeys.map((j) => ({
          "@type": "TouristTrip",
          "@id": `${SITE_URL}/journeys#${j.id}`,
          name: j.title,
          description: j.overview || j.shortVibe,
          touristType: ["Bespoke Travel", "Private Chauffeur Tour", "Luxury Holiday"],
          provider: { "@id": `${SITE_URL}/#organization` },
          itinerary: {
            "@type": "ItemList",
            name: j.route,
            description: `Dedicated private journey route: ${j.route}`,
          },
        }))
      : [],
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
  fullContent?: string[];
}) {
  const publishedTime = "2026-01-15T08:00:00+05:30";
  const modifiedTime = new Date().toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${article.id}#article`,
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "Kerala Travel Journal & Dispatches",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    headline: article.title,
    description: article.summary,
    image: article.image.startsWith("http")
      ? article.image
      : `${SITE_URL}${article.image}`,
    datePublished: publishedTime,
    dateModified: modifiedTime,
    inLanguage: "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${article.id}`,
    },
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Jibu Thomas",
      jobTitle: "Founder & Lead Travel Designer",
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
