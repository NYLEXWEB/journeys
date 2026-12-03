import React from "react";
import type { Metadata } from "next";
import DestinationsClient from "./DestinationsClient";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { generateDestinationsSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, LOCAL_SEO_KEYWORDS, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Kerala, Malabar & South India Destinations Guide",
  description:
    "Explore handpicked destinations across Calicut (Kozhikode), Malabar, Wayanad, Munnar, Alleppey, Kochi, Bekal, Kannur, Coorg, Mysuru & Madurai — planned personally by Jibu Thomas.",
  keywords: [
    ...LOCAL_SEO_KEYWORDS.keralaPlaces,
    "Calicut Kozhikode tourism",
    "North Kerala Malabar destinations",
    "South India private travel destinations",
    "Kerala hills and backwaters",
  ],
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "Kerala, Malabar & South India Destinations | Journeys by Jibu Thomas",
    description:
      "Curated destination guide across Malabar, Kerala backwaters, Western Ghats tea hills, Karnataka, and Tamil Nadu with vetted stays and private chauffeurs.",
    url: `${SITE_URL}/destinations`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Munnar tea highlands — Kerala & Malabar travel destinations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala, Malabar & South India Destinations | Journeys by Jibu Thomas",
    description:
      "Handcrafted destination directory for Calicut, Kerala, Tamil Nadu, and Karnataka. Privately guided and slow-paced.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";

export default async function DestinationsPage() {
  const content = await getLiveWebsiteContent();
  const list = (
    content.destinations?.length ? content.destinations : DESTINATIONS_DATA
  ).filter((d) => isPubliclyPublished(d));
  const destinationsSchema = generateDestinationsSchema(list);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(destinationsSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <DestinationsClient />
    </>
  );
}
