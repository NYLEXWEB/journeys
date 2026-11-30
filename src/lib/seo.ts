/**
 * Centralized SEO, AEO, and GEO Configuration
 * Journeys by Jibu Thomas - Kerala Bespoke Travel Atelier
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.journeysbyjibuthomas.com";

export const BRAND_NAME = "Journeys by Jibu Thomas";
export const FOUNDER_NAME = "Jibu Thomas";
export const FOUNDER_TITLE = "Founder & Travel Curator";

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
      "Founder & Travel Curator based in Calicut (Kozhikode), Kerala, specialising in personalised, private, chauffeur-driven journeys across Kerala and South India.",
    url: `${SITE_URL}/about`,
    sameAs: [
      "https://www.linkedin.com/in/jibutravels",
      "https://www.instagram.com/journeysbyjibu",
    ],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calicut (Kozhikode)",
    addressLocality: "Kozhikode",
    addressRegion: "Kerala",
    postalCode: "673001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.2588,
    longitude: 75.7804,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Kerala" },
    { "@type": "AdministrativeArea", name: "Tamil Nadu" },
    { "@type": "AdministrativeArea", name: "Karnataka" },
    { "@type": "Country", name: "India" },
  ],
  priceRange: "$$ - $$$$",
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
