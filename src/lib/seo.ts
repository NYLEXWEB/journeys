/**
 * Centralized Local SEO, Geo-Targeting, AEO, and Structured Data Config
 * Journeys by Jibu Thomas — Calicut (Kozhikode), Malabar, Kerala & South India
 */

import { siteConfig } from "@/config/siteConfig";
import {
  resolveContactInfo,
  resolveFooterContent,
  isGenuinePublishedReview,
} from "@/lib/businessConfig";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.journeysbyjibuthomas.com";

export const BRAND_NAME = siteConfig.brand.name;
export const FOUNDER_NAME = "Jibu Thomas";
export const FOUNDER_TITLE = "Founder & Travel Curator";

/** Truncates text cleanly on a word boundary for crisp 140–160 char meta descriptions. */
export function clampSeoText(text?: string, maxLen = 156): string {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean || clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-]+$/, "")}…`;
}

/** High-intent Local SEO, Calicut/Malabar, Wayanad, Kerala & South India keyword clusters. */
export const LOCAL_SEO_KEYWORDS = {
  coreLocal: [
    "Kerala private tour operator",
    "Private tour operator in Kerala",
    "Kerala tour operator",
    "Personalised Kerala tours",
    "Kerala bespoke travel",
    "Tour operator in Calicut",
    "Travel agency in Kozhikode",
    "Kozhikode tour operator",
    "Wayanad private tour operator",
    "Wayanad private tours",
    "Wayanad local travel expert",
    "Malabar tour operator",
    "Tailor-made Kerala holidays",
    "Chauffeur-driven Kerala tours",
    "Kerala private car and driver",
    "South India private tours",
    "South India tour operator",
    "Personalised South India itineraries",
    "Journeys by Jibu Thomas",
    "Jibu Thomas Kerala travel",
  ],
  keralaPlaces: [
    "Wayanad nature tours from Calicut",
    "Wayanad travel experiences",
    "Munnar tea plantation holidays",
    "Alleppey private houseboat tours",
    "Kumarakom backwater retreats",
    "Fort Kochi heritage tour",
    "Thekkady Periyar wildlife tour",
    "Bekal Fort coastal holidays",
    "Kannur Theyyam cultural tours",
    "Thalassery Malabar heritage walk",
    "Varkala cliff beach holiday",
    "Kovalam serene coastal stay",
    "Athirappilly waterfalls tour",
    "Calicut airport pickup Wayanad tour",
  ],
  southIndiaAndThemes: [
    "South India heritage tour from Kerala",
    "Kerala Tamil Nadu Karnataka circuit",
    "Mysore Coorg private car tour from Calicut",
    "Madurai Rameswaram Chettinad tour",
    "Ooty Kodaikanal hill station route",
    "Hampi UNESCO heritage tour",
    "Kerala family holiday senior friendly",
    "Kerala romantic honeymoon private tour",
    "Malabar food trails & spice tours",
    "Kerala Ayurveda & wellness retreats",
    "Private Kerala tours for UK US Australia visitors",
    "Handpicked Kerala tea bungalows",
  ],
} as const;

export const ALL_LOCAL_KEYWORDS: string[] = [
  ...LOCAL_SEO_KEYWORDS.coreLocal,
  ...LOCAL_SEO_KEYWORDS.keralaPlaces,
  ...LOCAL_SEO_KEYWORDS.southIndiaAndThemes,
];

const LOCAL_CITIES_SERVED = [
  "Kozhikode",
  "Calicut",
  "Malabar",
  "Wayanad",
  "Kalpetta",
  "Sulthan Bathery",
  "Mananthavady",
  "Vythiri",
  "Thamarassery",
  "Kannur",
  "Thalassery",
  "Bekal",
  "Kochi",
  "Fort Kochi",
  "Munnar",
  "Alleppey",
  "Alappuzha",
  "Kumarakom",
  "Thekkady",
  "Mararikulam",
  "Kollam",
  "Varkala",
  "Kovalam",
  "Thiruvananthapuram",
  "Athirappilly",
  "Thrissur",
  "Mysuru",
  "Coorg",
  "Chikmagalur",
  "Hampi",
  "Madurai",
  "Ooty",
  "Kodaikanal",
  "Chettinad",
];

export const BUSINESS_INFO = {
  name: BRAND_NAME,
  legalName: "Journeys by Jibu Thomas",
  alternateName: "Journeys by Jibu",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  image: `${SITE_URL}/images/generated/hero-kerala.webp`,
  telephone: siteConfig.contact.phoneDisplay,
  email: siteConfig.contact.email,
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: FOUNDER_NAME,
    jobTitle: FOUNDER_TITLE,
    description:
      "Founder & Travel Curator based in Calicut (Kozhikode), Kerala, specialising in personalised, private, chauffeur-driven journeys across Wayanad, Malabar, Kerala, and South India.",
    url: `${SITE_URL}/about`,
    homeLocation: {
      "@type": "Place",
      name: "Calicut (Kozhikode), Kerala, India",
    },
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    knowsAbout: [
      "Kerala Private Chauffeur Tours",
      "Wayanad & Calicut Regional Travel",
      "Malabar Heritage & Culinary Routes",
      "Backwater Kettuvallam Stays & Highland Estates",
      "South India Tailor-Made Itineraries",
    ],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calicut (Kozhikode)",
    addressLocality: "Kozhikode",
    addressRegion: "KL",
    postalCode: "673001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.2588,
    longitude: 75.7804,
  },
  areaServed: [
    ...LOCAL_CITIES_SERVED.map((city) => ({ "@type": "City", name: city })),
    { "@type": "AdministrativeArea", name: "Kerala" },
    { "@type": "AdministrativeArea", name: "Tamil Nadu" },
    { "@type": "AdministrativeArea", name: "Karnataka" },
    { "@type": "Country", name: "India" },
  ],
  priceRange: "$$ - $$$$",
  currenciesAccepted: "INR, USD, EUR, GBP, AUD, AED",
  paymentAccepted: "Bank Transfer, Credit Card, Wire Transfer, UPI",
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
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [] as string[],
};

/** Collects only genuine verified non-empty profile URLs (zero broken placeholder links). */
export function resolveVerifiedSameAsUrls(content?: any): string[] {
  const urls = new Set<string>();
  const contact = resolveContactInfo(content?.contactInfo);
  const footer = resolveFooterContent(content?.footerContent);

  if (contact.googleBusinessProfileUrl) urls.add(contact.googleBusinessProfileUrl);
  if (contact.tripAdvisorUrl) urls.add(contact.tripAdvisorUrl);

  for (const s of footer.socialLinks || []) {
    if (s?.active !== false && s?.url?.trim()) {
      urls.add(s.url.trim());
    }
  }
  return Array.from(urls);
}

/** Builds live LocalBusiness + TravelAgency + WebSite JSON-LD graph. */
export function buildRootJsonLdGraph(content?: any) {
  const contact = resolveContactInfo(content?.contactInfo);
  const sameAs = resolveVerifiedSameAsUrls(content);

  const publishedReviews = Array.isArray(content?.reviews)
    ? content.reviews.filter((r: any) => isGenuinePublishedReview(r))
    : [];

  const aggregateRating =
    publishedReviews.length > 0
      ? {
          "@type": "AggregateRating",
          ratingValue: (
            publishedReviews.reduce(
              (acc: number, r: any) => acc + (Number(r.rating) || 5),
              0
            ) / publishedReviews.length
          ).toFixed(1),
          reviewCount: publishedReviews.length,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TravelAgency", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        legalName: BRAND_NAME,
        alternateName: ["JBJT", "Journeys by Jibu"],
        url: SITE_URL,
        logo: BUSINESS_INFO.logo,
        image: BUSINESS_INFO.image,
        description:
          "Owner-led Calicut (Kozhikode) and Kerala private tour operator led by Jibu Thomas. Personalised, chauffeur-driven holidays across Wayanad, Malabar, Kerala, Tamil Nadu, and Karnataka with handpicked character stays.",
        slogan: siteConfig.brand.tagline,
        founder: {
          ...BUSINESS_INFO.founder,
          ...(sameAs.length > 0 ? { sameAs } : {}),
        },
        telephone: contact.phoneNumber,
        email: contact.email,
        address: {
          ...BUSINESS_INFO.address,
          streetAddress: contact.address || "Calicut (Kozhikode), Kerala, India",
        },
        geo: BUSINESS_INFO.geo,
        hasMap:
          contact.googleBusinessProfileUrl ||
          "https://www.google.com/maps/search/?api=1&query=Kozhikode+Kerala+India",
        areaServed: BUSINESS_INFO.areaServed,
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: BUSINESS_INFO.geo,
          geoRadius: 500000,
        },
        knowsAbout: [
          "Calicut and Malabar Heritage Travel",
          "Private Chauffeur-Driven Kerala Tours",
          "Wayanad & Munnar Tea Estate Stays",
          "Alleppey & Kumarakom Backwater Houseboats",
          "Kochi, Kannur & Thalassery Cultural Circuits",
          "South India Cross-Border Routes (Tamil Nadu & Karnataka)",
          "Custom Family, Couple & Senior-Friendly Kerala Holidays",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: contact.phoneNumber,
            email: contact.email,
            areaServed: ["IN", "GB", "US", "AU", "DE", "FR", "Worldwide"],
            availableLanguage: ["English", "Malayalam", "Hindi"],
          },
        ],
        priceRange: BUSINESS_INFO.priceRange,
        currenciesAccepted: BUSINESS_INFO.currenciesAccepted,
        paymentAccepted: BUSINESS_INFO.paymentAccepted,
        openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(aggregateRating ? { aggregateRating } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Calicut, Kerala & South India Private Travel Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Private Chauffeur-Driven Kerala & Malabar Tours",
                areaServed: "Kerala, Tamil Nadu, Karnataka",
                description:
                  "Comfortable air-conditioned cars, SUVs, and tempo travellers with experienced English-speaking chauffeurs starting from Calicut (CCJ), Kochi (COK), or Trivandrum (TRV).",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Tailor-Made Multi-Day Kerala & South India Itineraries",
                areaServed: "Kerala & South India",
                description:
                  "Individually paced itineraries across Munnar, Wayanad, Alleppey, Kumarakom, Fort Kochi, Kannur, Bekal, Mysuru, Coorg, Hampi, and Madurai.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Handpicked Heritage Bungalows, Resorts & Backwater Stays",
                areaServed: "Kerala & South India",
                description:
                  "Personally matched tea planters' bungalows, heritage homes, boutique resorts, and private houseboats suited to your pace and comfort.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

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
