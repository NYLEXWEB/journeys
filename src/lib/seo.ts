/**
 * Centralized SEO, AEO, and GEO Configuration
 * Journeys by Jibu Thomas - Kerala Bespoke Travel Atelier
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.journeysbyjibuthomas.com";

export const BRAND_NAME = "Journeys by Jibu Thomas";
export const FOUNDER_NAME = "Jibu Thomas";
export const FOUNDER_TITLE = "Founder & Tour Designer";

export const BUSINESS_INFO = {
  name: BRAND_NAME,
  legalName: "Journeys by Jibu Thomas Tour Operator & Destination Management",
  alternateName: "Journeys by Jibu",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  image: `${SITE_URL}/images/loading-screen-bg.webp`,
  telephone: "+91 98470 30110",
  email: "hello@journeysbyjibuthomas.com",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: FOUNDER_NAME,
    jobTitle: FOUNDER_TITLE,
    description:
      "Kerala tour operator and destination specialist with over two decades of on-the-ground experience curating slow-paced, privately chauffeured South India journeys.",
    url: `${SITE_URL}/about`,
    sameAs: [
      "https://www.linkedin.com/in/jibutravels",
      "https://www.instagram.com/journeysbyjibu",
    ],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Fort Kochi Heritage Corridor",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    postalCode: "682001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 9.9656,
    longitude: 76.2421,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Kerala" },
    { "@type": "AdministrativeArea", name: "Tamil Nadu" },
    { "@type": "AdministrativeArea", name: "Karnataka" },
    { "@type": "Country", name: "India" },
  ],
  priceRange: "$$$$",
  currenciesAccepted: "INR, USD, EUR, GBP, AUD, AED",
  paymentAccepted: "Bank Transfer, Credit Card, Wire Transfer",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://instagram.com/journeysbyjibu",
    "https://facebook.com/journeysbyjibu",
  ],
};

/**
 * Clean canonical URL generator
 */
export function getCanonicalUrl(path = ""): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`;
}

/**
 * Generate BreadcrumbList JSON-LD Schema
 */
export function generateBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}
